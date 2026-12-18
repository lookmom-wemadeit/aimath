// Norin, pp. 2–3. Two rails xᵢ and dᵢ with rungs xᵢdᵢ and end caps
// x₀–A–A′–d₀ and xₘ–B–B′–dₘ. The perimeter contains every vertex;
// the rungs are noncrossing chords, so the specimen is outerplanar.
const COLOURS_TURN = 12;
const COLOURS_CASES = [10, 11].map(m => {
  const a = [1, 2], ap = [3, 4], b = 5, bp = 6, spare = 7;
  const n = m + 1;
  const path = Array.from({ length: n }, (_, i) => i ? a[(i - 1) % 2] : b);
  return ap.map(other => {
    const rim = Array.from({ length: n }, (_, i) => i % 2 ? other : spare);
    // Check the extension on C, not a colouring of the model bags. Every
    // rung also imposes the union of the enlarged bags' exclusions on D.
    let conflicts = Number(a.includes(path[0])) + Number(path[m] === b)
      + Number(ap.includes(rim[0])) + Number(rim[m] === bp);
    for (let i = 0; i < n; i++) {
      if (a.includes(rim[i]) || rim[i] === b) conflicts++;
      if (rim[i] === path[i]) conflicts++;
      if (i && rim[i] === rim[i - 1]) conflicts++;
      if (i && path[i] === path[i - 1]) conflicts++;
    }
    return { m, n, path, rim, spare, last: path[m], conflicts };
  });
});

function coloursAt(seconds, held = false) {
  const time = Math.max(0, seconds), turn = Math.floor(time / COLOURS_TURN);
  const t = time - turn * COLOURS_TURN, phase = t / COLOURS_TURN;
  const { m, n, path, rim, spare, last, conflicts } = COLOURS_CASES[held ? 1 : 0][turn % 2];
  const act = t < 3 ? 0 : t < 6 ? 1 : 2;
  const step = Math.round(4 * t);
  const shared = Math.min(1, t / 3);
  const reach = Math.min(n, 1 + Math.floor(t * n / 3));
  const overlap = Math.max(0, 2 * reach - n);
  const outer = act ? Math.min(n, 1 + Math.floor(4 * (t - 3))) : 0;
  const inner = act === 2 ? Math.min(n, 1 + Math.floor((t - 6) / .375)) : 0;
  const index = (inner || outer) - 1;
  const colour = inner ? path[index] : outer ? rim[index] : 0;
  const wind = Math.sin(TAU * time / (COLOURS_TURN * 7) + .35);
  return { time, turn, phase, held, solo: held, step, position: 4 * t % 1, act, m, n,
    spare, reach, overlap, shared, outer, inner, index, colour, last, done: inner === n,
    path, rim, wind, conflicts };
}

