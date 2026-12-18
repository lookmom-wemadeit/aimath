// Winkler (1). Count ordered pairs, keeping their two ends distinct even
// when the two paths of a sum land on the same tooth in opposite orders.
const FLEXIBLE_ATOM_TURN = 12;
const FLEXIBLE_ATOM_D = [1, 7, 16, 20, 23, 24, 25];
const FLEXIBLE_ATOM_TABLES = [-1, 1].map(sign => {
  const counts = Array(29).fill(0);
  const ranks = FLEXIBLE_ATOM_D.map(() => Array(7));
  const residues = FLEXIBLE_ATOM_D.map((d, i) => FLEXIBLE_ATOM_D.map((e, j) => {
    const r = (d + sign * e + 29) % 29;
    ranks[i][j] = counts[r]++;
    return r;
  }));
  return { residues, ranks, counts, coverage: counts.filter(Boolean).length };
});

function flexibleAtomAt(seconds, held = false) {
  const time = Math.max(0, seconds), turn = Math.floor(time / FLEXIBLE_ATOM_TURN);
  const t = time - turn * FLEXIBLE_ATOM_TURN, phase = t / FLEXIBLE_ATOM_TURN;
  // The two end detents each get a half slot. Snake through the square,
  // shifting the entry point of each bank independently on the next pass.
  const step = Math.round(t * 4), row = Math.floor(step / 7), col = step % 7;
  const position = step === 0 ? 8 * t : step === 48 ? 8 * t - 95 : t * 4 - step + .5;
  const i = (turn + row) % 7, j = (3 * turn + (row % 2 ? 6 - col : col)) % 7;
  const { residues, counts, coverage } = FLEXIBLE_ATOM_TABLES[held ? 1 : 0];
  const residue = residues[i][j];
  return { time, turn, phase, step, position, held, solo: held, i, j,
    d: FLEXIBLE_ATOM_D[i], e: FLEXIBLE_ATOM_D[j], residue,
    multiplicity: counts[residue], counts, coverage };
}

