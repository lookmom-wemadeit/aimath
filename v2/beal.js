// One sweep, two bars. Each base n contributes the zeros i/n of a standing
// wave. In the half-open interval [0, 1) all three vanish together at j/g.
const BEAL_TURN = 5;
const BEAL_CASES = [
  [[3, 6, 3], [3, 3, 5]],
  [[2, 4, 8], [8, 4, 3]],
  [[7, 7, 14], [3, 4, 3]],
  [[3, 18, 9], [6, 3, 4]],
  [[4, 16, 8], [10, 5, 7]],
  [[9, 18, 9], [3, 3, 4]],
  [[15, 15, 30], [4, 5, 4]],
  [[17, 34, 17], [4, 4, 5]]
].map(([bases, powers]) => {
  const gcd = bases.reduce((a, b) => {
    while (b) {
      const r = a % b;
      a = b;
      b = r;
    }
    return a;
  });
  let prime = 2;
  while (gcd % prime) prime++;
  return { bases, powers, gcd, prime };
});

function bealAt(seconds, solo = false) {
  const time = Math.max(0, seconds);
  const turn = Math.floor(time / BEAL_TURN);
  const phase = (time - turn * BEAL_TURN) / BEAL_TURN;
  const i = turn % BEAL_CASES.length;
  const { bases, powers, gcd, prime } = BEAL_CASES[i];
  return { time, turn, phase, example: i + 1, bases, powers, gcd, prime, solo };
}

