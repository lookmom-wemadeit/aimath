// Text, record and figure originals: shows a plate's non-PDF source documents as ordinary page content.
//   format 'text'   : a pinned HTTPS text file, verified against its SHA-256, then shown as Markdown
//                     (.md, math via Temml native MathML) or literally (every other extension, e.g. .lean).
//   format 'record' : an inline JSON record, every field shown as plain text.
//   format 'figure' : an author-hosted image shown as-is.
// Nothing fetched is ever parsed as HTML: every node is built with createElement / textContent.
import temml from './temml.mjs';

const SHA256_RE = /^[0-9a-f]{64}$/;
const ASCII_PUNCT = '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~';

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const txt = (s) => document.createTextNode(s);

const httpsUrl = (value) => {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' ? u : null;
  } catch { return null; }
};

/* ───────────── entry ───────────── */

export async function showTranscript(holder, doc, signal) {
  let root;
  if (doc.format === 'record') {
    root = buildRecord(doc.record);
  } else if (doc.format === 'figure') {
    root = await buildFigure(doc, signal);
  } else if (doc.format === 'text') {
    root = await buildText(doc, signal);
  } else {
    throw new Error('Unsupported original format.');
  }
  if (signal.aborted) return;
  holder.replaceChildren(root);
}

/* ───────────── figure ───────────── */

function buildFigure(doc, signal) {
  const url = httpsUrl(doc.url);
  if (!url) return Promise.reject(new Error('The figure address is not a secure web address.'));
  const isVideo = /\.mp4$/i.test(url.pathname);
  return new Promise((resolve, reject) => {
    const node = el(isVideo ? 'video' : 'img', 'tx-figure');
    const done = (fn, v) => { signal.removeEventListener('abort', onAbort); fn(v); };
    const onAbort = () => done(reject, new DOMException('Aborted', 'AbortError'));
    if (signal.aborted) { onAbort(); return; }
    signal.addEventListener('abort', onAbort, { once: true });
    const label = String(doc.title == null ? '' : doc.title);
    node.addEventListener(isVideo ? 'loadedmetadata' : 'load', () => done(resolve, node), { once: true });
    node.addEventListener('error', () => done(reject, new Error('The figure could not be loaded.')), { once: true });
    if (isVideo) {
      // The lab's original chart in motion: controls only, never autoplays.
      node.setAttribute('aria-label', label);
      node.controls = true;
      node.muted = true;
      node.defaultMuted = true;
      node.autoplay = false;
      node.setAttribute('playsinline', '');
      node.playsInline = true;
      node.preload = 'metadata';
    } else {
      node.alt = label;
      node.referrerPolicy = 'no-referrer';
      node.decoding = 'async';
    }
    node.src = url.href;
  });
}

/* ───────────── text ───────────── */

async function sha256Hex(bytes) {
  if (!globalThis.crypto || !crypto.subtle) throw new Error('This browser cannot verify the checksum of the original.');
  const buf = await crypto.subtle.digest('SHA-256', bytes);
  let s = '';
  for (const b of new Uint8Array(buf)) s += b.toString(16).padStart(2, '0');
  return s;
}

async function buildText(doc, signal) {
  let url;
  if (doc.src) {
    url = new URL(doc.src, document.baseURI);
    if (url.origin !== location.origin) throw new Error('The bundled copy must be same-origin.');
  } else {
    url = httpsUrl(doc.url);
    if (!url) throw new Error('The source address is not a secure web address.');
  }
  if (typeof doc.sha256 !== 'string' || !SHA256_RE.test(doc.sha256)) throw new Error('The original has no published checksum.');
  const source = await fetchText(url.href, doc.sha256, signal, 'follow');

  const root = el('div', 'tx');
  if (!/\.(?:md|markdown)$/i.test(url.pathname)) {
    // Literal text (Lean modules, JSON, licences): shown exactly, never interpreted.
    // A combined module bundle is split before each '-- File: ' header (headers kept, bytes unchanged).
    const starts = [0];
    if (/\.lean\.txt$/i.test(url.pathname)) {
      const re = /^-- File: /gm;
      for (let m = re.exec(source); m; m = re.exec(source)) if (m.index > 0) starts.push(m.index);
    }
    const pres = starts.map((a, k) => {
      const pre = el('pre', starts.length > 1 ? 'tx-code tx-literal tx-chunk' : 'tx-code tx-literal');
      pre.append(el('code', null, source.slice(a, k + 1 < starts.length ? starts[k + 1] : undefined)));
      return pre;
    });
    const mods = /\.lean$/i.test(url.pathname) ? moduleSet(doc.modules, url) : null;
    if (mods) {
      const view = el('div', 'tx-view');
      view.append(pres[0]);
      root.append(moduleNav(mods, view, pres[0].firstChild, signal), view);
      return root;
    }
    if (starts.length > 1) {
      const jump = bundleJump(source, starts, pres);
      if (jump) root.append(jump);
    }
    root.append(...pres);
    return root;
  }
  root.append(sourceDisclosure(source, doc.sha256));
  const body = el('div', 'tx-md');
  const lines = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
  parseBlocks(body, lines, { base: url });
  root.append(body);
  return root;
}

