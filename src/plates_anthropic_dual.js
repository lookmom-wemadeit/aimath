/* ───────── Plates 04 · 05 · 08 · 09 — Anthropic and dual-lab (folio 2026) ───────── */
{
  const PI = Math.PI;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const C = P.COLORS;
  const WHITE = C.white;

  /* Growable line-segment builder (LINES mode; x y z r g b a). */
  function LineBuf(cap) { this.a = new Float32Array(cap * 7); this.n = 0; }
  LineBuf.prototype.clear = function () { this.n = 0; };
  LineBuf.prototype.seg = function (x0, y0, z0, x1, y1, z1, c, al) {
    if ((this.n + 2) * 7 > this.a.length) {
      const b = new Float32Array(this.a.length * 2); b.set(this.a); this.a = b;
    }
    const a = this.a; let o = this.n * 7;
    a[o++] = x0; a[o++] = y0; a[o++] = z0; a[o++] = c[0]; a[o++] = c[1]; a[o++] = c[2]; a[o++] = al;
    a[o++] = x1; a[o++] = y1; a[o++] = z1; a[o++] = c[0]; a[o++] = c[1]; a[o++] = c[2]; a[o] = al;
    this.n += 2;
  };
  function setBead(pts, i, x, y, z, c, size, strength) {
    const k = i * 8;
    pts[k] = x; pts[k + 1] = y; pts[k + 2] = z; pts[k + 3] = c[0]; pts[k + 4] = c[1]; pts[k + 5] = c[2];
    pts[k + 6] = strength; pts[k + 7] = size;
  }
  const frac1 = (x) => x - Math.floor(x);
  const hyp3 = (a, b, c) => Math.sqrt(a * a + b * b + c * c);

  /* Exact rational arithmetic on BigInt fractions, shared by plates 05 and 08. */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  class Q {
    constructor(n, d = 1n) {
      if (d < 0n) { n = -n; d = -d; }
      const g = bgcd(n, d) || 1n;
      this.n = n / g; this.d = d / g;
    }
    add(o) { return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
    sub(o) { return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
    mul(o) { return new Q(this.n * o.n, this.d * o.d); }
    div(o) { return new Q(this.n * o.d, this.d * o.n); }
    neg() { return new Q(-this.n, this.d); }
    isZero() { return this.n === 0n; }
    eq(o) { return this.n === o.n && this.d === o.d; }
    cmp(o) { const l = this.n * o.d, r = o.n * this.d; return l < r ? -1 : l > r ? 1 : 0; }
    num() { return Number(this.n) / Number(this.d); }
    str() { return this.d === 1n ? String(this.n) : this.n + '/' + this.d; }
  }
  const qi = (n, d = 1) => new Q(BigInt(n), BigInt(d));
  const Q0 = qi(0), Q1 = qi(1);
  const minus = (s) => s.replace('-', '−');

  /* ═════════════════════════ Plate 04 · Claude's Cycles ═════════════════════════ */
  {
    const MS = [3, 5, 7, 9, 11], ROLE = [3, 1, 2], COLS = [C.sky, C.pink, C.mint];
    const CSS = [sky, pink, mint], AMULT = [1, .72, .46];
    const SUBS = [16, 12, 8, 6, 4], NV = 32, WAKE = 18;
    const AX = ['e₀', 'e₁', 'e₂'];    /* Knuth's rule on (Z/mZ)^3: s = (i+j+k) mod m picks a word of axes. */
    const word = (m, i, j, k) => {
      const s = (i + j + k) % m;
      return s === 0 ? (j === m - 1 ? '012' : '210') : s === m - 1 ? (i === 0 ? '210' : '120') : (i === m - 1 ? '201' : '102');
    };
    function certify(m) {
      const N = m * m * m;
      const arcs = new Uint8Array(3 * N);
      const cert = { m, N, ax: [], wrap: [], vi: [], vj: [], vk: [], dup: 0, hamiltonian: true, returned: true, distinct: [] };
      for (let c = 0; c < 3; c++) {
        const seen = new Uint8Array(N), ax = new Uint8Array(N + 1), wrap = new Uint8Array(N);
        const vi = new Uint8Array(N), vj = new Uint8Array(N), vk = new Uint8Array(N);
        let i = 0, j = 0, k = 0, distinct = 0;
        for (let n = 0; n < N; n++) {
          const id = (i * m + j) * m + k;
          if (!seen[id]) { seen[id] = 1; distinct++; }
          vi[n] = i; vj[n] = j; vk[n] = k;
          const d = word(m, i, j, k).charCodeAt(c) - 48;
          ax[n] = d;
          const a = id * 3 + d;
          if (arcs[a]) cert.dup++; else arcs[a] = 1;
          if (d === 0) { wrap[n] = i === m - 1 ? 1 : 0; i = (i + 1) % m; }
          else if (d === 1) { wrap[n] = j === m - 1 ? 1 : 0; j = (j + 1) % m; }
          else { wrap[n] = k === m - 1 ? 1 : 0; k = (k + 1) % m; }
        }
        ax[N] = ax[0];
        if (distinct !== N) cert.hamiltonian = false;
        if (i !== 0 || j !== 0 || k !== 0) cert.returned = false;
        cert.distinct.push(distinct);
        cert.ax.push(ax); cert.wrap.push(wrap); cert.vi.push(vi); cert.vj.push(vj); cert.vk.push(vk);
      }
      let used = 0;
      for (let a = 0; a < arcs.length; a++) used += arcs[a];
      cert.arcs = used;
      cert.ok = cert.hamiltonian && cert.returned && cert.dup === 0 && used === 3 * N;
      return cert;
    }
    const CERT = MS.map(certify);

    /* Uniform quadratic B-spline through the control polygon, shifted so that
       parameter k sits on control point k. Straight runs stay straight. */
    function bsp(ctl, Cn, U, out) {
      const k = Math.floor(U + .5), f = U - k + .5;
      const w0 = (1 - f) * (1 - f) * .5, w1 = .5 + f - f * f, w2 = f * f * .5;
      const i0 = (((k - 1) % Cn) + Cn) % Cn, i1 = ((k % Cn) + Cn) % Cn, i2 = (((k + 1) % Cn) + Cn) % Cn;
      out[0] = w0 * ctl[3 * i0] + w1 * ctl[3 * i1] + w2 * ctl[3 * i2];
      out[1] = w0 * ctl[3 * i0 + 1] + w1 * ctl[3 * i1 + 1] + w2 * ctl[3 * i2 + 1];
      out[2] = w0 * ctl[3 * i0 + 2] + w1 * ctl[3 * i1 + 2] + w2 * ctl[3 * i2 + 2];
      return out;
    }
    const tmpA = [0, 0, 0], tmpB = [0, 0, 0];
    const caneCos = new Float64Array(NV + 1), caneSin = new Float64Array(NV + 1);
    for (let k = 0; k <= NV; k++) {
      caneCos[k] = Math.cos(TAU * k / NV); caneSin[k] = Math.sin(TAU * k / NV);
    }

    const geoCache = new Map();
    function buildGeo(mi) {
      const cert = CERT[mi], m = cert.m, N = cert.N, h = 1.24 / (m - 1), ctr = (m - 1) / 2, half = ctr * h;
      const sub = SUBS[mi], rad = Math.min(.076, .22 * h);
      const g = { m, N, cert, h, half, rad, sub, cyc: [], ticks: new LineBuf(12 * N), nodes: null, nNodes: N };
      const pos = (i, j, k) => [(i - ctr) * h, (j - ctr) * h, (k - ctr) * h];
      // Lattice nodes
      g.nodes = new Float32Array(N * 8);
      let q = 0;
      for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) for (let k = 0; k < m; k++) {
        const p = pos(i, j, k);
        setBead(g.nodes, q++, p[0], p[1], p[2], C.ice, 2.8, .19 * Math.min(1, 5 / m));
      }
      const tickAlpha = .18 * (3 / m) ** 2, tl = clamp(.34 * h, .012, .05);
      for (let c = 0; c < 3; c++) {
        const cy = cert, ctl = [], cidx = new Int32Array(N + 1);
        const ax = cy.ax[c], wrap = cy.wrap[c], vi = cy.vi[c], vj = cy.vj[c], vk = cy.vk[c];
        for (let n = 0; n < N; n++) {
          const p = pos(vi[n], vj[n], vk[n]);
          cidx[n] = ctl.length / 3;
          ctl.push(p[0], p[1], p[2]);
          if (wrap[n]) {
            // Fan the three families onto successive faces. Nearer lanes turn
            // first; deeper lanes pass around them instead of sharing a rail.
            const d = ax[n], l = (d + 1) % 3, side = p[l] < 0 ? -1 : 1;
            const depth = half - Math.abs(p[l]), e = .23 + .25 * depth;
            const crown = side * (half + .23 + .32 * depth);
            const b = p.slice();
            b[d] += e; ctl.push(...b);
            b[l] = crown; ctl.push(...b);
            b[d] = 0; b[l] += side * .12; ctl.push(...b);
            b[d] = -half - e; b[l] = crown; ctl.push(...b);
            b[l] = p[l]; ctl.push(...b);
          }
        }
        const Cn = ctl.length / 3; cidx[N] = Cn;
        // Interpolate the common origin exactly despite corner rounding.
        for (let k = 0; k < 3; k++) ctl[k] += (2 * ctl[k] - ctl[3 + k] - ctl[3 * (Cn - 1) + k]) / 6;
        const ctlF = Float64Array.from(ctl);
        const Ns = Cn * sub;
        const Qp = new Float64Array(3 * (Ns + 1));
        for (let i = 0; i <= Ns; i++) bsp(ctlF, Cn, (i % Ns) / sub, tmpA), Qp.set(tmpA, 3 * i);
        // Rotation-minimising frames, with the closing twist spread along the loop.
        const T = new Float64Array(3 * (Ns + 1)), Nn = new Float64Array(3 * (Ns + 1)), Bn = new Float64Array(3 * (Ns + 1));
        for (let i = 0; i <= Ns; i++) {
          const a = (i + 1) % Ns, b = (i - 1 + Ns) % Ns;
          let tx = Qp[3 * a] - Qp[3 * b], ty = Qp[3 * a + 1] - Qp[3 * b + 1], tz = Qp[3 * a + 2] - Qp[3 * b + 2];
          const l = hyp3(tx, ty, tz) || 1;
          T[3 * i] = tx / l; T[3 * i + 1] = ty / l; T[3 * i + 2] = tz / l;
        }
        // seed normal: least aligned axis
        {
          const ax0 = Math.abs(T[0]), ay0 = Math.abs(T[1]), az0 = Math.abs(T[2]);
          const ref = ax0 <= ay0 && ax0 <= az0 ? [1, 0, 0] : ay0 <= az0 ? [0, 1, 0] : [0, 0, 1];
          const d0 = ref[0] * T[0] + ref[1] * T[1] + ref[2] * T[2];
          let nx = ref[0] - d0 * T[0], ny = ref[1] - d0 * T[1], nz = ref[2] - d0 * T[2];
          const l = hyp3(nx, ny, nz);
          Nn[0] = nx / l; Nn[1] = ny / l; Nn[2] = nz / l;
        }
        for (let i = 1; i <= Ns; i++) {
          const d = Nn[3 * i - 3] * T[3 * i] + Nn[3 * i - 2] * T[3 * i + 1] + Nn[3 * i - 1] * T[3 * i + 2];
          const nx = Nn[3 * i - 3] - d * T[3 * i], ny = Nn[3 * i - 2] - d * T[3 * i + 1], nz = Nn[3 * i - 1] - d * T[3 * i + 2];
          const l = hyp3(nx, ny, nz) || 1;
          Nn[3 * i] = nx / l; Nn[3 * i + 1] = ny / l; Nn[3 * i + 2] = nz / l;
        }
        {
          const cx = Nn[1] * Nn[3 * Ns + 2] - Nn[2] * Nn[3 * Ns + 1];
          const cyy = Nn[2] * Nn[3 * Ns] - Nn[0] * Nn[3 * Ns + 2];
          const cz = Nn[0] * Nn[3 * Ns + 1] - Nn[1] * Nn[3 * Ns];
          const sinp = cx * T[0] + cyy * T[1] + cz * T[2];
          const cosp = Nn[0] * Nn[3 * Ns] + Nn[1] * Nn[3 * Ns + 1] + Nn[2] * Nn[3 * Ns + 2];
          const phi = Math.atan2(sinp, cosp);
          for (let i = 0; i <= Ns; i++) {
            const a = -phi * i / Ns, co = Math.cos(a), si = Math.sin(a);
            const tx = T[3 * i], ty = T[3 * i + 1], tz = T[3 * i + 2], nx = Nn[3 * i], ny = Nn[3 * i + 1], nz = Nn[3 * i + 2];
            const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
            Nn[3 * i] = nx * co + bx * si; Nn[3 * i + 1] = ny * co + by * si; Nn[3 * i + 2] = nz * co + bz * si;
            const mx = Nn[3 * i], my = Nn[3 * i + 1], mz = Nn[3 * i + 2];
            Bn[3 * i] = ty * mz - tz * my; Bn[3 * i + 1] = tz * mx - tx * mz; Bn[3 * i + 2] = tx * my - ty * mx;
          }
        }
        // A complete glass wall survives behind the comet. Sample the faint
        // wall more sparsely than the travelling crest, especially for m=11.
        const wallU = Cn * (m <= 5 ? 4 : 2), wallV = m <= 5 ? 12 : 8;
        const wall = new Float32Array((wallU + 1) * (wallV + 1) * 13);
        const wallIdx = G.buildGridIndices(wallU, wallV);
        G.fillGridVerts(wallU, wallV, (u, v, o) => {
          const k = 3 * Math.round(u * Ns), angle = TAU * v;
          const co = .64 * rad * Math.cos(angle), si = .64 * rad * Math.sin(angle);
          o.x = Qp[k] + co * Nn[k] + si * Bn[k];
          o.y = Qp[k+1] + co * Nn[k+1] + si * Bn[k+1];
          o.z = Qp[k+2] + co * Nn[k+2] + si * Bn[k+2];
          o.role = ROLE[c];
        }, wall, true, true);
        const nu = WAKE * sub, verts = new Float32Array((nu + 1) * (NV + 1) * 13);
        const idx = g.idx || (g.idx = G.buildGridIndices(nu, NV));
        const sample = (k, t, co, si) => mix(Qp[k] + co * Nn[k] + si * Bn[k],
          Qp[k+3] + co * Nn[k+3] + si * Bn[k+3], t);
        const evalTube = (u, v, o) => {
          const f = (cyc.offset + Math.round(u * nu) + Ns) % Ns;
          const i = Math.floor(f) * 3, t = f - Math.floor(f), j = Math.round(NV * v);
          const r = rad * ((.48 + .52 * sm(u * 2)) * (1 - .78 * sm((u - .91) / .09))), co = caneCos[j] * r, si = caneSin[j] * r;
          o.x = sample(i, t, co, si);
          o.y = sample(i+1, t, co, si);
          o.z = sample(i+2, t, co, si);
          o.alpha = sm(2.4 * u) * (.53 + .52 * u + .58 * bank(u, .94, .14)); o.role = ROLE[c];
        };
        // Directional ticks at every arc midpoint (constant width, in LineBuf).
        for (let n = 0; n < N; n++) {
          const U0 = cidx[n], U1 = cidx[n + 1], Um = U0 + .5 * (U1 - U0);
          const M = bsp(ctlF, Cn, Um, tmpA), M2 = bsp(ctlF, Cn, Um + .04, tmpB);
          let tx = M2[0] - M[0], ty = M2[1] - M[1], tz = M2[2] - M[2];
          const l = hyp3(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
          // wing direction: perpendicular to tangent, from a fixed reference
          let rx = .3, ry = 1, rz = .2;
          if (Math.abs(tx * rx + ty * ry + tz * rz) > .9) { rx = 1; ry = .1; rz = 0; }
          let wx = ty * rz - tz * ry, wy = tz * rx - tx * rz, wz = tx * ry - ty * rx;
          const wl = hyp3(wx, wy, wz) || 1; wx /= wl; wy /= wl; wz /= wl;
          const mx = M[0], my = M[1], mz = M[2];
          const tip = [mx + tx * tl * .7, my + ty * tl * .7, mz + tz * tl * .7];
          const bx = mx - tx * tl * .5, by = my - ty * tl * .5, bz = mz - tz * tl * .5;
          g.ticks.seg(tip[0], tip[1], tip[2], bx + wx * tl * .75, by + wy * tl * .75, bz + wz * tl * .75, COLS[c], tickAlpha);
          g.ticks.seg(tip[0], tip[1], tip[2], bx - wx * tl * .75, by - wy * tl * .75, bz - wz * tl * .75, COLS[c], tickAlpha);
        }
        // Vertex positions on the centreline, for picking and beads.
        const vp = new Float32Array(3 * N);
        for (let n = 0; n < N; n++) { bsp(ctlF, Cn, cidx[n], tmpA); vp[3 * n] = tmpA[0]; vp[3 * n + 1] = tmpA[1]; vp[3 * n + 2] = tmpA[2]; }
        const cyc = { ctl: ctlF, Cn, cidx, Ns, verts, idx, vp, Qp, wall, wallIdx, nu, evalTube, offset: NaN, site: -1 };
        g.cyc.push(cyc);
      }
      return g;
    }
    function geoOf(mi) {
      let g = geoCache.get(mi);
      if (!g) { g = buildGeo(mi); geoCache.clear(); geoCache.set(mi, g); }
      return g;
    }
    // Position along cycle c at fractional vertex index x (periodic).
    function beadAt(g, c, x, out) {
      const cy = g.cyc[c], N = g.N;
      x = ((x % N) + N) % N;
      const n = Math.floor(x), f = x - n;
      const U = cy.cidx[n] + f * (cy.cidx[n + 1] - cy.cidx[n]);
      bsp(cy.ctl, cy.Cn, U, out);
      return U;
    }

    const S = {
      P: null, idx: 1, h0: 0, h1: 0, h2: 0, lap: 0, lit: 1, manual: false, scrub: 0, drag: -1,
      userYaw: 0, userPitch: 0, view: null,
      lines: new LineBuf(2 * (3 * WAKE * SUBS[0] + 32)), pts: new Float32Array((7 + MS[MS.length - 1]) * 8), bpos: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
      spec: { c: new Float32Array(11), s: new Float32Array(11), accent: 'pink', voices: [] }
    };
    S.view = { center: [0, 0, 0], scale: 1, cyNdc: .075, rotMat: null, side: 1, top: 1, bottom: 1 };
    const voices = [tone('capillary e₀', 165, -.55), tone('capillary e₁', 247.5, 0), tone('capillary e₂', 371.25, .55)];
    S.spec.voices = voices;
    const film = makeFilm(S, 12.5, 3.2, 8.7,
      ['I · THREAD', 'II · BRAID', 'III · CLOSE'], ['h0', 'h1', 'h2', 'lap', 'lit'],
      -18, 2, .14, 3.8, [[.4, 2.4], [3.2, 3.0], [6.2, 2.6], [8.7, 2.5], [11.6, 2.0]], t => {
        S.manual = false;
        S.h0 = rush(t, 1.9, 1.5);
        S.h1 = rush(t, 5.0, 1.7);
        S.h2 = rush(t, 6.9, 1.7);
        S.lap = rush(t, 10.0, 1.48);
        S.lit = 1 - rush(t, 12.02, .48);
        S.pitch = DEG * (24 + 22 * bank(t, 5.2, 3.0) + 12 * bank(t, 10.4, 2.0));
        S.yaw += .31 * bank(t, 11.44, 1.04);
        S.roll = DEG * (-5 + 16 * bank(t, 3.3, 1.5) - 18 * bank(t, 6.3, 1.5) + 11 * bank(t, 10.2, 1.8));
        S.zoom = 1.0;
        S.lens = .18 + .12 * bank(t, 6.0, 3.0) + .06 * bank(t, 10.5, 1.7);
        S.energy = .96 + .08 * bank(t, 6.2, 3.0) + .06 * bank(t, 10.8, 1.4);
      });

    const gm = () => geoOf(S.idx);
    const heads = [() => S.h0, () => S.h1, () => S.h2];
    const RUSH_WIN = [[1.9, 1.5], [5.0, 1.7], [6.9, 1.7]];
    const tubePos = [0, 0, 0];
    const tubeMotion = {
      N: 125, m: 5, act: 1, manual: false, flow: 0,
      tubes: [
        { c: 0, arc: 0, step: 0, axis: 0, turn: 0, wrap: 0, gate: 0, speed: 0, pan: 0, height: 0.5, nodeVert: 0, beadVert: 1 },
        { c: 1, arc: 0, step: 0, axis: 0, turn: 0, wrap: 0, gate: 0, speed: 0, pan: 0, height: 0.5, nodeVert: 0, beadVert: 3 },
        { c: 2, arc: 0, step: 0, axis: 0, turn: 0, wrap: 0, gate: 0, speed: 0, pan: 0, height: 0.5, nodeVert: 0, beadVert: 5 },
      ]
    };
    function beadX(g, c) {
      return S.manual ? S.scrub * g.N : (Math.min(1, heads[c]()) < 1 ? heads[c]() : 1) * g.N + S.lap * g.N;
    }
    function counter(g, c) { return S.manual ? Math.floor(S.scrub * g.N) : Math.round(Math.min(1, heads[c]()) * g.N); }

    // Compare the three exits at ONE lattice site, before the spline rounds
    // the corners. A wrap starts in the positive direction just like any arc.
    const fork = { x: 0, y: 0, z: 0 };
    function exits(g, L, lit) {
      const c = S.manual ? S.picked : 0, n = S.manual ? Math.round(S.scrub * g.N) % g.N : 0;
      const i = g.cert.vi[c][n], j = g.cert.vj[c][n], k = g.cert.vk[c][n];
      const d = word(g.m, i, j, k);
      const x = fork.x = i * g.h - g.half, y = fork.y = j * g.h - g.half, z = fork.z = k * g.h - g.half;
      for (let a = 0; a < 3; a++) {
        const axis = d.charCodeAt(a) - 48, col = COLS[a];
        const gain = a && !S.manual ? lit * sm(heads[a]() * 14) : 1;
        if (!gain) continue;
        const wraps = (axis === 0 ? i : axis === 1 ? j : k) === g.m - 1;
        const r = Math.min(wraps ? .21 : .45, g.h);
        const dx = axis === 0 ? r : 0, dy = axis === 1 ? r : 0, dz = axis === 2 ? r : 0;
        const u = x + dx, v = y + dy, w = z + dz;
        L.seg(x, y, z, u, v, w, col, 2.12 * gain);
        for (let sign = -1; sign <= 1; sign += 2) {
          const b = .19 * sign;
          L.seg(u, v, w, u - .27*dx + b*dz, v - .27*dy + b*dx, w - .27*dz + b*dy, col, 2.2 * gain);
        }
      }
      return (i * g.m + j) * g.m + k;
    }

    P.registerPlate({
      id: 'cycles', title: "Claude's Cycles",
      subtitle: 'Three Hamiltonian circuits share every vertex of ℤ_m³ and no directed edge.',
      date: '2026-02-28', lab: 'ANTHROPIC', system: 'Claude Opus 4.6',
      status: 'Human proof · Lean formalisation',
      paperTitle: "Claude's Cycles — Donald E. Knuth",
      paperUrl: 'https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf',
      accent: 'pink', discrete: true,
      paramMin: 0, paramMax: 4, paramDefault: 1, paramLabel: 'm',
      rulerTicks: MS.map((m, i) => ({ pos: i / 4, label: String(m), major: true })),
      detents: [0, .25, .5, .75, 1],

      init(PP) {
        S.P = PP;
        S.view.rotMat = G.buildRotMat(0, 0, 0, false);
        this.reset();
      },
      reset() { S.idx = 1; S.drag = -1; S.manual = false; film.reset(); },
      film, step: film.step,
      setParam(v) {
        const i = clamp(Math.round(v), 0, 4);
        if (i !== S.idx) { S.idx = i; film.take(); }
      },
      getParam() { return S.idx; },
      getSeedU() { return S.idx / 4; },

      onPointerDown(x, y) {
        const g = gm(), v = S.view;
        let best = -1, bd = 38;
        for (let c = 0; c < 3; c++) {
          beadAt(g, c, S.manual ? S.scrub * g.N : beadX(g, c), tmpA);
          const pr = project(v, tmpA[0], tmpA[1], tmpA[2], {});
          const d = Math.hypot(pr.cssX - x, pr.cssY - y);
          if (d < bd) { bd = d; best = c; }
        }
        if (best < 0) return false;
        S.drag = best;
        return true;
      },
      onPointerMove(x, y) {
        if (S.drag < 0) return;
        const g = gm(), vp = g.cyc[S.drag].vp, v = S.view, N = g.N, o = {};
        let bi = 0, bd = 1e18;
        for (let n = 0; n < N; n++) {
          const pr = project(v, vp[3 * n], vp[3 * n + 1], vp[3 * n + 2], o);
          const d = (pr.cssX - x) ** 2 + (pr.cssY - y) ** 2;
          if (d < bd) { bd = d; bi = n; }
        }
        S.manual = true; S.picked = S.drag; S.scrub = bi / N;
      },
      onPointerUp() { S.drag = -1; },
      onOrbit(dx, dy) {
        S.userYaw += dx * .006;
        S.userPitch = clamp(S.userPitch + dy * .006, -1.2, 1.2);
      },

      renderGL(PP, now) {
        const gfx = PP.gfx, g = gm();
        const o = aim(S, S.zoom, 0, 0, 0, .075, false, 26);
        for (const cy of g.cyc) {
          const p = cy.Qp;
          for (let k = 0; k < 3 * cy.Ns; k += 3 * g.sub) fit(o, p[k], p[k+1], p[k+2], g.rad + .04);
        }
        o.time = now; o.section = 4;
        const L = S.lines; L.clear();
        const lit = S.manual ? 1 : S.lit;
        const site = exits(g, L, lit), step = Math.min(.45, g.h), step2 = step * step;
        o.material = MATERIAL.tube;
        for (let c = 0; c < 3; c++) {
          const cy = g.cyc[c], head = beadAt(g, c, beadX(g, c), S.bpos[c]);
          const gate = c === 0 || S.manual ? 1 : sm(heads[c]() * 14) * lit;
          o.energy = (.006 + .034 * gate) * (3 / g.m) ** 1.65;
          gfx.drawSilkMesh(cy.wall, cy.wallIdx, cy.wallIdx.length, o);
          if (gate === 0) continue;
          const offset = head * g.sub - cy.nu;
          const fresh = offset !== cy.offset || site !== cy.site;
          if (fresh) {
            cy.offset = offset; cy.site = site;
            gfx.fillGridVerts(cy.nu, NV, cy.evalTube, cy.verts, false, true);
          }
          // Opposite samples of the tube give its true centre, including wraps.
          const stride = 13 * (NV + 1), opposite = 13 * NV / 2, mesh = cy.verts;
          let px, py, pz;
          for (let j = 0; j <= cy.nu; j++) {
            const a = j * stride, b = a + opposite;
            const x = (mesh[a] + mesh[b]) * .5, y = (mesh[a+1] + mesh[b+1]) * .5, z = (mesh[a+2] + mesh[b+2]) * .5;
            // Leave the first step to the straight arrows. Fade a whole ring
            // at once, only on a fresh mesh, so a held fork never darkens again.
            const dx = x - fork.x, dy = y - fork.y, dz = z - fork.z;
            const clear = sm(((dx*dx + dy*dy + dz*dz) / step2 - .86) / 1.55);
            if (fresh && clear < 1) {
              const transmission = .018 + .982 * clear;
              for (let k = a + 11; k < a + stride; k += 13) mesh[k] *= transmission;
            }
            if (j) L.seg(px, py, pz, x, y, z, COLS[c], gate * sm(2.4 * j / cy.nu) * (G.light ? 1.95 : .98) * (.09 + .91 * clear));
            px = x; py = y; pz = z;
          }
          o.energy = (c === 1 ? 1.68 : 1.48) * gate;
          gfx.drawSilkMesh(mesh, cy.idx, cy.idx.length, o);
        }
        const cube = (h, al) => {
          for (let a = 0; a < 8; a++) for (let d = 0; d < 3; d++) if (!(a >> d & 1)) {
            const b = a | (1 << d), s = (n, k) => (n >> k & 1 ? h : -h);
            L.seg(s(a, 0), s(a, 1), s(a, 2), s(b, 0), s(b, 1), s(b, 2), C.ice, al);
          }
        };
        cube(g.half, .24);
        o.lineWidth = G.light ? 1.32 : 1.14;
        gfx.drawLines(L.a, L.n, 'LINES', o);
        o.lineWidth = 1.05;
        gfx.drawLines(g.ticks.a, g.ticks.n, 'LINES', o);
        gfx.drawPoints(g.nodes, g.nNodes, o);
        // beads
        let n = 0;
        const origin = project(o, -g.half, -g.half, -g.half, {});
        setBead(S.pts, n++, -g.half, -g.half, -g.half, C.ice, 32, 2.55);
        let tx = origin.ndcX, ty = origin.ndcY;
        for (let c = 0; c < 3; c++) {
          const p = S.bpos[c];
          const vis = S.manual ? 1 : sm(heads[c]() * 12) * lit;
          const dist = hyp3(p[0] + g.half, p[1] + g.half, p[2] + g.half);
          const flare = vis * sm(dist / .16);
          setBead(S.pts, n++, p[0], p[1], p[2], COLS[c], 40, .38 * flare);
          setBead(S.pts, n++, p[0], p[1], p[2], WHITE, flare > .04 ? 28 * flare : 28, flare > .04 ? 2.6 : 0);
          if (c === (S.drag >= 0 ? S.drag : 0)) { const pr = project(o, p[0], p[1], p[2], {}); tx = pr.ndcX; ty = pr.ndcY; }
        }
        // Cycle zero's first block returns to s=0 every m steps, in k-order
        // 0,2,4,... modulo m. Mark those actual sites, not chords between them.
        const firstLap = S.manual ? S.scrub * g.N : S.h0 * g.N;
        const block = S.manual ? 1 : 1 - sm(6 * S.h1);
        if (block) for (let step = g.m; step < g.m * g.m; step += g.m) {
          const j = g.cert.vj[0][step], k = g.cert.vk[0][step];
          const reached = sm((firstLap - step + 1) / 1.5);
          setBead(S.pts, n++, -g.half, j*g.h - g.half, k*g.h - g.half, C.sky,
            6 + 5*reached, block * (.5 + 1.62*reached));
        }
        gfx.drawPoints(S.pts, n, o);
        gfx.drawTetherNDC(tx, ty, COLS[S.drag >= 0 ? S.drag : 0], .55);
      },

      drawOverlayExtra(d) {
        const g = gm(), act = film.act, N = g.N, M = g.m;
        const msg = act === 1 ? 'One capillary threads every vertex once'
          : act === 2 ? 'Canon: three circuits, one lattice, no shared arc'
            : 'Three beads, one origin · edge sets disjoint';
        const rule = 's=(i+j+k) mod ' + M + (d.small ? ' → ' : ' → axis word · ') + '012 210 120 201 102';
        d.caption(rule, msg, act === 3 ? mint : act === 2 ? pink : sky, 1);
        if (d.small) d.x -= N < 100 ? 18 : 11;
        const x = d.x, top = Math.max(.29 * d.w, d.top + 8), span = .28 * d.w;
        d.line(x, top, x, top + span, muted);
        d.tick(top, ink, 5); d.tick(top + span, ink, 5);
        for (let c = 0; c < 3; c++) {
          const cnt = counter(g, c), y = top + span * (1 - cnt / N);
          d.tick(y, CSS[c], 5);
          d.row(Math.min(y, top + span - 2 * d.step), 'n' + '₀₁₂'[c] + ' ' + cnt + (d.small && N >= 100 ? '' : '/' + N), CSS[c]);
        }
        d.flush();
        d.label(d.small ? '3m³=' + 3 * N : '3m³ = ' + 3 * N + ' arcs', d.right, top + span + d.step, ice, 1, true);
        d.label('duplicates 0', d.right, top + span + 2 * d.step, mint, 1, true);
        // the three activated beads, true projected leaders
        if (!d.small) {
          for (let c = 0; c < 3; c++) {
            const p = d.at(S.view, S.pts, (1 + 2 * c) * 8);
            d.row(p.cssY - 26 + 8 * c, AX[c], CSS[c], p, 1, 'axis ' + (g.cert.ax[c][Math.floor(((S.manual ? S.scrub * N : beadX(g, c)) % N + N) % N)]));
          }
          d.flush(d.left + 83, 46);
        }
      },

      getSpectrum() {
        const g = gm(), N = g.N, { c, s } = S.spec;
        c[1] = .14; c[3] = .09; c[5] = .06;
        s.fill(0);
        for (let k = 0; k < 3; k++) {
          const x = (((S.manual ? S.scrub * N : beadX(g, k)) % N) + N) % N, n = Math.floor(x), f = x - n;
          const ax = g.cert.ax[k];
          const a0 = AMULT[ax[n]], a1 = AMULT[ax[(n + 1) % N]];
          const amp = a0 + (a1 - a0) * sm((f - .6) / .4);
          const gate = S.manual ? 1 : sm(10 * Math.min(1, heads[k]())) * S.lit;
          voices[k].c = .15 * amp * gate; voices[k].s = 0;
        }
        limitSpectrum(S.spec);
        return S.spec;
      },

      getTubeMotion() {
        const g = gm(), N = g.N, m = g.m, cert = g.cert, t = film.time;
        const rot = G.buildRotMat(S.yaw + S.userYaw, S.pitch + S.userPitch, S.roll, false);
        const lit = S.manual ? 1 : S.lit;
        const lapSpd = bank(t, 10.0, 1.48);
        const invX = 1 / Math.max(0.25, g.half * 1.12);
        const invY = 1 / Math.max(0.25, g.half * 1.42);
        let flowSum = 0;
        for (let c = 0; c < 3; c++) {
          const arc = beadX(g, c);
          const step = ((Math.floor(arc) % N) + N) % N;
          const prev = (step - 1 + N) % N;
          const ax = cert.ax[c][step];
          const gate = S.manual ? 1 : sm(heads[c]() * 12) * lit;
          const spd = S.manual ? 0.68 : clamp(Math.max(bank(t, RUSH_WIN[c][0], RUSH_WIN[c][1]), lapSpd), 0, 1);
          beadAt(g, c, arc, tubePos);
          const px = tubePos[0], py = tubePos[1], pz = tubePos[2];
          const rx = rot[0] * px + rot[3] * py + rot[6] * pz;
          const ry = rot[1] * px + rot[4] * py + rot[7] * pz;
          const tb = tubeMotion.tubes[c];
          tb.arc = arc;
          tb.step = step;
          tb.axis = ax;
          tb.turn = ax !== cert.ax[c][prev] ? 1 : 0;
          tb.wrap = cert.wrap[c][step];
          tb.gate = gate;
          tb.speed = spd;
          tb.pan = clamp(rx * invX * 0.86, -0.86, 0.86);
          tb.height = clamp(0.5 + ry * invY * 0.5, 0, 1);
          tb.nodeVert = (cert.vi[c][step] * m + cert.vj[c][step]) * m + cert.vk[c][step];
          tb.beadVert = 1 + 2 * c;
          flowSum += spd * gate;
        }
        tubeMotion.N = N;
        tubeMotion.m = m;
        tubeMotion.act = film.act;
        tubeMotion.manual = S.manual;
        tubeMotion.flow = clamp(flowSum / 1.75, 0, 1);
        return tubeMotion;
      },

      getReadout(compact) {
        const g = gm(), N = g.N, M = g.m;
        return {
          head: compact ? 's = (i+j+k) mod ' + M + ' · 3 circuits' : 's = (i+j+k) mod ' + M + ' · Cay(ℤ' + M + '³; e₀,e₁,e₂)',
          prod: N + ' vertices per circuit · ' + 3 * N + ' directed arcs · 0 shared',
          tapePre: '3m³ = ' + 3 * N + ' · ', tapeCur: 'm=' + M, tapePost: ' · duplicates 0',
          markCh: ('3m³ = ' + 3 * N + ' · ').length - .25,
          coordName: 'm=' + M + ' · ' + N + ' VERTICES',
          ariaLabel: "Claude's Cycles. m equals " + M + '. Three circuits each visit ' + N + ' distinct vertices and return to the origin. The union has ' + 3 * N + ' distinct directed arcs and zero duplicates.'
        };
      },
      getNotesHTML() {
        return '<h3>What the paper reports</h3>' +
          '<p>Knuth’s note <a href="https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf" target="_blank" rel="noopener">“Claude’s Cycles”</a> (28 Feb 2026) records how Claude Opus 4.6 found an explicit rule that splits the directed arcs of the Cayley digraph on (ℤ/mℤ)³, generated by the three coordinate increments, into three Hamiltonian cycles for odd m. A human proof and a Lean formalisation followed the rule.</p>' +
          '<h3>What this page computes</h3>' +
          '<p>For m ∈ {3, 5, 7, 9, 11} it applies the stated rule exactly. At vertex (i, j, k) let s = (i + j + k) mod m. If s = 0 the word is 012 when j = m−1, else 210. If s = m−1 it is 210 when i = 0, else 120. Otherwise it is 201 when i = m−1, else 102. Character c of the word is the axis that cycle c increments, modulo m. Each cycle is walked from (0,0,0). The page checks that it visits m³ distinct vertices, returns to the origin, and that the three together use exactly 3m³ distinct directed arcs with zero duplicates. This is a finite check for five values of m, not a proof for all odd m; the general argument is in the cited note.</p>' +
          '<p class="mono">m³ vertices per circuit<br>3m³ directed arcs · duplicates 0</p>' +
          '<h3>What the glass illustrates</h3>' +
          '<p>Each circuit is a rounded glass capillary through the same lattice. A bright crest follows each bead around the translucent tube. Straight runs are straight, and corners are smoothed by a quadratic B-spline. A periodic arc, which wraps from coordinate m−1 to 0, leaves through one face and returns through the opposite face along an external elbow. Those elbows are a routing convention for drawing a torus in a cube, not extra edges. Small chevrons mark the direction of every arc. Drag a bead to scrub the common edge index of all three circuits.</p>' +
          '<h3>What you hear</h3>' +
          '<p>Three fixed voices at 165, 247.5 and 371.25 Hz follow their own cycle. Each voice’s weight depends on the axis of the arc it is on (1, 0.72, 0.46 for e₀, e₁, e₂), with a smooth blend near each vertex. Harmonics 1, 3, 5 of 110 Hz carry the body. Voice weights are bounded by the shared limiter.</p>' +
          '<p>Primary source: <a href="https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf" target="_blank" rel="noopener">Knuth, “Claude’s Cycles”</a>.</p>';
      },
      getDebugMetrics() {
        const g = gm();
        return {
          m: g.m, verticesPerCycle: g.N, totalArcs: g.cert.arcs, duplicateArcs: g.cert.dup,
          allHamiltonian: g.cert.ok, returnedToOrigin: g.cert.returned,
          distinctPerCycle: g.cert.distinct.slice(), controlPoints: g.cyc.map(c => c.Cn),
          allCertified: CERT.every(k => k.ok), manual: S.manual, ...film.metrics()
        };
      }
    });
  }

  /* ═════════════════════════ Plate 05 · Three Sheets, One Point ═════════════════════════ */
  {
    /* Sparse integer polynomials in Z[x,y,z]; exponent triple packed as i | j<<5 | k<<10. */
    const KEY = (i, j, k) => i | (j << 5) | (k << 10);
    const ex = (key, v) => (key >> (5 * v)) & 31;
    const pc = (c) => { const m = new Map(); if (c) m.set(0, BigInt(c)); return m; };
    const pmon = (i, j, k, c = 1) => new Map([[KEY(i, j, k), BigInt(c)]]);
    function padd(a, b) {
      const r = new Map(a);
      for (const [k, v] of b) { const s = (r.get(k) || 0n) + v; if (s) r.set(k, s); else r.delete(k); }
      return r;
    }
    const pscale = (a, c) => { const r = new Map(); const bc = BigInt(c); for (const [k, v] of a) if (v * bc) r.set(k, v * bc); return r; };
    function pmul(a, b) {
      const r = new Map();
      for (const [ka, va] of a) for (const [kb, vb] of b) {
        const k = ka + kb, s = (r.get(k) || 0n) + va * vb;
        if (s) r.set(k, s); else r.delete(k);
      }
      return r;
    }
    function pdiff(a, v) {
      const r = new Map();
      for (const [k, c] of a) { const e = ex(k, v); if (e) r.set(k - (1 << (5 * v)), c * BigInt(e)); }
      return r;
    }
    const pdeg = (a) => { let d = 0; for (const [k] of a) d = Math.max(d, ex(k, 0) + ex(k, 1) + ex(k, 2)); return d; };
    const X = pmon(1, 0, 0), Y = pmon(0, 1, 0), Z = pmon(0, 0, 1), one = pc(1);
    const XY = pmul(X, Y), a1 = padd(one, XY), a2 = pmul(a1, a1), a3 = pmul(a2, a1);
    const w = padd(pc(4), pscale(XY, 3));
    const Y2 = pmul(Y, Y);
    const F1 = padd(pmul(a3, Z), pmul(pmul(Y2, a1), w));
    const F2 = padd(padd(Y, pscale(pmul(pmul(X, a2), Z), 3)), pscale(pmul(pmul(X, Y2), w), 3));
    const F3 = padd(padd(pscale(X, 2), pscale(pmul(pmul(X, X), Y), -3)), pscale(pmul(pmul(pmul(X, X), X), Z), -1));
    const FP = [F1, F2, F3];
    const JP = FP.map(f => [0, 1, 2].map(v => pdiff(f, v)));
    const m3 = (a, b, c) => pmul(pmul(a, b), c);
    let DET = new Map();
    const sgnTerm = (p, q, r, s) => [p, q, r, s];
    for (const [p, q, r, s] of [[0, 1, 2, 1], [1, 2, 0, 1], [2, 0, 1, 1], [0, 2, 1, -1], [1, 0, 2, -1], [2, 1, 0, -1]]) {
      DET = padd(DET, pscale(m3(JP[0][p], JP[1][q], JP[2][r]), s));
    }
    let nonConstTerms = 0;
    for (const [k] of DET) if (k !== 0) nonConstTerms++;
    const detConst = Number(DET.get(0) || 0n);
    const DEGREES = FP.map(pdeg);
    const symbolicOK = nonConstTerms === 0 && detConst === -2 && DEGREES[0] === 7 && DEGREES[1] === 6 && DEGREES[2] === 4;

    // double-precision term lists
    const termsOf = (p) => [...p].map(([k, c]) => [Number(c), ex(k, 0), ex(k, 1), ex(k, 2)]);
    const FT = FP.map(termsOf), JT = JP.map(r => r.map(termsOf));
    const evalD = (T, x, y, z) => { let s = 0; for (const [c, i, j, k] of T) s += c * x ** i * y ** j * z ** k; return s; };
    function Fd(x, y, z, out) {
      const a = 1 + x * y, wv = 4 + 3 * x * y;
      out[0] = a * a * a * z + y * y * a * wv;
      out[1] = y + 3 * x * a * a * z + 3 * x * y * y * wv;
      out[2] = 2 * x - 3 * x * x * y - x * x * x * z;
      return out;
    }
    // exact rational evaluation of the expanded polynomials
    function evalQ(p, pt) {
      const pw = pt.map(v => { const r = [Q1]; for (let e = 1; e <= 12; e++) r.push(r[e - 1].mul(v)); return r; });
      let s = Q0;
      for (const [k, c] of p) s = s.add(new Q(c).mul(pw[0][ex(k, 0)]).mul(pw[1][ex(k, 1)]).mul(pw[2][ex(k, 2)]));
      return s;
    }
    function witness(k) {
      // t = k/32;  p0 = (0,0,-1/(4t²)), p± = (±t, ∓3/(2t), 13/(2t²))
      const t = qi(k, 32), t2 = t.mul(t);
      const p0 = [Q0, Q0, qi(-1).div(qi(4).mul(t2))];
      const pp = [t, qi(-3).div(qi(2).mul(t)), qi(13).div(qi(2).mul(t2))];
      const pm = [t.neg(), qi(3).div(qi(2).mul(t)), pp[2]];
      const target = [qi(-1).div(qi(4).mul(t2)), Q0, Q0];
      let match = true;
      for (const p of [p0, pp, pm]) for (let i = 0; i < 3; i++) if (!evalQ(FP[i], p).sub(target[i]).isZero()) match = false;
      return { t, p: [p0, pp, pm], target, match };
    }
    const WIT = []; let rationalMatch = true;
    for (let k = 16; k <= 64; k++) { WIT[k] = witness(k); if (!WIT[k].match) rationalMatch = false; }

    /* ---- geometry caches, one per t = k/32 ---- */
    const NT = 144, NVM = 84, LIP = 16, SC = .455, ANCH = 1.02;
    const NUS = [[.04, -.24, 1], [-.91, .32, -.52], [.9, -.26, -.53]];
    const unit = (v) => { const l = hyp3(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
    const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const DIRS = NUS.map(unit);
    const NORMALS = DIRS.map((d, i) => unit([d[0] - .28 * d[2], i === 1 ? .72 : -.62, d[2] + .28 * d[0]]));
    function inv3(M) {
      const [a, b, c, d, e, f, g, h, i] = [M[0][0], M[0][1], M[0][2], M[1][0], M[1][1], M[1][2], M[2][0], M[2][1], M[2][2]];
      const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
      return [[(e * i - f * h) / det, (c * h - b * i) / det, (b * f - c * e) / det],
        [(f * g - d * i) / det, (a * i - c * g) / det, (c * d - a * f) / det],
        [(d * h - e * g) / det, (b * g - a * h) / det, (a * e - b * d) / det]];
    }
    const mulv = (M, v) => [M[0][0] * v[0] + M[0][1] * v[1] + M[0][2] * v[2], M[1][0] * v[0] + M[1][1] * v[1] + M[1][2] * v[2], M[2][0] * v[0] + M[2][1] * v[1] + M[2][2] * v[2]];
    const caches = [];
    const tmpF = [0, 0, 0];
    function cacheOf(k) {
      if (caches[k]) return caches[k];
      const wi = WIT[k], t = k / 32;
      const pts = wi.p.map(p => p.map(q => q.num()));
      const qv = wi.target.map(q => q.num());
      const sheets = [];
      for (let i = 0; i < 3; i++) {
        const p = pts[i];
        const Jm = JT.map(row => row.map(T => evalD(T, p[0], p[1], p[2])));
        const Ji = inv3(Jm), nu = NORMALS[i];
        let f1 = unit(crs(nu, [1, .31, .07])); const f2 = crs(nu, f1);
        const dirAt = (th) => [Math.cos(th) * f1[0] + Math.sin(th) * f2[0], Math.cos(th) * f1[1] + Math.sin(th) * f2[1], Math.cos(th) * f1[2] + Math.sin(th) * f2[2]];
        const ring = (rho, frac, th, out) => {
          const dv = dirAt(th), s = mulv(Ji, [dv[0] * rho * frac, dv[1] * rho * frac, dv[2] * rho * frac]);
          Fd(p[0] + s[0], p[1] + s[1], p[2] + s[2], tmpF);
          out[0] = (tmpF[0] - qv[0]) / rho; out[1] = (tmpF[1] - qv[1]) / rho; out[2] = (tmpF[2] - qv[2]) / rho;
          return s;
        };
        const o3 = [0, 0, 0];
        const err = (rho) => {
          let e = 0;
          for (let n = 0; n < 48; n++) {
            const th = 2 * PI * n / 48, dv = dirAt(th);
            ring(rho, 1, th, o3);
            e = Math.max(e, hyp3(o3[0] - dv[0], o3[1] - dv[1], o3[2] - dv[2]));
          }
          return e;
        };
        let lo = 1e-7, hi = 1;
        for (let it = 0; it < 40; it++) { const mid = Math.sqrt(lo * hi); if (err(mid) > .1) hi = mid; else lo = mid; }
        const rho = lo;
        const mouth = new Float64Array(3 * (NT + 1)), src = new Float64Array(3 * (NT + 1));
        let smax = 0;
        for (let n = 0; n <= NT; n++) {
          const s = ring(rho, 1, 2 * PI * n / NT, o3);
          mouth.set(o3, 3 * n); src.set(s, 3 * n);
          smax = Math.max(smax, hyp3(s[0], s[1], s[2]));
        }
        for (let n = 0; n < src.length; n++) src[n] /= smax;
        const inner = [.4, .72].map(fr => { const a = new Float64Array(3 * (NT + 1)); for (let n = 0; n <= NT; n++) { ring(rho, fr, 2 * PI * n / NT, o3); a.set(o3, 3 * n); } return a; });
        const spokes = [];
        for (let sp = 0; sp < 6; sp++) {
          const a = new Float64Array(3 * 4);
          [0, .4, .72, 1].forEach((fr, n) => { ring(rho, fr, PI * sp / 3, o3); a.set(o3, 3 * n); });
          spokes.push(a);
        }
        // Rotate the section onto the source axis without reflecting its winding.
        const axis = DIRS[i], turn = crs(nu, axis);
        const neck = v => {
          const a = crs(turn, v), b = crs(turn, a);
          const den = 1 + nu[0]*axis[0] + nu[1]*axis[1] + nu[2]*axis[2];
          return v.map((x, j) => x + a[j] + b[j] / den);
        };
        sheets.push({ Jm, rho, smax, mouth, src, inner, spokes, nu, neck1: neck(f1), neck2: neck(f2) });
      }
      // common metric for the Jacobian frames
      let cmax = 0;
      for (const s of sheets) for (let c = 0; c < 3; c++) cmax = Math.max(cmax, hyp3(s.Jm[0][c], s.Jm[1][c], s.Jm[2][c]));
      const c = { k, t, wi, pts, qv, sheets, kJ: .425 / cmax };
      // exact strings
      const fr = (v) => minus(v.str());
      c.s = {
        t: qi(k, 32).str(), q: '(' + fr(wi.target[0]) + ', 0, 0)',
        p0: '(0, 0, ' + fr(wi.p[0][2]) + ')',
        pp: '(' + fr(wi.p[1][0]) + ', ' + fr(wi.p[1][1]) + ', ' + fr(wi.p[1][2]) + ')',
        pm: '(' + fr(wi.p[2][0]) + ', ' + fr(wi.p[2][1]) + ', ' + fr(wi.p[2][2]) + ')'
      };
      return (caches[k] = c);
    }

    const S = {
      P: null, k: 32, conv: 0, loc: 0, glow: 0, userYaw: 0, userPitch: 0, drag: false, view: null,
      lines: new LineBuf(10400), pts: new Float32Array(40 * 8), meshes: [], rims: [], idx: null, curK: 0, prevConv: -1,
      spec: { c: new Float32Array(11), s: new Float32Array(11), accent: 'ice', voices: [] }
    };
    S.view = { center: [0, 0, 0], scale: 1, cyNdc: .075, rotMat: null, side: 1, top: 1, bottom: 1 };
    const vCommon = tone('|det J| = 2', 110, 0);
    const vAx = [tone('degree 7', 385, -.5), tone('degree 6', 330, 0), tone('degree 4', 220, .5)];
    S.spec.voices = [vAx[0], vAx[1], vAx[2], vCommon];
    const film = makeFilm(S, 13.5, 3.8, 9.5,
      ['I · THREE', 'II · ONE', 'III · LOCAL'], ['conv', 'loc', 'glow'],
      -26, 1, .14, 3.8, [[.5, 2.6], [3.8, 2.5], [6.4, 2.4], [9.5, 3.2], [12.2, 2.8]], t => {
        S.manual = false;
        S.conv = rush(t, 5.6, 1.7) - rush(t, 11.9, 1.5);
        S.loc = rush(t, 10.0, .9) - rush(t, 11.5, .8);
        S.glow = S.conv;
        // A shallow orbit keeps the three throats in distinct sectors.
        S.yaw = .42 * Math.sin(S.yaw);
        S.pitch = DEG * (5 + 11 * bank(t, 5.2, 2.6) - 13 * bank(t, 10.6, 2.4));
        S.roll = 0;
        S.zoom = 1.04;
        S.lens = .19 + .06 * bank(t, 5.0, 2.2);
        S.energy = .98 + .1 * S.conv + .06 * S.loc;
      });
    const PIN_X = (c) => .42 * c.qv[0];
    const ci = (i) => clamp((S.conv * 1.28 - .14 * i), 0, 1);

    const HS = [C.sky, C.pink, C.mint], HF = [C.ice, C.floss, C.foam], roles = [3, 1, 2];
    const hornInfo = DIRS.map(() => ({ A: [0, 0, 0], M: [0, 0, 0] }));
    // Contract the source ellipse BEFORE evaluating F. Shrinking an already
    // mapped rim would lose the nonlinear deviation from its tangent plane.
    function fibreSection(L, ck, i, M) {
      const u = sm(ci(i)), f = 1 - u;
      if (!u || !f) return;
      const sh = ck.sheets[i], p = ck.pts[i], q = ck.qv;
      const scale = f * sh.smax, magnify = SC / sh.rho;
      const light = 1.92 * sm(u * 6) * sm(f * 12);
      let x, y, z;
      for (let n = 0; n <= NT; n += 3) {
        const k = 3 * n;
        Fd(p[0] + scale * sh.src[k], p[1] + scale * sh.src[k+1], p[2] + scale * sh.src[k+2], tmpF);
        const a = M[0] + magnify * (tmpF[0] - q[0]);
        const b = M[1] + magnify * (tmpF[1] - q[1]);
        const c = M[2] + magnify * (tmpF[2] - q[2]);
        if (n) L.seg(x, y, z, a, b, c, HF[i], light);
        x = a; y = b; z = c;
      }
    }
    const rows = new Float64Array(6 * (NVM + 1));
    const angles = Array.from({ length: NT + 1 }, (_, n) => [Math.cos(TAU * n / NT), Math.sin(TAU * n / NT)]);
    let sheet;
    function prepHorn(i, ck, pinX) {
      const { A, M } = hornInfo[i], d = DIRS[i], conv = sm(ci(i));
      const distal = .517 * (1 - conv);
      sheet = ck.sheets[i]; S.horn = i;
      for (let j = 0; j < 3; j++) {
        const x = j ? 0 : pinX;
        A[j] = x + ANCH * d[j]; M[j] = x + distal * d[j];
      }
      // A pinwheel bend and a counter-bend in depth. The last section is
      // exactly the measured polynomial image, without ornamental fluting.
      for (let r = 0; r <= NVM; r++) {
        const u = r / NVM, k = 6 * r, bell = Math.sin(PI * u);
        const bow = (.1 + .12 * conv) * bell * (.37 + Math.cos(PI * u));
        rows[k] = mix(A[0], M[0], u) - d[2] * bow;
        rows[k+1] = mix(A[1], M[1], u) + .054 * Math.sin(TAU * u);
        rows[k+2] = mix(A[2], M[2], u) + d[0] * bow;
        rows[k+3] = SC * (.198 + .052 * bank(u, 0, .13) + .802 * u ** 2.25 + .032 * bank(u, .96, .04));
        rows[k+4] = sm((u - .48) / .52);
        rows[k+5] = 1 - (.19 + .54 * conv) * sm((u - .38) / .58);
      }
    }
    // The hot rolled lip follows the measured F-ellipse. Radial and normal
    // offsets describe only its glass thickness, not a second image ring.
    function lipEval(u, v, o) {
      const { mouth, nu } = sheet, k = 3 * Math.round(u * NT);
      const r = .012 * (1 + .14 * Math.cos(TAU * 12 * u));
      const scale = SC + r * Math.cos(TAU * v), depth = r * Math.sin(TAU * v);
      o.x = scale * mouth[k] + nu[0] * depth;
      o.y = scale * mouth[k+1] + nu[1] * depth;
      o.z = scale * mouth[k+2] + nu[2] * depth;
      o.role = roles[S.horn];
    }
    function hornEval(u, v, o) {
      const k = 6 * Math.round(u * NVM), n = Math.round(v * NT), co = angles[n][0], si = angles[n][1];
      const flute = Math.cos(TAU * (12 * v + .31 * u));
      const be = rows[k+4], rad = rows[k+3] * (1 + .038 * flute * (1 - be));
      const { neck1: f1, neck2: f2, mouth } = sheet;
      o.x = rows[k] + rad * mix(co * f1[0] + si * f2[0], mouth[3*n], be);
      o.y = rows[k+1] + rad * mix(co * f1[1] + si * f2[1], mouth[3*n+1], be);
      o.z = rows[k+2] + rad * mix(co * f1[2] + si * f2[2], mouth[3*n+2], be);
      o.alpha = rows[k+5] * (.8 + .2 * flute); o.role = roles[S.horn];
    }

    P.registerPlate({
      id: 'jacobian', title: 'Three Sheets, One Point',
      subtitle: 'A polynomial map with constant Jacobian −2 sends three distinct points to one.',
      orthographic: false,
      date: '2026-07-19', lab: 'ANTHROPIC', system: 'Claude Fable 5',
      status: 'Exact algebra · Isabelle/AFP formalisation',
      paperTitle: 'Counterexample to the 3D Jacobian conjecture (Alpöge)',
      paperUrl: 'https://x.com/__alpoge__/status/2079028340955197566',
      accent: 'pink',
      paramMin: .5, paramMax: 2, paramDefault: 1, paramLabel: 't',
      rulerTicks: [.5, .75, 1, 1.25, 1.5, 1.75, 2].map(v => ({ pos: (v - .5) / 1.5, label: String(v), major: v === .5 || v === 1 || v === 2 })),
      detents: [0, 1 / 3, 2 / 3, 1],

      init(PP) {
        S.P = PP;
        S.view.rotMat = G.buildRotMat(0, 0, 0, true);
        S.idx = PP.gfx.buildGridIndices(NVM, NT);
        S.idxLip = PP.gfx.buildGridIndices(NT, LIP);
        for (let i = 0; i < 3; i++) {
          S.meshes.push(new Float32Array((NVM + 1) * (NT + 1) * 13));
          S.rims.push(new Float32Array((NT + 1) * (LIP + 1) * 13));
        }
        this.reset();
      },
      reset() { S.k = 32; S.drag = false; S.curK = 0; film.reset(); },
      film, step: film.step,
      setParam(v) {
        const k = clamp(Math.round(v * 32), 16, 64);
        if (k !== S.k) { S.k = k; film.take(); }
      },
      getParam() { return S.k / 32; },
      getSeedU() { return (S.k / 32 - .5) / 1.5; },

      onPointerDown(x, y) {
        const ck = cacheOf(S.k), v = S.view;
        const pr = project(v, PIN_X(ck), 0, 0, {});
        if (Math.hypot(pr.cssX - x, pr.cssY - y) > 44) return false;
        S.drag = true; S.gx = pr.cssX - x;
        return true;
      },
      onPointerMove(x, y) {
        if (!S.drag || !S.view) return;
        // Move the pin along its rail until its projection meets the pointer, then invert q₁ = −1/(4t²).
        const v = S.view, tx = x + S.gx;
        let px = PIN_X(cacheOf(S.k));
        for (let it = 0; it < 4; it++) {
          const a = project(v, px, 0, 0, {}), b = project(v, px + .01, 0, 0, {});
          const dx = (b.cssX - a.cssX) / .01;
          if (Math.abs(dx) < 1e-3) break;
          px = clamp(px + (tx - a.cssX) / dx, -.42, -.42 / 16);
        }
        const q1 = clamp(px / .42, -1, -1 / 16);
        const t = 1 / (2 * Math.sqrt(-q1));
        S.k = clamp(Math.round(t * 32), 16, 64);
      },
      onPointerUp() { S.drag = false; },
      onOrbit(dx, dy) {
        S.userYaw += dx * .006;
        S.userPitch = clamp(S.userPitch + dy * .006, -1.0, 1.0);
      },

      renderGL(PP, now) {
        const gfx = PP.gfx, ck = cacheOf(S.k), pinX = PIN_X(ck);
        const o = aim(S, S.zoom, -.135, 0, 0, .055, true, 26);
        const rebuild = S.curK !== S.k || S.prevConv !== S.conv;
        for (let i = 0; i < 3; i++) {
          const mesh = S.meshes[i];
          if (rebuild) {
            prepHorn(i, ck, pinX);
            if (S.curK !== S.k) gfx.fillGridVerts(NT, LIP, lipEval, S.rims[i], true, true);
            gfx.fillGridVerts(NVM, NT, hornEval, mesh, false, true);
          }
          const A = hornInfo[i].A;
          fit(o, A[0], A[1], A[2], .115);
          for (let k = 0; k < mesh.length; k += 13 * 4) fit(o, mesh[k], mesh[k+1], mesh[k+2], .012);
        }
        S.curK = S.k; S.prevConv = S.conv;
        o.time = now;
        const pulse = frac1(now / 16 * 3);
        const L = S.lines; L.clear();
        for (let i = 0; i < 3; i++) {
          const inf = hornInfo[i], mesh = S.meshes[i];
          o.material = MATERIAL.petal;
          o.section = -1 - frac1(pulse + i / 3);
          o.energy = .59 - .34 * S.loc;
          gfx.drawSilkMesh(mesh, S.idx, S.idx.length, o);
          o.material = MATERIAL.glass;
          o.energy = .76 - .41 * S.loc;
          gfx.drawSilkMesh(mesh, S.idx, S.idx.length, o);
          o.material = MATERIAL.tube; o.section = 5;
          o.energy = .93 - .22 * S.conv - .23 * S.loc;
          const centre = o.center;
          for (let j = 0; j < 3; j++) centre[j] -= inf.M[j];
          gfx.drawSilkMesh(S.rims[i], S.idxLip, S.idxLip.length, o);
          for (let j = 0; j < 3; j++) centre[j] += inf.M[j];
          const col = HS[i], colF = HF[i], sh = ck.sheets[i];
          fibreSection(L, ck, i, inf.M);
          // mouth lip (the true image of the patch boundary) and inner grid
          const m3p = (arr, n, f, out) => {
            out[0] = inf.M[0] + SC * f * arr[3 * n]; out[1] = inf.M[1] + SC * f * arr[3 * n + 1]; out[2] = inf.M[2] + SC * f * arr[3 * n + 2];
          };
          const pa = [0, 0, 0], pb = [0, 0, 0];
          for (let n = 0; n < NT; n++) {
            m3p(sh.mouth, n, 1, pa); m3p(sh.mouth, n + 1, 1, pb);
            L.seg(pa[0], pa[1], pa[2], pb[0], pb[1], pb[2], col, .69 - .23 * S.loc);
            for (let g = 0; g < 2; g++) {
              m3p(sh.inner[g], n, 1, pa); m3p(sh.inner[g], n + 1, 1, pb);
              L.seg(pa[0], pa[1], pa[2], pb[0], pb[1], pb[2], col, .24 - .14 * S.loc);
            }
          }
          for (const sp of sh.spokes) for (let n = 0; n < 3; n++) {
            m3p(sp, n, 1, pa); m3p(sp, n + 1, 1, pb);
            L.seg(pa[0], pa[1], pa[2], pb[0], pb[1], pb[2], col, .12 - .09 * S.loc);
          }
          // Draw continuous longitudinal strands directly on the fluted skin.
          const step = 13 * (NT + 1);
          for (let rail = 0; rail < 12; rail++) {
            for (let r = 0; r < NVM; r++) {
              const k = step * r + 13 * (rail * NT / 12);
              L.seg(mesh[k], mesh[k+1], mesh[k+2], mesh[k+step], mesh[k+step+1], mesh[k+step+2], col, .27 * mesh[k+11]);
            }
          }
          // Cut-glass collar around the measured source chart.
          for (let k = 0; k < NT * 13; k += 13) {
            L.seg(mesh[k], mesh[k+1], mesh[k+2], mesh[k+13], mesh[k+14], mesh[k+15], colF, .93);
          }
          const A = inf.A;
          for (let n = 0; n < NT; n += 2) {
            const n2 = n + 2;
            L.seg(A[0] + .092 * sh.src[3 * n], A[1] + .092 * sh.src[3 * n + 1], A[2] + .092 * sh.src[3 * n + 2],
              A[0] + .092 * sh.src[3 * n2], A[1] + .092 * sh.src[3 * n2 + 1], A[2] + .092 * sh.src[3 * n2 + 2], col, .9);
          }
        }
        let n = 0;
        if (S.loc > 0) {
          // Explode the three charts around the pin; use the same scale for
          // every column, including the very short ones of the skew frames.
          for (let i = 0; i < 3; i++) {
            const { Jm } = ck.sheets[i], k = 1.28 * ck.kJ * S.loc, dir = DIRS[i];
            const pts = S.pts, start = n * 8;
            for (let a = 0; a < 8; a++) {
              const x = (a & 1) - .5, y = ((a >> 1) & 1) - .5, z = (a >> 2) - .5;
              const coord = j => hornInfo[i].M[j] + .46 * S.loc * dir[j] + k * (x * Jm[j][0] + y * Jm[j][1] + z * Jm[j][2]);
              setBead(pts, n++, coord(0), coord(1), coord(2), HF[i], a === 7 ? 17 : 5, (a === 7 ? 1.85 : .75) * S.loc);
              for (let d = 1; d <= 4; d *= 2) if (a & d) {
                const p = start + a * 8, q = p - d * 8;
                L.seg(pts[p], pts[p+1], pts[p+2], pts[q], pts[q+1], pts[q+2], a === d ? HF[i] : HS[i], (a === d ? 2.1 : 1.35) * S.loc);
              }
            }
          }
        }
        for (let s = 0; s < 24; s++) {
          const z = -.55 + 1.1 * s / 24, a = Math.sin(PI * (s + .5) / 24);
          L.seg(pinX, 0, z, pinX, 0, z + 1.1 / 24, C.ice, .44 + 1.62 * a);
        }
        gfx.drawLines(L.a, L.n, 'LINES', o);
        setBead(S.pts, n++, pinX, 0, 0, C.ice, 30, .18);
        setBead(S.pts, n++, pinX, 0, 0, WHITE, 31, 2.45);
        for (let i = 0; i < 3; i++) {
          const { A, M } = hornInfo[i];
          setBead(S.pts, n++, A[0], A[1], A[2], HS[i], 20, 2.15);
          setBead(S.pts, n++, M[0], M[1], M[2], HS[i], 10, 1.65 * (1 - sm(ci(i))));
        }
        gfx.drawPoints(S.pts, n, o);
        const pr = project(o, pinX, 0, 0, draft.point);
        gfx.drawTetherNDC(pr.ndcX, pr.ndcY, C.ice, .6);
      },

      drawOverlayExtra(d) {
        const ck = cacheOf(S.k), v = S.view, act = film.act;
        d.caption('F(p₀) = F(p₊) = F(p₋) = (−1/(4t²), 0, 0)' + (d.small ? '' : '   t=' + ck.s.t),
          act === 1 ? 'Three distinct inputs · one output' : act === 2 ? 'Three mouths converge on one point' : 'Locally invertible everywhere · det J = −2',
          act === 3 ? ice : act === 2 ? floss : sky, 1);
        const pinX = PIN_X(ck), pr = project(v, pinX, 0, 0, d.point), px = pr.cssX, py = pr.cssY;
        // leaders from the three throats to the target
        for (let i = 0; i < 3; i++) {
          const inf = hornInfo[i]; if (!inf) continue;
          const a = project(v, inf.A[0], inf.A[1], inf.A[2], d.point);
          d.line(a.cssX, a.cssY, px, py, [sky, pink, mint][i], .17 - .1 * S.conv);
          d.line(a.cssX - 3, a.cssY, a.cssX + 3, a.cssY, [sky, pink, mint][i], .9);
          d.line(a.cssX, a.cssY - 3, a.cssX, a.cssY + 3, [sky, pink, mint][i], .9);
          const tuple = i === 0 ? ck.s.p0 : i === 1 ? ck.s.pp : ck.s.pm;
          d.row(a.cssY, i === 0 ? 'p₀' : i === 1 ? 'p₊' : 'p₋', i === 0 ? sky : i === 1 ? pink : mint, a, 1, d.small ? '' : tuple);
        }
        const rail = d.small ? 26 : 8 + 7 * Math.max(ck.s.p0.length, ck.s.pp.length, ck.s.pm.length);
        d.flush(d.left + rail, d.small ? 20 : 40);
        // gauge: moving q₁ against the fixed determinant
        const x = d.x, top = Math.max(.29 * d.w, d.top + 8), span = .30 * d.w;
        d.line(x, top, x, top + span, muted);
        const yq = top + span * -ck.qv[0];
        d.tick(top, ink, 5); d.tick(yq, ice, 7);
        d.label('0', x + 8, top, ink);
        d.label(d.small ? 'q₁' : 'F₁ = ' + minus(ck.s.q.split(',')[0].slice(1)), d.right, yq - 12, ice, 1, true);
        const yd = top + span + 2.2 * d.step;
        d.line(x - 14, yd, x + 14, yd, mint, .9);
        d.tick(yd, mint, 7);
        d.label('det J = −2', d.right, yd - 12, mint, 1, true);
        d.label('constant', d.right, yd + 13, muted, 1, true);
        if (d.small) d.label('t=' + ck.s.t, d.left, d.bottom, ink);
      },

      getSpectrum() {
        const { c, s } = S.spec, cv = clamp(S.conv, 0, 1);
        c[1] = .14 * (.8 + .2 * cv); c[2] = .12; c[4] = .06 * (.7 + .3 * cv);
        s.fill(0);
        vAx[0].c = .14 * (1 - cv); vAx[1].c = .14 * (1 - cv); vAx[2].c = .14 * (1 - cv);
        vCommon.c = .28 * cv;
        for (const vv of S.spec.voices) vv.s = 0;
        limitSpectrum(S.spec);
        return S.spec;
      },

      getReadout(compact) {
        const ck = cacheOf(S.k), t = ck.t;
        return {
          head: compact ? 'det J(F) = −2 · F(p₀)=F(p₊)=F(p₋)' : 'det J(F) = −2 · one image, three preimages',
          prod: 't = ' + ck.s.t + ' · F = (' + minus(ck.wi.target[0].str()) + ', 0, 0) · exact',
          tapePre: 'deg (7,6,4) · ', tapeCur: 't=' + t.toFixed(3), tapePost: ' · Δ=−2',
          markCh: 'deg (7,6,4) · '.length - .25,
          coordName: 't=' + t.toFixed(3) + ' · THREE PREIMAGES',
          ariaLabel: 'Three Sheets, One Point. t equals ' + t.toFixed(3) + '. The three points p zero, p plus and p minus have exactly the same image under F, while the Jacobian determinant is the constant minus two.'
        };
      },
      getNotesHTML() {
        const ck = cacheOf(S.k);
        return '<h3>What the paper reports</h3>' +
          '<p>Per the <a href="https://x.com/__alpoge__/status/2079028340955197566" target="_blank" rel="noopener">original announcement</a> and the Isabelle entry <a href="https://isa-afp.org/entries/Jacobian_Counterexample.html" target="_blank" rel="noopener">Jacobian_Counterexample</a> in the Archive of Formal Proofs, an explicit polynomial map F : ℚ³ → ℚ³ has Jacobian determinant identically −2 and is not injective. That contradicts the three-dimensional Jacobian conjecture. The date on this plate, 19 July 2026, is the discovery date requested for this folio; the AFP entry is dated 20 July. Dimension two is a separate, still open case.</p>' +
          '<h3>What this page computes</h3>' +
          '<p>With a = 1 + xy it builds</p>' +
          '<p class="mono">F₁ = a³z + y²a(4 + 3xy)<br>F₂ = y + 3xa²z + 3xy²(4 + 3xy)<br>F₃ = 2x − 3x²y − x³z</p>' +
          '<p>as sparse integer polynomials in ℤ[x, y, z], differentiates them, expands det J symbolically, and checks that every non-constant coefficient cancels. The constant is −2 and the total degrees are (7, 6, 4). For t = k/32, k = 16…64, it evaluates the expanded polynomials in exact BigInt rational arithmetic at p₀ = (0, 0, −1/4t²) and p± = (±t, ∓3/2t, 13/2t²). All three map to (−1/4t², 0, 0) with zero residual. Currently t = ' + ck.s.t + '. This is a re-check of the stated identity and witness family, not an independent proof of the surrounding claims.</p>' +
          '<h3>What the glass illustrates</h3>' +
          '<p>Each mouth is the image under the actual polynomial F of a small patch around one preimage. The patch is a source-space ellipse chosen so its image is a round, tilted ring, then enlarged for legibility, with the patch size set by a measured nonlinearity of about 10%. The three rings share one centre, the pin. The horn bodies and the three-throat layout are illustrative interpolation between source and output charts and are not the polynomial. Act III separates the three frames around the pin and draws, to one common scale, the image of a unit cube under each local Jacobian: three differently skewed parallelepipeds of the same volume. This is a local picture and does not show a three-sheeted covering. Drag the pin to invert its coordinate q₁ = −1/(4t²) and choose t.</p>' +
          '<h3>What you hear</h3>' +
          '<p>Three voices at 385, 330 and 220 Hz are 55 Hz times the degrees (7, 6, 4). They fade out linearly while a single 110 Hz voice rises as the mouths coincide. A constant second harmonic stands for |det J| = 2 and does not change with t.</p>' +
          '<p>Sources: <a href="https://x.com/__alpoge__/status/2079028340955197566" target="_blank" rel="noopener">announcement</a> · <a href="https://isa-afp.org/entries/Jacobian_Counterexample.html" target="_blank" rel="noopener">Isabelle AFP</a>.</p>';
      },
      getDebugMetrics() {
        const ck = cacheOf(S.k);
        return {
          t: ck.t, k: ck.k, detConst, nonConstTerms, degrees: DEGREES.slice(), rationalMatch,
          symbolicOK, witnessesChecked: 49, F: ck.s.q, conv: S.conv, loc: S.loc,
          mouthRadius: ck.sheets.map(s => s.rho), ...film.metrics()
        };
      }
    });
  }

  /* ═════════════════════════ Plate 08 · No Invariant Plane ═════════════════════════ */
  {
    const ND = 10, NL = 5;
    const zeroM = (r, c) => Array.from({ length: r }, () => Array.from({ length: c }, () => Q0));
    const mm = (A, B) => {
      const Cm = zeroM(A.length, B[0].length);
      for (let i = 0; i < A.length; i++) for (let k = 0; k < B.length; k++) {
        if (A[i][k].isZero()) continue;
        for (let j = 0; j < B[0].length; j++) if (!B[k][j].isZero()) Cm[i][j] = Cm[i][j].add(A[i][k].mul(B[k][j]));
      }
      return Cm;
    };
    const mscale = (A, s) => A.map(r => r.map(v => v.mul(s)));
    const madd = (A, B) => A.map((r, i) => r.map((v, j) => v.add(B[i][j])));
    const mzero = (A) => A.every(r => r.every(v => v.isZero()));
    const meq = (A, B) => A.every((r, i) => r.every((v, j) => v.eq(B[i][j])));
    const mvec = (A, v) => A.map(r => r.reduce((s, a, j) => a.isZero() ? s : s.add(a.mul(v[j])), Q0));
    const ident = () => { const I = zeroM(ND, ND); for (let i = 0; i < ND; i++) I[i][i] = Q1; return I; };
    const mpow = (A, k) => { let R = ident(); for (let i = 0; i < k; i++) R = mm(R, A); return R; };
    function minv(A) {
      const n = A.length, M = A.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => i === j ? Q1 : Q0)]);
      for (let c = 0; c < n; c++) {
        let p = c; while (p < n && M[p][c].isZero()) p++;
        if (p === n) return null;
        [M[c], M[p]] = [M[p], M[c]];
        const iv = Q1.div(M[c][c]); M[c] = M[c].map(v => v.mul(iv));
        for (let r = 0; r < n; r++) if (r !== c && !M[r][c].isZero()) { const f = M[r][c]; M[r] = M[r].map((v, j) => v.sub(f.mul(M[c][j]))); }
      }
      return M.map(r => r.slice(n));
    }
    function rank(A) {
      const M = A.map(r => r.slice()); let rk = 0;
      for (let c = 0; c < ND && rk < ND; c++) {
        let p = rk; while (p < ND && M[p][c].isZero()) p++;
        if (p === ND) continue;
        [M[rk], M[p]] = [M[p], M[rk]];
        for (let r = rk + 1; r < ND; r++) if (!M[r][c].isZero()) { const f = M[r][c].div(M[rk][c]); M[r] = M[r].map((v, j) => v.sub(f.mul(M[rk][j]))); }
        rk++;
      }
      return rk;
    }
    // Block lemma: d=2, t e₀ = e₁/2, t e₁ = 0, D=5, τ=1/2, u=(−1,0,0,0,1).
    const half = qi(1, 2), tau = qi(1, 2), U = [-1, 0, 0, 0, 1].map(n => qi(n));
    const X = zeroM(ND, ND), Yy = zeroM(ND, ND);
    for (let j = 0; j < NL; j++) {
      X[2 * j + 1][2 * j] = half;
      Yy[2 * j + 1][2 * j] = U[j].mul(half);
      if (j > 0) { Yy[2 * j][2 * (j - 1)] = tau; Yy[2 * j + 1][2 * (j - 1) + 1] = tau; }
    }
    const e0 = Array.from({ length: ND }, (_, i) => i === 0 ? Q1 : Q0);
    const g = [[], []];
    for (let i = 0; i < 2; i++) for (let j = 0; j < NL; j++) {
      let v = e0; for (let a = 0; a < j; a++) v = mvec(Yy, v); for (let a = 0; a < i; a++) v = mvec(X, v);
      g[i][j] = v;
    }
    const Gm = zeroM(ND, ND);
    for (let i = 0; i < 2; i++) for (let j = 0; j < NL; j++) for (let r = 0; r < ND; r++) Gm[r][i * NL + j] = g[i][j][r];
    const Gi = minv(Gm);
    const Rm = zeroM(ND, ND);
    for (let j = 0; j < NL - 1; j++) for (let r = 0; r < ND; r++) for (let c = 0; c < ND; c++) Rm[r][c] = Rm[r][c].add(g[0][j + 1][r].mul(Gi[NL + j][c]));
    let F2 = Q0; for (const r of Rm) for (const v of r) F2 = F2.add(v.mul(v));
    let kEps = 0; { const t2 = tau.mul(tau); while (qi(1, 2 ** kEps).mul(qi(1, 2 ** kEps)).mul(F2).cmp(t2) > 0) kEps++; }
    const EPS = qi(1, 2 ** kEps);
    const Sm = madd(X, mscale(Rm, EPS));
    const y5Zero = mzero(mpow(Yy, 5)) && !mzero(mpow(Yy, 4));
    const s2EqEpsY = meq(mm(Sm, Sm), mscale(Yy, EPS));
    const s10Zero = mzero(mpow(Sm, 10)), s9NonZero = !mzero(mpow(Sm, 9));
    const independent = !!Gi;
    // chain S^n g00, n = 0..10; ranks of S^k
    const chain = [g[0][0]]; for (let n = 1; n <= 10; n++) chain.push(mvec(Sm, chain[n - 1]));
    const ranks = []; { let Pw = ident(); for (let k = 0; k <= 10; k++) { ranks.push(rank(Pw)); Pw = mm(Pw, Sm); } }
    // Hyperplanes h_r = g00* + (r/8) g10*  (dual cyclic basis → original coordinates)
    const HY = [];
    for (let r = 0; r <= 16; r++) {
      const c = qi(r, 8);
      const hc = Array.from({ length: ND }, (_, i) => i === 0 ? Q1 : i === NL ? c : Q0);
      const hO = Array.from({ length: ND }, (_, col) => hc.reduce((s, h, i) => h.isZero() ? s : s.add(h.mul(Gi[i][col])), Q0));
      const hS = Array.from({ length: ND }, (_, col) => hO.reduce((s, h, i) => h.isZero() ? s : s.add(h.mul(Sm[i][col])), Q0));
      let prop = true;
      for (let a = 0; a < ND; a++) for (let b = a + 1; b < ND; b++) if (!hO[a].mul(hS[b]).sub(hO[b].mul(hS[a])).isZero()) prop = false;
      const v = Array.from({ length: ND }, (_, i) => g[0][0][i].mul(c).sub(g[1][0][i]));
      const Sv = mvec(Sm, v);
      const dotH = (w) => hO.reduce((s, h, i) => h.isZero() || w[i].isZero() ? s : s.add(h.mul(w[i])), Q0);
      HY.push({ r, c, hO, hS, invariant: prop, v, Sv, hv: dotH(v), hSv: dotH(Sv), hf: hO.map(q => q.num()), vf: v.map(q => q.num()), Svf: Sv.map(q => q.num()) });
    }
    for (const h of HY) h.residual = h.hSv.num();
    const r0Invariant = HY[0].invariant && HY[0].hSv.isZero();
    const leakExact = (r) => HY[r].hSv.eq(HY[r].c.mul(HY[r].c));

    // Leaves
    const LW = .304, LH = .98, NLU = 64, NLV = 48;
    const leaves = Array.from({ length: NL }, (_, j) => [(j - 2) * .37, (j - 2) * .121, (2 - j) * .105]);
    const hues = [C.sky, C.sky, C.mint, C.foam, C.ice], roles = [3, 3, 2, 2, 4];
    const S = {
      P: null, r: 6, ext: 0, couple: 0, chainN: 0, leak: 0, userYaw: 0, userPitch: 0, view: null, drag: false,
      lines: new LineBuf(1024), pts: new Float32Array(40 * 8), leaves: [], edges: [], idxLeaf: null, veil: null, ribbon: null, ribbonR: -1,
      spec: { c: new Float32Array(11), s: new Float32Array(11), accent: 'pink', voices: [] }
    };
    S.view = { center: [0, 0, 0], scale: 1, cyNdc: .075, rotMat: null, side: 1, top: 1, bottom: 1 };
    const vv = [tone('leaf A', 165, -.42), tone('leaf B', 275, .42), tone('leak', 550, 0)];
    S.spec.voices = vv;
    const film = makeFilm(S, 11.5, 3.0, 7.7,
      ['I · BLOCK', 'II · EXTEND', 'III · ESCAPE'], ['ext', 'couple', 'chainN', 'leak'],
      -18, 2, .14, 3.8, [[.4, 2.2], [3.0, 2.6], [5.8, 2.2], [7.7, 2.2], [10.4, 2.3]], t => {
        S.manual = false;
        S.ext = rush(t, 3.9, 1.3) - rush(t, 10.3, 1.0);
        S.couple = rush(t, 5.1, 1.4) - rush(t, 10.0, .9);
        S.chainN = 10 * rush(t, 5.8, 2.2);
        S.leak = rush(t, 8.4, .9) - rush(t, 10.0, .8);
        // Rock past the bevels without ever stacking all five fins edge on.
        S.yaw = -.39 + .32 * Math.sin(S.yaw) + .24 * S.leak;
        S.pitch = DEG * (12 + 13 * bank(t, 5.6, 3.1) - 7 * S.leak);
        S.roll = DEG * (4 + 6 * bank(t, 3.0, 1.4) - 9 * S.leak);
        S.zoom = .93;
        S.lens = .21 + .08 * bank(t, 5.4, 2.6);
        S.energy = .97 + .07 * S.ext + .06 * S.leak;
      });

    const chainVis = () => sm(S.chainN * 3) * (1 - sm(S.chainN - 9));
    const cand = () => HY[S.r];
    // In cyclic coordinates successive nonzero iterates occupy g₀ⱼ and
    // g₁ⱼ. Normalize only the displayed length, not the rational chain.
    const thread = chain.slice(0, ND).map(w => {
      const a = mvec(Gi, w).findIndex(x => !x.isZero());
      const [x, y, z] = leaves[a % NL];
      return a < NL ? [x + .096, y, z] : [x, y + .192, z];
    });
    function fin(j, u, v, o) {
      const [x, y, z] = leaves[j], w = u - .5, t = v - .5;
      const bevel = (2 * w) ** 12, end = (2 * t) ** 18;
      o.x = x + LW * w * (1 - .12 * end) + .064 * t;
      o.y = y + LH * t * (1 - .035 * bevel);
      // A broad lenticular face, with drawn flutes that catch the key in turn.
      const fluting = Math.cos(TAU * (3 * u + .19 * t));
      o.z = z - .21 * w + .074 * Math.sin(PI * u) - .052 * bevel - .035 * end
        + .011 * fluting * (1 - bevel);
      o.alpha = .76 + .26 * bevel + .18 * fluting;
      o.role = roles[j];
    }
    // Display the functional as signed height over a ruled zero sheet.
    // Along (1-u)v + uSv it is exactly u·hSv, including the survivor.
    function veil(u, v, o) {
      const w = 2 * u - 1, depth = 2 * v - 1;
      o.x = w; o.y = .327 * w - .18 * depth; o.z = -.284 * w + .38 * depth;
      o.role = 1; o.alpha = .44 + .45 * depth ** 2;
    }
    function ray(u, v, o) {
      veil(.143 + .683 * u, .64 - .28 * u + .136 * (2 * v - 1), o);
      const residual = cand().residual;
      // One magnification per candidate, linear along the segment v -> Sv.
      o.y += u * .83 * residual / (.36 + residual);
      o.alpha = 1; o.role = residual ? 2 : 3;
    }
    const spark = {}, tip = {}, tipAt = {}, rimAt = {};
    // Only the rolled edge passing behind the lifted point loses its glint.
    function rimGain(view, mesh, k) {
      if (G.light || !S.r || !S.leak) return 1;
      const radius = Math.max(12, .135 * view.scale * G.cssW * G.aspectX);
      let distance2 = radius * radius;
      for (let i = 0; i <= NLV; i++, k += 13) {
        project(view, mesh[k], mesh[k+1], mesh[k+2], rimAt);
        const x = rimAt.cssX - tipAt.cssX, y = rimAt.cssY - tipAt.cssY;
        distance2 = Math.min(distance2, x*x + y*y);
      }
      return 1 - .94 * S.leak * (1 - sm(distance2 / (radius * radius)));
    }

    P.registerPlate({
      id: 'isp', title: 'No Invariant Plane',
      subtitle: 'This finite operator has invariant subspaces even when the chosen plane leaks.',
      date: '2026-12-02', lab: 'ANTHROPIC', system: 'Research Claude',
      status: 'Internal Lean checks',
      paperTitle: 'Invariant subspaces in Hilbert space (formal-math)',
      paperUrl: 'https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf',
      accent: 'pink', discrete: true,
      paramMin: 0, paramMax: 16, paramDefault: 6, paramLabel: 'r',
      rulerTicks: [0, 2, 4, 6, 8, 10, 12, 14, 16].map(r => ({ pos: r / 16, label: String(r), major: r % 8 === 0 })),
      detents: [0, .125, .25, .375, .5, .625, .75, .875, 1],

      init(PP) {
        S.P = PP;
        S.view.rotMat = G.buildRotMat(0, 0, 0, false);
        S.idxLeaf = PP.gfx.buildGridIndices(NLU, NLV);
        const mesh = fn => {
          const verts = new Float32Array((NLU + 1) * (NLV + 1) * 13);
          PP.gfx.fillGridVerts(NLU, NLV, fn, verts, false, false);
          return verts;
        };
        // Return the two rolled vertical edges behind each face.
        S.idxEdge = PP.gfx.buildGridIndices(NLV, 12);
        for (let j = 0; j < NL; j++) {
          S.leaves.push(mesh((u, v, o) => fin(j, u, v, o)));
          for (let side = 0; side < 2; side++) {
            const rim = new Float32Array((NLV + 1) * 13 * 13);
            PP.gfx.fillGridVerts(NLV, 12, (u, v, o) => {
              fin(j, side, u, o);
              const angle = PI * 1.24 * v;
              o.x += (2 * side - 1) * .016 * Math.sin(angle);
              o.z += .017 * (Math.cos(angle) - 1);
              o.alpha = .6 + .37 * Math.sin(PI * u);
            }, rim, false, false);
            S.edges.push(rim);
          }
        }
        S.veil = mesh(veil);
        S.ribbon = new Float32Array(S.veil.length);
        this.reset();
      },
      reset() { S.r = 6; S.drag = false; film.reset(); },
      film, step: film.step,
      setParam(v) {
        const r = clamp(Math.round(v), 0, 16);
        if (r !== S.r) { S.r = r; S.leak = 1; film.take(); }
      },
      getParam() { return S.r; },
      getSeedU() { return S.r / 16; },

      onPointerDown(x, y) {
        const h = project(S.view, -.74, -.242 + .02 * S.r, .21, {});
        if (Math.hypot(h.cssX - x, h.cssY - y) > 40) return false;
        S.drag = true; S.gy = y; S.rStart = S.r;
        return true;
      },
      onPointerMove(x, y) {
        if (S.drag) {
          S.r = clamp(S.rStart + Math.round((S.gy - y) / 8), 0, 16);
          S.leak = 1;
        }
      },
      onPointerUp() { S.drag = false; },
      onOrbit(dx, dy) {
        S.userYaw += dx * .006;
        S.userPitch = clamp(S.userPitch + dy * .006, -1.0, 1.0);
      },

      renderGL(PP, now) {
        const gfx = PP.gfx, L = S.lines; L.clear();
        const o = aim(S, S.zoom, 0, .11 * S.leak, 0, .075, false, 26);
        o.time = now;
        const count = S.idxLeaf.length;
        if (S.ribbonR !== S.r) {
          S.ribbonR = S.r;
          gfx.fillGridVerts(NLU, NLV, ray, S.ribbon, false, false);
        }
        for (const [x, y, z] of leaves) for (const a of [-1, 1]) for (const b of [-1, 1]) {
          fit(o, x + a * LW / 2 + b * .032, y + b * LH / 2, z - .105 * a, .05);
        }
        for (const u of [0, 1]) for (const v of [0, 1]) {
          veil(u, v, tip); fit(o, tip.x, tip.y, tip.z, .02);
        }
        ray(1, .5, tip); fit(o, tip.x, tip.y, tip.z, .075);
        const reach = sm(S.leak * 1.22);
        if (S.leak) {
          ray(reach, .5, tip);
          if (!G.light && S.r) project(o, tip.x, tip.y, tip.z, tipAt);
        }
        let n = 0;
        ray(0, .5, spark);
        setBead(S.pts, n++, spark.x, spark.y, spark.z, C.floss, 16, 1.9 * S.leak);
        const edge = (mesh, k, step, length, color, power) => {
          for (let i = 0; i < length; i++, k += step) {
            L.seg(mesh[k], mesh[k+1], mesh[k+2], mesh[k+step], mesh[k+step+1], mesh[k+step+2], color, power);
          }
        };
        const stride = (NLV + 1) * 13;
        for (let j = 0; j < NL; j++) {
          const e = (j === 0 ? 1 : .48 + .52 * sm(1.72 * S.ext - .18 * j)) * (1 - .55 * S.leak);
          const mesh = S.leaves[j];
          const left = rimGain(o, mesh, 0), right = rimGain(o, mesh, NLU * stride);
          const face = e * (.48 + .52 * Math.min(left, right));
          o.material = MATERIAL.crown; o.energy = 1.38 * face;
          gfx.drawSilkMesh(mesh, S.idxLeaf, count, o);
          o.material = MATERIAL.glass; o.energy = .78 * face;
          gfx.drawSilkMesh(mesh, S.idxLeaf, count, o);
          o.material = MATERIAL.tube; o.section = 2; o.energy = 1.46 * e * left;
          gfx.drawSilkMesh(S.edges[2*j], S.idxEdge, S.idxEdge.length, o);
          o.energy = 1.46 * e * right;
          gfx.drawSilkMesh(S.edges[2*j+1], S.idxEdge, S.idxEdge.length, o);
          edge(mesh, 0, 13, NLV, hues[j], 1.12 * e * left);
          edge(mesh, NLU * stride, 13, NLV, hues[j], .94 * e * right);
          edge(mesh, 0, stride, NLU, hues[j], .82 * e);
          const a = thread[2*j], b = thread[2*j+1];
          L.seg(...a, ...b, C.ice, .98 * e);
          setBead(S.pts, n++, ...a, hues[j], 7, e);
          setBead(S.pts, n++, ...b, WHITE, 9, 1.72 * e);
          if (j < NL - 1) L.seg(...b, ...thread[2*j+2], C.ice, .62 * S.couple);
        }
        const strength = .48 + .52 * S.ext;
        o.material = MATERIAL.petal; o.section = -1 - frac1(now * .25);
        o.energy = .78 * strength;
        gfx.drawSilkMesh(S.veil, S.idxLeaf, count, o);
        for (const i of [0, 1]) {
          edge(S.veil, i * NLU * stride, 13, NLV, C.floss, .92 * strength);
          edge(S.veil, i * 13 * NLV, stride, NLU, C.pink, 1.58 * strength);
        }
        const step = Math.min(8, Math.floor(S.chainN)), a = thread[step], b = thread[step+1];
        const t = sm(S.chainN - step), power = chainVis();
        if (power) {
          const x = mix(a[0], b[0], t), y = mix(a[1], b[1], t), z = mix(a[2], b[2], t);
          setBead(S.pts, n++, x, y, z, C.sky, 33, .51 * power);
          setBead(S.pts, n++, x, y, z, WHITE, 22, 2.65 * power);
        }
        if (S.leak > 0) {
          o.section = reach; o.energy = 1.56 * S.leak;
          gfx.drawSilkMesh(S.ribbon, S.idxLeaf, count, o);
          setBead(S.pts, n++, tip.x, tip.y, tip.z, C.mint, 39, .52 * S.leak);
          setBead(S.pts, n++, tip.x, tip.y, tip.z, WHITE, 24, 2.58 * S.leak);
          // Keep the foot on the same chart coordinate as the moving tip.
          // With hSv = 0 the paths coincide and no vertical is needed.
          L.seg(spark.x, spark.y, spark.z, tip.x, tip.y, tip.z, S.r ? C.mint : C.sky, 2.36 * S.leak);
          if (S.r) {
            const x = spark.x, y = spark.y, z = spark.z;
            veil(.143 + .683 * reach, .64 - .28 * reach, spark);
            L.seg(x, y, z, spark.x, spark.y, spark.z, C.floss, 1.22 * S.leak);
            L.seg(tip.x, tip.y, tip.z, spark.x, spark.y, spark.z, C.pink, 2.24 * S.leak);
            setBead(S.pts, n++, spark.x, spark.y, spark.z, C.pink, 11, 1.76 * S.leak);
          }
        }
        const hy = -.242 + .02 * S.r;
        setBead(S.pts, n++, -.74, hy, .21, C.pink, 15, 1.92);
        gfx.drawLines(L.a, L.n, 'LINES', o);
        gfx.drawPoints(S.pts, n, o);
        const hp = project(o, -.74, hy, .21, {});
        gfx.drawTetherNDC(hp.ndcX, hp.ndcY, C.pink, .55);
      },

      drawOverlayExtra(d) {
        const h = cand(), act = film.act, kk = clamp(Math.floor(S.chainN), 0, 10);
        d.caption('S² = ε y · S¹⁰ = 0 · S⁹ ≠ 0 · ε = ' + EPS.str(),
          act === 1 ? 'One nilpotent chain: t e₀ = e₁/2, t e₁ = 0' : act === 2 ? 'Five coupled leaves, y = u t + τ·shift' : (S.r === 0 ? 'Finite plane survives: h S = 0 · h' : 'This plane leaks · the theorem concerns l²'),
          act === 3 ? (S.r === 0 ? mint : pink) : ice, 1);
        const x = d.x, top = Math.max(.29 * d.w, d.top + 8), span = .34 * d.w;
        d.line(x, top, x, top + span, muted);
        for (let k = 0; k <= 10; k++) {
          const y = top + span * k / 10, live = k <= kk;
          d.tick(y, live ? pink : muted, live ? 6 : 3);
        }
        d.label('S⁰', x + 8, top, ink);
        d.label(d.small ? 'S¹⁰=0' : 'S¹⁰ = 0', x + 8, top + span, mint);
        d.label(d.small ? 'rank ' + ranks[kk] : 'rank Sᵏ = ' + ranks[kk] + ' (k=' + kk + ')', d.right, top + span + d.step, ice, 1, true);
        if (S.leak > 0) d.label('hSv = ' + h.hSv.str(), d.right, top + span + 2 * d.step, h.hSv.isZero() ? mint : pink, S.leak, true);
        d.label(d.small ? 'r=' + S.r : 'h = g₀₀* + (' + S.r + '/8) g₁₀*', d.left, d.bottom, ink);
        if (!d.small && act === 3) {
          const p = d.at(S.view, S.pts, 0);
          d.row(p.cssY - 30, 'v ∈ ker h', pink, p, S.leak, 'h v = 0');
          d.flush(d.left + 83, 40);
        }
      },

      getSpectrum() {
        const { c, s } = S.spec;
        c[1] = .17; c[2] = .12; c[4] = .08;
        s.fill(0);
        // Voice weight follows the chain factor ε^j of cyclic step j (j = leaf index of the thread),
        // floored so that deep blocks stay audible: a_j = 0.35 + 0.65 ε^j / ε^0.
        // The chain at step 10 is the zero vector, so the leaf index wraps with the loop.
        const x = (S.chainN / 10 * 4) % 4, j = Math.floor(x), f = x - j;
        const aw = (jj) => .35 + .65 * Math.pow(EPS.num(), jj);
        const fade = chainVis();
        const wA = sm(1 - f), wB = sm(f);
        const even = j % 2 === 0;
        const a0 = aw(j), a1 = aw(j + 1);
        vv[0].c = .13 * (even ? wA * a0 : wB * a1) * (.25 + .75 * fade);
        vv[1].c = .13 * (even ? wB * a1 : wA * a0) * (.25 + .75 * fade);
        vv[2].c = .10 * S.leak * (cand().r > 0 ? 1 : 0);
        for (const q of vv) q.s = 0;
        limitSpectrum(S.spec);
        return S.spec;
      },

      getReadout(compact) {
        const h = cand(), inv = h.invariant;
        return {
          head: compact ? 'S² = εy · S¹⁰ = 0 · ε = ' + EPS.str() : 'S = x + εR · S² = εy · S¹⁰ = 0 · ε = ' + EPS.str(),
          prod: 'h = g₀₀* + (' + S.r + '/8) g₁₀* · ' + (inv ? 'ker h is S-invariant' : 'hSv = ' + h.hSv.str() + ' for v = (' + h.c.str() + ')g₀₀ − g₁₀'),
          tapePre: 'S¹⁰ = 0 · ', tapeCur: 'r=' + S.r, tapePost: inv ? ' · invariant' : ' · leaks ' + h.hSv.str(),
          markCh: 'S¹⁰ = 0 · '.length - .25,
          coordName: 'r=' + S.r + (inv ? ' · SURVIVES' : ' · LEAKS'),
          ariaLabel: 'No Invariant Plane. Hyperplane index r equals ' + S.r + '. ' + (inv ? 'The kernel of h is invariant under S.' : 'The kernel of h is not invariant: h of S v equals ' + h.hSv.str() + ' for a vector v in the kernel.')
        };
      },
      getNotesHTML() {
        return '<h3>What the paper reports</h3>' +
          '<p>The <a href="https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf" target="_blank" rel="noopener">paper</a> studies the invariant subspace problem on Hilbert space, using nilpotent blocks assembled into a limit argument with reach and split estimates. The <a href="https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/DEVIATIONS.md" target="_blank" rel="noopener">formalisation notes</a> list where the Lean development departs from the paper. The checks are internal to Anthropic and have not been refereed.</p>' +
          '<h3>What this page computes</h3>' +
          '<p>It implements one small rational instance of the published block lemma, not an arbitrary matrix: d = 2 with t e₀ = e₁/2 and t e₁ = 0, D = 5 copies, τ = 1/2 and u = (−1, 0, 0, 0, 1). On ℝ¹⁰ it sets x = t ⊗ I and (y v)ⱼ = uⱼ t vⱼ + τ vⱼ₋₁, builds the cyclic basis gᵢⱼ = xⁱ yʲ [e₀]₀, and defines R by R g₁ⱼ = g₀,ⱼ₊₁ (zero at the end). The largest dyadic ε ≤ 1 with ε²||R||²_F ≤ τ² is ε = ' + EPS.str() + ' (||R||²_F = ' + F2.str() + '). With S = x + εR, exact BigInt rational arithmetic gives y⁵ = 0, S² = εy, S¹⁰ = 0 and S⁹ ≠ 0. For h = g₀₀* + (r/8) g₁₀*, h S is proportional to h only for r = 0 (exact 2×2 minors). For r > 0 the vector v = (r/8) g₀₀ − g₁₀ lies in ker h and h S v = (r/8)² ≠ 0. The plate shows both the surviving finite case and the leaking one.</p>' +
          '<p class="mono">S² = εy · S¹⁰ = 0<br>h S v = (r/8)²</p>' +
          '<h3>What the glass illustrates</h3>' +
          '<p>Five offset leaves are the five copies of ℝ². Each leaf carries a pair of cyclic basis markers. The pink veil is a chart of ker h: height above it shows the magnified value of h along the segment from v to Sv, with horizontal travel showing progress. At r = 0 the whole segment stays in the veil. Drag the pink bead vertically to change r. A white thread follows the ten steps of the chain g₀₀ → S g₀₀ → … → S⁹ g₀₀ → 0. Every finite nilpotent example has invariant subspaces, so a finite block cannot prove the theorem. The reported result lives in infinite-dimensional l² and uses the limit argument. The nested spaces are inclusions into orthogonal sums, not mutually orthogonal nested spaces.</p>' +
          '<h3>What you hear</h3>' +
          '<p>Two voices at 165 and 275 Hz alternate at block boundaries with a smooth crossfade. Their weight uses the exact chain factor ε^j of the current leaf j, mapped to 0.35 + 0.65 ε^j so deep blocks stay audible. A third voice at 550 Hz appears only while a leaking candidate is shown. There is no feedback loop.</p>';
      },
      getDebugMetrics() {
        const h = cand();
        return {
          y5Zero, s2EqEpsY, s10Zero, s9NonZero, independentBasis: independent, epsNum: Number(EPS.n), epsDen: Number(EPS.d),
          frobeniusSq: F2.str(), r: S.r, r0Invariant, currentInvariant: h.invariant, leakVal: h.hSv.str(),
          leakExact: leakExact(S.r), nilpotencyRanks: ranks.slice(), ...film.metrics()
        };
      }
    });
  }

  /* ═════════════════════════ Plate 09 · Exotic Four-Spheres ═════════════════════════ */
  {
    const NU = 192, NV = 32, NUH = 240, NVH = 96, R0 = .54;
    const NS = 384, NW = 36, RW = .128, TH = .016;
    // Exact finite checks
    const A = [[0, -1], [1, 3]];
    const detA = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    const AINV = [[A[1][1] / detA, -A[0][1] / detA], [-A[1][0] / detA, A[0][0] / detA]].map(r => r.map(v => v === 0 ? 0 : v));
    const prod = [[0, 1], [2, 3]].map((_, i) => [0, 1].map(j => A[i][0] * AINV[0][j] + A[i][1] * AINV[1][j]));
    const MERID = [A[0][0] * 0 + A[0][1] * 1, A[1][0] * 0 + A[1][1] * 1];
    const HOLO = 3 + 4 * MERID[0];
    const dimSU2 = 3, dimU1 = 1, GAUGE = [4 * dimSU2, 2 * dimSU2 + 2 * dimU1];
    const identityOK = prod[0][0] === 1 && prod[0][1] === 0 && prod[1][0] === 0 && prod[1][1] === 1 && detA === 1;
    const certify = (j) => {
      const comps = [];
      for (let k = 0; k < j; k++) { comps.push(+1); comps.push(-1); }
      return { j, components: comps.length, signedSum: comps.reduce((a, b) => a + b, 0), plus: comps.filter(x => x > 0).length, minus: comps.filter(x => x < 0).length };
    };
    const CERT = Array.from({ length: 8 }, (_, i) => certify(i + 1));

    const S = {
      P: null, j: 3, split: 0, mixB: 0, theta: 0, scan: 0, align: 0, userYaw: 0, userPitch: 0, drag: false, manual: false, view: null,
      lines: new LineBuf(2 + 16 * (4 * NU + 22)), pts: new Float32Array(40 * 8), wafer: [null, null], heavy: null, idxW: null, idxH: null,
      spec: { c: new Float32Array(11), s: new Float32Array(11), accent: 'floss', voices: [] }
    };
    S.view = { center: [0, 0, 0], scale: 1, cyNdc: .075, rotMat: null, side: 1, top: 1, bottom: 1 };
    const vv = [tone('SU(2)⁴ · 12', 660, -.42, true), tone('SU(2)²×U(1)² · 8', 440, .42, true), tone('winding', 165, 0)];
    S.spec.voices = vv;
    const film = makeFilm(S, 12.5, 3.8, 8.5,
      ['I · LAYERS', 'II · SURGERY', 'III · SMOOTH'], ['split', 'mixB', 'theta', 'scan', 'align'],
      -22, 2, .14, 3.8, [[.4, 2.4], [3.8, 2.8], [6.6, 2.6], [8.5, 2.2], [11.5, 2.5]], t => {
        S.manual = false;
        S.split = rush(t, 1.9, 1.5) - rush(t, 11.2, 1.3);
        S.scan = rush(t, 1.9, 1.4) - rush(t, 3.6, .7);
        S.mixB = rush(t, 5.3, 1.5) - rush(t, 11.4, 1.1);
        S.theta = TAU * (t < 3.8 ? rush(t, 1.9, 1.9) : rush(t, 6.2, 1.7));
        S.align = rush(t, 9.4, .9) - rush(t, 11.6, .8);
        S.pitch = DEG * (13 + 39 * S.mixB + 11 * bank(t, 6.2, 2.1) - 9 * S.align);
        S.roll = DEG * (-8 + 18 * bank(t, 3.9, 1.5) - 12 * bank(t, 6.6, 1.5) + 14 * S.align);
        S.zoom = 1.14;
        S.lens = .16 + .11 * bank(t, 6.3, 2.6);
        S.energy = .97 + .1 * S.mixB + .05 * S.align;
      });

    const pairDz = j => Math.min(.38, .98 / j);
    const sheetZ = (j, i) => {
      const dz = pairDz(j), k = i >> 1;
      const centre = (k - (j - 1) / 2) * dz * (.69 + .31 * S.split);
      return centre + (i & 1 ? -1 : 1) * dz * (.15 + .1 * S.split);
    };
    const RH = .544, AH = .246;
    function waferPoint(u, v, sign, o) {
      const th = TAU * sign * u, ph = TAU * v, rr = R0 + RW * Math.cos(ph);
      o.x = rr * Math.cos(th); o.y = rr * Math.sin(th); o.z = TH * Math.sin(ph);
      o.alpha = .38 + .62 * Math.cos(ph) ** 4; o.role = sign > 0 ? 3 : 1;
    }
    function heavyPoint(u, v, o) {
      const th = TAU * u, ph = TAU * v, rr = RH + AH * Math.cos(ph);
      o.x = rr * Math.cos(th); o.y = rr * Math.sin(th); o.z = AH * Math.sin(ph);
      o.alpha = .78 + .22 * Math.cos(12 * ph + 2 * th); o.role = 2;
    }
    // Inner reflection under the boundary: a twisted, fluted bore, leaving
    // the geometric surgery surface and its meridian exactly circular.
    function bore(u, v, o) {
      const th = TAU * u, ph = TAU * v, flute = Math.cos(9 * ph + 3 * th);
      const r = AH * (.88 + .045 * flute), rr = RH + r * Math.cos(ph);
      o.x = rr * Math.cos(th); o.y = rr * Math.sin(th); o.z = r * Math.sin(ph);
      o.alpha = .68 + .32 * flute; o.role = 2;
    }
    const tmp3 = [0, 0, 0];
    // The centreline, hit testing and jewel all use the same boundary point.
    function curvePt(th, out) {
      const lo = MERID[0] * th, me = MERID[1] * th, rr = RH + AH * Math.cos(me);
      out[0] = rr * Math.cos(lo); out[1] = rr * Math.sin(lo); out[2] = AH * Math.sin(me);
    }
    // A moving meridian at longitude -theta. Its radius to the seam turns
    // three times while its centre makes a single circuit in reverse.
    function windingSection(L, light) {
      const lo = MERID[0] * S.theta, x = Math.cos(lo), y = Math.sin(lo);
      const cx = RH * x, cy = RH * y;
      let r = RH + AH, z = 0;
      for (let i = 1; i <= NVH; i++) {
        const k = i * 13, next = S.heavy[k], height = S.heavy[k+2];
        L.seg(r*x, r*y, z, next*x, next*y, height, C.foam, 1.28 * light);
        r = next; z = height;
      }
      curvePt(S.theta, tmp3);
      L.seg(cx, cy, 0, tmp3[0], tmp3[1], tmp3[2], C.ice, 2.12 * light);
    }
    function braid(u, v, o) {
      const th = TAU * u, a = TAU * v;
      const c = Math.cos(-th), s = Math.sin(-th), m = Math.cos(3 * th), h = Math.sin(3 * th);
      // Surface normal and its binormal with the (-1,3) tangent.
      const rr = RH + AH * m, speed = Math.hypot(rr, 3 * AH);
      const r = .044 * (1 + .13 * Math.cos(3 * a + 12 * th));
      const normal = r * Math.cos(a), side = r * Math.sin(a) / speed;
      const radial = normal * m - side * rr * h, az = side * 3 * AH;
      curvePt(th, tmp3);
      o.x = tmp3[0] + radial * c - az * s; o.y = tmp3[1] + radial * s + az * c;
      o.z = tmp3[2] + normal * h + side * rr * m;
      o.alpha = 1; o.role = 1;
    }
    function seed(th, out) {
      if (S.mixB > .5) curvePt(th, out);
      else {
        out[0] = (R0 + RW) * Math.cos(th); out[1] = (R0 + RW) * Math.sin(th); out[2] = sheetZ(S.j, 0);
      }
    }
    P.registerPlate({
      id: 'exotic4', title: 'Exotic Four-Spheres',
      subtitle: 'Two existence proofs, one local torus picture: same topology, different smooth structure.',
      date: '2026-12-04', date2: '2026-12-07', lab: 'OPENAI · ANTHROPIC', system: 'openai/math · Claude / Alpöge',
      status: 'Two independent Lean existence proofs',
      paperTitle: 'Exotic four-spheres detected by Khovanov homology',
      paperUrl: 'https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf',
      paperLabel1: '04 DEC', paperLabel2: '07 DEC', dualLabel1: '04 DEC', dualLabel2: '07 DEC',
      paperUrl2: 'https://github.com/manolesc/ExoticFourSphere/blob/main/outline.pdf',
      paperTitle2: 'An exotic 4-sphere (outline)',
      accent: 'ice', discrete: true,
      paramMin: 1, paramMax: 8, paramDefault: 3, paramLabel: 'j',
      rulerTicks: [1, 2, 3, 4, 5, 6, 7, 8].map(j => ({ pos: (j - 1) / 7, label: String(j), major: j === 1 || j === 4 || j === 8 })),
      detents: [0, 1 / 7, 2 / 7, 3 / 7, 4 / 7, 5 / 7, 6 / 7, 1],

      init(PP) {
        S.P = PP;
        S.view.rotMat = G.buildRotMat(0, 0, 0, true);
        S.idxW = PP.gfx.buildGridIndices(NU, NV); S.idxH = PP.gfx.buildGridIndices(NUH, NVH);
        for (const s of [1, -1]) {
          const verts = new Float32Array((NU + 1) * (NV + 1) * 13);
          PP.gfx.fillGridVerts(NU, NV, (u, v, o) => waferPoint(u, v, s, o), verts, true, true);
          S.wafer[s > 0 ? 0 : 1] = verts;
        }
        S.heavy = new Float32Array((NUH + 1) * (NVH + 1) * 13);
        PP.gfx.fillGridVerts(NUH, NVH, heavyPoint, S.heavy, true, true);
        S.bore = new Float32Array(S.heavy.length);
        PP.gfx.fillGridVerts(NUH, NVH, bore, S.bore, true, true);
        S.braid = new Float32Array((NS + 1) * (NW + 1) * 13);
        S.idxB = PP.gfx.buildGridIndices(NS, NW);
        PP.gfx.fillGridVerts(NS, NW, braid, S.braid, true, true);
        // Two spun highlights follow the braid lobes (3a + 12θ constant).
        const highlights = S.highlights = new LineBuf(4 * NS);
        const a = {}, b = {};
        for (let strand = 0; strand < 2; strand++) {
          braid(0, strand / 3, a);
          for (let q = 1; q <= NS; q++) {
            braid(q / NS, strand / 3 - 4 * q / NS, b);
            highlights.seg(a.x, a.y, a.z, b.x, b.y, b.z, C.pink, .76);
            a.x = b.x; a.y = b.y; a.z = b.z;
          }
        }
        const ribs = S.ribs = new LineBuf(4608);
        const rib = (k, step, count, color, energy) => {
          const a = S.heavy;
          for (let i = 0; i < count; i++, k += step) {
            ribs.seg(a[k], a[k+1], a[k+2], a[k+step], a[k+step+1], a[k+step+2], color, energy);
          }
        };
        const stride = 13 * (NVH + 1);
        for (let i = 0; i < 12; i++) rib(i * NUH / 12 * stride, 13, NVH, C.ice, i ? .16 : .66);
        for (let i = 0; i < 4; i++) rib(i * NVH / 4 * 13, stride, NUH, C.mint, .22);
        this.reset();
      },
      reset() { S.j = 3; S.drag = false; S.manual = false; film.reset(); },
      film, step: film.step,
      setParam(v) {
        const j = clamp(Math.round(v), 1, 8);
        if (j !== S.j) { S.j = j; film.take(); }
      },
      getParam() { return S.j; },
      getSeedU() { return (S.j - 1) / 7; },

      onPointerDown(x, y) {
        const v = S.view, pr = project(v, S.seedX, S.seedY, S.seedZ, {});
        if (!(pr.cssX >= 0) || Math.hypot(pr.cssX - x, pr.cssY - y) > 40) return false;
        S.drag = true;
        return true;
      },
      onPointerMove(x, y) {
        if (!S.drag || !S.view) return;
        const v = S.view, o = {};
        let best = 0, bd = 1e18;
        for (let n = 0; n < 144; n++) {
          const th = 2 * PI * n / 144;
          seed(th, tmp3);
          const pr = project(v, tmp3[0], tmp3[1], tmp3[2], o);
          const d = (pr.cssX - x) ** 2 + (pr.cssY - y) ** 2;
          if (d < bd) { bd = d; best = th; }
        }
        S.manual = true; S.theta = best;
      },
      onPointerUp() { S.drag = false; },
      onOrbit(dx, dy) {
        S.userYaw += dx * .006;
        S.userPitch = clamp(S.userPitch + dy * .006, -1.2, 1.2);
      },

      renderGL(PP, now) {
        const gfx = PP.gfx, j = S.j, nS = 2 * j;
        const o = aim(S, S.zoom, 0, 0, 0, .075, true, 26);
        const half = sheetZ(j, nS - 2) + TH;
        for (let i = 0; i < 32; i++) {
          const x = Math.cos(TAU * i / 32), y = Math.sin(TAU * i / 32);
          fit(o, RH * x, RH * y, 0, AH + .07);
          fit(o, (R0 + RW) * x, (R0 + RW) * y, half, .025);
          fit(o, (R0 + RW) * x, (R0 + RW) * y, -half, .025);
        }
        const L = S.lines; L.clear();
        const hEn = sm((S.mixB - .39) / .22);
        const wEn = (1 - hEn) ** 1.55 * Math.min(1, (3 / j) ** .9);
        if (wEn > 0) {
          L.seg(0, 0, -half - .08, 0, 0, half + .08, C.ice, .32 * wEn);
          for (let i = 0; i < nS; i++) {
            const z = sheetZ(j, i), sign = i & 1 ? -1 : 1, col = sign > 0 ? C.sky : C.pink;
            const mesh = S.wafer[i & 1], e = wEn * (.58 + .42 * S.split);
            o.center[2] = -z; o.time = now + i * .34;
            o.material = MATERIAL.tube; o.section = 3; o.energy = e * (sign > 0 ? .84 : 1.13);
            gfx.drawSilkMesh(mesh, S.idxW, S.idxW.length, o);
            o.material = MATERIAL.glass; o.energy = .38 * e;
            gfx.drawSilkMesh(mesh, S.idxW, S.idxW.length, o);
            const stride = (NV + 1) * 13;
            for (let rim = 0; rim < 2; rim++) for (let q = 0; q < NU; q++) {
              const k = q * stride + rim * NV / 2 * 13;
              L.seg(mesh[k], mesh[k+1], z, mesh[k+stride], mesh[k+stride+1], z, col, (rim ? .55 : 1.06) * e);
            }
            const sa = sign * S.theta, sx = Math.cos(sa), sy = Math.sin(sa);
            L.seg((R0 - RW) * sx, (R0 - RW) * sy, z, (R0 + RW) * sx, (R0 + RW) * sy, z, C.ice, .98 * e);
            for (let q = 0; q < 5; q++) {
              const a = sa + TAU * q / 5, x = Math.cos(a), y = Math.sin(a);
              for (const wing of [-1, 1]) {
                const r = R0 + RW + wing * .021;
                L.seg((R0 + RW) * x, (R0 + RW) * y, z, r * x + .04 * sign * y, r * y - .04 * sign * x, z, col, 1.35 * e);
              }
            }
          }
          o.center[2] = 0;
        }
        o.time = now;
        if (hEn > 0) {
          o.material = MATERIAL.glass; o.energy = .68 * hEn;
          gfx.drawSilkMesh(S.heavy, S.idxH, S.idxH.length, o);
          o.material = MATERIAL.sphere; o.section = 1.36; o.energy = .84 * hEn;
          gfx.drawSilkMesh(S.bore, S.idxH, S.idxH.length, o);
          if (hEn === 1) {
            gfx.drawLines(S.ribs.a, S.ribs.n, 'LINES', o);
            gfx.drawLines(S.highlights.a, S.highlights.n, 'LINES', o);
          }
          o.material = MATERIAL.tube; o.section = 9; o.energy = 1.22 * hEn;
          gfx.drawSilkMesh(S.braid, S.idxB, S.idxB.length, o);
          windingSection(L, hEn);
          const m = Math.floor(NS * S.theta / TAU);
          if (m) {
            o.material = MATERIAL.petal; o.energy = .2 * hEn; o.section = 1.1;
            gfx.drawSilkMesh(S.braid, S.idxB, m * NW * 6, o);
          }
        }
        gfx.drawLines(L.a, L.n, 'LINES', o);
        seed(S.theta, tmp3);
        S.seedX = tmp3[0]; S.seedY = tmp3[1]; S.seedZ = tmp3[2];
        let n = 0;
        const seamCol = S.mixB > .5 ? C.pink : C.sky;
        if (S.mixB > .5) {
          for (let k = 0; k < MERID[1]; k++) {
            const th = TAU * k / MERID[1];
            curvePt(th, tmp3);
            const passed = S.theta >= th;
            setBead(S.pts, n++, tmp3[0], tmp3[1], tmp3[2], passed ? C.ice : C.floss,
              passed ? 14 : 8, (passed ? 2.24 : 1.08) * hEn);
          }
        } else {
          for (let k = 0; k < 32; k++) {
            seed(S.theta + TAU * (k + .5) / 32, tmp3);
            setBead(S.pts, n++, tmp3[0], tmp3[1], tmp3[2], (k & 1) ? C.ice : seamCol, 2.3, .72);
          }
        }
        setBead(S.pts, n++, S.seedX, S.seedY, S.seedZ, seamCol, 48, .56);
        setBead(S.pts, n++, S.seedX, S.seedY, S.seedZ, WHITE, 32, 2.54);
        gfx.drawPoints(S.pts, n, o);
        const pr = project(o, S.seedX, S.seedY, S.seedZ, {});
        gfx.drawTetherNDC(pr.ndcX, pr.ndcY, S.mixB > .5 ? C.pink : C.ice, .55);
      },

      drawOverlayExtra(d) {
        const j = S.j, ce = CERT[j - 1], act = film.act, v = S.view;
        // Act II is a separate shot (the surgery torus), not a morph of Act I.
        const winding = d.small ? 'A(0,1)=(−1,3) · det A=1 · holonomy 3+4(−1)=−1'
          : 'A(0,1) = (−1, 3) · det A = 1 · holonomy 3 + 4(−1) = −1';
        d.caption(act === 2 || S.mixB > .5 ? winding : '+j − j = 0 · 2j oriented torus components',
          act === 3 ? 'Same topology · different smooth structure' : act === 2 ? 'Surgery torus · winding −1 : 3' : 'Razor-thin wafers, opposite orientations',
          act === 3 ? ice : act === 2 ? pink : sky, 1);
        const x = d.x, top = Math.max(.29 * d.w, d.top + 8), span = .3 * d.w;
        d.line(x, top, x, top + span, muted);
        // left register: signed sum; right register: winding
        const ySum = top + span * .5;
        d.tick(top, ink, 5); d.tick(ySum, mint, 8); d.tick(top + span, ink, 5);
        d.label('+' + ce.plus + ' −' + ce.minus + ' = ' + ce.signedSum, d.right, top - 12, pink, 1 - .7 * S.mixB, true);
        d.label('det A = ' + detA, d.right, top + span + 12, sky, .3 + .7 * S.mixB, true);
        d.label('winding −1 : 3', d.right, d.small ? d.bottom : top + span + 12 + d.step, ice, .3 + .7 * S.mixB, true);
        const al = S.align;
        d.label('2j = ' + ce.components, x + 8, ySum, mint);
        d.label(d.small ? 'θ ' + (S.theta * 180 / PI).toFixed(0) + '°' : 'θ = ' + (S.theta * 180 / PI).toFixed(0) + '° of 360°', d.left, d.bottom, ink);
        if (al > .02 && d.small) {
          d.label('04 DEC + 07 DEC', d.left, d.top, ice, al);
        } else if (al > .02) {
          d.label('OpenAI · 04 DEC', d.left, d.top + 72, pink, al);
          d.label('Alpöge · 07 DEC', d.left, d.top + 72 + d.step, ice, al);
          d.line(d.left, d.top + 72 + 1.5 * d.step + 4, d.left + 118, d.top + 72 + 1.5 * d.step + 4, mint, .6 * al);
          d.label('same conclusion', d.left, d.top + 72 + 2.5 * d.step, mint, al);
        }
        if (S.seedX !== undefined && !d.small) {
          const pr = project(v, S.seedX, S.seedY, S.seedZ, d.point);
          d.row(pr.cssY - 30, S.mixB > .5 ? '(−1, 3)' : 'seam θ', S.mixB > .5 ? pink : ice, pr, 1, S.mixB > .5 ? 'longitude −1 · meridian 3' : 'oriented ±');
          d.flush(d.left + 83, 40);
        }
      },

      getSpectrum() {
        const { c, s } = S.spec;
        c[1] = .14; c[2] = .10; c[3] = .08; c[6] = .04;
        s.fill(0);
        // Orientation of the sheet under the seam: +1 on even sheets, −1 on odd, cos(π·scan) between.
        const sgn = (1 - S.mixB) * Math.cos(PI * S.scan * (2 * S.j - 1) * .5 * (S.scan > -1 ? 1 : 1)) + S.mixB * -1;
        const alpha = .9 * clamp(sgn, -1, 1);
        const A1 = .14 * (1 - .5 * S.mixB), A2 = .14 * (.45 + .55 * S.mixB);
        vv[0].c = A1 * Math.cos(alpha); vv[0].s = A1 * Math.sin(alpha);
        vv[1].c = A2 * Math.cos(alpha); vv[1].s = A2 * Math.sin(alpha);
        vv[2].c = .10 * (.4 + .6 * S.align); vv[2].s = 0;
        limitSpectrum(S.spec);
        return S.spec;
      },

      getReadout(compact) {
        const j = S.j, ce = CERT[j - 1];
        return {
          head: compact ? '+j − j = 0 · det A = 1' : '2j = ' + ce.components + ' wafers · +j − j = 0 · det A = 1',
          prod: 'A(0,1) = (' + MERID[0] + ', ' + MERID[1] + ') · holonomy 3 + 4(−1) = ' + HOLO + ' · gauge 12 vs 8',
          tapePre: 'det A = 1 · ', tapeCur: 'j=' + j, tapePost: ' · 2j=' + ce.components,
          markCh: 'det A = 1 · '.length - .25,
          coordName: 'j=' + j + ' · ' + ce.components + ' WAFERS',
          ariaLabel: 'Exotic Four-Spheres. j equals ' + j + '. ' + ce.components + ' oriented torus components with signed sum zero. Gluing matrix determinant ' + detA + ', new meridian (−1, 3), holonomy exponent ' + HOLO + ', gauge groups of real dimension 12 and 8.'
        };
      },
      getNotesHTML() {
        return '<h3>What the papers report</h3>' +
          '<p>Two independent routes reach the existence of an exotic smooth structure on the 4-sphere (a smooth 4-manifold homeomorphic but not diffeomorphic to S⁴). OpenAI’s 4 December preprints use <a href="https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf" target="_blank" rel="noopener">Khovanov homology and skein lasagna modules</a> and, in a companion manuscript, <a href="https://github.com/openai/math/blob/main/preprints/Polynomial-monopole-degrees-and-infinitely-many-exotic-four-spheres-December-4-2026/paper.pdf" target="_blank" rel="noopener">polynomial monopole degrees</a>. The 7 December approach by Alpöge and Claude is a gauge-theoretic <a href="https://github.com/manolesc/ExoticFourSphere/blob/main/outline.pdf" target="_blank" rel="noopener">outline</a>, with an <a href="https://math.mit.edu/~drew/exotic4sphere/" target="_blank" rel="noopener">independent verification page</a>. The two existence statements are independently checked as Lean proofs. The broader manuscripts about infinite families are not refereed.</p>' +
          '<h3>What this page computes</h3>' +
          '<p>Left register: for j pairs of parallel oriented torus copies it generates 2j components and sums their signed homology multiplicities, +j − j = 0. That cancellation is an illustration of the bookkeeping, not a proof; independence in the skein module is a result of the OpenAI paper. Right register: with the gluing matrix A = [[0, −1], [1, 3]] (Definition 2.8 in the outline) it computes det A = 1, the integer inverse [[3, 1], [−1, 0]], the new meridian A(0,1) = (−1, 3), and the holonomy exponent 3 + 4(−1) = −1. It also counts real dimensions: dim SU(2)⁴ = 12 and dim SU(2)² × U(1)² = 8. No monopole or Khovanov invariant is computed here.</p>' +
          '<p class="mono">+j − j = 0<br>det A = 1 · A(0,1) = (−1, 3)</p>' +
          '<h3>What the glass illustrates</h3>' +
          '<p>Act I stacks razor-thin toroidal wafers in oppositely oriented pairs. A bright seam marks one oriented meridian. Act II is a separate shot: a much heavier torus, with the curve that winds once negatively in longitude and three times positively in meridian drawn on it. The two shots are never morphed into one another. This is a local torus construction. It is not an embedding of an exotic smooth four-sphere in three dimensions, which does not exist as a picture. Drag the seam to run the winding parameter θ from 0 to 2π.</p>' +
          '<h3>What you hear</h3>' +
          '<p>Voices at 660 and 440 Hz are 55 Hz times the two gauge-group dimensions, 12 and 8. A 165 Hz voice joins at alignment. The quadrature sine part of the two upper voices is reversed in sign while the seam crosses a negatively oriented sheet, with magnitude unchanged.</p>';
      },
      getDebugMetrics() {
        const ce = CERT[S.j - 1];
        return {
          j: S.j, components: ce.components, signedSum: ce.signedSum, detA, meridian: MERID.slice(), inverse: AINV.map(r => r.slice()),
          holonomyExp: HOLO, gaugeDims: GAUGE.slice(), identityOK, mixB: S.mixB, theta: S.theta, ...film.metrics()
        };
      }
    });
  }
}
