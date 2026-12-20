// The orchestra and the full player never run together. The first gesture
// opens the instrument; an explicit mute survives subsequent gestures.
function createSkySound(studies, button, redraw) {
  const AC = window.AudioContext;
  const label = button.querySelector('span');
  const icon = button.querySelector('path');
  let audio, output, score, suspendTimer, playing = false, muted = false;
  let first = 0, focus = -1;
  button.hidden = !AC;

  function showState() {
    const on = playing && audio?.state === 'running';
    const text = on ? 'Mute orchestra' : 'Play orchestra';
    label.textContent = text;
    icon.setAttribute('d', on ? 'M3 2H5V12H3Z M9 2H11V12H9Z' : 'M2 1L12 7 2 13Z');
    button.setAttribute('aria-pressed', String(!!on));
    redraw();
  }
  function play() {
    if (!AC || muted || document.hidden) return;
    clearTimeout(suspendTimer);
    if (!audio) {
      audio = new AC();
      output = audio.createGain();
      output.gain.value = 0;
      output.connect(audio.destination);
      score = createUniverseOrchestra(audio, output, studies, P.composer);
      audio.onstatechange = showState;
    }
    if (playing && audio.state === 'running') return;
    playing = true;
    if (audio.state !== 'running') {
      const owner = audio;
      audio.resume().catch(err => {
        if (owner !== audio) return;
        playing = false;
        showState();
        if (err.name !== 'NotAllowedError') throw err;
      });
    }
    const now = audio.currentTime;
    output.gain.cancelScheduledValues(now);
    output.gain.setTargetAtTime(.94, now, .012);
    if (focus >= 0) score.focus(focus);
    showState();
  }
  function pause(close) {
    playing = false;
    clearTimeout(suspendTimer);
    if (!audio) return;
    const owner = audio, ensemble = score, bus = output;
    const now = owner.currentTime;
    ensemble.focus(-1);
    bus.gain.cancelScheduledValues(now);
    bus.gain.setTargetAtTime(0, now, .008);
    bus.gain.setValueAtTime(0, now + .044);
    if (close) {
      audio.onstatechange = null;
      audio = output = score = null;
      first = 0;
      setTimeout(() => { ensemble.stop(); bus.disconnect(); owner.close(); }, 55);
    } else {
      suspendTimer = setTimeout(() => { if (!playing && owner === audio) owner.suspend(); }, 55);
    }
    showState();
  }
  button.addEventListener('click', () => {
    muted = !!(playing && audio.state === 'running');
    if (muted) pause(false);
    else play();
  });

  // Audio events are scheduled ahead of the display and can arrive out of
  // chronological order. Retain the live part of the bounded pulse buffer.
  function pulse(frame) {
    if (!playing || audio.state !== 'running') return false;
    const q = score.tick();
    if (!frame.motion) { first = q.write; return true; }
    frame.active = q.active;
    const now = audio.currentTime - (audio.outputLatency || 0);
    first = Math.max(first, q.write - q.capacity);
    for (let k = first; k < q.write; k++) {
      const slot = k % q.capacity;
      const t = (now - q.time[slot]) / q.duration[slot];
      if (t >= 1 && k === first) first++;
      if (t < 0 || t >= 1) continue;
      const i = q.index[slot];
      frame.energy[i] = Math.max(frame.energy[i], q.strength[slot] * (1 - t) ** 2);
    }
    return true;
  }
  return {
    play, pulse,
    pause() { pause(false); },
    close() { focus = -1; pause(true); },
    focus(i) { focus = i; if (playing) score.focus(i); },
    pluck(turn) { play(); if (playing) score.pluck(turn); },
    slur(a, b) { if (playing && audio.state === 'running') score.slur(a, b); },
    get playing() { return playing; },
    get muted() { return muted; },
    set muted(value) { muted = value; }
  };
}