/* Download one text file, verify its SHA-256, decode strict UTF-8. */
async function fetchText(href, sha256, signal, redirect) {
  let res;
  try {
    res = await fetch(href, {
      mode: 'cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect,
      signal,
    });
  } catch (e) {
    if (signal.aborted) throw e;
    throw new Error('The original could not be downloaded.');
  }
  if (!res.ok) throw new Error(`The original could not be downloaded (HTTP ${res.status}).`);
  const bytes = await res.arrayBuffer();
  if (await sha256Hex(bytes) !== sha256) throw new Error('The downloaded file does not match its published checksum.');
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    throw new Error('The original is not valid UTF-8 text.');
  }
  if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
  return text;
}

/* ───────────── source navigation (large Lean releases) ───────────── */

const HIT_LIMIT = 8;
const SCAN_CAP = 2000;
const fmt = (n) => n.toLocaleString('en-US');

// A catalog is newline-terminated lines in one string; entry i's name starts `skip` characters into line i.
function makeCatalog(text, skip) {
  if (!text.endsWith('\n')) return null;
  const starts = [];
  for (let p = 0; p < text.length;) {
    const e = text.indexOf('\n', p);
    if (skip && (e - p <= skip || text.charCodeAt(p + skip - 1) !== 32)) return null;
    starts.push(p);
    p = e + 1;
  }
  const lower = text.toLowerCase();
  if (lower.length !== text.length) return null;
  return { text, lower, skip, starts: Uint32Array.from(starts), count: starts.length };
}

const catName = (c, i) => c.text.slice(c.starts[i] + c.skip, (i + 1 < c.count ? c.starts[i + 1] : c.text.length) - 1);

function lineOf(c, pos) {
  let lo = 0, hi = c.count - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (c.starts[mid] <= pos) lo = mid; else hi = mid - 1;
  }
  return lo;
}

// Lean dotted names and slash paths, any case, partial, with or without .lean.
function needleOf(q) {
  let s = q.trim().toLowerCase().replace(/\\/g, '/').replace(/^\.?\/+/, '');
  let ext = '';
  if (s.endsWith('.lean')) { s = s.slice(0, -5); ext = '.lean'; }
  return s ? s.replace(/\./g, '/') + ext : '';
}

function searchCatalog(c, q) {
  const needle = needleOf(q);
  if (!needle) return null;
  const pre = [], rest = [];
  let pos = 0, seen = 0;
  while (pos < c.lower.length && seen < SCAN_CAP && pre.length <= HIT_LIMIT) {
    const h = c.lower.indexOf(needle, pos);
    if (h < 0) break;
    const i = lineOf(c, h);
    const from = c.starts[i] + c.skip;
    if (h < from) { pos = from; continue; }
    (h === from ? pre : rest).push(i);
    seen++;
    pos = i + 1 < c.count ? c.starts[i + 1] : c.lower.length;
  }
  const all = pre.concat(rest);
  return { items: all.slice(0, HIT_LIMIT), more: all.length > HIT_LIMIT };
}

function searchBox(c, placeholder, onPick) {
  const box = el('div', 'tx-find');
  const input = el('input', 'tx-find-in');
  input.type = 'search';
  input.placeholder = placeholder;
  input.setAttribute('aria-label', 'Find a source file by module name or path');
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.setAttribute('autocapitalize', 'none');
  input.enterKeyHint = 'go';
  const list = el('ul', 'tx-hits');
  const note = el('p', 'tx-note');
  note.setAttribute('role', 'status');
  const clear = () => { input.value = ''; list.replaceChildren(); note.textContent = ''; };
  const pick = (i) => { clear(); onPick(i); };
  input.addEventListener('input', () => {
    const r = searchCatalog(c, input.value);
    list.replaceChildren();
    if (!r) { note.textContent = ''; return; }
    for (const i of r.items) {
      const b = el('button', 'tx-hit', catName(c, i));
      b.type = 'button';
      b.addEventListener('click', () => pick(i));
      const li = el('li');
      li.append(b);
      list.append(li);
    }
    note.textContent = !r.items.length ? 'No matching file.'
      : r.more ? `First ${r.items.length} matches. Keep typing to narrow.`
      : `${r.items.length} match${r.items.length === 1 ? '' : 'es'}.`;
  });
  input.addEventListener('keydown', (e) => {
    const first = list.querySelector('button');
    if (e.key === 'Enter' && first) { e.preventDefault(); first.click(); }
    else if (e.key === 'ArrowDown' && first) { e.preventDefault(); first.focus(); }
    else if (e.key === 'Escape' && input.value) { e.preventDefault(); clear(); }
  });
  list.addEventListener('keydown', (e) => {
    const b = e.target.closest && e.target.closest('button');
    if (!b) return;
    const li = b.parentElement;
    if (e.key === 'ArrowDown') { e.preventDefault(); const n = li.nextElementSibling; if (n) n.firstChild.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); const p = li.previousElementSibling; (p ? p.firstChild : input).focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); clear(); input.focus(); }
  });
  box.append(input, list, note);
  return box;
}

