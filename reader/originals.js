// Original reader: stacks a plate's source documents as ordinary page content.
//   pdf   – full pages via PDF.js (canvas + selectable text layer), drawn only near the viewport
//   frame – publisher-served PDF in the browser's native viewer (no fetch, no checks)
//   link  – canonical link only
//   other – ./transcript.js

const WORKER_URL = new URL('./pdf.worker.mjs', import.meta.url).href;
const assetDir = (name) => new URL(`./${name}/`, import.meta.url).href;

const DOC_MARGIN = '100% 0px';     // start a document this far from the viewport
const RENDER_MARGIN = '100% 0px';  // draw pages this far from the viewport
const KEEP_MARGIN = '200% 0px';    // release pages beyond this
const MAX_PIXELS = 9e6;            // per-canvas budget, below iOS canvas limits
const MAX_CONCURRENT = 2;
const DEFAULT_ASPECT = 612 / 792;
const SETTLE_MS = 160;

let pdfjsPromise = null;
function loadPdfjs() {
  pdfjsPromise ??= import('./pdf.mjs').then((m) => {
    m.GlobalWorkerOptions.workerSrc = WORKER_URL;
    return m;
  });
  pdfjsPromise.catch(() => { pdfjsPromise = null; });
  return pdfjsPromise;
}

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

