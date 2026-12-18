// Figure 1 C and D. Adjacent entries differ in the last free bit, so each
// quantifier consumes neighbours. Keep the intermediate words for the score.
const THREE_BODY_TURN = 8;
const THREE_BODY_CASES = [false, true].map(held => {
  const quantifier = held ? '∀' : '∃';
  const prefix = ['∀', '∃', '∀', quantifier];
  const leaves = Array.from({ length: 16 }, (_, i) =>
    Number((i >> 3) === ((i >> 2) & 1) && ((i >> 1) & 1) === (i & 1)));
  const levels = [leaves];
  for (let k = 3; k >= 0; k--) {
    const row = levels[3 - k];
    const op = prefix[k] === '∀' ? Math.min : Math.max;
    levels.push(Array.from({ length: row.length / 2 }, (_, j) => op(row[2*j], row[2*j + 1])));
  }
  const truth = !!levels[4][0];

  // Pictorial scale only. On the last two facing ellipses the closer pass
  // opens into the wider interval. Measure the chord in drawing widths;
  // neither these lengths nor the clock below are Newtonian data.
  const approach = Math.acos(((truth ? 1/48 : 1/16) - .28) / .69);
  const stop = Math.acos(((truth ? 3/4 : 1/12) - .28) / .69);
  const finish = {};
  threeBodyChord(finish, stop);
  return { quantifier, prefix, leaves, levels, truth, approach, stop, finalGap: finish.gap };
});

function threeBodyChord(s, angle) {
  s.x2 = .28 + .69 * Math.cos(angle);
  s.x1 = -s.x2;
  s.y1 = s.y2 = Math.sqrt(.69 ** 2 - .28 ** 2) * Math.sin(angle);
  s.gap = Math.hypot(s.x2 - s.x1, s.y2 - s.y1) / 2;
}

// A pencil of ellipses with a common focus at body 3. The signed columns
// carry opposite directions of travel. The middle two have a=.69, ae=.28.
function threeBodyOval(s, side, u, o) {
  const bend = Math.sin(PI * u);
  const angle = side * (s.tilt + s.spread * u) + .18 * bend;
  const e = .28 / .69 + (.15 + .04 * side * s.wind) * bend;
  const a = (.97 - .14 * u * u) / (1 + e), b = a * Math.sqrt(1 - e * e);
  const c = Math.cos(angle), r = Math.sin(angle);
  o.e = e;
  o.xx = side * a * c; o.xy = -side * b * r;
  o.yx = a * r; o.yy = b * c;
}

function threeBodyAt(seconds, held = false) {
  const time = Math.max(0, seconds), turn = Math.floor(time / THREE_BODY_TURN);
  const t = time - turn * THREE_BODY_TURN, phase = t / THREE_BODY_TURN;
  const model = THREE_BODY_CASES[held ? 1 : 0];
  const leaf = Math.min(15, Math.floor(4 * t));
  const fold = t < 4 ? 0 : Math.min(4, 1 + Math.floor((t - 4) / .75));
  const target = t >= 7, step = target ? 20 : fold ? 15 + fold : leaf;
  const position = !fold ? t * 4 - leaf : target ? t - 7 : (t - 4) / .75 - fold + 1;
  const closing = sm((6.25 - t) / 2.25);
  // Both formulas scan the same sixteen assignments. Their geometry and
  // the corresponding stereo positions diverge only as X₃ is folded.
  const branch = held ? sm((t - 4) / .75) : 0;
  // Slow apsidal variation across successive impressions, independent of
  // the four Boolean operations. Draw and seek from the same absolute time.
  const wind = Math.sin(TAU * time / (11 * THREE_BODY_TURN) + .4);
  const tilt = closing * (.32 - .64 * branch + .27 * Math.sin(TAU * phase + wind));
  const spread = 1.06 - .34 * branch + .16 * wind + .14 * Math.sin(TAU * phase);
  // Ease the last assignment into the stationary crest of the first fold.
  const scan = t < 4 ? t / 2 - 1 + .5 * (4 - t) * Math.max(0, 4 * t - 15) ** 2
    : Math.cos(PI * (t - 4) / 1.5) * closing;
  const s = {
    time, turn, phase, held, solo: held, leaf, fold, step, position, target,
    quantifier: model.quantifier, truth: model.truth, leaves: model.leaves, levels: model.levels,
    finalGap: model.finalGap, wind, tilt, spread, scan: scan * .94, x3: 0, y3: 0
  };
  if (t >= 6.25) {
    s.q1 = s.q2 = mix(model.approach, model.stop, sm((t - 6.25) / .75));
    threeBodyChord(s, s.q1);
  } else {
    const travel = TAU * (6.25 - t);
    const approach = mix(THREE_BODY_CASES[0].approach, model.approach, branch);
    s.q1 = approach + .60 * travel;
    s.q2 = approach + .74 * travel;
    const o = {};
    threeBodyOval(s, -1, s.scan, o);
    s.x1 = o.xx * (o.e + Math.cos(s.q1)) + o.xy * Math.sin(s.q1);
    s.y1 = o.yx * (o.e + Math.cos(s.q1)) + o.yy * Math.sin(s.q1);
    threeBodyOval(s, 1, s.scan, o);
    s.x2 = o.xx * (o.e + Math.cos(s.q2)) + o.xy * Math.sin(s.q2);
    s.y2 = o.yx * (o.e + Math.cos(s.q2)) + o.yy * Math.sin(s.q2);
    s.gap = Math.hypot(s.x2 - s.x1, s.y2 - s.y1) / 2;
  }
  return s;
}