// First-party text archive: jump to any '-- File: path' section; the continuous text stays as is.
function bundleJump(source, starts, pres) {
  const names = [], target = [];
  starts.forEach((a, k) => {
    if (!source.startsWith('-- File: ', a)) return;
    let e = source.indexOf('\n', a);
    if (e < 0) e = source.length;
    names.push(source.slice(a + 9, e).replace(/\r$/, ''));
    target.push(pres[k]);
  });
  if (names.length < 2) return null;
  const c = makeCatalog(names.join('\n') + '\n', 0);
  if (!c) return null;
  const nav = el('div', 'tx-nav');
  nav.append(searchBox(c, `Find among ${fmt(c.count)} files`, (i) => {
    const pre = target[i];
    pre.tabIndex = -1;
    pre.focus({ preventScroll: true });
    // The skipped neighbours initially have estimated heights. Land without
    // animating through 1,160 files, then align again as they are measured.
    const align = () => pre.scrollIntoView({ block: 'start', behavior: 'instant' });
    align();
    const y = window.scrollY;
    requestAnimationFrame(() => {
      if (document.activeElement === pre && window.scrollY === y) align();
    });
  }));
  return nav;
}

// Validated description of a published module index, or null (the initial source is then shown alone).
function moduleSet(m, url) {
  if (!m || typeof m !== 'object') return null;
  const root = httpsUrl(m.root);
  if (!root || !root.pathname.endsWith('/') || root.search || root.hash) return null;
  if (!url.href.startsWith(root.href)) return null;
  if (typeof m.sha256 !== 'string' || !SHA256_RE.test(m.sha256)) return null;
  if (!Number.isSafeInteger(m.count) || m.count < 1 || typeof m.src !== 'string') return null;
  const src = new URL(m.src, document.baseURI);
  if (src.origin !== location.origin) return null;
  let path = null;
  try {
    path = url.pathname.slice(root.pathname.length).split('/').map(decodeURIComponent).join('/');
  } catch { /* unnamed: previous/next stay off */ }
  return { root: root.href, src: src.href, sha256: m.sha256, count: m.count, path };
}

const safeModulePath = (p) => p.endsWith('.lean') && !/[\\\u0000-\u001f\u007f]/.test(p)
  && p.split('/').every((s) => s && s !== '.' && s !== '..');

function moduleNav(mods, view, code, signal) {
  const nav = el('div', 'tx-nav');
  const link = el('a', 'tx-path');
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.referrerPolicy = 'no-referrer';
  const fileHref = (p) => mods.root + p.split('/').map(encodeURIComponent).join('/');
  const setPath = (p) => {
    link.textContent = p || 'Lean source';
    if (p) link.href = fileHref(p);
  };
  setPath(mods.path);
  const status = el('p', 'tx-note');
  status.setAttribute('role', 'status');
  const stepper = el('div', 'tx-step');
  const prev = el('button', 'tx-btn', 'Previous');
  const next = el('button', 'tx-btn', 'Next');
  prev.type = next.type = 'button';
  prev.disabled = next.disabled = true;
  const where = el('span', 'tx-where', `${fmt(mods.count)} sources`);
  stepper.append(prev, where, next);
  nav.append(link, stepper, status);

  const st = { cat: null, cur: -1, seq: 0, ctl: null };
  const index = new AbortController();
  const stop = () => { index.abort(); if (st.ctl) st.ctl.abort(); };
  if (signal.aborted) stop(); else signal.addEventListener('abort', stop, { once: true });

  const sync = () => {
    const n = mods.count;
    where.textContent = st.cur >= 0 ? `${fmt(st.cur + 1)} of ${fmt(n)} sources` : `${fmt(n)} sources`;
    prev.disabled = st.cur <= 0;
    next.disabled = st.cur < 0 || st.cur >= n - 1;
  };

  async function open(i) {
    const c = st.cat;
    const seq = ++st.seq;
    if (st.ctl) st.ctl.abort();
    const ctl = st.ctl = new AbortController();
    const s = c.starts[i];
    const hash = c.text.slice(s, s + 64);
    const path = catName(c, i);
    status.textContent = `Loading ${path}…`;
    view.setAttribute('aria-busy', 'true');
    try {
      if (!SHA256_RE.test(hash) || !safeModulePath(path)) throw new Error('This index entry is not a usable file name.');
      const text = await fetchText(fileHref(path), hash, ctl.signal, 'error');
      if (seq !== st.seq) return;
      code.textContent = text;
      st.cur = i;
      setPath(path);
      sync();
      status.textContent = '';
      nav.scrollIntoView({ block: 'start', behavior: 'instant' });
    } catch (e) {
      if (seq !== st.seq || ctl.signal.aborted) return;
      status.textContent = `Could not open ${path}: ${e.message} The previous file is still shown.`;
    } finally {
      if (seq === st.seq) view.removeAttribute('aria-busy');
    }
  }
  prev.addEventListener('click', () => { if (st.cur > 0) open(st.cur - 1); });
  next.addEventListener('click', () => { if (st.cur >= 0 && st.cur < mods.count - 1) open(st.cur + 1); });

  // The initial source is already on the page; the index is fetched afterwards.
  status.textContent = 'Loading file index…';
  fetchText(mods.src, mods.sha256, index.signal, 'follow').then((text) => {
    if (index.signal.aborted) return;
    const c = makeCatalog(text, 65);
    if (!c || c.count !== mods.count) throw new Error('index');
    st.cat = c;
    if (mods.path) {
      const needle = ' ' + mods.path + '\n';
      for (let h = text.indexOf(needle); h >= 0; h = text.indexOf(needle, h + 1)) {
        const i = lineOf(c, h);
        if (c.starts[i] + 64 === h) { st.cur = i; break; }
      }
    }
    sync();
    status.textContent = '';
    nav.insertBefore(searchBox(c, `Find among ${fmt(c.count)} Lean files`, open), link);
  }).catch(() => {
    if (!index.signal.aborted) status.textContent = 'The file index is unavailable; the initial source is shown.';
  });
  return nav;
}