const externalLink = (href, text) => {
  const a = el('a', null, text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
};

class Fail extends Error {}

const isCancel = (e) => e && (e.name === 'RenderingCancelledException' || e.name === 'AbortException' || e.name === 'AbortError');

function outputScale() {
  const zoom = Math.max(1, window.visualViewport?.scale ?? 1);
  return Math.min(4, Math.max(1.5, window.devicePixelRatio || 1) * zoom);
}

async function download(url, signal) {
  try {
    const res = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer', signal });
    if (!res.ok) throw new Fail(`The original could not be downloaded (HTTP ${res.status}).`);
    return new Uint8Array(await res.arrayBuffer());
  } catch (e) {
    if (signal.aborted || e instanceof Fail) throw e;
    throw new Fail('The original could not be downloaded.');
  }
}

async function sha256Hex(bytes) {
  if (!globalThis.crypto?.subtle) throw new Fail('This browser cannot verify the checksum of the original.');
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
}

/* ───────────── PDF pages ───────────── */

class PdfView {
  constructor(body, doc, setStatus) {
    this.doc = doc;
    this.setStatus = setStatus;
    this.aspect = Number(doc.aspect) > 0 ? Number(doc.aspect) : DEFAULT_ASPECT;
    this.dead = false;
    this.pdf = null;
    this.task = null;
    this.active = 0;
    this.timer = 0;
    this.byFrame = new Map();
    this.near = new Set();
    this.live = new Set();

    this.wrap = el('div', 'orig-pages');
    this.pages = Array.from({ length: doc.pageCount }, (_, i) => {
      const frame = el('div', 'orig-page');
      frame.tabIndex = -1;
      frame.setAttribute('role', 'group');
      frame.setAttribute('aria-label', `Page ${i + 1} of ${doc.pageCount}`);
      frame.style.aspectRatio = String(this.aspect);
      const p = { n: i + 1, frame, ratio: this.aspect, baseW: 0, canvas: null, textDiv: null, page: null, job: null, pxW: 0, vis: false, failed: false };
      this.byFrame.set(frame, p);
      this.wrap.append(frame);
      return p;
    });
    body.append(this.wrap);
  }

  async start(ctrl, localFile) {
    const { doc } = this;
    const gone = () => { if (this.dead || ctrl.signal.aborted) throw new DOMException('Aborted', 'AbortError'); };
    this.setStatus('Loading');
    const [pdfjs, bytes] = await Promise.all([
      loadPdfjs().catch(() => { throw new Fail('The reader could not be loaded.'); }),
      localFile ? localFile.arrayBuffer().then(data => new Uint8Array(data)) : download(doc.src || doc.url, ctrl.signal),
    ]);
    gone();
    let verified = false;
    if (doc.sha256) {
      this.setStatus('Verifying');
      const hex = await sha256Hex(bytes);
      gone();
      if (hex !== doc.sha256) throw new Fail('This file does not match the source edition listed here.');
      verified = true;
    }
    this.pdfjs = pdfjs;
    try {
      this.task = pdfjs.getDocument({
        data: bytes,
        isEvalSupported: false,
        enableScripting: false,
        useSystemFonts: false,
        disableAutoFetch: true,
        disableStream: true,
        standardFontDataUrl: assetDir('standard_fonts'),
        wasmUrl: assetDir('wasm'),
        iccUrl: assetDir('iccs'),
      });
      this.pdf = await this.task.promise;
    } catch {
      gone();
      throw new Fail('The file could not be read as a PDF.');
    }
    gone();
    if (this.pdf.numPages !== doc.pageCount) {
      throw new Fail(`The file has ${this.pdf.numPages} pages; the catalog lists ${doc.pageCount}.`);
    }
    this.observe();
    return verified;
  }

  observe() {
    const watch = (margin, fn) => {
      const io = new IntersectionObserver((entries) => {
        if (this.dead) return;
        for (const e of entries) fn(this.byFrame.get(e.target), e.isIntersecting);
        this.pump();
      }, { rootMargin: margin });
      for (const p of this.pages) io.observe(p.frame);
      return io;
    };
    this.observers = [
      watch(RENDER_MARGIN, (p, on) => (on ? this.near.add(p) : this.near.delete(p))),
      watch(KEEP_MARGIN, (p, on) => { if (!on) this.release(p); }),
      watch('0px', (p, on) => { p.vis = on; }),
    ];
    const ro = new ResizeObserver(() => {
      if (this.dead) return;
      for (const p of this.live) this.fit(p);
      this.settle();
    });
    ro.observe(this.wrap);
    this.observers.push(ro);
    if (window.visualViewport) {
      this.onZoom = () => this.settle();
      window.visualViewport.addEventListener('resize', this.onZoom);
    }
  }

  settle() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.pump(), SETTLE_MS);
  }

  setRatio(p, r) {
    if (Math.abs(r - p.ratio) < 1e-4) return;
    p.ratio = r;
    p.frame.style.aspectRatio = String(r);
  }

  // Pixel width wanted for the canvas.
  want(p) {
    return Math.min(p.frame.getBoundingClientRect().width * outputScale(), Math.sqrt(MAX_PIXELS * p.ratio));
  }

  // Text layer is laid out in page units; scale it to the frame's exact fractional width.
  fit(p) {
    if (!p.baseW) return;
    const k = p.frame.getBoundingClientRect().width / p.baseW;
    p.frame.style.setProperty('--k', String(k));
  }

  pump() {
    if (this.dead || !this.pdf || this.active >= MAX_CONCURRENT || !this.wrap.clientWidth) return;
    const mid = innerHeight / 2;
    const todo = [];
    for (const p of this.near) {
      if (p.job || p.failed) continue;
      if (p.canvas) {
        if (!p.vis) continue;
        const w = this.want(p);
        if (p.pxW >= w * 0.9 && p.pxW <= w * 1.6) continue;
      }
      const r = p.frame.getBoundingClientRect();
      todo.push([Math.abs(r.top + r.height / 2 - mid), p]);
    }
    todo.sort((a, b) => a[0] - b[0]);
    for (const [, p] of todo.slice(0, MAX_CONCURRENT - this.active)) this.draw(p);
  }

  draw(p) {
    const job = { cancelled: false, render: null, text: null };
    p.job = job;
    this.active++;
    (async () => {
      // PDF.js shares one page limit across all open documents, and each load overwrites it.
      // getPage checks it synchronously, so set this document's own count immediately before.
      this.pdfjs.PagesMapper.instance.pagesNumber = this.pdf.numPages;
      const page = await this.pdf.getPage(p.n);
      if (job.cancelled) { page.cleanup(); return; }
      p.page = page;
      const vp1 = page.getViewport({ scale: 1 });
      this.setRatio(p, vp1.width / vp1.height);
      const vp = page.getViewport({ scale: this.want(p) / vp1.width });
      const canvas = el('canvas', 'orig-canvas');
      canvas.width = Math.max(1, Math.floor(vp.width));
      canvas.height = Math.max(1, Math.floor(vp.height));
      canvas.setAttribute('aria-hidden', 'true');
      const textDiv = el('div', 'textLayer orig-text');
      job.text = new this.pdfjs.TextLayer({
        textContentSource: page.streamTextContent({ includeMarkedContent: true }),
        container: textDiv,
        viewport: vp1,
      });
      job.render = page.render({ canvas, canvasContext: canvas.getContext('2d'), viewport: vp });
      try {
        await Promise.all([job.render.promise, job.text.render()]);
      } catch (e) {
        canvas.width = canvas.height = 0;
        throw e;
      }
      if (job.cancelled) { canvas.width = canvas.height = 0; return; }
      if (p.canvas) p.canvas.width = p.canvas.height = 0;
      Object.assign(p, { canvas, textDiv, baseW: vp1.width, pxW: canvas.width, failed: false });
      p.frame.replaceChildren(canvas, textDiv);
      p.frame.classList.add('is-ready');
      this.fit(p);
      this.live.add(p);
    })().catch((e) => {
      if (!job.cancelled && !this.dead && !isCancel(e)) this.fail(p);
    }).finally(() => {
      this.active--;
      if (p.job === job) p.job = null;
      this.pump();
    });
  }

  fail(p) {
    p.failed = true;
    this.release(p);
    const box = el('div', 'orig-fail', `Page ${p.n} could not be drawn.`);
    box.setAttribute('role', 'alert');
    const b = el('button', 'orig-btn', 'Retry');
    b.type = 'button';
    b.addEventListener('click', () => { p.failed = false; p.frame.replaceChildren(); this.pump(); });
    box.append(b);
    p.frame.replaceChildren(box);
  }

  release(p) {
    if (p.job) {
      p.job.cancelled = true;
      p.job.render?.cancel();
      p.job.text?.cancel();
      p.job = null;
    }
    this.live.delete(p);
    p.page?.cleanup();
    p.page = null;
    if (p.canvas) {
      p.canvas.width = p.canvas.height = 0;
      p.canvas = p.textDiv = null;
      p.pxW = 0;
      p.frame.classList.remove('is-ready');
      if (!p.failed) p.frame.replaceChildren();
    }
  }

  destroy() {
    if (this.dead) return;
    this.dead = true;
    clearTimeout(this.timer);
    this.observers?.forEach((o) => o.disconnect());
    if (this.onZoom) window.visualViewport.removeEventListener('resize', this.onZoom);
    this.pages.forEach((p) => { p.failed = false; this.release(p); });
    this.task?.destroy().catch(() => {});
    this.pdf = this.task = null;
    this.wrap.remove();
  }
}

