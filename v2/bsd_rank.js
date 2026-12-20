// A Taylor model at x = 0, not an expansion obtained from an elliptic curve.
// Three one-second coefficient slots precede the first bowed chord.
const BSD_RANK_TURN = 12;
function bsdRankAt(seconds, held = false) {
  const time = Math.max(0, seconds), turn = Math.floor(time / BSD_RANK_TURN);
  const t = time - BSD_RANK_TURN * turn, phase = t / BSD_RANK_TURN;
  const a = held ? 2 : 1, order = 3, slot = Math.min(order, Math.floor(t));
  const revealed = slot === order;
  return {
    time, turn, phase, step: Math.round(4 * t), held, solo: held,
    t, bar: Math.floor(t / 3), order, a, slot, revealed,
    level: revealed ? a : 0, voices: revealed ? 3 : 0
  };
}

function makeBsdRankStudy(id) {
  const rec = V2_BY_ID.get(id), { accent, family, label } = rec;
  const pl = bindTimedStudy(id, bsdRankAt, bsdRankScore), { sample } = pl.instrument;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const view = {
    center: [0, 0, 0], rotMat: new Float32Array([1,0,0, 0,-1,0, 0,0,1]),
    scale: 1, cxNdc: -1, cyNdc: 1, lineWidth: 1
  };
  const camera = { view, pitch: 0, roll: 0, lens: 0,
    get energy() { return sample().level / 2; }
  };
  const film = makeFilm(camera, rec.duration, 3, 9, titles, [], 0, 0, .17, 3.6,
    [[1, 1], [2, 1], [3, 3], [6, 2.5], [9, 3], [10.5, 1.5]],
    t => { camera.lens = t < 3 ? 0 : .12 * bank(t, 6, 3); });

  const dyes = [P.COLORS.pink, P.COLORS.mint, P.COLORS.sky];
  const names = ['a₀', 'a₁', 'a₂', 'a₃'];
  const spectrum = { accent, c: new Float64Array(11), s: new Float64Array(11), voices: [
    { name: 'I',   hz: F0 * 3, pan: -.55, c: 0, s: 0 },
    { name: 'II',  hz: F0 * 2, pan: 0,    c: 0, s: 0 },
    { name: 'III', hz: F0,     pan: .55,  c: 0, s: 0 }
  ] };

  // A common attack, then a different bow takes the lead in each bar.
  // The floor uses these three partials only when the live tap is silent/off.
  function pressure(s, i) {
    if (!s.revealed) return 0;
    const age = s.t - 3 * s.bar;
    const lead = (s.turn + s.bar - 1) % 3;
    const accent = s.bar === 1 || i === lead ? 1 : .36;
    return .46 + .39 * accent * Math.exp(-2.6 * age)
      + .15 * bank(age, .75 * (1 + (i - lead + 3) % 3), .65);
  }
  function getSpectrum() {
    const s = sample();
    for (let i = 0; i < 3; i++) spectrum.voices[i].s = .18 * s.a * pressure(s, i);
    return spectrum;
  }

  // Work in CSS pixels so the engraving and its coefficient scale share
  // exactly the same registration, including on a tall fullscreen stage.
  let width, height, full, left, right, span, mid, depth, seam, unit, row;
  let lines, cuts, strands, steps, sin, cos, arch, dose;
  const slots = new Float64Array(3), tips = new Float64Array(3);
  function compose() {
    const w = G.cssW, h = G.cssH, fullscreen = isFullscreen();
    if (w === width && h === height && full === fullscreen) return;
    width = w; height = h; full = fullscreen;
    const small = w <= 640;
    left = small ? 18 : Math.max(32, .052 * w);
    right = w - left;
    span = right - left;
    const top = full ? 68 : 42, bottom = P.WALL_Y * h - 56;
    depth = Math.max(1, Math.min(1.04 * span, bottom - top - 16));
    mid = (top + bottom - 16) / 2;
    row = mid + depth / 2 + 14;
    seam = left + .466 * span;
    unit = .142 * depth;
    for (let i = 0; i < 3; i++) slots[i] = left + (.073 + .143 * i) * span;
    view.scale = 2 / Math.min(w, h);
    view.lineWidth = small ? .84 : Math.min(1.1, .84 + .00016 * w);

    const n = small ? 64 : w > 1600 ? 144 : 96;
    if (n === steps) return;
    steps = n;
    cuts = small ? 9 : w > 1600 ? 23 : 15;
    strands = 2 * cuts + 1;
    sin = new Float64Array(n + 1);
    cos = new Float64Array(n + 1);
    arch = new Float64Array(n + 1);
    for (let j = 0; j <= n; j++) {
      sin[j] = Math.sin(TAU * j / n);
      cos[j] = Math.cos(TAU * j / n);
      arch[j] = Math.sin(PI * j / n);
    }
    sin[n] = arch[n] = 0;
    lines = new LineBuf(2 * (3 * (cuts + strands) * n + 3));
  }

  // Each rest is hollow. A single exposure travels around its rim, then
  // stays engraved there. No spoke or sound occupies the zero at its centre.
  function eye(s, i, clock) {
    const active = s.slot === i, past = s.slot > i;
    const u = active && !P.REDUCED_MOTION ? s.t - i : 0;
    const angle = TAU * u, hx = Math.cos(angle), hy = Math.sin(angle);
    const roll = .74 * clock + 1.23 * i;
    const ax = Math.cos(roll), ay = Math.sin(roll);
    const rx = .052 * span, ry = (.266 + .059 * i) * depth;
    const cx = slots[i], tilt = .18 * Math.sin(.58 * clock + i * 1.8);
    const inkLevel = active ? 1.18 : past ? .73 : .42;
    for (let k = 0; k < cuts; k++) {
      const v = 2 * k / (cuts - 1) - 1;
      const rim = k === 0 || k === cuts - 1;
      const dye = active && rim ? P.COLORS.ice : P.COLORS.sky;
      const weight = dose * inkLevel * (rim ? 1.35 : .65);
      let x, y;
      for (let j = 0; j <= steps; j++) {
        const a = cos[j], b = sin[j], twist = (a*a - b*b) * ax + 2*a*b * ay;
        const nx = cx + rx * (a * (.93 + .23 * v * twist) + b * tilt);
        const ny = mid + ry * (b * (.97 + .16 * v) + .093 * v * a * twist);
        if (j) {
          const glint = active ? Math.max(0, 1 - 11 * (1 - a * hx - b * hy)) : 0;
          lines.seg(x, y, 0, nx, ny, 0, dye, weight * (.83 + .22 * twist + 1.7 * glint * glint));
        }
        x = nx; y = ny;
      }
    }
  }

  // One pin, three fixed destinations. The central fold travels out in
  // the second bar, back in the third, then opens into a sustained fan.
  // Width and exposure respond to pressure; neither moves the entrance.
  function bow(s, i, clock, peak) {
    const dir = i - 1, age = s.t - 3, still = P.REDUCED_MOTION;
    const open = still ? 1 : .22 + .78 * sm(age / .84);
    const exchange = still ? 0 : bank(age, 4.5, 1.5);
    const settle = still ? 1 : sm((age - 6) / 1.5);
    const pressureNow = still ? .7 : pressure(s, i);
    const level = dose * (s.held ? 1.22 : 1) * (.7 + .39 * pressureNow + .23 * peak);
    const spread = (s.held ? .122 : .083) * (1 + .13 * peak);
    const phase = 2.1 * i + .68 * clock, rate = 1.46 + .24 * i;
    const barAge = s.t - 3 * s.bar;
    const progress = still ? .58 : sm(barAge / 2.84);
    const front = s.bar === 2 && !still ? 1 - progress : progress;
    const reach = right - seam;
    tips[i] = mid + dir * .29 * depth;
    // Evaluate the travelling spine only once per station. The thread
    // fan shears through it, turning edge-on twice along its length.
    for (let j = 0; j <= steps; j++) {
      const u = j / steps, r = arch[j], pulse = bank(u, front, .138);
      const wave = Math.sin(TAU * u - rate * clock + 1.71 * i);
      const lilt = .035 * wave + .024 * Math.cos(phase + 3 * PI * u);
      const curl = .176 + .037 * settle - .316 * exchange;
      const lift = dir * (.29 * u + curl * r)
        + r * (lilt + (i === 1 ? .085 * Math.sin(1.34 * clock + 4 * u) : 0));
      const ripple = .012 * r * pressureNow * Math.sin(5 * TAU * u - 6.1 * clock + i);
      const center = mid + depth * (open * lift + ripple);
      const twist = phase + TAU * u * (.93 + .13 * i) + .46 * wave;
      const across = Math.cos(twist), along = Math.sin(twist);
      const radius = spread * depth * r * open * (.82 + .18 * wave);
      const drift = .048 * reach * r * along * open;
      const shimmer = .58 + .28 * pressureNow + pulse * (1.32 + .84 * peak);
      for (let k = 0; k < strands; k++) {
        const v = (k - cuts) / cuts;
        const x = seam + u * reach + drift * v;
        const y = center + radius * v * (across + .26 * v * along);
        if (j) {
          const edge = k === 0 || k === strands - 1;
          const alpha = level * shimmer * (edge ? 1.32 : k === cuts ? 1.12 : .61)
            * (.59 + .41 * r) * (.88 + .12 * v * along);
          lines.seg(prevX[k], prevY[k], 0, x, y, 0, dyes[i], alpha);
        }
        prevX[k] = x; prevY[k] = y;
      }
    }
  }
  const prevX = new Float64Array(47), prevY = new Float64Array(47);

  function renderGL(PP) {
    compose();
    const s = sample();
    const clock = P.REDUCED_MOTION ? 0 : s.t + (s.turn % 9) * TAU / 9;
    dose = (G.light ? .66 : 1) * (width <= 640 ? .84 : 1);
    lines.clear();
    for (let i = 0; i < 3; i++) eye(s, i, clock);
    if (s.revealed) {
      // The host samples the analyser before this pass. Keep silent,
      // reduced-motion and offline drawings independent of stale audio.
      const peak = !P.REDUCED_MOTION && lastScope.live ? Math.min(1, 3 * lastScope.outPeak) : 0;
      for (let i = 0; i < 3; i++) bow(s, i, clock, peak);
    }
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
  }

  let readout, lastStep, lastSlot, lastHeld;
  function getReadout() {
    const s = sample();
    if (lastStep === s.step && lastSlot === s.slot && lastHeld === s.held) return readout;
    lastStep = s.step; lastSlot = s.slot; lastHeld = s.held;
    const head = s.held ? 'Model · p(x) = 2x³' : 'Model · p(x) = x³';
    const prod = 'ord₀ p = 3';
    const tapePre = names[s.slot] + ' = ', tapeCur = String(s.level);
    const tapePost = s.revealed ? ' · 3 voices' : ' · rest';
    readout = { head, prod, tapePre, tapeCur, tapePost,
      coordName: s.held ? 'Release for a = 1' : 'Hold for a = 2',
      ariaLabel: `${rec.title}. Step ${s.step}. Taylor model of order three. ` +
        `Coefficient ${s.slot} is ${s.level}. ${s.voices} voices. Leading coefficient ${s.a}.` };
    return readout;
  }

  function drawOverlayExtra(d) {
    const s = sample(), text = getReadout();
    if (full) d.caption(text.head, text.prod, ink);
    else {
      d.label(text.head, d.left, 26, ink);
      d.label(text.prod, d.right, 26, ink, 1, true);
    }
    const compact = span < 320;
    for (let i = 0; i < 3; i++) {
      const x = slots[i], active = s.slot === i;
      d.label(names[i], x - 6.6, row, active ? ink : muted);
      if (i <= s.slot) d.label('0', x - 3.3, mid, active ? ink : muted);
      if (active) d.line(x - 7, row + 8, x + 7, row + 8, sky, 1);
    }
    d.label('a₃', seam - 6.6, row, s.revealed ? ink : muted);
    if (!s.revealed) {
      d.line(seam, mid, right, mid, muted, .37);
      d.label('silence', d.right, row, muted, 1, true);
      return;
    }
    // The ruler is linear: H doubles this length, not the slot index.
    const y = mid - unit * s.a;
    d.line(seam, mid, seam, mid - 2 * unit, muted, .54);
    d.line(seam, mid, seam, y, ink, 1);
    for (let k = 0; k < 3; k++) {
      const at = mid - k * unit;
      d.line(seam - 5, at, seam + 2, at, k === s.a ? ink : muted, .95);
      if (!compact && unit >= 16) d.label(String(k), seam - 8, at, k === s.a ? ink : muted, 1, true);
    }
    d.mark(seam, y);
    for (let i = 0; i < 3; i++) d.mark(right, tips[i]);
    d.label(`a₃ = ${s.a} · 3 voices`, d.right, row, ink, 1, true);
  }

  return Object.assign(pl, {
    startRight: true, // The three empty coefficient slots must be visible before the first note.
    film, step: film.step, init: compose, renderGL, drawOverlayExtra, getSpectrum, getReadout,
    getNotesHTML() {
      return '<h3>Two counts</h3><p>The preprint claims that the order of vanishing of L(E,s) at s = 1 ' +
        'equals the rank of E(ℚ), the number of independent generators after removing torsion. ' +
        'This drawing illustrates the proposed equality. It neither computes a curve’s rank nor proves the claim.</p>' +
        '<h3>Reading the score</h3><p>Take the Taylor model p(x) = ax³ at x = 0. The first three coefficients ' +
        'a₀, a₁ and a₂ vanish. Each empty loop gets one second. At three seconds the first nonzero coefficient ' +
        'a₃ appears and all three voices enter together. The number of voices is chosen for the illustration.</p>' +
        '<h3>Order and magnitude</h3><p>Hold the drawing or H to change a from 1 to 2. The vertical mark doubles ' +
        'in height and the chord grows louder. Its entrance stays at the same place: the first nonzero power ' +
        'is still three. Release to compare. The later bars pass the emphasis between the voices.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = getReadout();
      return { id, family, accent, label, param: s.step, u: s.phase, formula: text.head,
        detail: text.prod, value: s.level, lines: lines.n / 2,
        metrics: { ...s, span, depth, cuts, strands, markHeight: unit * s.level }, ...film.metrics() };
    }
  });
}