function sourceDisclosure(source, sha256) {
  const d = el('details', 'tx-source');
  d.append(el('summary', null, 'Source text'));
  d.append(el('p', 'tx-hash', `SHA-256 ${sha256}`));
  // The (possibly large) source is attached only when opened.
  d.addEventListener('toggle', () => {
    if (d.open && !d.querySelector('pre')) {
      const pre = el('pre', 'tx-code tx-raw', source);
      pre.tabIndex = 0;
      d.append(pre);
    }
  });
  return d;
}

/* ───────────── math ───────────── */

function mathNode(tex, display) {
  const host = el(display ? 'div' : 'span', display ? 'tx-math' : 'tx-imath');
  temml.render(tex, host, { displayMode: display, trust: false, throwOnError: true });
  return host;
}

// Recognise \(..\) before Markdown consumes the backslashes as escapes.
function mathSpanAt(s, i) {
  if (s.startsWith('\\(', i)) {
    const j = s.indexOf('\\)', i + 2);
    return j > i + 2 ? { tex: s.slice(i + 2, j), end: j + 2, display: false } : null;
  }
  if (s[i] !== '$') return null;
  if (s[i + 1] === '`') {
    const j = s.indexOf('`$', i + 2);
    return j > i + 2 ? { tex: s.slice(i + 2, j), end: j + 2, display: false } : null;
  }
  if (s[i + 1] === '$') {
    const j = s.indexOf('$$', i + 2);
    return j > i + 2 ? { tex: s.slice(i + 2, j), end: j + 2, display: true } : null;
  }
  if (i + 1 >= s.length || /\s/.test(s[i + 1])) return null;
  for (let k = i + 1; k < s.length; k++) {
    if (s[k] === '\\') { k++; continue; }
    if (s[k] === '$') {
      if (/\s/.test(s[k - 1]) || /[0-9]/.test(s[k + 1] || '')) return null;
      return { tex: s.slice(i + 1, k), end: k + 1, display: false };
    }
  }
  return null;
}

/* ───────────── block parser ───────────── */