function makeThreeBodyStudy(id) {
  const rec = V2_BY_ID.get(id), pp = PAPERS_BY_ID.get(id);
  const { duration, accent, label, min, max } = rec;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const digits = '₀₁₂₃';
  const legends = THREE_BODY_CASES.map((model, index) => {
    const { quantifier, prefix, levels, truth } = model;
    const head = `∀X₀ ∃X₁ ∀X₂ ${quantifier}X₃ (X₀↔X₁) ∧ (X₂↔X₃)`;
    const name = (index ? 'D' : 'C') + ' · ' + quantifier + 'X₃';
    const words = levels.map(row => row.join(''));
    const end = truth ? 'true · far' : 'false · near';
    return Array.from({ length: 21 }, (_, step) => {
      let prod, tapePre, tapeCur, tapePost, detail;
      if (step < 16) {
        const bits = step.toString(2).padStart(4, '0');
        prod = `X₀X₁X₂X₃ = ${bits}  →  ${words[0][step]}`;
        tapePre = words[0].slice(0, step);
        tapeCur = words[0][step];
        tapePost = words[0].slice(step + 1);
        detail = `${bits} → ${tapeCur}`;
      } else if (step < 20) {
        const k = 19 - step, q = prefix[k] + 'X' + digits[k];
        const operation = prefix[k] === '∀' ? 'both' : 'either';
        tapePre = words[3 - k] + ' → ';
        tapeCur = words[4 - k];
        tapePost = '';
        prod = q + ' · ' + operation + ' of each pair';
        detail = q + ' → ' + tapeCur;
      } else {
        prod = `t* · ${end}`;
        tapePre = 'Fig. 1' + (index ? 'D' : 'C') + ' · ';
        tapeCur = truth ? '1' : '0';
        tapePost = truth ? ' · wide interval' : ' · close interval';
        detail = prod;
      }
      const readout = {
        head, prod, tapePre, tapeCur, tapePost, coordName: index ? 'Release for ∃' : 'Hold for ∀',
        ariaLabel: `${rec.title}. ${name}. Step ${step}. ${head}. ${prod}. ${tapePre}${tapeCur}${tapePost}.`
      };
      return { name, detail, readout };
    });
  });

  let held = false, captureHeld = false, state;
  function sample() {
    const seconds = getScoreSec(pl), alternate = held || captureHeld;
    if (!state || state.time !== seconds || state.held !== alternate) state = threeBodyAt(seconds, alternate);
    return state;
  }
  function legend(s) { return legends[s.held ? 1 : 0][s.step]; }

  const view = { center: [0, 0, 0], rotMat: new Float32Array([1,0,0, 0,1,0, 0,0,1]),
    scale: 1, cxNdc: 0, cyNdc: 0, lineWidth: 1 };
  const camera = {
    view, pitch: 0, roll: 0, lens: 0,
    get energy() { return Math.exp(-5 * sample().position); }
  };
  const film = makeFilm(camera, duration, 4, 7, titles, [], 0, 0, .18, 3.6,
    [[.6, 2], [2.6, 2], [4, 1], [4.75, 1], [5.5, 1], [6.25, 1]],
    t => { camera.register = sm((t - 6.25) / .75); });

  // Muted: carry the spacing of the same two marks into the beating of
  // two partials on the native scope. Live playback uses its stereo tap.
  const spec = { accent, c: new Float64Array(11), s: new Float64Array(11), voices: [
    { name: 'x₁', hz: F0 * 3, pan: 0, c: .29, s: 0 },
    { name: 'x₂', hz: F0 * 3, pan: 0, c: .29, s: 0 }
  ] };
  function getSpectrum() {
    spec.voices[1].hz = F0 * 3 * 2 ** sample().gap;
    return spec;
  }

  // Each assignment owns a sheaf of fine cuts. The two sides turn in
  // opposite senses around one stationary focus, without a depth pass.
  const dyes = [P.COLORS.sky, P.COLORS.pink];
  const oval = {}, marks = [{}, {}, {}];
  let lines, cos, sin, segments, cuts, span, height, full, lastTurn, lastHeld;
  function compose() {
    const w = G.cssW, h = G.cssH, small = w <= 640;
    full = isFullscreen();
    const left = small ? 14 : Math.max(76, w * .075);
    const right = small ? 14 : Math.max(124, w * .112);
    const top = full ? 70 : 39;
    const bottom = P.WALL_Y * h - Math.min(46, h * .11);
    span = w - left - right;
    height = Math.min(span * 1.14, bottom - top);
    view.scale = span / Math.min(w, h);
    view.cxNdc = (left - right) / w;
    view.cyNdc = 1 - (top + bottom) / h;
    view.rotMat[4] = height / span;
    view.lineWidth = small ? .78 : Math.min(1.03, .79 + .0001 * w);
    const n = small ? 128 : w > 1600 ? 288 : 208;
    if (segments === n) return;
    segments = n;
    cuts = small ? 3 : 5;
    cos = new Float64Array(n + 1);
    sin = new Float64Array(n + 1);
    for (let j = 0; j <= n; j++) {
      cos[j] = Math.cos(TAU * j / n);
      sin[j] = Math.sin(TAU * j / n);
    }
    lines = new LineBuf(4 * n * (16 * cuts + 2) + 16);
  }

  function engrave(s, side, u, dye, weight, head, live) {
    threeBodyOval(s, side, u, oval);
    const { e, xx, xy, yx, yy } = oval;
    let x = xx * (e + 1), y = yx * (e + 1);
    for (let j = 1; j <= segments; j++) {
      const a = e + cos[j], b = sin[j];
      const nx = xx * a + xy * b, ny = yx * a + yy * b;
      const offset = j / segments - head;
      const age = offset - Math.floor(offset);
      const wake = Math.max(0, 1 - 3 * age);
      lines.seg(x, y, 0, nx, ny, 0, dye, weight * (.77 + 1.34 * wake * wake));
      if (live && !(j % 2)) {
        // Constant eccentric-anomaly notches on the moving reference curve.
        const r = j % (segments / 8) ? .009 : .026;
        lines.seg(nx, ny, 0, nx + r * (xx * cos[j] + xy * b),
          ny + r * (yx * cos[j] + yy * b), 0, dye, .7 * weight);
      }
      x = nx; y = ny;
    }
  }

  function renderGL(PP) {
    const s = sample();
    if (lastTurn !== s.turn || lastHeld !== s.held) G.clearTrails();
    lastTurn = s.turn; lastHeld = s.held;
    compose();
    lines.clear();
    const gain = (G.light ? .64 : 1) * (G.cssW <= 640 ? .89 : 1);
    const level = s.levels[s.fold];
    const stride = 1 << s.fold;
    // At a quantifier, gather neighbouring bundles by twos. Retain the
    // fine registration of the earlier branches inside each new bundle.
    const fold = s.fold ? sm(s.target ? 1 : s.position * 1.48) : 0;
    const depth = s.fold ? s.fold - 1 + fold : 0;
    const gather = .58 * Math.min(1, depth);
    // During X₃, open only the four pairs with one match and one miss.
    // Narrow their cuts as the centres part, keeping each pair in its lane.
    const part = s.fold === 1 ? 4 * fold * (1 - fold) : 0;
    for (let k = 0; k < 2; k++) {
      const side = k ? 1 : -1;
      const head = (k ? s.q2 : s.q1) / TAU;
      for (let i = 0; i < 16; i++) {
        const group = i >> s.fold;
        const v = (i + .5) / 8 - 1, parent = (group + .5) * stride / 8 - 1;
        const prev = parent + ((i & (stride >> 1)) ? 1 : -1) * stride / 32;
        // A passing bundle closes on its parent; a failed one stays
        // splayed. Interpolate the two endpoints, not the truth test.
        const incoming = s.fold ? s.levels[s.fold - 1][i >> (s.fold - 1)] : level[group];
        const start = s.fold > 1 ? mix(v, prev, incoming ? .74 : .32) : v;
        const split = part && s.leaves[i] !== s.leaves[i ^ 1] ? part : 0;
        const centre = mix(start, mix(v, parent, level[group] ? .74 : .32), fold)
          + ((i & 1) ? .036 : -.036) * split;
        const bit = mix(incoming, level[group], fold);
        const seen = s.fold || i <= s.leaf;
        const focus = Math.max(0, 1 - 4 * Math.abs(v - s.scan));
        const weight = gain * (seen ? .26 + .62 * bit : .19) * (1 + .65 * focus)
          * (1 - .09 * depth);
        const width = .103 * (1 - .4 * gather) * (1 - .65 * split);
        for (let j = 0; j < cuts; j++) {
          const r = j / (cuts - 1) - .5;
          const u = centre + width * r;
          engrave(s, side, u, dyes[k], weight * (r === 0 ? 1.18 : .72), head + .17 * v, false);
        }
      }
      engrave(s, side, s.scan, dyes[k], gain * (1.48 + .48 * camera.register), head, true);
    }
    // The final chord is horizontal. A semitone occupies 1/12 of the
    // drawing width (two world units); the two bodies cap the interval.
    if (s.target) {
      const intervals = Math.round(12 * s.gap);
      const r = 9 / height;
      for (let j = 1; j < intervals; j++) {
        const x = mix(s.x1, s.x2, j / intervals);
        lines.seg(x, s.y1 - r, 0, x, s.y1 + r, 0, P.COLORS.white, 1.25);
      }
    }
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
  }

  // A small marginal tree is a register of the actual finite computation.
  // The arcing lines on the plate are deliberately not an encounter count.
  function tree(d, s) {
    const x0 = d.right - 85, top = d.top, h = d.bottom - top;
    const dy = h / 16;
    for (let k = 0; k <= s.fold; k++) {
      const row = s.levels[k], x = x0 + 20 * k, pitch = dy * (1 << k);
      for (let j = 0; j < row.length; j++) {
        const y = top + (j + .5) * pitch;
        const seen = k || j <= s.leaf;
        const live = k === s.fold && (k || j === s.leaf);
        const col = !seen ? muted : row[j] ? mint : ink;
        if (k) {
          // At max the ones decide; at min the zeros decide. Keep the
          // losing input visible so the C/D switch can be read in place.
          const children = s.levels[k - 1];
          for (let b = 0; b < 2; b++) {
            const decisive = children[2 * j + b] === row[j];
            const y0 = y + (2 * b - 1) * pitch / 4;
            d.line(x - 16, y0, x, y, col, decisive ? (live ? .96 : .58) : .16);
          }
        }
        d.line(x, y, x + 4, y, col, !seen ? .24 : live ? 1 : .72);
        if (seen && row[j]) d.line(x + 2, y - 2, x + 2, y + 2, col, .96);
        if (live && !k) d.line(x - 9, y, x - 3, y, sky, 1);
      }
    }
  }

  function drawOverlayExtra(d) {
    const s = sample(), text = legend(s);
    const a = marks[0], b = marks[1], c = marks[2];
    G.project3D(s.x1, s.y1, 0, view.rotMat, view.center, view.scale, view.cxNdc, view.cyNdc, a);
    G.project3D(s.x2, s.y2, 0, view.rotMat, view.center, view.scale, view.cxNdc, view.cyNdc, b);
    G.project3D(s.x3, s.y3, 0, view.rotMat, view.center, view.scale, view.cxNdc, view.cyNdc, c);
    if (full) d.caption(text.readout.head, text.readout.prod, ink);
    else {
      d.label(text.name, d.left, 26, ink);
      d.label(text.detail, d.right, 26, ink, 1, true);
    }
    if (!d.small) {
      tree(d, s);
      d.row(a.cssY, 'x₁', sky, a);
      d.row(b.cssY, 'x₂', pink, b);
      d.row(c.cssY, 'x₃', mint, c);
      d.flush(d.left + 24);
    }
    d.line(a.cssX, a.cssY, b.cssX, b.cssY, ink, s.target ? 1 : .56);
    d.mark(a.cssX, a.cssY); d.mark(b.cssX, b.cssY); d.mark(c.cssX, c.cssY);
  }

  const ticks = Array.from({ length: max - min + 1 }, (_, i) => ({
    pos: i / (max - min), label: i % 4 ? '' : String(i + min), major: !(i % 4)
  }));
  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const pl = {
    id, title: rec.title, subtitle: rec.subtitle, era: rec.era, family: rec.family, domain: rec.domain,
    ints: rec.ints, accent, date: pp.date, lab: pp.lab, system: pp.system, status: pp.status,
    paperTitle: pp.paper_title, paperUrl: pp.paper_url,
    composerSeed: { id, domain: rec.domain, ints: rec.ints, tempo: rec.tempo },
    paramMin: min, paramMax: max, paramDefault: rec.start, paramLabel: label, discrete: true,
    rulerTicks: ticks, detents: ticks.map(t => t.pos), film, step: film.step, orthographic: true,
    instrument: { sample, score: threeBodyScore, capture(input) { captureHeld = !!input?.held; } },
    renderGL, drawOverlayExtra, getSpectrum,
    init() { compose(); },
    reset() { captureHeld = held = false; setScoreSec(pl, 0); film.reset(); },
    getReadout() { return legend(sample()).readout; },
    setParam(v) {
      const step = Math.min(max, Math.max(min, Math.round(v)));
      const t = sample().turn * THREE_BODY_TURN + (step < 16 ? step / 4 : 4 + .75 * (step - 16));
      G.clearTrails();
      setScoreSec(pl, t);
      film.seek(t);
    },
    getParam() { return sample().step; },
    getSeedU() { return sample().phase; },
    onPointerDown() { captureHeld = false; held = true; return true; },
    onPointerMove() { return held; },
    onPointerUp() { held = false; },
    getNotesHTML() {
      return '<h3>What this page computes</h3><p>' + escape(rec.witness) + '</p>' +
        '<h3>What the ellipses illustrate</h3><p>' + escape(rec.illustration) + '</p>' +
        '<h3>Reading the drawing</h3><p>Each assignment has a bundle of curves. The brighter bundles ' +
        'carry a true answer. On wide screens the tree at the right records each pairing: a plus means ' +
        'true and a dash means false. The ruler lets you stop on any step.</p>' +
        '<h3>What you hear</h3><p>At the target time the wide interval is a major sixth, the narrow one ' +
        'a minor second. When muted, the two waves below the drawing beat against each other ' +
        'according to the changing gap.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = legend(s);
      return {
        id, family: rec.family, accent, label, param: s.step, u: s.phase,
        formula: text.readout.head, detail: text.readout.prod, value: text.detail,
        lines: lines.n / 2, metrics: { ...s, span, height, cuts }, ...film.metrics()
      };
    }
  };
  return pl;
}