function makeFlexibleAtomStudy(id) {
  const pl = bindTimedStudy(id, flexibleAtomAt, flexibleAtomScore), { sample } = pl.instrument;
  const rec = V2_BY_ID.get(id), { duration, accent, label } = rec;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const view = { center: [0, 0, 0], rotMat: new Float32Array([1,0,0, 0,1,0, 0,0,1]),
    scale: 1, cxNdc: 0, cyNdc: 0, lineWidth: 1 };
  const camera = {
    view, pitch: 0, roll: 0, lens: 0,
    get energy() { return Math.exp(-5 * sample().position); }
  };
  const film = makeFilm(camera, duration, 3, 9, titles, [], 0, 1, .24, 2.6,
    [[1.5, 3], [4.5, 3], [7.5, 3], [10.5, 3]],
    () => { camera.bow = P.REDUCED_MOTION ? 0 : Math.sin(camera.yaw); });

  // The muted scope spans two units. Give each cut its own cycle count,
  // reversing the second sine for subtraction.
  const spec = { accent, c: new Float64Array(11), s: new Float64Array(11), voices: [
    { name: 'd', hz: 0, pan: 0, c: .29, s: 0 },
    { name: 'e', hz: 0, pan: 0, c: 0, s: .29 }
  ] };
  function getSpectrum() {
    const s = sample();
    spec.voices[0].hz = F0 * s.d / 2;
    spec.voices[1].hz = F0 * s.e / 2;
    spec.voices[1].s = s.held ? .29 : -.29;
    return spec;
  }

  const names = FLEXIBLE_ATOM_D.map(String);
  let readout, lastPair = -1;
  function getReadout() {
    const s = sample(), key = (s.held ? 49 : 0) + 7 * s.i + s.j;
    if (key === lastPair) return readout;
    lastPair = key;
    const op = s.held ? ' + ' : ' − ';
    const head = 'D' + op + 'D · ' + s.coverage + '/29 teeth';
    const prod = s.d + op + s.e + ' ≡ ' + s.residue + ' mod 29';
    const tapePost = ' · ' + s.multiplicity + (s.multiplicity === 1 ? ' pair' : ' pairs');
    readout = { head, prod, tapePre: 'tooth ', tapeCur: String(s.residue), tapePost,
      coordName: s.held ? 'Release to subtract' : 'Hold to add',
      ariaLabel: rec.title + '. ' + head + '. ' + prod + '. Tooth ' + s.residue + tapePost + '.' };
    return readout;
  }

  // Zero stands at the centre. Reading right from there, continue at the
  // left edge after 14. On addition the two halves are exact reflections:
  // (i,j) above and (j,i) below have the same end, start and bow.
  const teeth = Array.from({ length: 29 }, (_, r) => .067 * (r > 14 ? r - 29 : r));
  const pins = FLEXIBLE_ATOM_D.map((_, i) => {
    const q = i / 3 - 1;
    return { x: .90 * q, y: .95 - .24 * q * q, bow: 0, swing: 0 };
  });
  const rows = new Float64Array(29);
  let span, height, full, gap, segments, cuts, lines, curve;
  function compose() {
    const w = G.cssW, h = G.cssH, small = w <= 640;
    full = isFullscreen();
    const top = full ? 79 : small ? 72 : 54, bottom = P.WALL_Y * h - Math.min(66, .14 * h);
    span = w - (small ? 20 : Math.max(72, w * .085));
    height = Math.min(1.38 * span, bottom - top);
    // Four cuts above the zero mark, three below. Leave room between
    // the outermost cut and the lip without moving the pins or the scale.
    gap = Math.min(.24, Math.max(.085, 56 / height));
    view.scale = span / Math.min(w, h);
    view.cyNdc = 1 - (top + bottom) / h;
    view.rotMat[4] = height / span;
    view.lineWidth = small ? .88 : Math.min(1.1, .86 + .00014 * w);
    const n = w < 480 ? 40 : small ? 48 : w > 1600 ? 88 : 64;
    if (n === segments) return;
    segments = n;
    cuts = w < 480 ? 3 : w > 1600 ? 7 : 5;
    lines = new LineBuf(2 * n * 98 * cuts);
    curve = Array.from({ length: n }, (_, k) => {
      const u = (k + 1) / n, v = 1 - u, swell = 16 * u * u * v * v;
      return { u, v, a: sm(u), bend: 7 * u * v * v, sweep: 7 * u * u * v,
        rib: swell * (1 - 2 * u), swell, flow: 0 };
    });
  }

  // Fan across the tangent, not just sideways: even a long, nearly horizontal
  // pluck opens into distinct fibres. Pin and tooth alone determine the arc,
  // so exchanging the two summands always gives its exact reflection.
  function string(pin, r, side, dye, strength, age, gain, taut, live) {
    const end = teeth[r], run = end - pin.x;
    // Tension belongs to the tooth, including every other pair that lands
    // there. On addition the reflected strand must straighten by just as much.
    const slack = taut ? .18 : 1;
    // Keep every arrival legible at the bridge and every departure at the
    // pin. In the crossing, yield most strongly on the other taut strings.
    const recess = live ? 0 : taut ? .86 : .46;
    const ringing = age >= 0 && age < 2.62;
    let x = pin.x, y = side * pin.y, dx = 0, dy = 0;
    for (let k = 0; k < segments; k++) {
      const c = curve[k], axis = mix(pin.x, end, taut ? mix(c.u, c.a, slack) : c.a);
      const bow = slack * (c.bend * pin.bow + c.sweep * rows[r] - c.rib * run * .58);
      const room = .96 - axis * axis;
      const nx = axis + room * bow / (1 + 1.15 * bow * bow);
      const ny = side * (c.v * pin.y + c.u * gap + slack * c.swell * pin.swing);
      const spread = c.swell * (taut ? .32 : .75 + .25 * c.flow);
      const ex = .059 * room * spread, ey = side * .061 * run * spread;
      let power = strength * (.91 + .51 * c.flow);
      if (ringing) {
        const delta = age - 1.14 * c.u;
        const wave = Math.max(0, 1 - Math.abs(delta) * (delta < 0 ? 5 : .68));
        power += gain * 1.55 * wave * wave;
      }
      power *= 1 - recess * c.swell;
      for (let h = 0; h < cuts; h++) {
        const f = 2 * h / (cuts - 1) - 1;
        const lead = live && f === 0;
        lines.seg(x + f * dx, y + f * dy, 0, nx + f * ex, ny + f * ey, 0,
          lead ? P.COLORS.ice : dye, power * (lead ? 1.25 + c.swell : f === 0 ? 1.25 : .76 + .18 * f));
      }
      x = nx; y = ny; dx = ex; dy = ey;
    }
  }

  function renderGL(PP) {
    const s = sample(), { residues } = FLEXIBLE_ATOM_TABLES[s.held ? 1 : 0];
    compose();
    lines.clear();
    const slow = P.REDUCED_MOTION ? 0 : s.time * TAU / 83;
    const shuttle = P.REDUCED_MOTION ? 0 : TAU * s.phase;
    for (let i = 0; i < 7; i++) {
      const pin = pins[i], angle = 3.5 * pin.x + 2 * shuttle + slow;
      pin.bow = .315 * Math.sin(angle) + .11 * camera.bow;
      pin.swing = .081 * Math.cos(angle - shuttle);
    }
    for (let r = 0; r < 29; r++) {
      rows[r] = .276 * Math.cos(3 * teeth[r] - 3 * shuttle + slow) - .09 * camera.bow;
    }
    for (const c of curve) {
      const crest = .5 + .5 * Math.cos(TAU * c.u + 5 * shuttle);
      c.flow = crest ** 4;
    }
    const gain = (G.light ? .64 : 1) * (G.cssW <= 640 ? .84 : 1);
    for (let i = 0; i < 7; i++) {
      // Invert the serpentine visit order. An earlier pluck can still be
      // travelling to its tooth when the next pair takes the foreground.
      const row = (i + 7 - s.turn % 7) % 7;
      for (let j = 0; j < 7; j++) {
        const col = (j + 7 - 3 * s.turn % 7) % 7;
        const slot = 7 * row + (row % 2 ? 6 - col : col);
        const r = residues[i][j], live = s.i === i && s.j === j;
        const age = P.REDUCED_MOTION ? -1 : s.step - slot + s.position;
        const taut = r === s.residue;
        const strength = gain * (live ? 1.92 : taut ? .94 : .66);
        string(pins[i], r, 1, P.COLORS.mint, strength, age, gain, taut, live);
        string(pins[j], r, -1, P.COLORS.pink, strength, age, gain, taut, live);
      }
    }
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
  }

  const point = {};
  function projectPoint(x, y) {
    return G.project3D(x, y, 0, view.rotMat, view.center, view.scale, 0, view.cyNdc, point);
  }

  function drawOverlayExtra(d) {
    const s = sample(), text = getReadout();
    if (full) d.caption(text.head, text.prod, ink);
    else {
      d.label(text.head, d.left, 26, ink);
      d.label(text.prod, d.right, 26, ink, 1, true);
    }
    for (let i = 0; i < 7; i++) {
      const pin = pins[i];
      for (let side = 1; side >= -1; side -= 2) {
        const live = (side > 0 ? s.i : s.j) === i;
        const dye = side > 0 ? mint : pink;
        const { cssX: x, cssY: y } = projectPoint(pin.x, side * pin.y);
        d.line(x - 4, y, x + 4, y, dye, 1);
        if (live) d.mark(x, y);
        if (!d.small) d.label(names[i], x - 3.3 * names[i].length, y - side * 14, live ? ink : dye, live ? 1 : .82);
      }
    }
    // The scale stays in place when a tooth vanishes. A cut on the bridge
    // counts one ordered pair; split them around the live registration mark.
    const mid = projectPoint(0, 0).cssY, h = gap * height / 2;
    const half = Math.min(6, span * .0105);
    const rank = FLEXIBLE_ATOM_TABLES[+s.held].ranks[s.i][s.j];
    for (let r = 0; r < 29; r++) {
      const x = projectPoint(teeth[r], 0).cssX;
      const n = s.counts[r], live = r === s.residue;
      d.line(x - half, mid - h, x + half, mid - h, n ? mint : muted, n ? .9 : .36);
      d.line(x - half, mid + h, x + half, mid + h, n ? pink : muted, n ? .9 : .36);
      if (!n) {
        // A final step d could close a triple only at −d. Turn the lip of
        // that empty socket inwards from its own bank, leaving the gap open.
        for (let side = -1; side <= 1; side += 2) {
          if (r !== 29 - (side < 0 ? s.d : s.e)) continue;
          const dye = side < 0 ? mint : pink, y = mid + side * h;
          d.line(x - half, y, x, y - side * .35 * h, dye, 1);
          d.line(x + half, y, x, y - side * .35 * h, dye, 1);
        }
        continue;
      }
      d.line(x, mid - h, x, mid + h, live ? ink : muted, live ? 1 : .48);
      for (let k = 0; k < n; k++) {
        const side = k % 2 ? 1 : -1;
        const bank = side < 0 ? Math.ceil(n / 2) : Math.floor(n / 2);
        const y = mid + side * h * (.22 + .78 * ((k >> 1) + .5) / bank);
        const selected = live && k === rank, width = selected ? half * 1.48 : half;
        d.line(x - width, y, x + width, y, ink, selected ? 1 : .84);
      }
      if (live) d.mark(x, mid);
    }
  }

  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return Object.assign(pl, {
    film, step: film.step, renderGL, drawOverlayExtra, getSpectrum, getReadout, init: compose,
    getNotesHTML() {
      return '<h3>What this page computes</h3><p>' + escape(rec.witness) + '</p>' +
        '<h3>Reading the harp</h3><p>' + escape(rec.illustration) + '</p>' +
        '<h3>Why subtraction matters</h3><p>Choose two positions x and y. A pair with d − e ≡ y − x gives ' +
        'a common starting point t = x + d = y + e, all modulo 29. For example, 7 − 1 = 6, so from ' +
        '7 you can step back by 7 to 0 or by 1 to 6.</p>' +
        '<h3>What you hear</h3><p>The two banks pluck a low string on the left and a higher one on the right. Each tooth has its own brass note. More pairs give it a longer ring. When muted, the trace combines a cosine with d cycles ' +
        'and a sine with e cycles. Holding reverses the sign of the sine.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = getReadout();
      return { id, family: rec.family, accent, label, param: s.step, u: s.phase,
        formula: text.head, detail: text.prod, value: text.tapePre + text.tapeCur + text.tapePost,
        lines: lines.n / 2, metrics: { ...s, span, height, gap }, ...film.metrics() };
    }
  });
}