function makeBealStudy(id) {
  const rec = V2_BY_ID.get(id), pp = PAPERS_BY_ID.get(id);
  const { duration, accent, label, min, max } = rec;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const letters = ['A', 'B', 'C'];
  const superscript = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const legends = BEAL_CASES.map(({ bases, powers, gcd, prime }) => {
    const terms = bases.map((base, i) => base + String(powers[i]).replace(/\d/g, d => superscript[d]));
    return {
      equation: `${terms[0]} + ${terms[1]} = ${terms[2]}`,
      result: `gcd(${bases.join(', ')}) = ${gcd} · common prime ${prime}`,
      labels: bases.map((base, i) => letters[i] + '=' + base),
      nodes: 'g=' + gcd,
      spacing: '1/p=1/' + prime,
      count: ' · ' + gcd + ' unisons per sweep'
    };
  });

  let solo = false, state;
  function sample() {
    const seconds = getScoreSec(pl);
    if (!state || state.time !== seconds || state.solo !== solo) state = bealAt(seconds, solo);
    return state;
  }

  // The standard study reel drives the shallow camera turn and its persistence.
  // The contacts still follow the unwarped score clock through all eight examples.
  const view = { center: [0, 0, 0], rotMat: null, scale: 1, cxNdc: 0, cyNdc: 0, lineWidth: 1 };
  const camera = {
    view, lens: 0,
    get energy() {
      const s = sample(), beat = s.phase * s.gcd;
      return Math.exp(-5 * (beat - Math.floor(beat)));
    }
  };
  const beats = [[.35, 2], [3.2, 2.6], [6, 2.2], [8.8, 2.6], [11.3, 2.6]];
  const film = makeFilm(camera, duration, .27 * duration, .73 * duration, titles, [],
    0, 1, .14, 3.8, beats.map(([hit, travel]) => [hit * duration / 12, travel * duration / 12]), () => {
      camera.lift = Math.sin(camera.yaw);
      camera.sway = Math.cos(camera.yaw);
    });

  // The silent trace spans exactly one sweep. The shell samples its
  // analytic trace over [-1,1], so order n needs n/2 cycles per unit and
  // an alternating sign to put the first maximum at the left endpoint.
  const spectra = new Map();
  function getSpectrum() {
    const s = sample();
    const index = s.solo ? -s.example : s.example;
    if (spectra.has(index)) return spectra.get(index);
    const spec = { accent, c: new Float64Array(11), s: new Float64Array(11), voices: [] };
    const counts = s.solo ? [s.gcd] : s.bases;
    for (let i = 0; i < counts.length; i++) {
      for (let k = 1; k <= 4; k++) {
        const n = counts[i] * k;
        const gain = .04 * (5 - k) / counts.length;
        spec.voices.push({
          name: (s.solo ? 'ABC' : letters[i]) + k, hz: F0 * n / 2, pan: 0,
          c: n % 2 ? -gain : gain, s: 0
        });
      }
    }
    limitSpectrum(spec);
    spectra.set(index, spec);
    return spec;
  }

  // Sample each half-wave separately, including both zeros exactly. A single
  // segment batch is kept in longitudinal order: the sweep changes only the
  // two exposure entries in each segment, never its position or dye.
  const dyes = [P.COLORS.sky, P.COLORS.pink, P.COLORS.mint];
  const names = [P.CSS_COLORS.sky, P.CSS_COLORS.pink, P.CSS_COLORS.mint];
  const rows = Array.from({ length: 3 }, () => ({ point: {}, offset: 0, steps: 0, amplitude: 0 }));
  const anchors = rows.slice();
  const point = {};
  const byHeight = (a, b) => a.point.cssY - b.point.cssY;
  let lines, threads, shape, full, span, tilt, woven;

  function weave(s) {
    const narrow = G.cssW <= 640;
    const count = narrow ? 25 : 33;
    if (shape === s.example && threads === count) return;
    threads = count;
    shape = s.example;
    // Reserve one axis, three moving radii and the non-shared cuts.
    let capacity = 8;
    for (let i = 0; i < 3; i++) {
      const n = s.bases[i], row = rows[i];
      row.index = i;
      row.amplitude = .48 * (3 / n) ** .35;
      row.steps = n * Math.max(narrow ? 13 : 19, Math.ceil((narrow ? 120 : 216) / n));
      capacity += 2 * (threads * row.steps + n - s.gcd);
    }
    if (!lines || lines.a.length < capacity * 7) lines = new LineBuf(capacity);
    lines.clear();
    const cos = new Float64Array(threads), sin = new Float64Array(threads);
    for (let k = 0; k < threads; k++) {
      const v = 2 * k / (threads - 1) - 1;
      cos[k] = Math.cos(.445 * v);
      sin[k] = Math.sin(.445 * v);
    }
    for (let i = 0; i < 3; i++) {
      const row = rows[i], n = s.bases[i], steps = row.steps;
      const perLobe = steps / n;
      row.offset = lines.n * 7;
      let x = -1.3, y = 0, z = 0;
      for (let j = 1; j <= steps; j++) {
        const u = j / steps, angle = TAU * i / 3 + .29 * Math.sin(TAU * u);
        const r = j % perLobe ? row.amplitude * Math.sin(PI * n * u) : 0;
        const x1 = 2.6 * u - 1.3, y1 = r * Math.cos(angle), z1 = r * Math.sin(angle);
        for (let k = 0; k < threads; k++) {
          const a = cos[k], b = sin[k];
          lines.seg(x, a * y - b * z, b * y + a * z, x1, a * y1 - b * z1, b * y1 + a * z1, dyes[i], 0);
        }
        x = x1; y = y1; z = z1;
      }
    }
    woven = lines.n;
  }

  // A shallow axial turn separates equal frequencies without displacing a
  // single node. Fit the projected weave, reserving space for the scope and
  // the native drafting columns. No camera motion in reduced-motion mode.
  function compose(s) {
    const w = G.cssW, h = G.cssH;
    const small = w <= 640;
    full = isFullscreen();
    camera.pitch = .52 + .29 * (P.REDUCED_MOTION ? 0 : camera.lift);
    camera.yaw = (.24 + .07 * (P.REDUCED_MOTION ? 1 : camera.sway)) * Math.min(1, 8 / Math.max(...s.bases));
    camera.roll = small ? .31 : .126;
    const m = view.rotMat = G.buildRotMat(camera.yaw, camera.pitch, camera.roll, false);
    let left = Infinity, right = -Infinity, low = Infinity, high = -Infinity;
    const a = lines.a;
    // Five equally spaced meridians bound each 51-degree fan to within
    // 0.7% of its radius. All the remaining samples stay inside the inset.
    const skip = 14 * ((threads - 1) / 4);
    for (let j = 0; j < 3; j++) {
      const row = rows[j];
      for (let k = 0; k < row.steps; k++) {
        let offset = row.offset + k * threads * 14;
        for (let p = 0; p <= 4; p++, offset += skip) {
          const x = a[offset], y = a[offset + 1], z = a[offset + 2];
          const u = m[0] * x + m[3] * y + m[6] * z;
          const v = m[1] * x + m[4] * y + m[7] * z;
          left = Math.min(left, u); right = Math.max(right, u);
          low = Math.min(low, v); high = Math.max(high, v);
        }
      }
    }
    left = Math.min(left, 1.3 * m[0]); right = Math.max(right, 1.3 * m[0]);
    low = Math.min(low, 1.3 * m[1]); high = Math.max(high, 1.3 * m[1]);
    const x0 = small ? 16 : Math.max(87, .1 * w);
    const x1 = small ? w - 16 : Math.min(.863 * w, w - (full ? 144 : 119));
    const top = small ? (full ? 88 : 42) : full ? 67 : Math.max(17, .045 * h);
    const bottom = P.WALL_Y * h - Math.min(46, .105 * h);
    const sx = (x1 - x0) / (right - left);
    const sy = Math.min((bottom - top) / (high - low), sx * (small ? 1.66 : 1.25));
    view.scale = 2 * sx / Math.min(w, h);
    view.cxNdc = (x0 + x1 - sx * (left + right)) / w - 1;
    view.cyNdc = 1 - (top + bottom + sy * (high + low)) / h;
    for (let j = 1; j < 9; j += 3) m[j] *= sy / sx;
    view.lineWidth = small ? .76 : Math.min(1.12, .87 + .00012 * w);
    span = sx * m[0] * 2.6;
    tilt = m[1] / m[0];
  }

  // Only the paper weave recedes. Measure the separation of the actual
  // projected midlines; neither the contacts nor their attack move.
  function paperCrowding(s) {
    for (let i = 0; i < 3; i++) midline(rows[i], s.phase);
    let nearest = 24 * 24;
    for (let i = 0; i < 3; i++) {
      const a = rows[i].point, b = rows[(i + 1) % 3].point;
      const dx = a.cssX - b.cssX, dy = a.cssY - b.cssY;
      nearest = Math.min(nearest, dx * dx + dy * dy);
    }
    return sm((24 - Math.sqrt(nearest)) / 12);
  }

  function renderGL(PP) {
    const s = sample();
    // A new set of nodes is a cut, not motion of the preceding threads.
    if (shape !== s.example) G.clearTrails();
    weave(s);
    compose(s);
    const data = lines.a;
    const level = (G.light ? .57 : .91) * (G.cssW <= 640 ? .78 : 1);
    // Leave the warp visible between adjacent unisons, but clear a few
    // screen pixels around each cut. The full five-second sweep stays put.
    const stepPixels = span / s.gcd;
    const cutScale = Math.max(5, stepPixels / 5);
    const joined = joinedBeat(s) >= 0;
    const crowd = G.light && !s.solo && !joined ? paperCrowding(s) : 0;
    const m = view.rotMat, pixels = span / (2.6 * m[0]);
    for (let i = 0; i < 3; i++) {
      const row = rows[i];
      let offset = row.offset + 6;
      for (let j = 0; j < row.steps; j++) {
        const u = (j + .5) / row.steps;
        const travel = Math.abs(u - s.phase);
        const local = Math.min(travel, 1 - travel) * 13;
        const crest = Math.max(0, 1 - local * local);
        const beat = u * s.gcd;
        const distance = Math.abs(beat - Math.round(beat));
        const node = Math.max(0, 1 - 6 * distance);
        const gate = s.solo ? .19 + .81 * node * node : 1;
        const cut = Math.max(0, 1 - distance * cutScale);
        const exposure = level * gate * (.88 + .77 * crest * crest) * (1 - .78 * cut * cut);
        const end = offset + threads * 14;
        if (!crowd || travel * span > 16 + 2 * row.amplitude * pixels) {
          for (; offset < end; offset += 14) data[offset] = data[offset + 7] = exposure;
          continue;
        }
        // Fade the fibres themselves over a soft patch at each longitude.
        // Interpolate at both ends so even a steep lobe stays continuous.
        for (; offset < end; offset += 7) {
          const x = data[offset - 6] - row.x, y = data[offset - 5] - row.y, z = data[offset - 4] - row.z;
          const dx = pixels * (m[0] * x + m[3] * y + m[6] * z);
          const dy = pixels * (m[1] * x + m[4] * y + m[7] * z);
          const fade = sm((16 * 16 - dx * dx - dy * dy) / (16 * 16 - 6 * 6));
          data[offset] = exposure * (1 - .93 * crowd * fade);
        }
      }
    }
    // Take a section through the three central longitudes at the very
    // same u. A single zero loses one radius; a unison loses all three.
    lines.n = woven;
    lines.seg(-1.3, 0, 0, 1.3, 0, 0, P.COLORS.ice, s.solo ? .68 : .38);
    if (!s.solo) {
      const x = 2.6 * s.phase - 1.3;
      const beat = s.phase * s.gcd;
      const radiusInk = 1.16 * sm(Math.abs(beat - Math.round(beat)) * stepPixels / 17);
      const cut = 8 / (view.scale * Math.min(G.cssW, G.cssH) * view.rotMat[4]);
      for (let i = 0; i < 3; i++) {
        const n = s.bases[i], row = rows[i];
        for (let j = 1; j < n; j++) {
          if (j * s.gcd % n === 0) continue;
          const node = 2.6 * j / n - 1.3;
          lines.seg(node, -cut, 0, node, cut, 0, dyes[i], 1.3);
        }
        if (!joined) {
          if (!G.light) longitude(row, s.phase);
          lines.seg(x, 0, 0, row.x, row.y, row.z, dyes[i], radiusInk);
        }
      }
    }
    PP.gfx.drawLines(data, lines.n, 'LINES', view);
  }

  function projected(x, y, z, out) {
    return G.project3D(x, y, z, view.rotMat, view.center, view.scale, view.cxNdc, view.cyNdc, out);
  }

  // Read the central longitude directly from the line batch. This also
  // keeps leaders and contacts registered on low-density phone meshes.
  function longitude(row, u) {
    const f = u * row.steps, j = Math.min(row.steps - 1, Math.floor(f));
    const o = row.offset + 14 * (j * threads + (threads >> 1));
    const t = f - j, a = lines.a;
    row.x = mix(a[o], a[o + 7], t);
    row.y = mix(a[o + 1], a[o + 8], t);
    row.z = mix(a[o + 2], a[o + 9], t);
  }

  function midline(row, u) {
    longitude(row, u);
    return projected(row.x, row.y, row.z, row.point);
  }

  function labels(d, s, text) {
    if (full) d.caption(text.equation, text.result, ink);
    if (d.small) {
      const y = full ? 69 : 26;
      for (let i = 0; i < 3; i++) d.label(text.labels[i], d.left + i * 42, y, names[i]);
      d.label(text.nodes + ' · ' + text.spacing, d.right, y, ink, 1, true);
      return;
    }
    for (let i = 0; i < 3; i++) midline(rows[i], .32 / s.bases[i]);
    anchors.sort(byHeight);
    let last = d.top - d.step;
    for (let i = 0; i < 3; i++) {
      const row = anchors[i], p = row.point, dye = names[row.index];
      const y = Math.min(d.bottom - (2 - i) * d.step, Math.max(last + d.step, p.cssY));
      d.label(text.labels[row.index], d.left, y, dye);
      d.line(d.left + 34, y, d.left + 45, y, dye, .73);
      d.line(d.left + 45, y, p.cssX, p.cssY, dye, .41);
      last = y;
    }
    // One full unit of phase. The brighter ticks are the p witnesses,
    // not g copies of a prime; the upper boundary begins the next sweep.
    const top = d.top + 19, bottom = d.bottom - 4, height = bottom - top;
    d.line(d.x, top, d.x, bottom, muted, .68);
    d.label(text.nodes, d.right, top - 15, ink, 1, true);
    d.label(text.spacing, d.right, bottom, ink, 1, true);
    for (let j = 0; j < s.gcd; j++) {
      const major = j * s.prime % s.gcd === 0;
      d.tick(bottom - height * j / s.gcd, major ? ink : muted, major ? 6 : 3);
    }
    d.tick(bottom - height * s.phase, names[0], 8);
  }

  function joinedBeat(s) {
    const crossing = s.phase * s.gcd;
    // A crossing can fall between video frames. During its short attack,
    // hold just the struck node; no trail, size envelope or early arrivals.
    const beat = Math.min(s.gcd - 1, Math.floor(crossing + 1e-12));
    return (crossing - beat) * BEAL_TURN < .055 * s.gcd ? beat : -1;
  }

  function contacts(d, s) {
    const beat = joinedBeat(s), joined = beat >= 0;
    // Every common zero is a short transverse incision. The prime subset
    // falls at k/p, and the right endpoint is deliberately not counted.
    const norm = 1 / Math.sqrt(1 + tilt * tilt);
    for (let j = 0; j < s.gcd; j++) {
      if (joined && j === beat) continue;
      const major = j * s.prime % s.gcd === 0;
      const p = projected(2.6 * j / s.gcd - 1.3, 0, 0, point);
      // Composite gcd: the long cuts every g/p steps group the shorter
      // shared cuts, distinct from the coloured single-wave incisions.
      const r = (major ? (s.gcd > s.prime ? 9 : 6) : 4.5) * norm;
      d.line(p.cssX - tilt * r, p.cssY - r, p.cssX + tilt * r, p.cssY + r, ink, major || s.solo ? 1 : .82);
    }
    if (s.solo && !joined) return;
    const count = joined ? 1 : 3;
    for (let i = 0; i < count; i++) {
      const p = joined ? projected(2.6 * beat / s.gcd - 1.3, 0, 0, point) : midline(rows[i], s.phase);
      d.mark(p.cssX, p.cssY);
    }
  }

  function drawOverlayExtra(d) {
    const s = sample();
    labels(d, s, legends[s.example - 1]);
    contacts(d, s);
  }

  function getReadout() {
    const s = sample(), text = legends[s.example - 1];
    return {
      head: text.equation, prod: text.result, tapePre: 'example ', tapeCur: String(s.example),
      tapePost: text.count, coordName: s.solo ? 'Unisons only' : 'Hold for unisons',
      ariaLabel: `${rec.title}. Example ${s.example} of ${max}. ${text.equation}. ${text.result}. ` +
        `${s.gcd} unisons per sweep. ${s.solo ? 'Unisons only.' : 'All contacts.'}`
    };
  }

  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const ticks = BEAL_CASES.map((_, i) => ({ pos: i / (max - min), label: String(i + 1), major: true }));
  const pl = {
    id, title: rec.title, subtitle: rec.subtitle, era: rec.era, family: rec.family, domain: rec.domain,
    ints: rec.ints, accent, date: pp.date, lab: pp.lab, system: pp.system, status: pp.status,
    paperTitle: pp.paper_title, paperUrl: pp.paper_url,
    composerSeed: { id, domain: rec.domain, ints: rec.ints, tempo: rec.tempo },
    paramMin: min, paramMax: max, paramDefault: rec.start, paramLabel: label, discrete: true,
    rulerTicks: ticks, detents: ticks.map(t => t.pos), film, step: film.step, orthographic: true,
    instrument: { sample, score: bealScore }, renderGL, drawOverlayExtra, getSpectrum, getReadout,
    init() { weave(sample()); },
    reset() { solo = false; film.reset(); setScoreSec(pl, 0); },
    setParam(v) {
      const example = Math.min(max, Math.max(min, Math.round(v)));
      const s = sample();
      const t = (s.turn - s.example + example) * BEAL_TURN;
      if (example === s.example && t !== s.time) G.clearTrails();
      setScoreSec(pl, t);
      film.seek(t);
    },
    getParam() { return sample().example; },
    getSeedU() { return sample().phase; },
    onPointerDown() { solo = true; return true; },
    onPointerMove() { return solo; },
    onPointerUp() { solo = false; },
    getNotesHTML() {
      return '<h3>What this page computes</h3><p>' + escape(rec.witness) + '</p>' +
        '<h3>What the waves illustrate</h3><p>' + escape(rec.illustration) + '</p>' +
        '<h3>Controls</h3><p>Choose an example on the ruler. Hold the field or press and hold H ' +
        'to isolate the shared nodes. Release to hear all three parts without losing your place.</p>' +
        '<h3>What you hear</h3><p>Each wave sounds at its zeros. When all three meet, a common tone ' +
        'joins them. When muted, the trace shows four harmonics of each contact pattern over one sweep.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = legends[s.example - 1];
      return {
        id, family: rec.family, accent, label, param: s.example, u: s.phase,
        formula: text.equation, detail: text.result, value: s.example + text.count,
        lines: lines.n / 2, metrics: { ...s, threads, nodes: s.gcd, witnesses: s.prime, span }, ...film.metrics()
      };
    }
  };
  return pl;
}