const RE_FENCE = /^( {0,3})(`{3,}|~{3,})(.*)$/;
const RE_HEADING = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/;
const RE_HR = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const RE_QUOTE = /^ {0,3}>/;
const RE_BULLET = /^( {0,3})([-*+])( +|$)/;
const RE_ORDERED = /^( {0,3})(\d{1,9})([.)])( +|$)/;
const RE_DELIM_CELL = /^:?-+:?$/;

const isBlank = (l) => !/\S/.test(l);
const indentOf = (l) => l.length - l.replace(/^ +/, '').length;

function marker(line) {
  let m = RE_BULLET.exec(line);
  if (m) {
    const rest = line.slice(m[0].length);
    const pad = m[3].length > 4 ? 1 : m[3].length;
    return { ordered: false, key: m[2], indent: m[1].length, content: m[1].length + 1 + (isBlank(rest) ? 1 : pad), empty: isBlank(rest), first: rest.length ? line.slice(m[0].length - (m[3].length > 4 ? m[3].length - 1 : 0)) : '' , start: 1 };
  }
  m = RE_ORDERED.exec(line);
  if (m) {
    const rest = line.slice(m[0].length);
    const pad = m[4].length > 4 ? 1 : m[4].length;
    return { ordered: true, key: m[3], indent: m[1].length, content: m[1].length + m[2].length + 1 + (isBlank(rest) ? 1 : pad), empty: isBlank(rest), first: rest.length ? line.slice(m[0].length - (m[4].length > 4 ? m[4].length - 1 : 0)) : '', start: Number(m[2]) };
  }
  return null;
}

function splitRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const cells = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && s[i + 1] === '|') { cur += '\\|'; i++; continue; }
    if (s[i] === '|') { cells.push(cur); cur = ''; continue; }
    cur += s[i];
  }
  cells.push(cur);
  return cells;
}

function tableAt(lines, i) {
  if (i + 1 >= lines.length || !lines[i].includes('|') || !lines[i + 1].includes('-')) return null;
  const head = splitRow(lines[i]).map((c) => c.trim());
  const delim = splitRow(lines[i + 1]).map((c) => c.trim());
  if (head.length !== delim.length || !delim.every((c) => RE_DELIM_CELL.test(c))) return null;
  if (!/^ {0,3}\|?[ \t]*:?-/.test(lines[i + 1])) return null;
  return { head, align: delim.map((c) => (c.startsWith(':') ? (c.endsWith(':') ? 'center' : 'left') : (c.endsWith(':') ? 'right' : ''))) };
}

function displayBlockAt(lines, i) {
  const t = lines[i].trim();
  const close = t.startsWith('$$') ? '$$' : t.startsWith('\\[') ? '\\]' : null;
  if (!close) return null;
  const after = t.slice(2);
  const same = after.indexOf(close);
  if (same >= 0) return after.slice(same + 2).trim() === '' ? { tex: after.slice(0, same), end: i + 1 } : null;
  const parts = [after];
  for (let k = i + 1; k < lines.length; k++) {
    const idx = lines[k].indexOf(close);
    if (idx >= 0) {
      if (lines[k].slice(idx + 2).trim() !== '') return null;
      parts.push(lines[k].slice(0, idx));
      return { tex: parts.join('\n'), end: k + 1 };
    }
    parts.push(lines[k]);
  }
  return null;
}

// Does line i end a paragraph (i.e. begin another block)?
function interrupts(lines, i) {
  const l = lines[i];
  if (isBlank(l)) return true;
  if (RE_FENCE.test(l) || RE_HEADING.test(l) || RE_HR.test(l) || RE_QUOTE.test(l)) return true;
  const m = marker(l);
  if (m && !m.empty && (!m.ordered || m.start === 1)) return true;
  if (displayBlockAt(lines, i)) return true;
  return !!tableAt(lines, i);
}

function parseBlocks(out, lines, ctx) {
  let i = 0;
  const n = lines.length;
  while (i < n) {
    const line = lines[i];
    if (isBlank(line)) { i++; continue; }

    let m = RE_FENCE.exec(line);
    if (m && !(m[2][0] === '`' && m[3].includes('`'))) {
      const ind = m[1].length;
      const ch = m[2][0];
      const len = m[2].length;
      const info = m[3].trim().split(/\s+/)[0].toLowerCase();
      const body = [];
      i++;
      while (i < n) {
        const c = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(lines[i]);
        if (c && c[1][0] === ch && c[1].length >= len) { i++; break; }
        body.push(lines[i].replace(new RegExp(`^ {0,${ind}}`), ''));
        i++;
      }
      if (info === 'math') {
        out.append(displayMath(body.join('\n')));
      } else {
        const pre = el('pre', 'tx-code');
        pre.append(el('code', null, body.join('\n')));
        out.append(pre);
      }
      continue;
    }

    m = RE_HEADING.exec(line);
    if (m) {
      const level = m[1].length;
      const h = el(`h${Math.min(level + 2, 6)}`, `tx-h tx-h${level}`);
      inline(h, (m[2] || '').replace(/(?:^|[ \t]+)#+$/, ''), ctx);
      out.append(h);
      i++;
      continue;
    }

    if (RE_HR.test(line)) { out.append(el('hr', 'tx-hr')); i++; continue; }

    const dm = displayBlockAt(lines, i);
    if (dm) { out.append(displayMath(dm.tex)); i = dm.end; continue; }

    if (RE_QUOTE.test(line)) {
      const inner = [];
      while (i < n && !isBlank(lines[i])) {
        if (RE_QUOTE.test(lines[i])) inner.push(lines[i].replace(/^ {0,3}> ?/, ''));
        else if (!interrupts(lines, i) && inner.length) inner.push(lines[i]);
        else break;
        i++;
      }
      const bq = el('blockquote', 'tx-quote');
      parseBlocks(bq, inner, ctx);
      out.append(bq);
      continue;
    }

    const lm = marker(line);
    if (lm) { i = parseList(out, lines, i, lm, ctx); continue; }

    const tb = tableAt(lines, i);
    if (tb) { i = parseTable(out, lines, i, tb, ctx); continue; }

    if (indentOf(line) >= 4) {
      const body = [];
      while (i < n && (isBlank(lines[i]) || indentOf(lines[i]) >= 4)) { body.push(lines[i].slice(4)); i++; }
      while (body.length && isBlank(body[body.length - 1])) body.pop();
      const pre = el('pre', 'tx-code');
      pre.append(el('code', null, body.join('\n')));
      out.append(pre);
      continue;
    }

    // Paragraph
    const para = [line.replace(/^ +/, '')];
    i++;
    while (i < n && !interrupts(lines, i)) { para.push(lines[i].replace(/^ +/, '')); i++; }
    const p = el('p');
    inline(p, para.join('\n').replace(/\s+$/, ''), ctx);
    out.append(p);
  }
}

function displayMath(tex) {
  return mathNode(tex, true);
}

function parseList(out, lines, i, first, ctx) {
  const n = lines.length;
  const list = first.ordered ? el('ol', 'tx-list') : el('ul', 'tx-list');
  if (first.ordered && first.start !== 1) list.start = first.start;
  while (i < n) {
    const m = marker(lines[i]);
    if (!m || m.ordered !== first.ordered || m.key !== first.key) break;
    const cont = m.content;
    const item = [m.empty ? '' : lines[i].slice(cont)];
    i++;
    while (i < n) {
      const l = lines[i];
      if (isBlank(l)) {
        let k = i;
        while (k < n && isBlank(lines[k])) k++;
        if (k < n && indentOf(lines[k]) >= cont && !(item.every(isBlank) && m.empty)) {
          while (i < k) { item.push(''); i++; }
          continue;
        }
        break;
      }
      if (indentOf(l) >= cont) { item.push(l.slice(cont)); i++; continue; }
      const last = item.length ? item[item.length - 1] : '';
      if (!isBlank(last) && !interrupts(lines, i) && !marker(l)) { item.push(l.replace(/^ +/, '')); i++; continue; }
      break;
    }
    const li = el('li');
    parseBlocks(li, item, ctx);
    list.append(li);
    // blank lines between sibling items
    let k = i;
    while (k < n && isBlank(lines[k])) k++;
    if (k < n && k > i) {
      const nm = marker(lines[k]);
      if (nm && nm.ordered === first.ordered && nm.key === first.key) i = k;
      else break;
    }
  }
  out.append(list);
  return i;
}

function parseTable(out, lines, i, tb, ctx) {
  const cols = tb.head.length;
  const wrap = el('div', 'tx-table');
  const table = el('table');
  const thead = el('thead');
  const trh = el('tr');
  const cell = (tag, text, a) => {
    const c = el(tag);
    if (a) c.style.textAlign = a;
    inline(c, text.trim(), ctx);
    return c;
  };
  if (tb.head.some(Boolean)) {
    tb.head.forEach((t, k) => { const th = cell('th', t, tb.align[k]); th.scope = 'col'; trh.append(th); });
    thead.append(trh);
    table.append(thead);
  }
  const tbody = el('tbody');
  i += 2;
  while (i < lines.length && !isBlank(lines[i]) && lines[i].includes('|') && !RE_FENCE.test(lines[i]) && !RE_HEADING.test(lines[i])) {
    let cells = splitRow(lines[i]);
    // Cells beyond the header width are kept: an unescaped '|' inside the last cell is rejoined, not dropped.
    if (cells.length > cols) cells = [...cells.slice(0, cols - 1), cells.slice(cols - 1).join('|')];
    while (cells.length < cols) cells.push('');
    const tr = el('tr');
    cells.forEach((t, k) => tr.append(cell('td', t, tb.align[k])));
    tbody.append(tr);
    i++;
  }
  table.append(tbody);
  wrap.append(table);
  out.append(wrap);
  return i;
}

/* ───────────── inline parser ───────────── */

const isSpace = (c) => c === undefined || c === '' || /\s/.test(c);
const isPunct = (c) => c !== undefined && c !== '' && ASCII_PUNCT.includes(c);

function codeSpanAt(s, i) {
  let k = i;
  while (s[k] === '`') k++;
  const len = k - i;
  let j = k;
  while (j < s.length) {
    if (s[j] !== '`') { j++; continue; }
    let e = j;
    while (s[e] === '`') e++;
    if (e - j === len) {
      let body = s.slice(k, j).replace(/\n/g, ' ');
      if (body.length > 2 && body.startsWith(' ') && body.endsWith(' ') && /\S/.test(body)) body = body.slice(1, -1);
      return { body, end: e };
    }
    j = e;
  }
  return { body: null, end: k };
}