/* ───────────── one document ───────────── */

function mountDocument(host, doc, plateSignal, index) {
  const section = el('section', 'orig-doc');
  const head = el('header', 'orig-head');
  const title = el('h3', 'orig-title');
  title.append(externalLink(doc.url, doc.title));
  const credit = el('p', 'orig-credit', doc.credit);
  title.id = `orig-title-${index}`;
  credit.id = `orig-credit-${index}`;
  section.setAttribute('aria-labelledby', title.id);
  section.setAttribute('aria-describedby', credit.id);
  const meta = el('p', 'orig-meta');
  const parts = [doc.kind];
  if (doc.pageCount > 0) parts.push(`${doc.pageCount} ${doc.pageCount === 1 ? 'page' : 'pages'}`);
  if (doc.license) parts.push(`License: ${doc.license}`);
  const status = el('span', 'orig-status');
  status.setAttribute('role', 'status');
  meta.append(el('span', null, parts.filter(Boolean).join(' · ')), status);
  head.append(title, credit, meta);
  if (doc.note) head.append(el('p', 'orig-note', doc.note));
  const body = el('div', 'orig-body');
  section.append(head, body);
  host.append(section);

  const setStatus = (t) => { status.textContent = t ? ` · ${t}` : ''; };
  const format = doc.format;
  let view = format === 'pdf' ? new PdfView(body, doc, setStatus) : null;  // reserves page geometry
  let started = view;
  let run = null;
  let io = null;
  let gone = false;
  let pending = null;  // local copy being checked: { ctrl, next }
  let jump = null;

  const addJump = () => {
    if (jump || !view || !Number.isInteger(doc.section) || doc.section < 1 || doc.section > doc.pageCount) return;
    jump = el('button', 'orig-btn orig-jump', `Go to page ${doc.section}`);
    jump.type = 'button';
    jump.addEventListener('click', () => {
      const frame = view?.pages[doc.section - 1].frame;
      if (!frame) return;
      frame.scrollIntoView({ block: 'start' });
      frame.focus({ preventScroll: true });
    });
    head.append(jump);
  };
  addJump();

  const linkAbort = (ctrl) => {
    const onAbort = () => ctrl.abort();
    plateSignal.addEventListener('abort', onAbort, { once: true });
    ctrl.signal.addEventListener('abort', () => plateSignal.removeEventListener('abort', onAbort), { once: true });
  };

  // Exact local copy, checked on this device. A wrong or unreadable file never replaces what is already showing.
  const localNote = el('span', 'orig-local-note');
  localNote.setAttribute('role', 'status');
  const local = el('div', 'orig-local-wrap');
  {
    const label = el('label', 'orig-local', 'Read a downloaded copy here · stays on this device');
    const input = el('input');
    input.type = 'file';
    input.accept = '.pdf,application/pdf';
    input.addEventListener('change', () => {
      const file = input.files[0];
      input.value = '';
      if (file) openLocal(file);
    });
    label.append(input);
    local.append(label, localNote);
  }

  async function openLocal(file) {
    if (pending) { pending.ctrl.abort(); pending.next.destroy(); }
    const ctrl = new AbortController();
    linkAbort(ctrl);
    const stage = el('div', 'orig-stage');
    stage.hidden = true;
    body.append(stage);
    const next = new PdfView(stage, doc, (t) => { localNote.textContent = t; });
    const mine = (pending = { ctrl, next });
    try {
      const verified = await next.start(ctrl, file);
      if (gone || pending !== mine) return;
      pending = null;
      stop();
      body.replaceChildren(next.wrap);
      view = next;
      run = ctrl;
      started = null;
      io?.disconnect();
      io = null;
      localNote.textContent = '';
      setStatus(verified ? 'File matched' : '');
      addJump();
    } catch (e) {
      next.destroy();
      stage.remove();
      if (gone || pending !== mine || ctrl.signal.aborted) return;
      pending = null;
      localNote.textContent = e instanceof Fail ? e.message : 'That file could not be read.';
    }
  }

  const stop = () => {
    if (!run) return;
    view?.destroy();
    view = null;
    run.abort();
    run = null;
    body.replaceChildren();
  };

  const showFail = (message) => {
    setStatus('Unavailable');
    const box = el('div', 'orig-fail', message);
    box.setAttribute('role', 'alert');
    if (format !== 'link') {
      const retry = el('button', 'orig-btn', 'Retry');
      retry.type = 'button';
      retry.addEventListener('click', () => begin());
      box.append(retry);
    }
    box.append(externalLink(doc.url, 'Open the original'));
    if (format === 'pdf') box.append(local);
    body.replaceChildren(box);
  };

  function begin() {
    const reuse = started;
    started = null;
    stop();
    setStatus('');
    const ctrl = new AbortController();
    run = ctrl;
    linkAbort(ctrl);
    const failed = (e) => {
      if (gone || run !== ctrl || ctrl.signal.aborted) return;
      view?.destroy();
      view = null;
      showFail(e instanceof Fail ? e.message : 'The original could not be displayed.');
    };
    if (format === 'pdf') {
      view = reuse ?? new PdfView(body, doc, setStatus);
      view.start(ctrl).then((verified) => {
        if (!gone && run === ctrl && !ctrl.signal.aborted) setStatus(verified ? 'Edition matched' : '');
      }, failed);
    } else {
      const holder = el('div', 'orig-transcript');
      body.append(holder);
      import('./transcript.js').then((m) => m.showTranscript(holder, doc, ctrl.signal)).catch(failed);
    }
  }

  if (format === 'link') {
    // A public reading link alone is not permission to distribute a paper; only a local copy can be read here.
    head.append(local);
  } else if (format === 'frame') {
    // The publisher's own PDF in the native viewer: full size, not resized or clipped, no fetch.
    // Browsers that show only page 1 can read the exact local copy instead.
    head.append(local);
    const frame = el('iframe', 'orig-embed');
    frame.title = doc.title;
    frame.referrerPolicy = 'no-referrer';
    frame.loading = 'lazy';
    frame.src = doc.url;
    body.append(frame);
    setStatus('Served by the publisher');
  } else {
    io = new IntersectionObserver((entries) => {
      if (gone || !io || !entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      io = null;
      begin();
    }, { rootMargin: DOC_MARGIN });
    io.observe(section);
  }

  return () => {
    gone = true;
    io?.disconnect();
    io = null;
    if (pending) { pending.ctrl.abort(); pending.next.destroy(); pending = null; }
    stop();
    view?.destroy();
    section.remove();
  };
}

/* ───────────── entry ───────────── */

export function showOriginals(host, documents, signal) {
  if (signal.aborted) return Promise.resolve();
  host.replaceChildren();
  host.classList.add('originals-host', 'originals');
  const disposers = documents.map((d, i) => mountDocument(host, d, signal, i));
  signal.addEventListener('abort', () => disposers.forEach((d) => d()), { once: true });
  return Promise.resolve();
}