function createUniverse() {
  const map = document.getElementById('skyMap');
  const core = document.getElementById('skyCore');
  const context = map.getContext('2d', { alpha:false });
  const motion = document.getElementById('skyMotion');
  const sound = document.getElementById('skySound');
  const index = document.getElementById('skyIndex');
  const count = document.getElementById('skyCount');
  const title = document.getElementById('skyTitle');
  const open = document.getElementById('skyOpen');
  const read = document.getElementById('skyRead');
  const date = document.getElementById('skyDate');
  const formula = document.getElementById('skyFormula');
  const domain = document.getElementById('skyDomain');
  const prev = document.getElementById('skyPrev');
  const next = document.getElementById('skyNext');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const number = i => String(i + 1).padStart(2, '0');
  const size = V2.length;

  // Within each field, connect consecutive entries in the catalogue. An
  // edge is chronological subject affinity, never an inference or citation.
  const studies = V2.map((s, i) => ({
    index:i, id:s.id, title:s.title, date:s.date, formula:s.formula,
    group:s.domain, subject:s.domain.replaceAll('_',' '), links:[],
    accent:s.accent, family:s.family, ints:s.ints || P.composer.SEEDS[s.id].ints
  }));
  const tail = new Map();
  for (const s of studies) {
    const last = tail.get(s.group);
    if (last) { s.links.push(last.index); last.links.push(s.index); }
    tail.set(s.group, s);
    index.add(new Option(`${number(s.index)} · ${s.title} · ${s.date}`, s.id));
  }
  const frame = { time:0, beat:0, motion:!reduced.matches, light:isLight(), focus:-1, active:0,
    keyboard:false, energy:new Float32Array(size), rotation:null, pluck:null };
  const field = createConstellation(studies);
  const nucleus = createMathNucleus();
  const g = { width:0, height:0, dpr:0 };
  const music = createSkySound(studies, sound, redraw);
  const turn = createUniverseTurn(core, frame, g, nucleus.centers, strike);
  let selected = -1, audition = -1, chord = 0, gesture = null, lastEdge = -Infinity;
  let visible = false, away = false, resumeMusic = false, dirty = true;
  let raf = 0, previous = 0, painted = 0;

  function select(i) {
    if (i === selected) return;
    const s = studies[i];
    selected = index.selectedIndex = i;
    count.textContent = number(i) + ' / ' + size + ' ⌄';
    open.href = '#' + s.id;
    open.setAttribute('aria-label', 'Open plate ' + number(i) + ': ' + s.title);
    read.href = '#' + s.id + '/read';
    read.setAttribute('aria-label', 'Read the research for ' + s.title);
    title.textContent = s.title;
    date.textContent = s.date;
    formula.textContent = s.formula;
    domain.textContent = s.subject[0].toUpperCase() + s.subject.slice(1);
    map.setAttribute('aria-valuenow', i + 1);
    map.setAttribute('aria-valuetext', `${number(i)} of ${size}, ${s.title}, ${s.subject}, ${s.date}, ${s.formula}`);
  }
  function listen(i) {
    if (i === audition) return;
    audition = i;
    music.focus(i);
    if (i >= 0) {
      if (!frame.motion) { frame.energy.fill(0); frame.active = i; frame.pluck = null; }
      frame.focus = i;
      frame.energy[i] = 1;
      select(i);
    }
    redraw();
  }
  function choose(i) {
    listen((i + size) % size);
  }
  prev.addEventListener('click', () => choose(selected - 1));
  next.addEventListener('click', () => choose(selected + 1));
  index.addEventListener('change', () => choose(index.selectedIndex));
  function strike(x,y) {
    listen(-1);
    frame.pluck = { x, y, start:frame.time, turn:chord++, gap:.075 };
    music.pluck(frame.pluck.turn);
    redraw();
  }

  function measure() {
    const w = map.clientWidth, h = map.clientHeight;
    if (!visible || !w || !h) return;
    // Resolve subpixel threads on 1× screens too, but cap the backing store
    // on large monitors instead of multiplying an entire UHD surface by four.
    const dpr = Math.min(Math.max(2, devicePixelRatio), 3, Math.sqrt(12582912 / (w * h)));
    if (w === g.width && h === g.height && g.dpr === dpr) return;
    cancel(); turn.clear();
    g.width = w; g.height = h; g.dpr = dpr;
    map.width = Math.round(w * dpr); map.height = Math.round(h * dpr);
    context.setTransform(map.width / w, 0, 0, map.height / h, 0, 0);
    field.resize(g, context);
    nucleus.resize(g);
    core.style.left = g.cx + 'px'; core.style.top = g.cy + 'px';
    core.style.width = 3.2*g.r + 'px'; core.style.height = 2.36*g.r + 'px';
    redraw();
  }
  new ResizeObserver(measure).observe(map);
  window.addEventListener('resize', measure);
  function schedule() {
    if (!raf && visible && !document.hidden && !away) raf = requestAnimationFrame(draw);
  }
  function redraw() { dirty = true; schedule(); }
  function draw(ms) {
    raf = 0;
    const dt = previous ? Math.min(.12, (ms - previous) / 1000) : 0;
    previous = ms;
    if (frame.motion) {
      frame.time += dt;
      turn.advance(dt);
      if (frame.pluck && frame.time - frame.pluck.start > 1.5) frame.pluck = null;
      const decay = Math.exp(-dt * 5);
      for (let i = 0; i < size; i++) frame.energy[i] *= decay;
    }
    const sounding = music.pulse(frame);
    if (!sounding && frame.motion) frame.active = Math.floor(frame.time / 4) % size;
    if (dirty || (frame.motion && (ms - painted >= 31 || turn.active))) {
      painted = ms; dirty = false;
      let beat = 0;
      for (let i = 0; i < size; i++) beat = Math.max(beat, frame.energy[i]);
      frame.beat = beat;
      frame.light = isLight();
      field.draw(context, frame);
      nucleus.draw(context, frame);
    }
    if (frame.motion || sounding) schedule();
  }
  function setMotion(on) {
    motion.textContent = on ? 'Motion on' : 'Motion off';
    motion.setAttribute('aria-pressed', String(on));
    turn.clear();
    frame.motion = on;
    frame.pluck = null;
    frame.energy.fill(0);
    frame.active = selected < 0 ? 0 : selected;
    previous = 0;
    redraw();
  }
  motion.addEventListener('click', () => setMotion(!frame.motion));
  reduced.addEventListener('change', () => setMotion(!reduced.matches));
  setMotion(!reduced.matches);

  function stopDrawing() {
    cancelAnimationFrame(raf);
    raf = previous = 0;
    frame.energy.fill(0);
    frame.pluck = null;
    turn.clear(); cancel();
    listen(-1);
  }
  function background() {
    if (!visible) return;
    if (away || document.hidden) {
      if (music.playing) { resumeMusic = true; music.pause(); }
      stopDrawing();
    } else {
      if (resumeMusic) music.play();
      resumeMusic = false;
      redraw();
    }
  }
  document.addEventListener('visibilitychange', background);
  window.addEventListener('pagehide', () => { away = true; background(); });
  window.addEventListener('pageshow', () => { away = false; background(); });

  // Capture one continuous rake. A sweep can end on a node, or even return
  // to its starting point, without ever becoming a tap.
  function cancel() {
    if (!gesture) return;
    const id = gesture.id;
    gesture = null;
    if (map.hasPointerCapture(id)) map.releasePointerCapture(id);
    listen(-1);
  }
  function edge(a,b) {
    const now = performance.now();
    if (now - lastEdge < 100) return;
    lastEdge = now;
    const u = field.nodes[a], v = field.nodes[b];
    if ((v.x-u.x)*gesture.dx + (v.y-u.y)*gesture.dy < 0) [a,b] = [b,a];
    music.slur(a,b);
    if (frame.motion) {
      frame.energy[a] = .74;
      frame.energy[b] = .42;
    }
  }
  function move(x,y) {
    const p = gesture, i = field.pick(x,y,audition);
    if (!p.drag && (Math.hypot(p.x0-x,p.y0-y) >= 8 || (i >= 0 && i !== p.down))) {
      p.drag = true;
      music.play();
    }
    if (!p.drag) return;
    p.dx = x-p.x; p.dy = y-p.y;
    field.cross(p.x,p.y,x,y,listen,edge);
    p.x = x; p.y = y;
    listen(i);
  }
  map.addEventListener('pointerdown', e => {
    if (!e.isPrimary) { cancel(); return; }
    if (gesture || e.button !== 0) return;
    const box = map.getBoundingClientRect();
    const x = e.clientX-box.left, y = e.clientY-box.top;
    const down = field.pick(x,y);
    map.setPointerCapture(e.pointerId);
    frame.keyboard = false;
    gesture = { id:e.pointerId, down, drag:false, box, x0:x, y0:y, x, y };
    listen(down);
    redraw();
  });
  map.addEventListener('pointermove', e => {
    if (!e.isPrimary) return;
    if (gesture) {
      if (gesture.id !== e.pointerId) return;
      const samples = e.getCoalescedEvents?.();
      if (samples?.length) {
        for (const sample of samples) move(sample.clientX-gesture.box.left, sample.clientY-gesture.box.top);
      } else move(e.clientX-gesture.box.left, e.clientY-gesture.box.top);
      return;
    }
    if (e.pointerType === 'touch') return;
    const i = field.pick(e.offsetX, e.offsetY, audition);
    frame.keyboard = false;
    if (i !== audition) {
      map.style.cursor = i >= 0 ? 'pointer' : '';
      listen(i);
    }
  });
  map.addEventListener('pointerup', e => {
    const p = gesture;
    if (!p || e.pointerId !== p.id) return;
    const x = e.clientX - p.box.left, y = e.clientY - p.box.top;
    move(x,y);
    const enter = !p.drag && p.down >= 0 && field.pick(x,y) === p.down;
    cancel();
    if (enter) location.hash = studies[p.down].id;
    else music.play();
  });
  for (const event of ['lostpointercapture','pointercancel']) {
    map.addEventListener(event, e => { if (e.pointerId === gesture?.id) cancel(); });
  }
  map.addEventListener('pointerleave', () => { if (!gesture) listen(-1); });
  map.addEventListener('contextmenu', e => e.preventDefault());
  core.addEventListener('pointerup', () => music.play());
  map.addEventListener('focus', () => {
    frame.keyboard = map.matches(':focus-visible');
    if (frame.keyboard) listen(selected);
    redraw();
  });
  map.addEventListener('blur', () => { frame.keyboard = false; listen(-1); redraw(); });
  window.addEventListener('keydown', e => {
    if (!visible || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.target === index || e.target === core) return;
    const inMap = e.target === map || e.target === document.body;
    if (e.key === 'Enter' && inMap) open.click();
    else if (e.key.toLowerCase() === 'n') read.click();
    else if (e.key.toLowerCase() === 's' || (e.key === ' ' && inMap)) { if (!e.repeat) sound.click(); }
    else if (e.key.startsWith('Arrow') || (inMap && (e.key === 'Home' || e.key === 'End'))) {
      map.focus({ preventScroll:true });
      frame.keyboard = true;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') choose(selected + (e.key === 'ArrowRight' ? 1 : -1));
      else if (e.key === 'Home' || e.key === 'End') choose(e.key === 'Home' ? 0 : size-1);
      else {
        const down = e.key === 'ArrowDown';
        const neighbor = studies[selected].links.find(i => down ? i > selected : i < selected);
        if (neighbor !== undefined) choose(neighbor);
      }
    } else return;
    e.preventDefault();
  });

  return {
    show(plateIndex, muted) {
      visible = true;
      music.muted = muted;
      document.title = 'What AI Math Looks Like';
      select(plateIndex ?? 0);
      frame.focus = plateIndex ?? -1;
      measure();
      if (plateIndex !== undefined) map.focus({preventScroll:true});
      redraw();
    },
    hide() {
      visible = resumeMusic = false;
      stopDrawing();
      music.close();
      // Do not keep a high-density surface alive behind a full WebGL plate.
      map.width = map.height = g.width = 0;
      return music.muted;
    },
    redraw
  };
}