// Index just past a code span / math span / escape starting at s[i], or -1.
function skipAt(s, i) {
  const c = s[i];
  if (c === '\\' || c === '$') return mathSpanAt(s, i)?.end ?? (c === '\\' ? i + 2 : -1);
  if (c === '`') return codeSpanAt(s, i).end;
  return -1;
}

function findClose(s, from, delim) {
  const d = delim.length;
  for (let k = from; k < s.length;) {
    const sk = skipAt(s, k);
    if (sk >= 0) { k = sk; continue; }
    if (s.startsWith(delim, k)) {
      let e = k + d;
      if (d === 1 && s[e] === '*') { while (s[e] === '*') e++; k = e; continue; }
      const prev = s[k - 1];
      const next = s[e];
      if (k > from && !isSpace(prev) && (!isPunct(prev) || isSpace(next) || isPunct(next))) return k;
    }
    k++;
  }
  return -1;
}

function matchBracket(s, i) {
  let depth = 0;
  for (let k = i; k < s.length;) {
    const c = s[k];
    if (c === '[') { depth++; k++; continue; }
    if (c === ']') { depth--; if (depth === 0) return k; k++; continue; }
    const sk = skipAt(s, k);
    k = sk >= 0 ? sk : k + 1;
  }
  return -1;
}

