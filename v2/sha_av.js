// Two abelian groups with 48 elements, not a Tate–Shafarevich group of any
// abelian variety. The end of string g shows kg, so it hangs plumb at step k
// exactly when the order of g divides k.
const SHA_AV_TURN = 12, SHA_AV_SIZE = 48;
const SHA_AV_CONTACT = 1.5; // CSS px between a marked weight and its plumb point.
const SHA_AV_CASES = [[12, 4], [48, 1]].map(([p, q]) => {
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  // Take each coordinate the short way round, in (-n/2, n/2].
  const short = (a, n) => 2 * a > n ? a - n : a;
  const classes = Array.from({ length: SHA_AV_SIZE }, (_, i) => {
    const a = i % p, b = Math.floor(i / p);
    const m = p / gcd(a, p), n = q / gcd(b, q);
    return { a: short(a, p), b: short(b, q), order: m * n / gcd(m, n) };
  });
  const counts = Array.from({ length: SHA_AV_SIZE + 1 }, (_, k) =>
    classes.filter(c => k % c.order === 0).length);
  return { p, q, classes, counts, exponent: counts.indexOf(SHA_AV_SIZE, 1) };
});

function shaAvAt(seconds, held = false) {
  const time = Math.max(0, seconds), turn = Math.floor(time / SHA_AV_TURN);
  const t = time - SHA_AV_TURN * turn, phase = t / SHA_AV_TURN;
  const u = 4 * t, step = Math.round(u), { counts, exponent } = SHA_AV_CASES[held ? 1 : 0];
  const m = Math.floor(u), f = u - m;
  return {
    time, turn, phase, step, held, solo: held, t, bar: Math.floor(t / 3),
    // Leave each step briskly, arrive at the next with the same speed. The
    // final ruler mark sits one millisecond before the next turn.
    multiple: Math.abs(u - step) < .005 ? step : m + .45 * f + .55 * f * f * (3 - 2 * f),
    groupSize: SHA_AV_SIZE, exponent, atZero: counts[step],
    nextReturn: Math.min(SHA_AV_SIZE, (Math.floor(step / exponent) + 1) * exponent)
  };
}