function makeColoursStudy(id) {
  const rec = V2_BY_ID.get(id), { duration, accent, label } = rec;
  const pl = bindTimedStudy(id, coloursAt, coloursScore), { sample } = pl.instrument;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());

  const head = 'No K₄ minor · t = 3 · 3t − 2 = 7';
  const words = COLOURS_CASES.map(pair => pair.map(({ path, rim }) => [rim.join(''), path.join('')]));
  let previous, readout;
  function getReadout() {
    const s = sample();
    if (previous && previous.path === s.path && previous.rim === s.rim && previous.reach === s.reach &&
        previous.inner === s.inner && previous.outer === s.outer) return readout;
    previous = s;
    const coordName = s.held ? 'Release for 10 edges' : 'Hold for 11 edges';
    const prod = !s.act ? 'Shared vertices · ' + s.overlap + '/' + s.n
      : s.done ? 'Last colour ' + s.last + ' · ' + s.conflicts + ' conflicts'
      : (s.inner ? 'Colour P · ' : 'D avoids 1, 2, 5 · ') + (s.index + 1) + '/' + s.n;
    const word = words[s.held ? 1 : 0][s.turn % 2][s.inner ? 1 : 0];
    const tapePre = s.act ? (s.inner ? 'P · ' : 'D · ') + word.slice(0, s.index) : '2×2 + 2×1 + ';
    const tapeCur = s.act ? String(s.colour) : '1';
    const tapePost = s.act ? '·'.repeat(s.m - s.index) : ' = 7';
    const ariaLabel = [rec.title, head, s.m + ' edges', prod, tapePre + tapeCur + tapePost, coordName].join('. ');
    readout = { head, prod, tapePre, tapeCur, tapePost, coordName, ariaLabel };
    return readout;
  }

  const view = { center: [0, 0, 0], rotMat: new Float32Array([1,0,0, 0,1,0, 0,0,1]),
    scale: 1, cxNdc: 0, cyNdc: 0, lineWidth: 1 };
  const camera = { view, pitch: 0, roll: 0, lens: 0, opening: 0,
    get energy() { return Math.exp(-5 * sample().position); } };
  const film = makeFilm(camera, duration, 3, 6, titles, [], 0, 0, .18, 3.6,
    [[.35, 2], [3.2, 2.6], [6, 2.2], [8.8, 2.6], [11.3, 2.6]],
    t => {
      const angle = TAU * t / duration;
      camera.opening = .5 - .5 * Math.cos(angle + .65 * Math.sin(angle));
    });

  // In silence the peg number picks the harmonic; the two expanding
  // palettes start as a pair of partials answered by the fifth harmonic.
  const spectrum = { accent, c: new Float64Array(11), s: new Float64Array(11), voices: [] };
  function getSpectrum() {
    const s = sample(), wave = spectrum.s;
    wave.fill(0);
    if (s.colour) wave[s.colour] = .64;
    else { wave[1] = .24; wave[2] = .24; wave[5] = .24 * s.shared; }
    return spectrum;
  }

  const C = P.COLORS, dyes = [C.ice, C.pink, C.sky, C.foam, C.ice, C.mint, C.floss, C.white];
  const inks = [muted, pink, sky, foam, ice, mint, floss, ink];
  const inner = Array.from({ length: 14 }, () => ({}));
  const outer = Array.from({ length: 14 }, () => ({}));
  let lines, span, height, full, cuts, segments, fibres, bundles;
  function compose() {
    const w = G.cssW, h = G.cssH, small = w <= 640;
    full = isFullscreen();
    const top = full || small ? 75 : 47, bottom = P.WALL_Y * h - Math.min(53, .12 * h);
    span = Math.min(w - (small ? 30 : Math.max(80, .1 * w)), (bottom - top) * 2.2);
    height = Math.min(span * 1.22, bottom - top);
    view.scale = span / Math.min(w, h);
    view.cyNdc = 1 - (top + bottom) / h;
    view.lineWidth = small ? .9 : Math.min(1.1, .83 + w * .00016);
    const count = span < 480 ? 14 : span < 760 ? 22 : span < 1280 ? 34 : 42;
    if (count === cuts) return;
    cuts = count;
    segments = count + 10;
    fibres = Array.from({ length: count }, (_, h) => {
      const f = h / (count - 1);
      return .38 * f + .31 * (1 - Math.cos(PI * f));
    });
    // Three distinct skeins terminate on the same lip. Reserve real air
    // between them even at the lowest engraving density.
    bundles = Array.from({ length: count }, (_, h) => {
      const band = Math.floor(3 * h / count);
      const start = Math.ceil(band * count / 3), end = Math.ceil((band + 1) * count / 3) - 1;
      return { f: .382 * band + .236 * (h - start) / (end - start),
        dye: band === 0 ? C.pink : band === 1 ? C.sky : C.mint };
    });
    lines = new LineBuf(2 * (13 * cuts * segments + 90));
  }

  // The end caps take the two extra columns. Everything inside the
  // perimeter uses the same hinge, including the three palette threads.
  function pose(p, r, sn, cs) {
    p.x = sn * r; p.y = cs * r;
    p.dx = sn; p.dy = cs;
    G.project3D(p.x, p.y, 0, view.rotMat, view.center, view.scale, 0, view.cyNdc, p);
  }
  function layout(s, q, wind) {
    const opening = P.REDUCED_MOTION ? .5 : camera.opening;
    const spread = 1.3 + .63 * opening + .035 * wind;
    const endAngle = spread + .36, base = .9 * Math.cos(endAngle);
    // Keep the crown and both end caps in the field as the hinge opens.
    view.center[1] = (.966 + base) / 2;
    view.rotMat[4] = 1.71 * height / ((.966 - base) * span);
    for (let j = 0; j <= s.n + 1; j++) {
      const u = (j - 1) / s.m, cap = !j || j > s.n;
      const ripple = TAU * u - 2 * q + wind;
      const angle = cap ? (j ? endAngle : -endAngle)
        : spread * (2 * u - 1) + .072 * Math.sin(PI * u) * Math.sin(ripple);
      const sn = Math.sin(angle), cs = Math.cos(angle);
      pose(inner[j], cap ? .46 : .458 + .039 * Math.cos(ripple - q), sn, cs);
      pose(outer[j], cap ? .9 : .922 + .044 * Math.sin(ripple), sn, cs);
    }
  }

  // Light runs out along a fold after its peg is taken. Let the head leave
  // the far end before the last of the colour drains from the silk.
  function pulse(age, travel) {
    if (age < 0) return 0;
    const delta = age - travel;
    const tail = Math.max(0, 1 - Math.abs(delta) * (delta < 0 ? 10 : 1.8));
    return tail * tail;
  }
  function pleat(j, s, gain, q, wind) {
    const a = inner[j], b = inner[j + 1], c = outer[j], d = outer[j + 1];
    const cap = !j || j === s.n, u = (j - .5) / s.m;
    const phase = TAU * u - 2 * q + wind;
    const time = s.phase * COLOURS_TURN;
    const left = time - 3 * (j - 1) / s.n, right = time - 3 * (s.n - j) / s.n;
    const rim = time - 3 - (j - 1) / 4, path = time - 6 - (j - 1) * .375;
    const fromA = j <= s.reach, fromB = j > s.n - s.reach;
    const x = j && j <= s.inner ? s.path[j - 1] : 0;
    const y = j && j <= s.outer ? s.rim[j - 1] : 0;
    // Where the models overlap every rung conveys *all three* exclusions.
    // Part the silk there. The two lips meet again only when xᵢ takes its
    // own colour, with opposite folds for 1 and 2 and a central fold for 5.
    const shared = j && fromA && fromB ? (P.REDUCED_MOTION ? 1 : sm(Math.min(left, right) / .28)) : 0;
    const joined = x ? (P.REDUCED_MOTION ? 1 : sm(path / .32)) : 0;
    const parted = shared * (1 - joined), slit = parted * .096;
    const reserved = j && fromA && fromB && !s.inner;
    const waiting = j && s.inner && !x;
    const hand = x === 1 ? -1 : x === 2 ? 1 : 0;
    const lean = mix(Math.cos(phase - q), .86 * hand + .14 * Math.cos(phase), joined);
    const waist = .5 + (.225 - 1.6 * slit) * Math.sin(phase);
    const unfurl = .68 + .32 * shared;
    const strength = gain * (cap ? .78 : .94 + .08 * (fromA + fromB));
    const half = segments / 2;
    let px, py, dx, dy;
    for (let k = 0; k <= segments + 1; k++) {
      const foot = k <= half;
      const t = foot ? k / segments : (k - 1) / segments;
      const v = .075 + .85 * (t + 2 * slit * (foot ? -t : 1 - t));
      const lx = mix(a.x, c.x, v), ly = mix(a.y, c.y, v);
      const wx = mix(b.x, d.x, v) - lx, wy = mix(b.y, d.y, v) - ly;
      const pinch = 1 / (1 + 42 * (t - waist) ** 2);
      const tip = (2 * t - 1) ** 6;
      // Open the foot across its rung without moving either graph rail.
      // After withdrawal the uncoloured foot retains the same broad hem.
      const lip = foot ? parted : 0;
      const width = unfurl * (.428 - (.371 - .84 * slit - .166 * lip) * pinch - (.14 - .108 * lip) * tip);
      const start = .5 + (1 - .68 * lip) * lean * (.316 * pinch + .12 * tip) - width;
      const nx = lx + start * wx, ny = ly + start * wy;
      const ex = 2 * width * wx, ey = 2 * width * wy;
      if (k && k !== half + 1) {
        const travel = .63 * t;
        const flash = P.REDUCED_MOTION || !j ? 0 : foot
          ? pulse(left, travel) + pulse(right, travel) + pulse(path, travel)
          : pulse(rim, .63 - travel);
        const crest = .5 + .5 * Math.cos(phase + TAU * t - 3 * q);
        const level = strength * (1 - (.66 - .37 * lip) * pinch) * (.88 + .82 * crest ** 4 + 1.36 * flash);
        const triple = foot && reserved, vacant = foot && waiting;
        if (vacant && k === half) lines.seg(nx, ny, 0, nx + ex, ny + ey, 0, C.ice, 1.6 * gain);
        for (let h = 0; h < cuts; h++) {
          const edge = h === 0 || h === cuts - 1;
          if (vacant && !edge && h % 3) continue;
          const f = triple ? bundles[h].f : fibres[h];
          let dye;
          if (!j) dye = f < .5 ? C.pink : C.sky;
          else if (!foot && y) dye = y === s.spare && !edge ? C.ice : dyes[y];
          else if (triple) dye = bundles[h].dye;
          else if (s.inner) dye = dyes[x];
          else if (fromA && fromB) dye = C.ice;
          else if (fromA) dye = f < .5 ? C.pink : C.sky;
          else dye = fromB ? C.mint : C.ice;
          const power = vacant ? gain * (edge ? 1.58 : .56) : level * (edge ? 1.42 : 1);
          lines.seg(px + f * dx, py + f * dy, 0, nx + f * ex, ny + f * ey, 0, dye, power);
        }
      }
      px = nx; py = ny; dx = ex; dy = ey;
    }
  }

  function thread(a, b, offset, dye, power) {
    lines.seg(a.x + a.dx * offset, a.y + a.dy * offset, 0,
      b.x + b.dx * offset, b.y + b.dy * offset, 0, dyes[dye], power);
  }
  function renderGL(PP) {
    const s = sample();
    const q = P.REDUCED_MOTION ? 0 : TAU * s.phase, wind = P.REDUCED_MOTION ? 0 : s.wind;
    compose(); layout(s, q, wind); lines.clear();
    const gain = (G.light ? .67 : 1) * (span < 480 ? .88 : 1);
    const gap = Math.max(.012, 5 / Math.min(span, height));
    for (let j = 0; j <= s.n + 1; j++) {
      const x = inner[j], d = outer[j];
      thread(x, d, 0, !j ? 1 : j > s.n ? 5 : 0, gain * .93);
      if (j > s.n) break;
      pleat(j, s, gain, q, wind);
      thread(d, outer[j + 1], 0, j && j <= s.outer ? s.rim[j - 1] : 0, gain);
      thread(x, inner[j + 1], 0, j && j <= s.inner ? s.path[j - 1] : 0, gain);
      // Two lines out of A and one out of B trace the very same P.
      // Return the palettes to their original bags before extending to P.
      if (!s.inner && j < s.reach) {
        thread(x, inner[j + 1], -gap, 1, 1.28 * gain);
        thread(x, inner[j + 1], -2 * gap, 2, 1.28 * gain);
      }
      if (!s.inner && j > s.n - s.reach) {
        // The last pass of light along B's thread lands on x₀ at six seconds.
        const borrow = P.REDUCED_MOTION ? 0 : pulse(s.phase * COLOURS_TURN - 3, 3 * (s.n - j) / s.n);
        thread(x, inner[j + 1], gap, 5, (1.28 + 2.4 * borrow) * gain);
      }
    }
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
  }

  function peg(d, p, number, offset = 0) {
    const c = d.ctx, x = p.cssX + offset, y = p.cssY;
    c.globalAlpha = d.opacity;
    c.fillStyle = d.light ? P.PAPER : '#101112';
    c.strokeStyle = d.paint(inks[number]);
    c.beginPath(); c.arc(x, y, number ? 6.6 : 3.1, 0, TAU); c.fill(); c.stroke();
    if (number) {
      c.fillStyle = c.strokeStyle;
      c.fillText(number, x, y + .25);
    }
  }
  function mark(d, p, side) {
    d.mark(p.cssX + side * 13 * p.dx, p.cssY - side * 13 * p.dy);
  }
  function drawOverlayExtra(d) {
    const s = sample(), text = getReadout(), end = s.n + 1;
    if (full) d.caption(head, text.prod, ink);
    else {
      d.label(s.m + ' edges', d.left, 26, ink);
      d.label(text.prod, d.right, 26, ink, 1, true);
    }
    const c = d.ctx;
    c.textAlign = 'center';
    peg(d, inner[0], 1, -7); peg(d, inner[0], 2, 7);
    peg(d, outer[0], 3, -7); peg(d, outer[0], 4, 7);
    peg(d, inner[end], 5); peg(d, outer[end], 6);
    for (let j = 1; j <= s.n; j++) {
      peg(d, inner[j], j <= s.inner ? s.path[j - 1] : 0);
      peg(d, outer[j], j <= s.outer ? s.rim[j - 1] : 0);
    }
    if (!s.act) {
      mark(d, inner[s.reach], -1); mark(d, inner[end - s.reach], -1);
    } else if (s.inner) mark(d, inner[s.inner], -1);
    else mark(d, outer[s.outer], 1);
    if (d.small) return;
    c.fillStyle = d.paint(ink);
    c.fillText('A', inner[0].cssX, inner[0].cssY + 17);
    c.fillText('B', inner[end].cssX, inner[end].cssY + 17);
    const y = (inner[0].cssY + inner[end].cssY) / 2;
    c.fillText(s.done ? '5 → 1 2 … ' + s.last : 'γ = 7', d.cssW / 2, y);
  }

  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return Object.assign(pl, {
    film, step: film.step, renderGL, drawOverlayExtra, getSpectrum, getReadout,
    init() { compose(); },
    getNotesHTML() {
      return '<h3>What this page computes</h3><p>' + escape(rec.witness) + '</p>' +
        '<h3>Reading the fan</h3><p>' + escape(rec.illustration) + '</p>' +
        '<h3>What you hear</h3><p>Each colour has its own porcelain note. The outer row plays three notes per beat, the inner row two. Colour 5 from B starts the inner row, then 1 and 2 take turns. Hold the drawing or H to add an edge and change the last note from D5 to A4. With sound off, each colour number selects a harmonic of the trace.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = getReadout();
      return { id, family: rec.family, accent, label, param: s.step, u: s.phase,
        formula: head, detail: text.prod, value: text.tapePre + text.tapeCur + text.tapePost,
        lines: lines.n / 2, metrics: { ...s, span, height, cuts }, ...film.metrics() };
    }
  });
}