function parseDest(s, i) {
  // s[i] === '(' ; returns { dest, end } (end just past ')') or null
  let k = i + 1;
  while (k < s.length && /[ \t\n]/.test(s[k])) k++;
  let dest = '';
  if (s[k] === '<') {
    const e = s.indexOf('>', k);
    if (e < 0 || s.slice(k, e).includes('\n')) return null;
    dest = s.slice(k + 1, e);
    k = e + 1;
  } else {
    let depth = 0;
    const st = k;
    while (k < s.length && !/\s/.test(s[k])) {
      if (s[k] === '\\') { k += 2; continue; }
      if (s[k] === '(') depth++;
      if (s[k] === ')') { if (depth === 0) break; depth--; }
      k++;
    }
    dest = s.slice(st, k);
  }
  while (k < s.length && /[ \t\n]/.test(s[k])) k++;
  if (s[k] === '"' || s[k] === "'") {
    const q = s[k];
    const e = s.indexOf(q, k + 1);
    if (e < 0) return null;
    k = e + 1;
    while (k < s.length && /[ \t\n]/.test(s[k])) k++;
  }
  return s[k] === ')' ? { dest, end: k + 1 } : null;
}

function unescapeDest(d) {
  return d.replace(/\\([!-/:-@[-`{-~])/g, '$1');
}

// Public https address for a link target, or null (anchors and non-https schemes are not linked).
function hrefFor(dest, base) {
  const d = unescapeDest(dest.trim());
  if (!d || d.startsWith('#')) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(d)) {
    const u = httpsUrl(d);
    return u ? u.href : null;
  }
  try {
    const parts = base.pathname.split('/'); // ['', owner, repo, ref, ...path]
    if (base.hostname === 'raw.githubusercontent.com' && parts.length >= 5) {
      const dir = parts.slice(4, -1).join('/');
      const u = new URL(d, `https://repo.invalid/${dir ? `${dir}/` : ''}`);
      const path = u.pathname.slice(1);
      const kind = path === '' || path.endsWith('/') ? 'tree' : 'blob';
      return `https://github.com/${parts[1]}/${parts[2]}/${kind}/${parts[3]}/${path}${u.search}${u.hash}`;
    }
    return httpsUrl(new URL(d, base).href)?.href ?? null;
  } catch { return null; }
}

function linkNode(href) {
  const a = el('a');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.referrerPolicy = 'no-referrer';
  return a;
}

function inline(parent, s, ctx) {
  let buf = '';
  const flush = () => { if (buf) { parent.append(txt(buf)); buf = ''; } };
  let i = 0;
  while (i < s.length) {
    const c = s[i];

    if (c === '$' || c === '\\') {
      const ms = mathSpanAt(s, i);
      if (ms) {
        flush();
        parent.append(mathNode(ms.tex, ms.display));
        i = ms.end;
        continue;
      }
      if (c === '$') { buf += c; i++; continue; }
      const nx = s[i + 1];
      if (nx === '\n') { flush(); parent.append(el('br')); i += 2; continue; }
      if (nx !== undefined && isPunct(nx)) { buf += nx; i += 2; continue; }
      buf += c; i++; continue;
    }

    if (c === '\n') {
      if (/ {2,}$/.test(buf)) { buf = buf.replace(/ +$/, ''); flush(); parent.append(el('br')); } else { buf = buf.replace(/ +$/, '') + '\n'; }
      i++;
      continue;
    }

    if (c === '`') {
      const r = codeSpanAt(s, i);
      if (r.body == null) { buf += s.slice(i, r.end); i = r.end; continue; }
      flush();
      parent.append(el('code', null, r.body));
      i = r.end;
      continue;
    }

    if (c === '<') {
      const m = /^<(https:\/\/[^\s<>]+)>/.exec(s.slice(i, i + 2048));
      if (m && httpsUrl(m[1])) {
        flush();
        const a = linkNode(httpsUrl(m[1]).href);
        a.textContent = m[1];
        parent.append(a);
        i += m[0].length;
        continue;
      }
      buf += c; i++; continue;
    }

    if (c === '[') {
      const close = matchBracket(s, i);
      if (close > 0 && s[close + 1] === '(') {
        const d = parseDest(s, close + 1);
        if (d) {
          flush();
          const href = hrefFor(d.dest, ctx.base);
          const holder = href ? linkNode(href) : parent;
          inline(holder, s.slice(i + 1, close), ctx);
          if (href) parent.append(holder);
          i = d.end;
          continue;
        }
      }
      buf += c; i++; continue;
    }

    if (c === '*') {
      const dbl = s[i + 1] === '*';
      const delim = dbl ? '**' : '*';
      const after = s[i + delim.length];
      const before = s[i - 1];
      const leftFlank = !isSpace(after) && (!isPunct(after) || isSpace(before) || isPunct(before));
      if (leftFlank) {
        const j = findClose(s, i + delim.length, delim);
        if (j > 0) {
          flush();
          const e = el(dbl ? 'strong' : 'em');
          inline(e, s.slice(i + delim.length, j), ctx);
          parent.append(e);
          i = j + delim.length;
          continue;
        }
      }
      buf += delim; i += delim.length; continue;
    }

    if (c === 'h' && s.startsWith('https://', i) && !/[A-Za-z0-9]/.test(s[i - 1] || '')) {
      let e = i;
      while (e < s.length && !/[\s<]/.test(s[e])) e++;
      let url = s.slice(i, e);
      for (;;) {
        const t = url.replace(/[?!.,:;*_~'"]+$/, '');
        if (t.endsWith(')') && (t.match(/\)/g) || []).length > (t.match(/\(/g) || []).length) { url = t.slice(0, -1); continue; }
        url = t;
        break;
      }
      const u = url.length > 8 ? httpsUrl(url) : null;
      if (u) {
        flush();
        const a = linkNode(u.href);
        a.textContent = url;
        parent.append(a);
        i += url.length;
        continue;
      }
    }

    buf += c;
    i++;
  }
  flush();
}

/* ───────────── record ───────────── */

const A_LABELS = ['a₁', 'a₂', 'a₃', 'a₄', 'a₆'];
const COORD_LABELS = ['x', 'y', 'z'];

const isPrimitive = (v) => v === null || typeof v !== 'object';

function primitiveText(v) {
  if (v === null || v === undefined) return 'none';
  return String(v).replace(/\r\n?/g, '\n');
}

function primitiveNode(v) {
  const t = primitiveText(v);
  return t.includes('\n') ? el('pre', 'tx-code tx-field', t) : el('span', 'tx-value', t);
}

function valueNode(v, key) {
  if (isPrimitive(v)) return primitiveNode(v);
  if (Array.isArray(v)) {
    if (!v.length) return el('span', 'tx-value', 'none');
    if (key === 'ainvs' && v.length === 5 && v.every(isPrimitive)) {
      const dl = el('dl', 'tx-rec tx-ainvs');
      v.forEach((x, k) => { dl.append(el('dt', null, A_LABELS[k]), wrapDd(primitiveNode(x))); });
      return dl;
    }
    if (v.every(isPrimitive)) return el('span', 'tx-value', v.map(primitiveText).join(', '));
    const ol = el('ol', 'tx-points');
    v.forEach((x, k) => {
      const li = el('li');
      const idx = el('span', 'tx-idx', String(k + 1));
      idx.setAttribute('aria-hidden', 'true');
      li.append(idx);
      const body = el('div', 'tx-coords');
      if (Array.isArray(x) && x.every(isPrimitive)) {
        x.forEach((c, q) => {
          const row = el('div', 'tx-coord');
          row.append(el('span', 'tx-k', x.length <= 3 ? COORD_LABELS[q] : String(q + 1)), primitiveNode(c));
          body.append(row);
        });
      } else {
        body.append(valueNode(x));
      }
      li.append(body);
      ol.append(li);
    });
    return ol;
  }
  return recordList(v);
}

const wrapDd = (node) => { const dd = el('dd'); dd.append(node); return dd; };

function recordList(obj) {
  const dl = el('dl', 'tx-rec');
  for (const key of Object.keys(obj)) {
    const v = obj[key];
    const dt = el('dt', null, key.replace(/_/g, ' '));
    if (Array.isArray(v) && v.length && !v.every(isPrimitive)) dt.append(el('span', 'tx-count', ` · ${v.length}`));
    dl.append(dt, wrapDd(valueNode(v, key)));
  }
  return dl;
}

function buildRecord(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) throw new Error('The record is missing.');
  const root = el('div', 'tx tx-record');
  root.append(recordList(record));
  return root;
}
