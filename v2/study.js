// Shared runtime for the v2 studies. Concatenated inside the shell IIFE after the v1 plates and before
// the plates_v2_<batch>.js files, so P, G, aim, fit, project, makeFilm, rush, bank, LineBuf, PtBuf,
// MATERIAL, limitSpectrum, V2 and PAPERS_BY_ID are in scope.
//
//   P.registerPlate(makeStudy(id, function init(g) { ...; return function update(x, u, act) {...}; }));
//
// Optional third argument: { yaw: [-18, 10], pitch: [13, 18] } in degrees at opening and midpoint.
// With byParam: true the angles instead correspond to the ruler's minimum and maximum.
// axis: 2–4 increasing input values from min to max. axisLabel(v) formats only the vertical dial.
// A study supplies mathematics and emitted geometry (g.line, g.point, g.mesh). This runtime owns
// the film, camera fit, controls, readout, spectrum, notes and debug surface, so a plate behaves like
// every other plate in the suite.
let makeStudy;
{
  // Palette name -> silk role. Roles 1/2/4/5 are pink/mint/ice/floss dyes; role 3 is plain sky.
  // foam has no dye of its own (it is mint's tint) and white has no dye (ice's tint is the nearest
  // near-white), so they map to mint and ice.
  const ROLE = { sky: 3, pink: 1, mint: 2, ice: 4, floss: 5, foam: 2, white: 4 };
  const ROMAN = ['I', 'II', 'III'];
  const LINE_GAIN = 1.5, LINE_MAX = 2, POINT_GAIN = 1.6, POINT_MAX = 1.45;
  const SIZE_GAIN = 1.35, SIZE_MIN = 1.6, SIZE_MAX = 14;
  const MESH_ENERGY = 2.6;
  const SCALE_CAP = 8, BIG = 64;
  const RISE_TAU = .35, CENTER_TAU = .35, TRACK_TAU = .5;
  // v1's whip schedule (sums to one 12 s reel), stretched to the plate's own duration.
  const BEATS = [[.35, 2], [3.2, 2.6], [6, 2.2], [8.8, 2.6], [11.3, 2.6]];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const clip = (s, n) => {
    s = s == null ? '' : String(s);
    return s.length > n ? s.slice(0, n - 1) + '\u2026' : s;
  };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const gridIndices = new Map();
  const indicesFor = (nu, nv) => {
    const key = nu * 65536 + nv;
    let idx = gridIndices.get(key);
    if (!idx) { idx = G.buildGridIndices(nu, nv); gridIndices.set(key, idx); }
    return idx;
  };

  makeStudy = function (id, initFn, { yaw = [-18, 10], pitch = [13, 18], byParam = false, axis, axisLabel } = {}) {
    const rec = V2.find((r) => r.id === id);
    if (!rec || !(rec.max > rec.min)) throw new Error('makeStudy: no study record for ' + id);
    const pp = PAPERS_BY_ID.get(id) || {};
    const min = rec.min, max = rec.max, range = max - min, step = rec.step || 0;
    const D = rec.duration, u0 = clamp((rec.start - min) / range, 0, 1);
    const accent = P.COLORS[rec.accent] ? rec.accent : 'sky';
    const accentRGB = P.COLORS[accent], accentCss = P.CSS_COLORS[accent] || ink;
    const label = clip(rec.label, 24);

    const fmt = (v) => Number.isInteger(v) ? String(v) : String(+v.toPrecision(4));
    const formatTick = axisLabel ?? fmt;
    const axisTicks = (axis ?? [min, max]).map(v => ({
      pos: (v - min) / range, label: clip(formatTick(v), 10)
    }));
    const valueOf = (u) => {
      let v = min + clamp(u, 0, 1) * range;
      if (step > 0) v = Math.min(max, +(min + Math.round((v - min) / step) * step).toFixed(9));
      return v;
    };

    const S = {
      yaw: yaw[0] * DEG, pitch: pitch[0] * DEG, roll: 0, lens: .18, energy: 1, track: 1, u: u0,
      userYaw: 0, userPitch: 0,
      view: null
    };

    // Param walk: start -> far end (act I), across to the other end (act II), home (act III).
    const hi = u0 < .5 ? 1 : 0;
    let e2 = 1 - hi;
    if (Math.abs(e2 - u0) < .12) e2 = .5;
    const film = makeFilm(S, D, .27 * D, .73 * D,
      rec.acts.map((a, i) => ROMAN[i] + ' \u00b7 ' + clip(a, 20).toUpperCase()), ['u'],
      yaw[0], 0, .14, 3.8, BEATS.map(([h, tr]) => [h * D / 12, tr * D / 12]), (t) => {
        S.u = u0 + (hi - u0) * rush(t, .17 * D, .085 * D) + (e2 - hi) * rush(t, .5 * D, .17 * D)
            + (u0 - e2) * rush(t, .83 * D, .085 * D);
        S.energy = .96 + .1 * bank(t, .5 * D, .3 * D);
      });

    // ---- geometry store (allocated on first use, reused for every update) ----
    let L, pts, tg, pool, bbox, harm;
    let tgN = 0, tgView = null, tgViewN = -1;
    let meshN = 0, meshVerts = 0, bad = 0, maxSize = 3;
    let spec = null, ro = null, upd = null, curX = NaN, curAct = 0, curU = u0, ready = false;

    const g = {
      accent,
      line(x1, y1, z1, x2, y2, z2, color, alpha) {
        const t = x1 + y1 + z1 + x2 + y2 + z2;
        if (t - t !== 0) { bad++; return; }
        let c = P.COLORS[color];
        if (!c) { if (color !== undefined) bad++; c = accentRGB; }
        L.seg(x1, y1, z1, x2, y2, z2, c, Math.min(LINE_MAX, (alpha === undefined ? .35 : alpha) * LINE_GAIN));
      },
      point(x, y, z, color, alpha, size, target) {
        const t = x + y + z;
        if (t - t !== 0) { bad++; return; }
        let c = P.COLORS[color];
        if (!c) { if (color !== undefined) bad++; c = accentRGB; }
        const s = size === undefined ? 3 : size;
        if (target) {
          if (tgN === tg.length) { const b = new Int32Array(tgN * 2); b.set(tg); tg = b; tgViewN = -1; }
          tg[tgN++] = pts.n;
        }
        if (s > maxSize) maxSize = s;
        pts.add(x, y, z, c, Math.min(POINT_MAX, (alpha === undefined ? .68 : alpha) * POINT_GAIN),
          clamp(s * SIZE_GAIN, SIZE_MIN, SIZE_MAX));
      },
      mesh(nu, nv, material, color, alpha, evalFn, wrapU, wrapV) {
        // The prefix is this frame's draw order. Keep other tessellations in the
        // suffix so a stepped ruler can return to a grid without rebuilding its VAO.
        let slot = meshN;
        while (slot < pool.length && (pool[slot].nu !== nu || pool[slot].nv !== nv)) slot++;
        let s = pool[slot];
        if (!s) {
          s = {
            nu, nv, verts: new Float32Array((nu + 1) * (nv + 1) * 13), idx: indicesFor(nu, nv),
            role: 3, fn: null, material: 0, section: 0, energy: 1, wrap: null
          };
          s.wrap = (a, b, p) => { p.role = s.role; s.fn(a, b, p); };
        }
        if (slot !== meshN) pool[slot] = pool[meshN];
        pool[meshN++] = s;
        let role = ROLE[color];
        if (role === undefined) { if (color !== undefined) bad++; role = ROLE[accent]; }
        s.role = role; s.fn = evalFn;
        const m = MATERIAL[material];
        if (m === undefined) bad++;
        s.material = m === undefined ? MATERIAL.glass : m;
        // petal: negative section traces the whole petal; tube: helix turns; sphere: mint when 0, ice when large.
        s.section = material === 'petal' ? -1.5 : material === 'tube' ? 4
          : material === 'sphere' ? (color === 'mint' || color === 'foam' ? 0 : 8) : 0;
        s.energy = (alpha === undefined ? .35 : alpha) * MESH_ENERGY;
        G.fillGridVerts(nu, nv, s.wrap, s.verts, !!wrapU, !!wrapV);
        meshVerts += (nu + 1) * (nv + 1);
      }
    };

    // ---- update / readout / spectrum ----
    const cleanMetrics = (m) => {
      const out = {};
      if (m && typeof m === 'object') for (const k of Object.keys(m)) {
        let v = m[k];
        if (typeof v === 'bigint') v = Number(v);
        else if (typeof v === 'boolean') v = +v;
        if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
      }
      return out;
    };
    function finish(x, u, act, res) {
      res = res || {};
      ro = {
        formula: clip(res.formula, 41), detail: clip(res.detail, 45), value: clip(res.value, 18),
        metrics: cleanMetrics(res.metrics)
      };

      // World bounds, orbit centre and the first crystal (the tether anchor).
      let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
      const grow = (a, b, c) => {
        if (a < x0) x0 = a; if (a > x1) x1 = a;
        if (b < y0) y0 = b; if (b > y1) y1 = b;
        if (c < z0) z0 = c; if (c > z1) z1 = c;
      };
      for (let i = 0, o = 0; i < L.n; i++, o += 7) grow(L.a[o], L.a[o + 1], L.a[o + 2]);
      for (let i = 0, o = 0; i < pts.n; i++, o += 8) grow(pts.a[o], pts.a[o + 1], pts.a[o + 2]);
      for (let m = 0; m < meshN; m++) {
        const v = pool[m].verts;
        for (let o = 0, e = (pool[m].nu + 1) * (pool[m].nv + 1) * 13; o < e; o += 13) {
          const a = v[o], b = v[o + 1], c = v[o + 2];
          if (a - a === 0 && b - b === 0 && c - c === 0) grow(a, b, c);
        }
      }
      if (x0 > x1) { x0 = y0 = z0 = -1; x1 = y1 = z1 = 1; }
      bbox[0] = x0; bbox[1] = y0; bbox[2] = z0; bbox[3] = x1; bbox[4] = y1; bbox[5] = z1;
      if (tgViewN !== tgN) { tgView = tgN ? tg.subarray(0, tgN) : null; tgViewN = tgN; }

      // Sonification: angular harmonics (about the crystal centroid) of the emitted crystals, n = 1..10 of 110 Hz.
      const pa = pts.a;
      let W = 0, mx = 0, my = 0;
      for (let i = 0, o = 0; i < pts.n; i++, o += 8) { const w = pa[o + 6]; W += w; mx += w * pa[o]; my += w * pa[o + 1]; }
      harm.fill(0);
      let Wr = 0;
      if (W > 0) {
        mx /= W; my /= W;
        for (let i = 0, o = 0; i < pts.n; i++, o += 8) {
          const dx = pa[o] - mx, dy = pa[o + 1] - my, r = Math.hypot(dx, dy);
          if (r < 1e-6) continue;
          const w = pa[o + 6], c1 = dx / r, s1 = dy / r;
          let cn = 1, sn = 0;
          Wr += w;
          for (let n = 1; n <= 10; n++) {
            const c = cn * c1 - sn * s1;
            sn = sn * c1 + cn * s1; cn = c;
            harm[2 * n] += w * cn; harm[2 * n + 1] += w * sn;
          }
        }
      }
      const tilt = .22 * (act - 2) / 4.5;
      for (let n = 1; n <= 10; n++) {
        const re = harm[2 * n], im = harm[2 * n + 1], mag = Wr > 0 ? Math.hypot(re, im) / Wr : 0;
        const ph = Wr > 0 ? Math.atan2(im, re) : 0;
        const amp = .17 * Math.pow(n, -.75) * (.35 + 1.35 * mag) * (1 + tilt * (n - 5.5));
        spec.c[n] = amp * Math.cos(ph); spec.s[n] = amp * Math.sin(ph);
      }
      limitSpectrum(spec);
      curX = x; curU = u; curAct = act;
    }
    function boot() {
      S.view = { center: [0, 0, 0], scale: 1, cyNdc: 0, studyWeave: true };
      L = new LineBuf(1200);
      pts = new PtBuf(600);
      tg = new Int32Array(600);
      pool = [];
      bbox = new Float64Array(6);
      harm = new Float64Array(22);
      spec = { c: new Float32Array(11), s: new Float32Array(11), accent, voices: [] };
      upd = initFn(g);
      ready = true;
    }
    function refresh() {
      if (!ready) boot();
      const x = valueOf(S.u), act = film.act;
      if (x === curX && act === curAct) return;
      L.clear(); pts.clear(); meshN = 0; meshVerts = 0; tgN = 0; bad = 0; maxSize = 3;
      const u = (x - min) / range;
      finish(x, u, act, upd(x, u, act));
    }

    // ---- camera: fit the real projected bounds of everything emitted ----
    const cam = { t: -1, scale: 0, track: 1, cx: 0, cy: 0, cz: 0, exact: 0, stable: 0 };
    const tmp = {};
    function scan(v) {
      v.scale = BIG;
      const la = L.a;
      for (let i = 0, o = 0; i < L.n; i++, o += 7) fit(v, la[o], la[o + 1], la[o + 2]);
      const pa = pts.a;
      for (let i = 0, o = 0; i < pts.n; i++, o += 8) fit(v, pa[o], pa[o + 1], pa[o + 2]);
      for (let m = 0; m < meshN; m++) {
        const vv = pool[m].verts;
        for (let o = 0; o < vv.length; o += 13) fit(v, vv[o], vv[o + 1], vv[o + 2]);
      }
      return v.scale;
    }

    // A stable scale for the actual arc, not the back of the object. Only
    // the current pose needs an exact vertex scan (including manual turns).
    const arcViews = [0, .5, 1].map(t => G.buildRotMat(
      DEG * mix(yaw[0], yaw[1], t), DEG * mix(pitch[0], pitch[1], t), 0));
    function arcFit(v) {
      const current = v.rotMat;
      v.scale = BIG;
      for (let k = 0; k < arcViews.length; k++) {
        v.rotMat = arcViews[k];
        for (let i = 0; i < 8; i++) {
          fit(v, bbox[i & 1 ? 3 : 0], bbox[i & 2 ? 4 : 1], bbox[i & 4 ? 5 : 2]);
        }
      }
      v.rotMat = current;
      return v.scale;
    }
    function camera(drift) {
      // Read the ruler after scrubbing and film handoff. The automatic view
      // follows the displayed lift, while aim adds the full manual orbit.
      const arc = byParam ? sm(P.REDUCED_MOTION ? u0 : S.u)
        : P.REDUCED_MOTION ? 0 : .5 - .5 * Math.cos(TAU * film.time / D);
      S.yaw = DEG * mix(yaw[0], yaw[1], arc);
      S.pitch = DEG * mix(pitch[0], pitch[1], arc);
      let dt = film.time - cam.t;
      if (dt < -D / 2) dt += D;
      const live = !G.still && cam.t >= 0 && dt > 0 && dt < .3;
      cam.t = film.time;
      // Fade the drafting scale without changing the aperture on pause.
      cam.track = live ? cam.track * Math.exp(-dt / TRACK_TAU) : 1;
      S.track = cam.track;
      const kc = live ? 1 - Math.exp(-dt / CENTER_TAU) : 1;
      const tx = (bbox[0] + bbox[3]) / 2, ty = (bbox[1] + bbox[4]) / 2, tz = (bbox[2] + bbox[5]) / 2;
      if (!live || !cam.scale) { cam.cx = tx; cam.cy = ty; cam.cz = tz; }
      else { cam.cx += (tx - cam.cx) * kc; cam.cy += (ty - cam.cy) * kc; cam.cz += (tz - cam.cz) * kc; }
      // In fullscreen the lower readout is outside the stage, so the canvas takes it back.
      const bead = Math.max(6, maxSize), w = G.cssW, h = G.cssH, full = isFullscreen();
      const top = Math.min(.94, 1 - Math.max(full ? 132 : 48, 1.38 * bead + 4) / h);
      S.topNdc = top;
      const bottom = P.WALL_Y_NDC + 2 * Math.min(38 / h, .1);
      const cyNdc = (top + bottom) / 2;
      const v = aim(S, BIG, cam.cx, cam.cy, cam.cz, cyNdc, false, bead);
      // Only the right side carries a ruler. Share the offset with the GL
      // projection, struck points and the seed leader, in CSS pixels.
      const left = Math.max(14, .04 * w);
      const right = Math.max(.127 * w, w <= 640 ? 69 : full ? 125 : 94) + 12;
      v.cxNdc = (left - right) / w;
      v.side = G.aspectX / (1 - (left + right) / w);
      const exact = scan(v);
      // Ease the framing back with the last 15° of the manual orbit. A
      // sloping sheet may leave most box corners empty; limit that penalty.
      const manual = P.REDUCED_MOTION ? 1 : sm((Math.abs(S.userYaw) + Math.abs(S.userPitch)) / (15 * DEG));
      const stable = manual === 1 ? exact : arcFit(v);
      const target = Math.min(exact, mix(Math.max(stable, .9 * exact), exact, manual), SCALE_CAP);
      if (!live || !cam.scale || target < cam.scale) cam.scale = target;
      else cam.scale += (target - cam.scale) * (1 - Math.exp(-dt / RISE_TAU));
      cam.exact = exact; cam.stable = stable;
      v.scale = Math.min(cam.scale, exact, SCALE_CAP);
      v.time = P.REDUCED_MOTION ? 0 : drift;
      return v;
    }

    const ticksFor = () => {
      const n = step > 0 ? Math.floor(range / step + 1e-9) + 1 : 0;
      const vals = [];
      if (n > 0 && n <= 4) for (let i = 0; i < n; i++) vals.push(+(min + i * step).toFixed(9));
      else for (let i = 0; i < 4; i++) vals.push(valueOf(i / 3));
      const out = [];
      for (const v of vals) if (!out.length || out[out.length - 1].v !== v) out.push({ v, pos: (v - min) / range });
      return out.map((t, i) => ({ pos: t.pos, label: fmt(t.v), major: i === 0 || i === out.length - 1 }));
    };

    const def = {
      id, title: rec.title, subtitle: rec.subtitle, era: rec.era, family: rec.family, domain: rec.domain,
      ints: rec.ints, accent,
      date: pp.date, lab: pp.lab, system: pp.system, status: pp.status,
      paperTitle: pp.paper_title || rec.title, paperUrl: pp.paper_url,
      composerSeed: { id, domain: rec.domain, ints: rec.ints, tempo: rec.tempo },
      paramMin: min, paramMax: max, paramDefault: rec.start, paramLabel: label,
      discrete: step === 1,
      rulerTicks: ticksFor(),
      detents: [...new Set([0, u0, 1])],
      film, step: film.step,

      init() { refresh(); },
      reset() { film.reset(); },
      setParam(v) {
        const x = valueOf((clamp(+v, min, max) - min) / range);
        S.u = (x - min) / range;
        film.take();
      },
      getParam() { return valueOf(S.u); },
      getSeedU() { return clamp((valueOf(S.u) - min) / range, 0, 1); },

      onPointerDown() { return false; },
      onPointerMove() {},
      onPointerUp() {},
      onOrbit(dx, dy) {
        S.userYaw += dx * .006;
        S.userPitch = clamp(S.userPitch + dy * .006, -1.2, 1.2);
      },

      renderGL(PP, drift) {
        refresh();
        const o = camera(drift);
        for (let m = 0; m < meshN; m++) {
          const s = pool[m];
          o.material = s.material; o.energy = s.energy; o.section = s.section;
          PP.gfx.drawSilkMesh(s.verts, s.idx, s.idx.length, o);
        }
        PP.gfx.drawLines(L.a, L.n, 'LINES', o);
        o.arpTargets = tgView;
        PP.gfx.drawPoints(pts.a, pts.n, o);
        if (pts.n) {
          const pr = G.project3D(pts.a[0], pts.a[1], pts.a[2], o.rotMat, o.center, o.scale, o.cxNdc, o.cyNdc, tmp);
          PP.gfx.drawTetherNDC(pr.ndcX, pr.ndcY, accentRGB, .55);
        }
      },

      drawOverlayExtra(d) {
        refresh();
        if (isFullscreen()) d.caption(ro.formula, ro.detail, accentCss, 1);
        const yBot = d.bottom - 4, yTop = d.top + 22, span = yBot - yTop;
        if (span < 4 * d.step) return;
        const a = .45 + .55 * S.track;
        d.line(d.x, yBot, d.x, yTop, muted, .7 * a);
        for (let i = 0; i < axisTicks.length; i++) {
          const tick = axisTicks[i], y = yBot - span * tick.pos;
          d.tick(y, muted, 4);
          d.row(y, tick.label, muted, null, a);
        }
        const yv = yBot - span * clamp(curU, 0, 1);
        d.tick(yv, accentCss, 7);
        d.flush();
        d.label(ro.value, d.right, yTop - 10, accentCss, 1, true);
      },

      getSpectrum() { refresh(); return spec; },
      getReadout() {
        refresh();
        const x = fmt(curX);
        return {
          head: ro.formula,
          prod: ro.detail,
          tapePre: label + ' = ', tapeCur: x, tapePost: ' \u00b7 ' + ro.value,
          markCh: (label + ' = ').length - .25,
          coordName: label + ' ' + x + ' / ' + fmt(max),
          ariaLabel: rec.title + '. ' + label + ' ' + x + ', range ' + fmt(min) + ' to ' + fmt(max) + '. '
            + ro.formula + '. ' + ro.detail + '. ' + ro.value
        };
      },
      getNotesHTML() {
        const acts = rec.acts.map((a, i) => ROMAN[i] + ' ' + esc(a)).join(', ');
        return '<h3>What this page computes</h3><p>' + esc(rec.witness) + '</p>' +
          '<h3>What the glass illustrates</h3><p>' + esc(rec.illustration) + '</p>' +
          '<h3>Controls</h3><p>The ruler sets <strong>' + esc(label) + '</strong> from ' + fmt(min) + ' to ' + fmt(max) +
          (step > 0 ? ' in steps of ' + fmt(step) : ' continuously') + '. The film starts at ' + fmt(rec.start) +
          ', sweeps the range and returns. Acts: ' + acts + '.</p>' +
          '<h3>What you hear</h3><p>The harmonic trace is a plain sonification of the drawing: the angular distribution of the ' +
          'glowing crystals about their centroid, weighted by brightness and read as ten harmonics of 110 Hz. It carries no ' +
          'evidence for any claim.</p>';
      },
      getDebugMetrics() {
        refresh();
        return {
          id, family: rec.family, accent, label, param: curX, u: curU, act: curAct,
          points: pts.n, lines: L.n >> 1, meshes: meshN, vertices: meshVerts, targets: tgN, skipped: bad,
          metrics: ro.metrics, formula: ro.formula, detail: ro.detail, value: ro.value,
          fitScale: cam.exact, stableScale: cam.stable, track: cam.track,
          bbox: Array.from(bbox),
          ...film.metrics()
        };
      }
    };
    return def;
  };
}