function makeShaAvStudy(id) {
  const rec = V2_BY_ID.get(id), { accent, family, label } = rec;
  const pl = bindTimedStudy(id, shaAvAt, shaAvScore), { sample } = pl.instrument;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const view = {
    center: [0, 0, 0], rotMat: new Float32Array([1,0,0, 0,-1,0, 0,0,1]),
    scale: 1, cxNdc: -1, cyNdc: 1, lineWidth: 1
  };
  const camera = { view, pitch: 0, roll: 0, lens: 0,
    get energy() { return Math.exp(-2 * (sample().t % 3)); }
  };
  const film = makeFilm(camera, rec.duration, 3, 9, titles, [], 0, 0, .17, 3.6,
    [[2.4, 3], [5.4, 3], [8.2, 3], [11.4, 3]], () => {});

  // Largest order, then its half, third and quarter: periods in the ratio
  // of the first four partials. The muted floor uses the same four voices.
  const C = P.COLORS, partials = [C.pink, C.floss, C.ice, C.sky];
  const spectrum = { accent, c: new Float64Array(11), s: new Float64Array(11),
    voices: partials.map((_, i) => ({
      name: String(i + 1), hz: F0 * (i + 1), pan: (i - 1.5) * .3, c: 0, s: 0
    })) };
  function getSpectrum() {
    const s = sample();
    for (let i = 0; i < 4; i++) {
      const since = s.multiple % (s.exponent / (i + 1));
      spectrum.voices[i].s = .17 / Math.sqrt(i + 1) * (.45 + .55 * Math.exp(-since));
    }
    return spectrum;
  }

  // CSS pixels throughout. The rail, weights and silk share one register.
  let width, height, full, rail, length, foot, row, first, pitch, reach, bulge, small;
  let lines, fibres, weft, along, swing, belly;
  const parts = 20, joints = 5;
  const endX = new Float64Array(SHA_AV_SIZE), endY = new Float64Array(SHA_AV_SIZE);
  const open = new Float64Array(SHA_AV_SIZE);
  // Uniform Catmull–Rom weights at fifths of one span.
  const spline = Array.from({ length: joints }, (_, j) => {
    const t = (j + 1) / joints, u = t * t, v = u * t;
    return [(-t + 2*u - v) / 2, (2 - 5*u + 3*v) / 2, (t + 4*u - 3*v) / 2, (v - u) / 2];
  });
  function compose() {
    const w = G.cssW, h = G.cssH, fullscreen = isFullscreen();
    if (w === width && h === height && full === fullscreen) return;
    width = w; height = h; full = fullscreen; small = w <= 640;
    const left = small ? 18 : Math.max(32, .052 * w), fw = w - 2 * left;
    const top = full ? 68 : 42, fh = P.WALL_Y * h - 56 - top;
    reach = Math.min(.265 * fh, .11 * fw);
    length = .81 * fh;
    rail = top + .06 * fh;
    foot = rail + length;
    row = foot + 22;
    first = left + 1.15 * reach;
    pitch = (fw - 2.3 * reach) / (SHA_AV_SIZE - 1);
    // Six pixels on the bench. Keep air between plumb strings on a phone.
    bulge = Math.min(6, .34 * pitch);
    view.scale = 2 / Math.min(w, h);
    view.lineWidth = small ? .84 : Math.min(1.1, .84 + .00016 * w);

    const count = small ? 3 : w > 1600 ? 8 : 4;
    if (count === fibres) return;
    fibres = count;
    const rows = w > 1600 ? 25 : 13;
    weft = Array.from({ length: rows }, (_, r) => {
      const v = .4 + .6 * r / (rows - 1);
      return { v, q: v ** 1.3, level: .1 + .52 * r / (rows - 1) };
    });
    along = Float64Array.from({ length: parts + 1 }, (_, j) => j / parts);
    swing = along.map(v => v ** 1.3);
    belly = new Float64Array(parts + 1);
    lines = new LineBuf(2 * SHA_AV_SIZE * (fibres * parts + rows * joints) + 2);
  }

  const position = s => P.REDUCED_MOTION ? s.step : s.multiple;
  // Both terms have nonpositive real part, so their sum vanishes only when
  // both coordinates do. Reduce the integer products before the trig.
  function place(s, model) {
    const k = position(s), { p, q, classes } = model, share = q > 1 ? .8 : 1;
    for (let i = 0; i < SHA_AV_SIZE; i++) {
      const { a, b } = classes[i];
      const g = TAU * ((a * k) % p) / p, h = TAU * ((b * k) % q) / q;
      const x = share * Math.sin(g) + (1 - share) * Math.sin(h);
      const y = share * (Math.cos(g) - 1) + (1 - share) * (Math.cos(h) - 1);
      endX[i] = reach * x;
      endY[i] = .44 * reach * y;
      // A weight at zero pulls its fibres into one line and drops its weft.
      open[i] = sm(Math.hypot(x, y) / .45);
    }
  }

  function renderGL(PP) {
    compose();
    const s = sample(), model = SHA_AV_CASES[s.held ? 1 : 0];
    const dose = G.light ? .65 : 1;
    place(s, model);
    // Every string is plumb between turns. Give the next pass one, two or
    // three open bells between the same two ties.
    const bells = 1 + s.turn % 3;
    for (let j = 1; j < parts; j++) belly[j] = bulge * Math.sin(PI * bells * along[j]);
    lines.clear();
    for (let i = 0; i < SHA_AV_SIZE; i++) {
      const { order } = model.classes[i], hook = first + i * pitch;
      const dye = order === 1 ? C.white : partials[s.exponent / order - 1] || C.mint;
      // Fibres add up as they close. Two threads' ink in one line suits the
      // tight phone comb. A desktop string keeps four, packed into a solid
      // line about two pixels wide so that home reads as strongly as motion.
      const weight = dose * .88 * mix((small ? 2 : 4) / fibres, 1, open[i]);
      const packed = small ? 0 : .6 * (1 - open[i]);
      for (let f = 0; f < fibres; f++) {
        const side = 2 * f / (fibres - 1) - 1, v = open[i] * side, axis = hook + packed * side;
        let x = axis, y = rail;
        for (let j = 1; j <= parts; j++) {
          const nx = axis + endX[i] * swing[j] + v * belly[j];
          const ny = rail + length * along[j] + endY[i] * swing[j];
          lines.seg(x, y, 0, nx, ny, 0, dye, weight);
          x = nx; y = ny;
        }
      }
    }
    for (const { v, q, level } of weft) {
      const base = rail + length * v;
      for (let i = 0; i < SHA_AV_SIZE - 1; i++) {
        const l = Math.max(0, i - 1), n = i + 1, r = Math.min(SHA_AV_SIZE - 1, i + 2);
        if (!open[i] && !open[n]) continue;
        let x = first + pitch * i + endX[i] * q, y = base + endY[i] * q;
        for (let j = 0; j < joints; j++) {
          const [a, b, c, d] = spline[j];
          const nx = first + pitch * (a * l + b * i + c * n + d * r)
            + q * (a * endX[l] + b * endX[i] + c * endX[n] + d * endX[r]);
          const ny = base + q * (a * endY[l] + b * endY[i] + c * endY[n] + d * endY[r]);
          lines.seg(x, y, 0, nx, ny, 0, C.ice, dose * level * mix(open[i], open[n], (j + .5) / joints));
          x = nx; y = ny;
        }
      }
    }
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
  }

  let readout, lastStep, lastHeld;
  function getReadout() {
    const s = sample();
    if (lastStep === s.step && lastHeld === s.held) return readout;
    lastStep = s.step; lastHeld = s.held;
    const group = s.held ? 'C₄₈' : 'C₁₂ × C₄', next = s.step < SHA_AV_SIZE;
    const head = group + ' · k = ' + s.step, prod = s.atZero + ' of 48 at zero';
    readout = { head, prod,
      tapePre: next ? 'next common return: step ' : 'common return: step ',
      tapeCur: String(s.nextReturn), tapePost: '',
      coordName: s.held ? 'Release for cycles of 12 and 4' : 'Hold for one cycle of 48',
      ariaLabel: `${rec.title}. Model group ${group}, 48 classes, exponent ${s.exponent}. ` +
        `Step ${s.step}: ${prod}.` };
    return readout;
  }

  function drawOverlayExtra(d) {
    compose();
    const s = sample(), text = getReadout(), model = SHA_AV_CASES[s.held ? 1 : 0];
    place(s, model);
    if (full) d.caption(text.head, text.prod, ink);
    else {
      d.label(text.head, d.left, 26, ink);
      d.label(text.prod, d.right, 26, ink, 1, true);
    }
    const last = first + (SHA_AV_SIZE - 1) * pitch;
    d.line(first - 6, rail, last + 6, rail, ink, .8);
    d.line(first - 6, foot, last + 6, foot, muted, .4);
    // The zero class never leaves. Its string is also the plumb reference.
    d.line(first, rail, first, foot, ink, 1);
    for (let i = 0; i < SHA_AV_SIZE; i++) {
      // The ticks count the classes at zero at the numbered step. A mark is
      // contact: it rides the weight itself, and only while that is home.
      const home = first + i * pitch;
      if (s.step % model.classes[i].order === 0) d.line(home, foot + 7, home, foot + 12, ink, 1);
      if (Math.hypot(endX[i], endY[i]) > SHA_AV_CONTACT) continue;
      const x = home + endX[i], y = foot + endY[i];
      // Crosses are wider than the spacing of a small comb.
      if (small || pitch < 12) {
        d.ctx.globalAlpha = d.opacity;
        d.ctx.fillStyle = d.light ? '#000000' : '#FFFFFF';
        d.ctx.fillRect(x - .75, y - .75, 1.5, 1.5);
      } else d.mark(x, y);
    }
    d.label('0', first - 3, row, ink);
    d.label('example group · exponent ' + s.exponent, d.right, row, ink, 1, true);
  }

  return Object.assign(pl, {
    film, step: film.step, init: compose, renderGL, drawOverlayExtra, getSpectrum, getReadout,
    getNotesHTML() {
      return '<h3>A finite example</h3><p>The preprint claims that the Tate–Shafarevich group of every abelian ' +
        'variety over a number field is finite. The two groups here, C₁₂ × C₄ and C₄₈, are toy examples. ' +
        'Neither is offered as the Tate–Shafarevich group of any variety. Each has 48 classes, one per string.</p>' +
        '<h3>Reading the curtain</h3><p>At step k the lower end of a string shows k times its class g. The string ' +
        'hangs straight when kg = 0, which happens when the order of g divides k. Read the count at the steps; ' +
        'the motion between them is only interpolation. In C₁₂ × C₄ all 48 return at steps 12, 24, 36 and 48. ' +
        'Hold the drawing or H for C₄₈: at the same steps 12, 24, 12 and 48 classes are at zero. ' +
        'Pink marks the largest order, then its half, third and quarter in the next three colours. ' +
        'Other orders are mint and zero is white. A string at zero closes to a single line and carries a mark ' +
        'at its weight. The short ticks below count the classes at zero at the step shown. ' +
        'The pale cross-threads join neighbours, fade at zero and add no relation.</p>' +
        '<h3>Order, exponent and size</h3><p>The order of an element is its own first return. The exponent of a ' +
        'finite abelian group is the first common return, the least common multiple of those orders. ' +
        'The size counts the elements. Here the size stays 48 while the exponent changes from 12 to 48.</p>' +
        '<h3>The missing bound</h3><p>Fix an abelian variety and a number field. For each fixed n, classical ' +
        'descent says that only finitely many classes in the Tate–Shafarevich group are killed by n. ' +
        'One multiple N that kills every class would therefore make the whole group finite. ' +
        'A bound M on the orders supplies it: take N to be the least common multiple of 1, …, M. ' +
        'The bound may depend on the fixed pair.</p>' +
        '<h3>What fails without it</h3><p>Finitely many classes for each n are not enough. In ℚ/ℤ exactly n ' +
        'elements are killed by n, and every element has finite order. But 1/n has order n for every n, so no ' +
        'single N kills them all, and the group is infinite. This contrast is not drawn here. ' +
        'Both groups on the rail are finite, so each has a common return automatically. ' +
        'The drawing cannot show the failure and proves no bound for a Tate–Shafarevich group.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = getReadout();
      compose();
      place(s, SHA_AV_CASES[s.held ? 1 : 0]);
      // Measure the drawn weights, independently of the divisor counts.
      let plumb = 0, maxOffset = 0;
      for (let i = 0; i < SHA_AV_SIZE; i++) {
        const offset = Math.hypot(endX[i], endY[i]);
        if (offset < 1e-6) plumb++;
        maxOffset = Math.max(maxOffset, offset);
      }
      return { id, family, accent, label, param: s.step, u: s.phase, formula: text.head,
        detail: text.prod, value: s.atZero, lines: lines ? lines.n / 2 : 0,
        metrics: { ...s, plumb, offAxis: SHA_AV_SIZE - plumb, maxOffset, length, reach, pitch, fibres },
        ...film.metrics() };
    }
  });
}
