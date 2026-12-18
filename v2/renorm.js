// Lemma 2.1, (2.9) and (2.11). For each fixed a take v_n = a e_1 + e_n,
// n >= 2. Choose g_1 = e_1*, h_1 = (5/4)e_1*, eta = 1/50. Since
// 1 - d² + d <= 5/4, the first test attains L(a e_1). Its weight is
// largest, so it also wins any positive excess; otherwise b_j -> 0.
const RENORM_TURN = 12;
function renormAt(seconds, held = false) {
  const time = Math.max(0, seconds), turn = Math.floor(time / RENORM_TURN);
  const t = time - turn * RENORM_TURN, phase = t / RENORM_TURN;
  // Write the cosine about its zeros so both boundary detents land on 2/5.
  const c = Math.sin((Math.abs(t - 6) - 3) * PI / 6);
  const a = .4 + c * (.5 + .1 * c), L = 1.25 * a;
  const excess = Math.max(0, L - .5), limit = 1 + .01 * excess;
  return {
    time, turn, phase, held, solo: held, step: Math.round(4 * t), a, L, limit,
    flat: L <= .5, value: held ? 1 : limit, gap: held ? 0 : excess / .75,
    scan: 2 * phase - 1, wind: Math.sin(TAU * time / (13 * RENORM_TURN))
  };
}

