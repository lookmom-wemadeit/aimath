// Mirrored test coordinates on a real ruler, not zeros of an L-function.
// The reflection s -> m + 1 - s fixes the real part c = (m + 1)/2, so
// c - d and c + d have sum m + 1 for every d.
const ELLIPTIC_RH_TURN = 12, ELLIPTIC_RH_SPREAD = .38;
function ellipticRhAt(seconds, held = false) {
  const time = Math.max(0, seconds), turn = Math.floor(time / ELLIPTIC_RH_TURN);
  const t = time - ELLIPTIC_RH_TURN * turn, phase = t / ELLIPTIC_RH_TURN;
  const bar = Math.floor(t / 3), m = bar + 1, c = (m + 1) / 2;
  const d = held ? ELLIPTIC_RH_SPREAD * Math.sin(Math.PI * (t - 3 * bar) / 3) ** 2 : 0;
  return {
    time, turn, phase, step: Math.round(4 * t), held, solo: held, t, bar,
    m, c, d, left: c - d, right: c + d, sum: (c - d) + (c + d)
  };
}

function makeEllipticRhStudy(id) {
  const rec = V2_BY_ID.get(id), { accent, family, label } = rec;
  const pl = bindTimedStudy(id, ellipticRhAt, ellipticRhScore), { sample } = pl.instrument;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const view = {
    center: [0, 0, 0], rotMat: new Float32Array([1,0,0, 0,-1,0, 0,0,1]),
    scale: 1, cxNdc: -1, cyNdc: 1, lineWidth: 1
  };
  const camera = { view, pitch: 0, roll: 0, lens: 0,
    get energy() { return Math.exp(-3 * (sample().t % BEAT)); }
  };
  const film = makeFilm(camera, rec.duration, 3, 9, titles, [], 0, 0, .17, 3.6,
    [[1.5, 3], [4.5, 3], [7.5, 3], [10.5, 3]], () => {});

  // The four centres are partials 2, 3, 4, 5. The pair uses the same scale:
  // frequency proportional to the real part, both notes on the centre at d = 0.
  const C = P.COLORS, names = ['1', '3/2', '2', '5/2'];
  const spectrum = { accent, c: new Float64Array(11), s: new Float64Array(11), voices: [
    ...names.map((name, i) => ({ name, hz: F0 * (i + 2), pan: 0, c: 0, s: 0 })),
    { name: 'c − d', hz: 2 * F0, pan: -.45, c: 0, s: .09 },
    { name: 'c + d', hz: 2 * F0, pan: .45, c: 0, s: .09 }
  ] };
  function getSpectrum() {
    const s = sample(), d = spread(s), { voices } = spectrum;
    const fresh = Math.exp(-1.6 * (s.t - 3 * s.bar));
    for (let i = 0; i < 4; i++) voices[i].s = i === s.bar ? .04 + .03 * fresh : .012;
    voices[4].hz = 2 * F0 * (s.c - d);
    voices[5].hz = 2 * F0 * (s.c + d);
    return spectrum;
  }

  // With reduced motion the pair moves only on the quarter-second steps.
  const spread = s => !P.REDUCED_MOTION ? s.d
    : s.held && s.step % 12 ? ELLIPTIC_RH_SPREAD * Math.sin(PI * (s.step % 12) / 12) ** 2 : 0;

  // Work in CSS pixels. One ruler unit is `unit`; the pond is tilted, so a
  // unit towards the viewer is only TILT of that.
  const BEAT = .5, SPEED = .5, RIM = 1.45, TILT = .43, BAND = .069, CREST = .055, REACH = .17;
  let width, height, full, small, stacked, unit, origin, mid, lift, north, axis, row;
  let lines, threads, steps, sin, cos;
  function compose() {
    const w = G.cssW, h = G.cssH, fullscreen = isFullscreen();
    if (w === width && h === height && full === fullscreen) return;
    width = w; height = h; full = fullscreen; small = w <= 640;
    // Below this width the note would run into the first ruler label.
    stacked = w <= 720;
    const inset = small ? 18 : Math.max(32, .052 * w);
    const top = full ? 68 : 42, bottom = P.WALL_Y * h - 56;
    unit = (w - 2 * inset) / 3.4;
    origin = w / 2 - 1.75 * unit;
    // A tall screen keeps the pond's proportions and centres it.
    const room = Math.max(1, bottom - (stacked ? 30 : 16) - top), depth = Math.min(room, 2.3 * unit);
    north = top + (room - depth) / 2;
    axis = north + depth;
    row = axis + 14;
    mid = north + depth / 2;
    lift = .12 * depth;
    view.scale = 2 / Math.min(w, h);
    view.lineWidth = small ? 1.05 : Math.min(1.2, .94 + .00016 * w);

    const n = small ? 96 : w > 1600 ? 208 : 176;
    if (n === steps) return;
    steps = n;
    threads = small ? 7 : w > 1600 ? 21 : 13;
    cos = Float64Array.from({ length: n + 1 }, (_, j) => Math.cos(TAU * (j % n) / n));
    sin = Float64Array.from({ length: n + 1 }, (_, j) => Math.sin(TAU * (j % n) / n));
    lines = new LineBuf(2 * RINGS * threads * n + 2);
  }

  // Every live ring is centred on the pair as it stands now, so the pond,
  // the line and the pins never disagree. Even entries are left, odd right.
  const RINGS = 2 * (Math.ceil(RIM / (SPEED * BEAT)) + 1);
  const radius = new Float64Array(RINGS), gain = new Float64Array(RINGS);
  const near = new Uint8Array(RINGS);
  let count = 0, rim = 0, bar;
  function gather(s, d) {
    // Fade by radius, and reach nothing before the nearest side of the stage.
    const x = origin + unit * s.c;
    rim = Math.min(RIM, Math.min(x, width - x) / unit - d, (axis - north) / (2 * TILT * unit));
    count = 0;
    for (let age = P.REDUCED_MOTION ? .3 : s.time % BEAT; SPEED * age < rim; age += BEAT) {
      radius[count] = radius[count + 1] = SPEED * age;
      gain[count] = gain[count + 1] = Math.min(1, age / .16);
      count += 2;
    }
  }

  function ridge(i, s, d, dose) {
    const side = i & 1 ? 1 : -1, dye = side < 0 ? C.pink : C.sky;
    const base = origin + unit * (s.c + side * d), petals = s.turn % 4;
    // Two crests in register are one ridge. Count the partner as a second
    // height only as far as the pair has parted.
    const apart = 1 - Math.exp(-((d / CREST) ** 2)), own = (1 - .5 * apart) * gain[i];
    for (let k = 0; k < threads; k++) {
      const q = 2 * k / (threads - 1) - 1, r = radius[i] + BAND * q;
      if (r <= 0 || r >= rim) continue;
      const weight = dose * gain[i] * (1 - (r / rim) ** 2) * Math.exp(-((6 * q / 4.6) ** 2));
      if (weight < .004) continue;
      // A lone crest lies on the water with its flanks just below it. Only
      // crossings with the other ripple rise above the plane of the pins.
      const level = own * (Math.exp(-((BAND * q / CREST) ** 2)) - 1);
      let crossings = 0;
      if (d) for (let e = i & 1 ? 0 : 1; e < count; e += 2) {
        if (Math.abs(2 * d - r) < radius[e] + REACH && 2 * d + r > radius[e] - REACH) near[crossings++] = e;
      }
      let x, y;
      for (let j = 0; j <= steps; j++) {
        const u = r * cos[j], v = r * sin[j];
        let z = level;
        for (let n = 0; n < crossings; n++) {
          const e = near[n], du = u + 2 * side * d, q2 = du * du + v * v;
          const lo = Math.max(0, radius[e] - REACH), hi = radius[e] + REACH;
          if (q2 <= lo * lo || q2 >= hi * hi) continue;
          const off = (Math.sqrt(q2) - radius[e]) / CREST;
          z += .5 * apart * gain[e] * Math.exp(-off * off);
        }
        const nx = base + unit * u, ny = mid - TILT * unit * v - lift * z;
        // Later turns catch the light in two, four or six places. The even
        // harmonic keeps the left and right ripples mirror images.
        if (j) lines.seg(x, y, 0, nx, ny, 0, dye,
          petals ? weight * (1 + .3 * cos[(2 * petals * j) % steps]) : weight);
        x = nx; y = ny;
      }
    }
  }

  function renderGL(PP) {
    compose();
    const s = sample(), d = spread(s);
    // The centre jumps with m. Do not leave the last one behind as a wake.
    if (bar !== s.bar) G.clearTrails();
    bar = s.bar;
    gather(s, d);
    const dose = (small ? 1 : .85) * (G.light ? .85 : 1);
    lines.clear();
    for (let i = 0; i < count; i++) ridge(i, s, d, dose);
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
  }

  // Round d once, then add it to the centre, so the printed sum is exact.
  let readout, lastStep, lastBar, lastHeld, lastCents;
  function getReadout() {
    const s = sample(), d = spread(s), cents = Math.round(100 * d);
    if (lastStep === s.step && lastBar === s.bar && lastHeld === s.held && lastCents === cents) return readout;
    lastStep = s.step; lastBar = s.bar; lastHeld = s.held; lastCents = cents;
    const a = (s.c - cents / 100).toFixed(2), b = (s.c + cents / 100).toFixed(2);
    const head = `m = ${s.m} · centre ${names[s.bar]}`;
    const prod = s.held ? `${a} + ${b} = ${s.m + 1}` : 'point = reflection';
    readout = { head, prod,
      tapePre: 'test Re(s) = ', tapeCur: a, tapePost: s.held ? ' and ' + b : '',
      coordName: s.held ? 'Release to rejoin' : 'Hold to part the pair',
      ariaLabel: `${rec.title}. Step ${s.step}. Power ${s.m}, centre ${names[s.bar]}. ` +
        (s.held ? `Test coordinates ${a} and ${b} add to ${s.m + 1}.`
          : `The test point ${a} is its own reflection.`) + ' These are not computed zeros.' };
    return readout;
  }

  function drawOverlayExtra(d) {
    compose();
    const s = sample(), text = getReadout(), gap = spread(s);
    // getReadout() has just rounded this gap. Below a cent the pair still
    // prints as one point, so it is not yet called a split.
    const split = lastCents > 0;
    const relation = split && !small ? 'symmetry allows this pair: ' + text.prod : text.prod;
    if (full) d.caption(text.head, relation, ink);
    else {
      d.label(text.head, d.left, 26, ink);
      d.label(relation, d.right, 26, ink, 1, true);
    }
    const X = v => origin + unit * v;
    d.line(X(0), axis, X(3.5), axis, muted, .54);
    for (let k = 0; k <= 7; k++) d.line(X(k / 2), axis - 3, X(k / 2), axis + 3, muted, .8);
    for (let i = 0; i < 4; i++) {
      d.label(names[i], X(1 + i / 2) - 3.31 * names[i].length, row, i === s.bar ? ink : muted);
    }
    if (stacked) d.label('test points, not zeros', d.left, row + 14, muted);
    else d.label('test coordinates, not zeros', d.left, row, muted);
    d.label('Re(s)', d.right, row, muted, 1, true);

    d.line(X(s.c), north, X(s.c), axis + 5, ink, 1);
    if (split) for (const x of [X(s.c - gap), X(s.c + gap)]) d.line(x, mid, x, axis, ink, .5);
    d.mark(X(s.c - gap), mid);
    if (gap) d.mark(X(s.c + gap), mid);
  }

  return Object.assign(pl, {
    startRight: true, // The first source, at 1, sits left of the middle of the ruler.
    film, step: film.step, init: compose, renderGL, drawOverlayExtra, getSpectrum, getReadout,
    getNotesHTML() {
      return '<h3>The claim</h3><p>For an elliptic curve over ℚ and every m ≥ 1, the preprint claims that all zeros ' +
        'of the completed L-function of its m-th symmetric power have real part (m + 1)/2. In the drawing they ' +
        'would lie on the vertical line. Symmetry alone does not force that.</p>' +
        '<h3>Reading the pond</h3><p>The four bars take m = 1, 2, 3 and 4. The ruler stays fixed while the line ' +
        'stands at 1, 3/2, 2 and 5/2. It changes only at the bar line, and the whole pond changes with it. ' +
        'Hold the drawing or H to part one test point into two real coordinates, c − d and c + d. Their sum ' +
        'is always m + 1. The distance d reaches 0.38 at the middle of the bar and returns to zero at its end. ' +
        'Every pink ripple is centred on c − d and every blue one on c + d. Two of equal size meet once their ' +
        'radius reaches d, and then they cross on the line of the current bar.</p>' +
        '<h3>Symmetry is weaker</h3><p>The functional equation pairs a zero at real part c − d with one at ' +
        'c + d. It allows such a pair for any d. The Riemann hypothesis says that d must be zero. That is the ' +
        'hard part, and this drawing does not test it. The parted pair is an example of the symmetry, not ' +
        'evidence that such zeros exist.</p>' +
        '<h3>What is not shown</h3><p>These are chosen test coordinates, not zeros. No L-function is computed ' +
        'and no height on the line is marked as a zero. The released formalization, and the independent check ' +
        'of an extracted statement, cover m = 1 only. The higher powers rest on the preprint.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = getReadout();
      return { id, family, accent, label, param: s.step, u: s.phase, formula: text.head,
        detail: text.prod, value: s.sum, lines: lines ? lines.n / 2 : 0,
        metrics: { ...s, shownSpread: spread(s), rings: count, rim, unit, threads, parts: steps }, ...film.metrics() };
    }
  });
}