function makeRenormStudy(id) {
  const rec = V2_BY_ID.get(id), { accent, label, family } = rec;
  const pl = bindTimedStudy(id, renormAt, renormScore), { sample } = pl.instrument;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const view = { center: [0, 0, 0], rotMat: new Float32Array([1,0,0, 0,1,0, 0,0,1]),
    scale: 1, cxNdc: 0, cyNdc: 0, lineWidth: 1 };
  const camera = {
    view, pitch: 0, roll: 0, lens: 0,
    get energy() { return sample().gap; }
  };
  const film = makeFilm(camera, rec.duration, 3, 9, titles, [], 0, 0, .18, 3.6,
    [[1.5, 2], [3, 2], [6, 4], [9, 2], [10.5, 2]],
    t => { camera.lens = .5 + .5 * Math.cos(TAU * t / RENORM_TURN); });

  const spectrum = { accent, c: new Float64Array(11), s: new Float64Array(11), voices: [
    { name: 'sup', hz: F0 * 4, pan: 0, c: .29, s: 0 },
    { name: 'N', hz: F0 * 4, pan: 0, c: .29, s: 0 }
  ] };
  function getSpectrum() {
    spectrum.voices[1].hz = spectrum.voices[0].hz * 2 ** (sample().gap / 3);
    return spectrum;
  }

  // A cut at each ruler station, with a small fan of engraving lines inside
  // the cut. Cache the immutable part of the feather when the density changes.
  const steps = rec.max - rec.min, rails = 160;
  const upper = {}, lower = {};
  let lines, ribs, cuts, segments, span, height, full;
  function compose() {
    const w = G.cssW, h = G.cssH, small = w <= 640;
    full = isFullscreen();
    const left = small ? 14 : Math.max(84, w * .08);
    const right = small ? 14 : Math.max(127, w * .115);
    const top = full || small ? 72 : 40, bottom = P.WALL_Y * h - Math.min(50, .11 * h);
    span = w - left - right;
    height = Math.min(span * 1.32, bottom - top);
    view.cxNdc = (left - right) / w;
    view.cyNdc = 1 - (top + bottom) / h;
    view.scale = span / Math.min(w, h);
    view.rotMat[4] = height / span;
    view.lineWidth = small ? .88 : Math.min(1.08, .85 + w * .00014);
    const count = small ? 3 : w > 1600 ? 7 : 5;
    if (cuts === count) return;
    cuts = count;
    segments = small ? 24 : w > 1600 ? 48 : 36;
    ribs = Array.from({ length: (steps + 1) * cuts }, (_, i) => {
      const station = Math.floor(i / cuts), slit = (i % cuts) / (cuts - 1) - .5;
      const u = (station + .5 + .8 * slit) / (steps + 1), arch = Math.sin(PI * u);
      return {
        u, x: 1.5 * u - .79, reach: .11 + .13 * u + .365 * arch,
        width: .045 + .955 * arch ** .64, central: slit === 0
      };
    });
    lines = new LineBuf(4 * (rails + ribs.length * segments));
  }

  // The shaft carries the measurement. It bends in the wind, but across
  // the entire scan its two edges stay exactly .56 * gap units apart.
  let heave, lean;
  function spine(x) {
    return .16 * x + (1 - x * x) * (heave + lean * x);
  }
  function split(x, gap) {
    return .28 * gap * sm((.98 - Math.abs(x)) / .19);
  }
  // Read 5a/4 against 1/2 on the same 5/4 scale. Invert the bowed rib's
  // lift r(1 + bow(1-r)) so the seam is at a, not at a wind-dependent height.
  function atLift(f, bow) {
    const b = 1 + bow;
    return 2 * f / (b + Math.sqrt(b * b - 4 * bow * f));
  }
  function renderGL(PP) {
    const s = sample();
    compose();
    lines.clear();
    const gain = (G.light ? .63 : 1) * (cuts === 3 ? .79 : 1);
    const wind = P.REDUCED_MOTION ? 0 : s.wind;
    const q = P.REDUCED_MOTION ? 0 : TAU * s.phase;
    const air = 2 * q + 1.2 * wind;
    heave = .19 * Math.sin(q + wind);
    lean = .2 + .39 * Math.cos(q - wind);
    const cursor = (.5 + steps * s.phase) / (steps + 1);
    // As a goes to zero the crease really does meet the shaft. Make room
    // in the adjacent barbs, never by lifting the reading off its sample.
    const low = s.held ? 0 : sm(1 - s.a / .16);
    for (let side = -1; side <= 1; side += 2) {
      const dye = side > 0 ? P.COLORS.pink : P.COLORS.sky;
      let x = -.98, y = spine(x);
      if (s.gap || side < 0) {
        for (let j = 1; j <= rails; j++) {
          const nx = 1.96 * j / rails - .98;
          const ny = spine(nx) + side * split(nx, s.gap);
          const under = low * sm((nx + .78) / .06) * sm((.7 - nx) / .06);
          lines.seg(x, y, 0, nx, ny, 0, s.gap ? dye : P.COLORS.ice, gain * 1.45 * (1 - .86 * under));
          x = nx; y = ny;
        }
      }
      const test = side > 0 && !s.held;
      const notch = Math.round(.26 * segments);
      let lastX, lastY;
      for (const rib of ribs) {
        const { u, reach, width } = rib;
        const distance = (cursor - u) * (steps + 1);
        const wave = Math.sin(8 * u - air + side * .72);
        const flutter = Math.cos(26 * u - 3 * q + side * wind);
        const lift = width * (.875 + .093 * wave + .032 * flutter);
        const bow = .68 + .28 * wave;
        const sweep = reach * (.89 + .24 * wave), rake = .18 + .41 * Math.cos(8 * u - air);
        const exposure = gain * (rib.central ? 1.18 : .81);
        const color = Math.abs(distance) < .52 ? P.COLORS.mint : dye;
        // A dry cut centred on 2/5 stays visible even during unison. The
        // moving crease passes through it precisely as the shaft closes.
        const lo = test ? atLift(.37, bow) : 0, hi = test ? atLift(.43, bow) : 0;
        if (test && rib.central) {
          const r = atLift(s.a, bow);
          const tx = rib.x + sweep * r * (r + rake * (1 - r));
          const base = spine(tx) + split(tx, s.gap);
          const ty = base + (.955 - base) * lift * s.a;
          if (lastX !== undefined) lines.seg(lastX, lastY, 0, tx, ty, 0, P.COLORS.ice, gain * (1.8 + .65 * low));
          lastX = tx; lastY = ty;
        }
        x = rib.x; y = spine(x) + side * .28 * s.gap;
        const reachPx = .5 * height * lift * (.955 - side * y);
        const margin = .082 + low * Math.min(.18, 7 / reachPx);
        const first = test ? lo / notch : 1 / segments;
        const last = test ? (1 - hi) / (segments - notch - 1) : first;
        for (let j = 1; j <= segments; j++) {
          const r = !test || j <= notch ? first * j : hi + last * (j - notch - 1);
          const nx = rib.x + sweep * r * (r + rake * (1 - r));
          const shaft = spine(nx) + side * split(nx, s.gap);
          // Spend only the room outside this edge. Even a fully lifted vane
          // leaves the measured opening clear and cannot overshoot the tip.
          const fraction = r * (1 + bow * (1 - r));
          const ny = shaft + (side * .955 - shaft) * lift * fraction;
          if (test && j === notch + 1) { x = nx; y = ny; continue; }
          const lag = distance - (P.REDUCED_MOTION ? 0 : 2.8 * r);
          const wake = Math.max(0, 1 - Math.abs(lag) * (lag < 0 ? .93 : .32));
          const crest = Math.max(0, 1 - 5 * Math.abs(r - (.51 + .38 * wave)));
          const power = .7 + .22 * r + .64 * crest * crest + 1.45 * wake * wake;
          // Thin the engraving on both sides of the moving reading, not
          // the notch. Keep the fixed threshold distinct as they coincide.
          let relief = 1;
          if (test) {
            const mid = r - .5 * (j <= notch ? first : last);
            const distance = Math.abs(mid * (1 + bow * (1 - mid)) - s.a);
            relief -= (.88 + .1 * low) * sm(1 - distance / margin);
          } else if (low) {
            relief -= .82 * low * sm(1 - (fraction + s.a) * reachPx / 7);
          }
          lines.seg(x, y, 0, nx, ny, 0, color, exposure * power * relief);
          x = nx; y = ny;
        }
      }
    }
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
    const x = 1.5 * cursor - .79, y = spine(x), offset = .28 * s.gap;
    G.project3D(x, y + offset, 0, view.rotMat, view.center, view.scale, view.cxNdc, view.cyNdc, upper);
    G.project3D(x, y - offset, 0, view.rotMat, view.center, view.scale, view.cxNdc, view.cyNdc, lower);
  }

  // Read a vertically. Horizontal departure from the blue line is the
  // excess over one, not the norm of the coordinatewise limit.
  function profile(d, s) {
    const x = d.right - 76, w = 70, top = d.top + 17, bottom = d.bottom - 18;
    const h = bottom - top, knee = bottom - .4 * h, y = bottom - s.a * h;
    d.label('1.0075', d.right, top - 14, pink, s.held ? .5 : 1, true);
    d.label('a = 0', x, bottom + 14, muted);
    d.label('2/5', x + 11, knee, ink);
    d.line(x, bottom, x, top, sky, .87);
    d.line(x, knee, x + w, top, pink, s.held ? .25 : 1);
    for (let i = 0; i <= 10; i++) {
      const r = i === 4 ? 7 : 3, at = bottom - h * i / 10;
      d.line(x - r, at, x + r, at, i === 4 ? ink : muted, .7);
    }
    const end = x + w * s.gap;
    d.line(x - 6, y, end + 6, y, ink, 1);
    d.line(end, y - 4, end, y + 4, ink, 1);
  }

  let current, readout;
  function getReadout() {
    const s = sample();
    if (current === s) return readout;
    current = s;
    const head = `vₙ = a e₁ + eₙ  ·  a = ${s.a.toFixed(3)}`;
    const prod = s.held ? '‖vₙ‖∞ = 1' : `lim N(vₙ) ≈ ${s.value.toFixed(5)}`;
    const tapePre = s.held ? 'sup · ' : 'a ';
    const tapeCur = s.held ? '1' : s.flat ? '≤ 2/5' : '> 2/5';
    const tapePost = s.gap ? ' · split' : ' · unison';
    readout = { head, prod, tapePre, tapeCur, tapePost,
      coordName: s.held ? 'Release for N' : 'Hold for sup',
      ariaLabel: `${rec.title}. Step ${s.step}. ${head}. ${prod}. ${tapePre}${tapeCur}${tapePost}.` };
    return readout;
  }
  function drawOverlayExtra(d) {
    const s = sample(), text = getReadout();
    if (full) d.caption(text.head, text.prod, ink);
    else {
      d.label(d.small ? `a = ${s.a.toFixed(3)}` : text.head, d.left, 26, ink);
      d.label(text.prod, d.right, 26, ink, 1, true);
    }
    if (!d.small) {
      profile(d, s);
      if (s.gap) {
        d.row(upper.cssY, 'lim N', pink, upper);
        d.row(lower.cssY, 'sup', sky, lower);
      } else d.row(lower.cssY, s.held ? 'sup' : 'both', ink, lower);
      d.flush(d.left + 41);
    }
    if (s.gap) {
      d.line(upper.cssX, upper.cssY, lower.cssX, lower.cssY, ink, .83);
      d.mark(upper.cssX, upper.cssY);
    }
    d.mark(lower.cssX, lower.cssY);
  }

  const escape = str => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return Object.assign(pl, {
    film, step: film.step, renderGL, drawOverlayExtra, getSpectrum, getReadout, init: compose,
    getNotesHTML() {
      return '<h3>What this page computes</h3><p>' + escape(rec.witness) + '</p>' +
        '<h3>Reading the feather</h3><p>' + escape(rec.illustration) + '</p>' +
        '<h3>Why two fifths?</h3><p>Choose η = 1/50 and put the first coordinate test first in both lists: ' +
        'g₁(x) = x₁ and h₁(x) = 5x₁/4. No test hⱼ has norm above 5/4, since 1 − d² + d ≤ 5/4. ' +
        'So L(a e₁) = 5a/4. The first weight, 0.01, is the largest. The other weights tend to zero. ' +
        'In Lemma 2.1 the first test wins when 5a/4 exceeds 1/2. Otherwise the excess is zero.</p>' +
        '<h3>What you hear</h3><p>Two reeds start a major third apart. They meet at step 12 and separate ' +
        'again after step 36. A thumb piano follows the passing mark. The silent trace uses the same ' +
        'interval, from zero to four semitones.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = getReadout();
      return { id, family, accent, label, param: s.step, u: s.phase, formula: text.head,
        detail: text.prod, value: s.value, lines: lines.n / 2,
        metrics: { ...s, span, height, cuts, separation: lower.cssY - upper.cssY }, ...film.metrics() };
    }
  });
}
