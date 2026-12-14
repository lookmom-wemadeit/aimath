// v2 pre2026 batch: ramanujan_machine, deepmind_knots, meta_lyapunov, gauss_pnt, rl_kissing15, gemini_erdos700,
// gauss_viazovska, alphaevolve_ramsey, deepmind_erdos_oeis, openai_unit_distance, borsuk_63.
// Joined inside the shell IIFE after makeStudy; every plate keeps its tables and scratch in init(g).

// 01 Continued Fractions: convergents of e = [2;1,2,1,1,4,1,1,6,...] pleat a strip; odd and even tips close on a slit.
{ P.registerPlate(makeStudy('ramanujan_machine', function init(g) {
  const A = [2, 1, 2, 1, 1, 4, 1, 1, 6, 1, 1, 8], K = A.length, W = 1.6;
  const pn = new Float64Array(K), qn = new Float64Array(K), er = new Float64Array(K);
  const ox = new Float64Array(K), zz = new Float64Array(K);
  {
    let p1 = 1, q1 = 0, p2 = 0, q2 = 1;
    for (let n = 0; n < K; n++) {
      const p = A[n] * p1 + p2, q = A[n] * q1 + q2;
      pn[n] = p; qn[n] = q; p2 = p1; q2 = q1; p1 = p; q1 = q;
      er[n] = p / q - Math.E;
      ox[n] = W * Math.sign(er[n]) / (1 + Math.log(1 + 1 / Math.abs(er[n])));
      zz[n] = (n - 5.5) * 0.17;
    }
  }
  let kk = 3;
  const strip = (s, t, p) => {
    const idx = s * (kk - 1);
    let n0 = Math.floor(idx);
    if (n0 > kk - 2) n0 = kk - 2;
    const f = idx - n0;
    p.x = ox[n0] + (ox[n0 + 1] - ox[n0]) * f;
    p.y = (t - 0.5) * 0.9;
    p.z = zz[n0] + (zz[n0 + 1] - zz[n0]) * f;
  };
  const col = (n) => (n & 1) ? 'ice' : 'sky';
  return function update(x, u, act) {
    const k = x | 0;
    kk = k;
    // Twelve samples per pleat so every convergent fold lands exactly on a grid column.
    g.mesh(12 * (k - 1), 6, 'sail', 'sky', 0.36, strip, false, false);
    for (let n = 0; n < k; n++) g.line(ox[n], -0.45, zz[n], ox[n], 0.45, zz[n], col(n), 0.22);
    for (let n = 0; n + 2 < k; n++) {
      g.line(ox[n], 0.45, zz[n], ox[n + 2], 0.45, zz[n + 2], col(n), 0.5);
      g.line(ox[n], -0.45, zz[n], ox[n + 2], -0.45, zz[n + 2], col(n), 0.5);
    }
    g.line(ox[k - 2], 0, zz[k - 2], ox[k - 1], 0, zz[k - 1], 'white', 0.55);
    const base = Math.floor(192 / k), extra = 192 - base * k;
    for (let n = 0; n < k; n++) {
      const c = base + (n < extra ? 1 : 0), fresh = n >= k - 2;
      for (let m = 0; m < c; m++) {
        const y = -0.45 + 0.9 * (m + 0.5) / c;
        g.point(ox[n], y, zz[n], fresh ? 'white' : col(n), fresh ? 0.85 : 0.45, fresh ? 4.2 : 2.2, fresh);
      }
    }
    const p = pn[k - 1], q = qn[k - 1], e = er[k - 1];
    let terms = '[' + A[0];
    for (let n = 1; n < k; n++) terms += (n === 1 ? ';' : ',') + A[n];
    terms += ']';
    return {
      formula: terms + ' = ' + p + '/' + q,
      detail: 'p/q ' + (e > 0 ? '> e' : '< e') + ' by ' + Math.abs(e).toExponential(2),
      value: p + '/' + q,
      metrics: {
        k, p, q, error: e, absError: Math.abs(e), decimal: p / q,
        det: Math.abs(p * qn[k - 2] - pn[k - 2] * q),
        bracket: Math.abs(p / q - pn[k - 2] / qn[k - 2]),
        offset: ox[k - 1]
      }
    };
  };
})); }

// 02 Slope & Signature: figure-eight tube, periodic Bishop frame, and a seam wound k turns in that frame.
{ P.registerPlate(makeStudy('deepmind_knots', function init(g) {
  const N = 256, S = 0.29, R0 = 0.085, RS = 0.096, TWO_PI = Math.PI * 2;
  const C = new Float64Array(N * 3), T = new Float64Array(N * 3);
  const Nn = new Float64Array(N * 3), Bb = new Float64Array(N * 3), Sm = new Float64Array(N * 3);
  for (let i = 0; i < N; i++) {
    const t = TWO_PI * i / N, a = 2 + Math.cos(2 * t), o = i * 3;
    C[o] = a * Math.cos(3 * t) * S; C[o + 1] = a * Math.sin(3 * t) * S; C[o + 2] = Math.sin(4 * t) * S;
    let dx = -2 * Math.sin(2 * t) * Math.cos(3 * t) - 3 * a * Math.sin(3 * t);
    let dy = -2 * Math.sin(2 * t) * Math.sin(3 * t) + 3 * a * Math.cos(3 * t);
    let dz = 4 * Math.cos(4 * t);
    const l = Math.hypot(dx, dy, dz);
    T[o] = dx / l; T[o + 1] = dy / l; T[o + 2] = dz / l;
  }
  // Parallel transport (projection method) around the closed curve, then spread the holonomy over the loop.
  let holo = 0;
  {
    let nx = -T[2] * T[0], ny = -T[2] * T[1], nz = 1 - T[2] * T[2];
    let l = Math.hypot(nx, ny, nz);
    nx /= l; ny /= l; nz /= l;
    const n0x = nx, n0y = ny, n0z = nz;
    Nn[0] = nx; Nn[1] = ny; Nn[2] = nz;
    for (let i = 1; i <= N; i++) {
      const o = (i % N) * 3, d = nx * T[o] + ny * T[o + 1] + nz * T[o + 2];
      nx -= d * T[o]; ny -= d * T[o + 1]; nz -= d * T[o + 2];
      l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
      if (i < N) { Nn[o] = nx; Nn[o + 1] = ny; Nn[o + 2] = nz; }
    }
    const b0x = T[1] * n0z - T[2] * n0y, b0y = T[2] * n0x - T[0] * n0z, b0z = T[0] * n0y - T[1] * n0x;
    holo = Math.atan2(nx * b0x + ny * b0y + nz * b0z, nx * n0x + ny * n0y + nz * n0z);
    for (let i = 0; i < N; i++) {
      const o = i * 3, al = -holo * i / N, ca = Math.cos(al), sa = Math.sin(al);
      const px = Nn[o], py = Nn[o + 1], pz = Nn[o + 2];
      const qx = T[o + 1] * pz - T[o + 2] * py, qy = T[o + 2] * px - T[o] * pz, qz = T[o] * py - T[o + 1] * px;
      Nn[o] = ca * px + sa * qx; Nn[o + 1] = ca * py + sa * qy; Nn[o + 2] = ca * pz + sa * qz;
      Bb[o] = T[o + 1] * Nn[o + 2] - T[o + 2] * Nn[o + 1];
      Bb[o + 1] = T[o + 2] * Nn[o] - T[o] * Nn[o + 2];
      Bb[o + 2] = T[o] * Nn[o + 1] - T[o + 1] * Nn[o];
    }
  }
  // Crossings of the core curve in its xy projection: sample pairs (i, j) with j the later strand.
  const cI = [], cJ = [], cOver = [];
  const hit = new Float64Array(2);
  const inter = (ax, ay, bx, by, cx, cy, dx, dy) => {
    const r1 = bx - ax, r2 = by - ay, s1 = dx - cx, s2 = dy - cy, den = r1 * s2 - r2 * s1;
    if (den === 0) return false;
    const t = ((cx - ax) * s2 - (cy - ay) * s1) / den, w = ((cx - ax) * r2 - (cy - ay) * r1) / den;
    if (t < 0 || t >= 1 || w < 0 || w >= 1) return false;
    hit[0] = t; hit[1] = w;
    return true;
  };
  for (let i = 0; i < N; i++) {
    const i1 = (i + 1) % N;
    for (let j = i + 2; j < N; j++) {
      if (i === 0 && j === N - 1) continue;
      const j1 = (j + 1) % N;
      if (inter(C[i * 3], C[i * 3 + 1], C[i1 * 3], C[i1 * 3 + 1], C[j * 3], C[j * 3 + 1], C[j1 * 3], C[j1 * 3 + 1])) {
        const zi = C[i * 3 + 2] + (C[i1 * 3 + 2] - C[i * 3 + 2]) * hit[0];
        const zj = C[j * 3 + 2] + (C[j1 * 3 + 2] - C[j * 3 + 2]) * hit[1];
        const si = (hit[0] > 0.5 ? i + 1 : i) % N, sj = (hit[1] > 0.5 ? j + 1 : j) % N;
        cI.push(si); cJ.push(sj); cOver.push(zi > zj ? si : sj);
      }
    }
  }
  const isTarget = new Uint8Array(N);
  for (let c = 0; c < cI.length; c++) { isTarget[cI[c]] = 1; isTarget[cJ[c]] = 1; }
  const i0 = cOver.length ? cOver[0] : 0;
  // Signed linking number of the seam with the core from the xy diagram (half the signed crossing sum).
  const linking = () => {
    let sum = 0;
    for (let a = 0; a < N; a++) {
      const a1 = (a + 1) % N, ax = Sm[a * 3], ay = Sm[a * 3 + 1], bx = Sm[a1 * 3], by = Sm[a1 * 3 + 1];
      for (let c = 0; c < N; c++) {
        const c1 = (c + 1) % N;
        if (!inter(ax, ay, bx, by, C[c * 3], C[c * 3 + 1], C[c1 * 3], C[c1 * 3 + 1])) continue;
        const zs = Sm[a * 3 + 2] + (Sm[a1 * 3 + 2] - Sm[a * 3 + 2]) * hit[0];
        const zc = C[c * 3 + 2] + (C[c1 * 3 + 2] - C[c * 3 + 2]) * hit[1];
        const sx = bx - ax, sy = by - ay, cx = C[c1 * 3] - C[c * 3], cy = C[c1 * 3 + 1] - C[c * 3 + 1];
        const cr = zs > zc ? sx * cy - sy * cx : cx * sy - cy * sx;
        sum += cr > 0 ? 1 : -1;
      }
    }
    return sum / 2;
  };
  const PSI0 = 0.6;
  const seam = (k) => {
    for (let j = 0; j < N; j++) {
      const o = j * 3, ps = PSI0 + TWO_PI * k * j / N, ca = Math.cos(ps) * RS, sa = Math.sin(ps) * RS;
      Sm[o] = C[o] + ca * Nn[o] + sa * Bb[o];
      Sm[o + 1] = C[o + 1] + ca * Nn[o + 1] + sa * Bb[o + 1];
      Sm[o + 2] = C[o + 2] + ca * Nn[o + 2] + sa * Bb[o + 2];
    }
  };
  seam(0);
  const lk0 = linking();
  const tube = (s, t, p) => {
    let i = Math.round(s * N);
    if (i >= N) i -= N;
    const a = TWO_PI * t, ca = Math.cos(a) * R0, sa = Math.sin(a) * R0, o = i * 3;
    p.x = C[o] + ca * Nn[o] + sa * Bb[o];
    p.y = C[o + 1] + ca * Nn[o + 1] + sa * Bb[o + 1];
    p.z = C[o + 2] + ca * Nn[o + 2] + sa * Bb[o + 2];
  };
  return function update(x, u, act) {
    const k = x | 0;
    seam(k);
    g.mesh(N, 24, 'tube', 'pink', 0.3, tube, true, true);
    for (let j = 0; j < N; j++) {
      const o = j * 3, o1 = ((j + 1) % N) * 3;
      g.line(Sm[o], Sm[o + 1], Sm[o + 2], Sm[o1], Sm[o1 + 1], Sm[o1 + 2], 'ice', 0.5);
    }
    // One transverse circle at the first overpass, its zero-angle radius and the rotated seam radius.
    const o = i0 * 3, ps = PSI0 + TWO_PI * k * i0 / N;
    for (let m = 0; m < 40; m++) {
      const a0 = TWO_PI * m / 40, a1 = TWO_PI * (m + 1) / 40;
      const c0 = Math.cos(a0) * R0, s0 = Math.sin(a0) * R0, c1 = Math.cos(a1) * R0, s1 = Math.sin(a1) * R0;
      g.line(C[o] + c0 * Nn[o] + s0 * Bb[o], C[o + 1] + c0 * Nn[o + 1] + s0 * Bb[o + 1], C[o + 2] + c0 * Nn[o + 2] + s0 * Bb[o + 2],
        C[o] + c1 * Nn[o] + s1 * Bb[o], C[o + 1] + c1 * Nn[o + 1] + s1 * Bb[o + 1], C[o + 2] + c1 * Nn[o + 2] + s1 * Bb[o + 2], 'white', 0.4);
    }
    g.line(C[o], C[o + 1], C[o + 2], C[o] + R0 * Nn[o], C[o + 1] + R0 * Nn[o + 1], C[o + 2] + R0 * Nn[o + 2], 'pink', 0.45);
    g.line(C[o], C[o + 1], C[o + 2], Sm[o], Sm[o + 1], Sm[o + 2], 'white', 0.8);
    for (let j = 0; j < N; j++) {
      const q = j * 3, tg = isTarget[j] === 1;
      g.point(Sm[q], Sm[q + 1], Sm[q + 2], tg ? 'white' : 'pink', tg ? 0.9 : 0.42, tg ? 4.2 : 2, tg);
    }
    const lk = linking();
    return {
      formula: 'seam k=' + k + ', lk(seam,core)=' + lk,
      detail: 'frame holonomy ' + (holo * 180 / Math.PI).toFixed(1) + ' deg spread out',
      value: 'k = ' + (k > 0 ? '+' : '') + k,
      metrics: { k, linking: lk, linking0: lk0, linkingShift: lk - lk0, crossings: cI.length, holonomyDeg: holo * 180 / Math.PI }
    };
  };
})); }

// 05 Global Descent: x = e^{-at} cos t, y = e^{-at} sin t / sqrt 2 is lifted onto V = x^2 + 2y^2, so V = e^{-2at}.
{ P.registerPlate(makeStudy('meta_lyapunov', function init(g) {
  const TWO_PI = Math.PI * 2, TMAX = 4 * Math.PI, R2 = Math.SQRT1_2, NC = 8, NT = 24, SEG = 256, FLOOR = -0.56, NA = 96, NF = 48;
  const BEAD_T = [0, 4 * Math.PI, 3 * Math.PI];
  const bowl = (s, t, p) => {
    const a = TWO_PI * t;
    p.x = s * Math.cos(a); p.z = s * R2 * Math.sin(a); p.y = s * s - 0.5;
  };
  return function update(a, u, act) {
    g.mesh(32, 96, 'glass', 'mint', 0.3, bowl, false, true);
    for (let j = 0; j < NC; j++) {
      const rj = Math.exp(-a * j * TMAX / (NC - 1)), yj = rj * rj - 0.5;
      for (let m = 0; m < NA; m++) {
        const a0 = TWO_PI * m / NA, a1 = TWO_PI * (m + 1) / NA;
        g.line(rj * Math.cos(a0), yj, rj * R2 * Math.sin(a0), rj * Math.cos(a1), yj, rj * R2 * Math.sin(a1), 'mint', j === 0 ? 0.4 : 0.2);
      }
      for (let m = 0; m < NF; m++) {
        const a0 = TWO_PI * m / NF, a1 = TWO_PI * (m + 1) / NF;
        g.line(rj * Math.cos(a0), FLOOR, rj * R2 * Math.sin(a0), rj * Math.cos(a1), FLOOR, rj * R2 * Math.sin(a1), 'ice', 0.1);
      }
    }
    let px = 1, py = 0, pV = 1;
    for (let s = 1; s <= SEG; s++) {
      const t = TMAX * s / SEG, e = Math.exp(-a * t), x = e * Math.cos(t), y = e * Math.sin(t) * R2, V = x * x + 2 * y * y;
      g.line(px, pV - 0.5, py, x, V - 0.5, y, 'mint', 0.6);
      g.line(px, FLOOR, py, x, FLOOR, y, 'ice', 0.2);
      px = x; py = y; pV = V;
    }
    const tb = BEAD_T[act - 1], eb = Math.exp(-a * tb);
    const bx = eb * Math.cos(tb), by = eb * Math.sin(tb) * R2, bV = bx * bx + 2 * by * by;
    const xd = -a * bx - Math.SQRT2 * by, yd = bx * R2 - a * by, Vd = 2 * bx * xd + 4 * by * yd;
    const vl = Math.hypot(xd, Vd, yd) || 1;
    g.line(bx, bV - 0.5, by, bx, FLOOR, by, 'white', 0.55);
    g.line(bx, bV - 0.5, by, bx + 0.22 * xd / vl, bV - 0.5 + 0.22 * Vd / vl, by + 0.22 * yd / vl, 'white', 0.85);
    for (let j = 0; j < NC; j++) {
      const tj = j * TMAX / (NC - 1), rj = Math.exp(-a * tj), yj = rj * rj - 0.5;
      const hot = Math.round(((tj % TWO_PI) / TWO_PI) * NT) % NT;
      for (let i = 0; i < NT; i++) {
        const ph = TWO_PI * i / NT, tg = i === hot;
        g.point(rj * Math.cos(ph), yj, rj * R2 * Math.sin(ph), tg ? 'white' : 'mint', tg ? 0.85 : 0.38, tg ? 3.6 : 2, tg);
      }
    }
    g.point(bx, bV - 0.5, by, 'white', 0.95, 5.5, true);
    return {
      formula: 'V = x\u00b2 + 2y\u00b2,  dV/dt = \u22122aV',
      detail: 't=' + tb.toFixed(2) + ': V=' + bV.toFixed(4) + ', dV/dt=' + Vd.toFixed(4),
      value: 'V = ' + bV.toFixed(4),
      metrics: { a, t: tb, V: bV, vExact: Math.exp(-2 * a * tb), dVdt: Vd, ratio: bV > 0 ? Vd / bV : 0, lastLevel: Math.exp(-2 * a * TMAX) }
    };
  };
})); }

// 07 The Prime Stair: pi(x) as an exact stepped web beside x / ln x over the primes to 997, plus the signed residual.
{ P.registerPlate(makeStudy('gauss_pnt', function init(g) {
  const LIM = 997, NP = 168, NU = 332, SM = 120, Y0 = -0.45, YH = 0.9 / 168, RY = -0.78, RG = 0.01;
  const X = (v) => -1 + 2 * (v - 2) / 995, Yc = (c) => Y0 + c * YH;
  const pr = new Int16Array(NP), piC = new Int16Array(LIM + 1);
  {
    const comp = new Uint8Array(LIM + 1);
    let n = 0;
    for (let i = 2; i <= LIM; i++) {
      if (!comp[i]) { pr[n++] = i; for (let j = i * i; j <= LIM; j += i) comp[j] = 1; }
      piC[i] = n;
    }
  }
  const Xc = new Float64Array(NU + 1), Cy = new Float64Array(NU + 1), Fy = new Float64Array(NU + 1), Pc = new Int16Array(NU + 1);
  const setCol = (col, p, c) => { Pc[col] = p; Xc[col] = X(p); Cy[col] = Yc(c); Fy[col] = Yc(p / Math.log(p)); };
  setCol(0, 3, 2);
  for (let m = 2; m < NP; m++) { setCol(2 * m - 3, pr[m], m); setCol(2 * m - 2, pr[m], m + 1); }
  const SX = new Float64Array(SM + 1), SY = new Float64Array(SM + 1);
  for (let k = 0; k <= SM; k++) { const v = 3 + 994 * k / SM; SX[k] = X(v); SY[k] = Yc(v / Math.log(v)); }
  let cur = 101;
  const web = (s, t, p) => {
    const c = Math.round(s * NU);
    p.x = Xc[c]; p.y = Fy[c] + (Cy[c] - Fy[c]) * t; p.z = (t - 0.5) * 0.1;
    p.alpha = Pc[c] <= cur ? 1 : 0.14;
  };
  const riser = (s, t, p) => {
    const c = Math.round(s * NU);
    p.x = Xc[c]; p.y = Y0 + (Cy[c] - Y0) * t; p.z = -0.13;
    p.alpha = Pc[c] <= cur ? 1 : 0.14;
  };
  return function update(x, u, act) {
    cur = x;
    const count = piC[x], est = x / Math.log(x), last = count - 1;
    g.mesh(NU, 1, 'sail', 'floss', 0.5, web, false, false);
    g.mesh(NU, 4, 'glass', 'floss', 0.22, riser, false, false);
    for (let k = 0; k < SM; k++) g.line(SX[k], SY[k], 0, SX[k + 1], SY[k + 1], 0, 'floss', 0.5);
    g.line(-1, Y0, 0, 1, Y0, 0, 'foam', 0.3);
    g.line(-1, RY, 0, 1, RY, 0, 'foam', 0.25);
    g.line(X(x), Y0, 0, X(x), Yc(count), 0, 'white', 0.8);
    g.line(X(x), RY, 0, X(x), RY + RG * (count - est), 0, 'white', 0.5);
    const stride = Math.max(1, Math.ceil((x - 3) / 160));
    let v0 = 3, r0 = RY + RG * (piC[3] - 3 / Math.log(3));
    while (v0 < x) {
      const v1 = Math.min(x, v0 + stride), r1 = RY + RG * (piC[v1] - v1 / Math.log(v1));
      g.line(X(v0), r0, 0, X(v1), r1, 0, 'white', 0.6);
      v0 = v1; r0 = r1;
    }
    for (let i = 0; i < NP; i++) {
      const on = pr[i] <= x, tg = i === last;
      g.point(X(pr[i]), Yc(i + 1), 0, tg ? 'white' : 'floss', tg ? 0.95 : (on ? 0.7 : 0.22), tg ? 5.5 : (on ? 2.6 : 1.8), tg);
    }
    return {
      formula: '\u03c0(' + x + ')=' + count + ' vs x/ln x=' + est.toFixed(2),
      detail: 'residual ' + (count - est >= 0 ? '+' : '') + (count - est).toFixed(2) + ', ratio ' + (count / est).toFixed(3),
      value: '\u03c0 = ' + count,
      metrics: { x, count, estimate: est, residual: count - est, ratio: count / est, lastPrime: pr[last], totalPrimes: NP }
    };
  };
})); }

// 08 The Contact Collar: unit disks, outer centres on a circle of radius two; chord 4 sin(pi/n) against diameter 2.
{ P.registerPlate(makeStudy('rl_kissing15', function init(g) {
  const TWO_PI = Math.PI * 2, S = 0.45, NS = 24;
  let cx = 0, cy = 0, hh = 0.12;
  const dome = (s, t, p) => {
    const a = TWO_PI * t;
    p.x = cx + s * S * Math.cos(a); p.y = cy + s * S * Math.sin(a); p.z = hh * (1 - s * s);
  };
  const mark = new Uint8Array(8 * NS);
  const site = (ang) => ((Math.round(ang / (TWO_PI / NS)) % NS) + NS) % NS;
  return function update(x, u, act) {
    const n = x | 0, chord = 4 * Math.sin(Math.PI / n), gap = chord - 2;
    mark.fill(0);
    // disk 0 is the centre disk; disks 1..n sit at radius 2S with equal spacing.
    cx = 0; cy = 0; hh = 0.17;
    g.mesh(12, 64, 'glass', 'ice', 0.3, dome, false, true);
    for (let j = 0; j < n; j++) {
      const th = TWO_PI * j / n;
      cx = 2 * S * Math.cos(th); cy = 2 * S * Math.sin(th); hh = 0.12;
      g.mesh(12, 64, 'glass', 'pink', (n === 7 && j === 6) ? 0.14 : 0.34, dome, false, true);
    }
    for (let j = 0; j < n; j++) {
      const t0 = TWO_PI * j / n, t1 = TWO_PI * ((j + 1) % n) / n;
      const x0 = 2 * S * Math.cos(t0), y0 = 2 * S * Math.sin(t0), x1 = 2 * S * Math.cos(t1), y1 = 2 * S * Math.sin(t1);
      g.line(0, 0, 0.17, x0, y0, 0.12, 'white', 0.4);
      g.line(x0, y0, 0.12, x1, y1, 0.12, 'pink', 0.6);
      mark[(j + 1) * NS + site(Math.atan2(y1 - y0, x1 - x0))] = 1;
      mark[((j + 1) % n + 1) * NS + site(Math.atan2(y0 - y1, x0 - x1))] = 1;
      mark[(j + 1) * NS + site(t0 + Math.PI)] = 1;
      mark[site(t0)] = 1;
    }
    // central angle between neighbouring spokes
    const arcR = 0.2;
    for (let m = 0; m < 24; m++) {
      const a0 = TWO_PI / n * m / 24, a1 = TWO_PI / n * (m + 1) / 24;
      g.line(arcR * Math.cos(a0), arcR * Math.sin(a0), 0.17, arcR * Math.cos(a1), arcR * Math.sin(a1), 0.17, 'white', 0.7);
    }
    // diameter and chord bars below the collar
    g.line(-0.45, -1.06, 0, 0.45, -1.06, 0, 'white', 0.7);
    g.line(-0.45, -1.1, 0, -0.45, -1.02, 0, 'white', 0.7);
    g.line(0.45, -1.1, 0, 0.45, -1.02, 0, 'white', 0.7);
    const cl = chord * S;
    g.line(-0.45, -1.16, 0, -0.45 + cl, -1.16, 0, 'pink', 0.8);
    g.line(-0.45 + cl, -1.2, 0, -0.45 + cl, -1.12, 0, 'pink', 0.8);
    for (let d = 0; d <= n; d++) {
      const sx = d === 0 ? 0 : 2 * S * Math.cos(TWO_PI * (d - 1) / n), sy = d === 0 ? 0 : 2 * S * Math.sin(TWO_PI * (d - 1) / n);
      const ghost = n === 7 && d === 7;
      // Contact contour of the unit disk: the true circle through the sites, so tangency reads at the pinch.
      for (let m = 0; m < 64; m++) {
        const a0 = TWO_PI * m / 64, a1 = TWO_PI * (m + 1) / 64;
        g.line(sx + S * Math.cos(a0), sy + S * Math.sin(a0), 0, sx + S * Math.cos(a1), sy + S * Math.sin(a1), 0, d === 0 ? 'ice' : 'pink', ghost ? 0.1 : 0.32);
      }
      for (let m = 0; m < NS; m++) {
        const a = TWO_PI * m / NS, tg = mark[d * NS + m] === 1;
        g.point(sx + S * Math.cos(a), sy + S * Math.sin(a), 0, tg ? 'white' : (d === 0 ? 'ice' : 'pink'),
          ghost ? 0.2 : (tg ? 0.9 : 0.45), tg ? 3.8 : 2, tg && !ghost);
      }
    }
    return {
      formula: 'chord = 4 sin(\u03c0/' + n + ') = ' + chord.toFixed(3),
      detail: (Math.abs(gap) < 1e-9 ? 'touching: chord equals diameter 2' : gap > 0 ? 'gap ' + gap.toFixed(3) + ' beyond diameter 2' : 'overlap ' + (-gap).toFixed(3) + ' inside diameter 2'),
      value: Math.abs(gap) < 1e-9 ? 'touch' : gap > 0 ? 'gap' : 'overlap',
      metrics: { n, chord, gap, centralDeg: 360 / n, disks: n + 1, sites: (n + 1) * NS }
    };
  };
})); }

// 09 Seven Hundred Problems: 70 pleated leaves in seven banks of ten, ten slots each; i - 1 = 100b + 10r + c.
{ P.registerPlate(makeStudy('gemini_erdos700', function init(g) {
  const NL = 70, R0 = 0.2, R1 = 1.0, HUBY = -0.62, EPS = 0.012;
  const PIN_F = [0.25, 0.6, 0.92];
  let delta = 0.024, gap = 0.12, sel = 0, bs = 0, psi = 0, iota = 0, sm = 0, cm = 1;
  let ox = 0, oy = 0, oz = 0;
  const thetaOf = (k) => (k - 34.5) * delta + (((k / 10) | 0) - 3) * gap;
  // World position of a point on leaf k: radius rho from the hub, lateral offset w, height z; the selected leaf is
  // tilted out of the plane about the hub and the selected bank is hinged about its own mid-line.
  const place = (k, rho, w, z) => {
    const th = thetaOf(k), su = Math.sin(th), cu = Math.cos(th);
    let a = rho, h = z;
    if (k === sel && iota !== 0) {
      const ci = Math.cos(iota), si = Math.sin(iota), a2 = a * ci - h * si;
      h = a * si + h * ci; a = a2;
    }
    let vx = a * su + w * cu, vy = a * cu - w * su, vz = h;
    if (((k / 10) | 0) === bs && psi !== 0) {
      const ax = vx * sm + vy * cm, lw = vx * cm - vy * sm, cp = Math.cos(psi), sp = Math.sin(psi);
      const l2 = lw * cp - vz * sp;
      vz = lw * sp + vz * cp;
      vx = ax * sm + l2 * cm; vy = ax * cm - l2 * sm;
    }
    ox = vx; oy = HUBY + vy; oz = vz;
  };
  const fan = (s, t, p) => {
    const j = Math.round(s * 139), k = j >> 1, rho = R0 + t * (R1 - R0);
    place(k, rho, (j & 1 ? 1 : -1) * 0.42 * delta * rho, (k & 1) ? -EPS : EPS);
    p.x = ox; p.y = oy; p.z = oz;
    p.alpha = k === sel ? 0 : 1;
  };
  const lifted = (s, t, p) => {
    place(sel, R0 + t * (R1 - R0), (s - 0.5) * 0.12, 0.02);
    p.x = ox; p.y = oy; p.z = oz;
  };
  return function update(x, u, act) {
    const i = x | 0, k0 = i - 1, b = Math.floor(k0 / 100), r = Math.floor((k0 % 100) / 10), c = k0 % 10;
    sel = 10 * b + r; bs = b;
    if (act === 1) { delta = 0.012; gap = 0; psi = 0; iota = 0; }
    else { delta = 0.024; gap = 0.12; psi = 0.5; iota = act === 2 ? 0.15 : 0.7; }
    const tm = 0.5 * (thetaOf(10 * b + 4) + thetaOf(10 * b + 5));
    sm = Math.sin(tm); cm = Math.cos(tm);
    g.mesh(139, 6, 'sail', 'foam', 0.4, fan, false, false);
    g.mesh(2, 10, 'glass', 'foam', 0.45, lifted, false, false);
    for (let k = 0; k < NL; k++) {
      const hot = k === sel;
      place(k, R0, 0, 0); const x0 = ox, y0 = oy, z0 = oz;
      place(k, R1, 0, 0);
      g.line(x0, y0, z0, ox, oy, oz, 'foam', hot ? 0.8 : (((k / 10) | 0) === b ? 0.3 : 0.15));
    }
    for (let k = 10 * b; k < 10 * b + 9; k++) {
      place(k, R1 + 0.08, 0, 0); const x0 = ox, y0 = oy, z0 = oz;
      place(k + 1, R1 + 0.08, 0, 0);
      g.line(x0, y0, z0, ox, oy, oz, 'white', 0.7);
    }
    place(sel, R1, 0, 0); const tx = ox, ty = oy, tz = oz;
    place(sel, R1 + 0.16, 0, 0);
    g.line(tx, ty, tz, ox, oy, oz, 'white', 0.9);
    const rc = R0 + (c + 0.5) * (R1 - R0) / 10;
    place(sel, rc, 0, 0.02); const sx = ox, sy = oy, sz = oz;
    place(sel, rc, 0.14, 0.02);
    g.line(sx, sy, sz, ox, oy, oz, 'white', 0.9);
    for (let k = 0; k < NL; k++) {
      const hot = k === sel, inb = ((k / 10) | 0) === b;
      for (let m = 0; m < 3; m++) {
        place(k, R0 + PIN_F[m] * (R1 - R0), 0, (k & 1) ? -EPS : EPS);
        g.point(ox, oy, oz, hot ? 'white' : 'foam', hot ? 0.9 : (inb ? 0.55 : 0.3), hot ? 4 : 2.2, hot);
      }
    }
    for (let m = 0; m < 10; m++) {
      place(sel, R0 + (m + 0.5) * (R1 - R0) / 10, 0, 0.02);
      g.point(ox, oy, oz, m === c ? 'white' : 'foam', m === c ? 0.95 : 0.5, m === c ? 5 : 2.6, m === c);
    }
    return {
      formula: 'i\u22121 = 100\u00b7b + 10\u00b7r + c',
      detail: i + ': bank ' + (b + 1) + ', leaf ' + (r + 1) + ', slot ' + (c + 1) + ' (1-based)',
      value: 'digits ' + b + ',' + r + ',' + c,
      metrics: { i, bank: b, leaf: r, slot: c, leafIndex: sel, recomposed: 100 * b + 10 * r + c + 1, leaves: NL, slots: 10 }
    };
  };
})); }

// 10 Eight & Twenty-Four: the 240 roots of E8 projected to three orthonormal Coxeter-plane axes, one rotating into a fourth.
{ P.registerPlate(makeStudy('gauss_viazovska', function init(g) {
  const SC = 0.62, NR = 240, NI = 112, TWO_PI = Math.PI * 2, DEG = Math.PI / 180;
  const R = new Float64Array(NR * 8);
  {
    let n = 0;
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) for (let a = 1; a >= -1; a -= 2) for (let b = 1; b >= -1; b -= 2) {
      R[n * 8 + i] = a; R[n * 8 + j] = b; n++;
    }
    for (let m = 0; m < 256; m++) {
      let bits = 0;
      for (let c = 0; c < 8; c++) bits += (m >> c) & 1;
      if (bits & 1) continue;
      for (let c = 0; c < 8; c++) R[n * 8 + c] = ((m >> c) & 1) ? -0.5 : 0.5;
      n++;
    }
  }
  // Bourbaki simple roots; the Coxeter element is the product of the eight reflections.
  const AL = new Float64Array(64);
  AL.set([0.5, -0.5, -0.5, -0.5, -0.5, -0.5, -0.5, 0.5, 1, 1, 0, 0, 0, 0, 0, 0, -1, 1, 0, 0, 0, 0, 0, 0]);
  for (let i = 3; i < 8; i++) { AL[i * 8 + i - 2] = -1; AL[i * 8 + i - 1] = 1; }
  const cox = (v) => {
    for (let a = 7; a >= 0; a--) {
      let d = 0;
      for (let c = 0; c < 8; c++) d += v[c] * AL[a * 8 + c];
      for (let c = 0; c < 8; c++) v[c] -= d * AL[a * 8 + c];
    }
  };
  const axes = new Float64Array(32);
  const plane = (m, o) => {
    const v = new Float64Array([1, 0.3, -0.7, 0.5, 0.2, -0.4, 0.9, 0.1]), wr = new Float64Array(8), wi = new Float64Array(8);
    for (let k = 0; k < 30; k++) {
      const an = -TWO_PI * m * k / 30, ca = Math.cos(an), sa = Math.sin(an);
      for (let c = 0; c < 8; c++) { wr[c] += ca * v[c]; wi[c] += sa * v[c]; }
      cox(v);
    }
    let l = 0;
    for (let c = 0; c < 8; c++) l += wr[c] * wr[c];
    l = Math.sqrt(l);
    for (let c = 0; c < 8; c++) axes[o * 8 + c] = wr[c] / l;
    let d = 0;
    for (let c = 0; c < 8; c++) d += wi[c] * axes[o * 8 + c];
    l = 0;
    for (let c = 0; c < 8; c++) { wi[c] -= d * axes[o * 8 + c]; l += wi[c] * wi[c]; }
    l = Math.sqrt(l);
    for (let c = 0; c < 8; c++) axes[(o + 1) * 8 + c] = wi[c] / l;
  };
  plane(1, 0); plane(7, 2);
  const D = new Float64Array(NR * 4);
  for (let i = 0; i < NR; i++) for (let a = 0; a < 4; a++) {
    let d = 0;
    for (let c = 0; c < 8; c++) d += R[i * 8 + c] * axes[a * 8 + c];
    D[i * 4 + a] = d;
  }
  const dot8 = (i, j) => { let d = 0; for (let c = 0; c < 8; c++) d += R[i * 8 + c] * R[j * 8 + c]; return d; };
  const nb = [], isNb = new Uint8Array(NR);
  for (let i = 1; i < NR; i++) if (Math.abs(dot8(0, i) - 1) < 1e-9) { nb.push(i); isNb[i] = 1; }
  const pairs = [];
  for (let a = 0; a < nb.length; a++) for (let b = a + 1; b < nb.length; b++) if (Math.abs(dot8(nb[a], nb[b]) - 1) < 1e-9) pairs.push(nb[a], nb[b]);
  const TT = pairs.length >> 1, T = TT >> 1, NU = 3 * T;
  const tri = new Int16Array(2 * T);
  for (let i = 0; i < T; i++) { tri[2 * i] = pairs[4 * i]; tri[2 * i + 1] = pairs[4 * i + 1]; }
  const PX = new Float64Array(NR), PY = new Float64Array(NR), PZ = new Float64Array(NR);
  const sail = (s, t, p) => {
    const c = Math.round(s * NU), tr = (c / 3) | 0, m = c - 3 * tr;
    let id = 0;
    if (t > 0.5 && tr < T && m < 2) id = tri[2 * tr + m];
    p.x = PX[id]; p.y = PY[id]; p.z = PZ[id];
    // All 378 sails meet at the first root. Keep that common vertex translucent.
    p.alpha = id === 0 ? .09 : .46;
  };
  return function update(th, u, act) {
    const ct = Math.cos(th * DEG), st = Math.sin(th * DEG);
    let sum = 0, mx = 0, mean = 0;
    for (let i = 0; i < NR; i++) {
      const a = D[i * 4], b = D[i * 4 + 1], c = ct * D[i * 4 + 2] + st * D[i * 4 + 3];
      PX[i] = SC * a; PY[i] = SC * b; PZ[i] = SC * c;
      const l2 = a * a + b * b + c * c, l = Math.sqrt(l2);
      sum += l2; mean += l; if (l > mx) mx = l;
    }
    g.mesh(NU, 1, 'sail', 'ice', 0.1, sail, false, false);
    for (let k = 0; k < nb.length; k++) g.line(PX[0], PY[0], PZ[0], PX[nb[k]], PY[nb[k]], PZ[nb[k]], 'ice', .3);
    for (let k = 0; k < T; k++) {
      const a = tri[2 * k], b = tri[2 * k + 1];
      g.line(PX[a], PY[a], PZ[a], PX[b], PY[b], PZ[b], 'ice', .11);
    }
    for (let i = 0; i < NR; i++) {
      const half = i >= NI, tg = i === 0 || isNb[i] === 1;
      const strength = half && act === 1 ? .12 : tg ? .9 : half ? .7 : .62;
      g.point(PX[i], PY[i], PZ[i], half ? 'white' : 'ice', strength, (half ? 3.6 : 2.4) + (tg ? .8 : 0), tg);
    }
    return {
      formula: '240 = 112 + 128,  |root|\u00b2 = 2',
      detail: 'angle ' + th.toFixed(0) + ' deg, \u03a3|proj|\u00b2 = ' + sum.toFixed(1),
      value: '\u03b8 = ' + th.toFixed(0) + '\u00b0',
      metrics: { theta: th, roots: NR, integerRoots: NI, halfRoots: NR - NI, sumSqProj: sum, meanProj: mean / NR, maxProj: mx, neighbours: nb.length, triangles: TT, drawnTriangles: T }
    };
  };
})); }

// 12 Two Colours, Five Pins: K5 coloured by cycle and diagonals, plus a sixth pin whose five spokes are coded by a mask.
{ P.registerPlate(makeStudy('alphaevolve_ramsey', function init(g) {
  const TWO_PI = Math.PI * 2, RAD = 0.72, ARCH = 0.3, PIN_Z = 0.58, NE = 18, ND = 14;
  const VX = new Float64Array(5), VY = new Float64Array(5), ORDER = [0, 2, 4, 1, 3];
  for (let i = 0; i < 5; i++) { VX[i] = RAD * Math.cos(Math.PI / 2 + TWO_PI * i / 5); VY[i] = RAD * Math.sin(Math.PI / 2 + TWO_PI * i / 5); }
  let ex = 0, ey = 0, ez = 0;
  const isDiag = (i, j) => { const d = (j - i + 5) % 5; return d === 2 || d === 3; };
  const edgePt = (i, j, f) => {
    ex = VX[i] + (VX[j] - VX[i]) * f; ey = VY[i] + (VY[j] - VY[i]) * f;
    ez = isDiag(i, j) ? ARCH * Math.sin(Math.PI * f) : 0;
  };
  const star = (s, t, p) => {
    let e = Math.floor(s * 5);
    if (e > 4) e = 4;
    edgePt(ORDER[e], ORDER[(e + 1) % 5], s * 5 - e);
    const w = 1 + (t - 0.5) * 0.12;
    p.x = ex * w; p.y = ey * w; p.z = ez;
  };
  const rim = (s, t, p) => {
    let e = Math.floor(s * 5);
    if (e > 4) e = 4;
    edgePt(e, (e + 1) % 5, s * 5 - e);
    const w = 1 + (t - 0.5) * 0.14;
    p.x = ex * w; p.y = ey * w; p.z = 0;
  };
  // Arch edge i-j from f0 to f1 in n chords, so the lifted diagonals read as curves.
  const arch = (i, j, f0, f1, n, color, alpha, dz) => {
    edgePt(i, j, f0);
    let x0 = ex, y0 = ey, z0 = ez + dz;
    for (let q = 1; q <= n; q++) {
      edgePt(i, j, f0 + (f1 - f0) * q / n);
      g.line(x0, y0, z0, ex, ey, ez + dz, color, alpha);
      x0 = ex; y0 = ey; z0 = ez + dz;
    }
  };
  const dashes = (x0, y0, z0, x1, y1, z1, color, alpha) => {
    for (let m = 0; m < ND; m += 2) {
      const f0 = m / ND, f1 = (m + 1) / ND;
      g.line(x0 + (x1 - x0) * f0, y0 + (y1 - y0) * f0, z0 + (z1 - z0) * f0, x0 + (x1 - x0) * f1, y0 + (y1 - y0) * f1, z0 + (z1 - z0) * f1, color, alpha);
    }
  };
  const bit = new Uint8Array(5);
  return function update(m, u, act) {
    for (let i = 0; i < 5; i++) bit[i] = (m >> i) & 1;
    g.mesh(30, 3, 'glass', 'mint', 0.3, rim, true, false);
    g.mesh(80, 3, 'sail', 'mint', 0.4, star, true, false);
    // monochromatic triples: the ten K5 triples never are; count the ten that include the sixth pin.
    let count = 0, fi = -1, fj = -1;
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
      const c = isDiag(i, j) ? 1 : 0;
      if (bit[i] === c && bit[j] === c) { count++; if (fi < 0) { fi = i; fj = j; } }
    }
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
      if (!isDiag(i, j)) g.line(VX[i], VY[i], 0, VX[j], VY[j], 0, 'mint', 0.55);
      else {
        for (let q = 0; q < ND; q += 2) arch(i, j, q / ND, (q + 1) / ND, 3, 'foam', 0.55, 0);
      }
    }
    for (let i = 0; i < 5; i++) {
      if (bit[i] === 0) g.line(0, 0, PIN_Z, VX[i], VY[i], 0, 'mint', 0.55);
      else dashes(0, 0, PIN_Z, VX[i], VY[i], 0, 'foam', 0.55);
    }
    if (fi >= 0) {
      g.line(0, 0, PIN_Z, VX[fi], VY[fi], 0, 'white', 0.95);
      g.line(0, 0, PIN_Z, VX[fj], VY[fj], 0, 'white', 0.95);
      arch(fi, fj, 0, 1, 2 * ND, 'white', 0.95, 0.01);
    }
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
      const tg = i === fi && j === fj, diag = isDiag(i, j);
      for (let q = 0; q < NE; q++) {
        edgePt(i, j, (q + 0.5) / NE);
        g.point(ex, ey, ez, tg ? 'white' : (diag ? 'foam' : 'mint'), tg ? 0.9 : 0.36, tg ? 3.4 : 2, tg);
      }
    }
    for (let i = 0; i < 5; i++) {
      const tg = i === fi || i === fj;
      for (let q = 0; q < 6; q++) {
        const f = (q + 0.5) / 6;
        g.point(VX[i] * f, VY[i] * f, PIN_Z * (1 - f), tg ? 'white' : (bit[i] ? 'foam' : 'mint'), tg ? 0.9 : 0.4, tg ? 3.4 : 2, tg);
      }
    }
    for (let i = 0; i < 5; i++) g.point(VX[i], VY[i], 0, 'ice', 0.85, 4);
    g.point(0, 0, PIN_Z, 'white', 0.95, 5);
    return {
      formula: 'mask ' + m.toString(2).padStart(5, '0') + ' \u2192 ' + count + ' mono triangles',
      detail: fi >= 0 ? 'first: pin,' + (fi + 1) + ',' + (fj + 1) + ' of 20 triples' : 'none among 20 triples',
      value: 'mono ' + count,
      metrics: { mask: m, mono: count, baseMono: 0, firstI: fi + 1, firstJ: fj + 1, triples: 20, cycleEdges: 5, diagonalEdges: 5 }
    };
  };
})); }

// 13 One Unit Apart: the radius-six patch of the triangular lattice (127 pins, axial coordinates) and a unit compass.
{ P.registerPlate(makeStudy('openai_unit_distance', function init(g) {
  const A = 0.15, RT = Math.sqrt(3) / 2, RAD = 6, TWO_PI = Math.PI * 2, PER = A * RT, NP = 127;
  const Q = new Int8Array(NP), R = new Int8Array(NP), WX = new Float64Array(NP), WY = new Float64Array(NP);
  const at = new Int16Array(13 * 13).fill(-1);
  {
    let n = 0;
    for (let r = -RAD; r <= RAD; r++) for (let q = Math.max(-RAD, -RAD - r); q <= Math.min(RAD, RAD - r); q++) {
      Q[n] = q; R[n] = r; WX[n] = A * (q + r / 2); WY[n] = A * r * RT; at[(q + RAD) * 13 + r + RAD] = n; n++;
    }
  }
  const norm = (dq, dr) => dq * dq + dq * dr + dr * dr;
  const ea = [], eb = [];
  for (let i = 0; i < NP; i++) for (let j = i + 1; j < NP; j++) if (norm(Q[j] - Q[i], R[j] - R[i]) === 1) { ea.push(i); eb.push(j); }
  const NE = ea.length;
  const DQ = [1, -1, 0, 0, 1, -1], DR = [0, 0, 1, -1, -1, 1];
  const hexDist = (x, y) => {
    const r = 2 * y / (A * Math.sqrt(3)), q = x / A - r / 2;
    return Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
  };
  const ZOFF = [-0.07, -0.11, -0.15], ANG = [0, Math.PI / 3, 2 * Math.PI / 3];
  let fam = 0;
  const strips = (s, t, p) => {
    const ca = Math.cos(ANG[fam]), sa = Math.sin(ANG[fam]), uu = (s - 0.5) * 2.1, w = (t - 0.5) * 1.9;
    const cv = Math.cos(TWO_PI * w / PER);
    const x = uu * ca - w * sa, y = uu * sa + w * ca, hd = hexDist(x, y);
    const k = hd > RAD + 0.5 ? (RAD + 0.5) / hd : 1;
    p.x = x * k; p.y = y * k; p.z = ZOFF[fam] + 0.03 * cv;
    const nar = (cv - 0.2) * 3, a = (RAD + 1 - hd) * 0.8;
    p.alpha = (a < 0 ? 0 : a > 1 ? 1 : a) * (nar < 0 ? 0 : nar > 1 ? 1 : nar);
  };
  const patch = (s, t, p) => {
    const ang = TWO_PI * t, ph = ang % (Math.PI / 3), rb = 6.45 * A * RT / Math.cos(ph - Math.PI / 6);
    p.x = s * rb * Math.cos(ang); p.y = s * rb * Math.sin(ang); p.z = 0;
  };
  const FAM_ALPHA = [[0.3, 0.05, 0.05], [0.3, 0.3, 0.3], [0.3, 0.3, 0.3]];
  return function update(x, u, act) {
    const q0 = x | 0, sel = at[(q0 + RAD) * 13 + RAD], cx = WX[sel], cy = WY[sel];
    g.mesh(6, 72, 'glass', 'sky', 0.2, patch, false, true);
    // The cosine ripple has about 14.6 periods across the strip: 16 samples per period keeps its narrow crests intact.
    for (fam = 0; fam < 3; fam++) g.mesh(24, 240, 'sail', fam === 1 ? 'ice' : 'sky', FAM_ALPHA[act - 1][fam], strips, false, false);
    for (let e = 0; e < NE; e++) g.line(WX[ea[e]], WY[ea[e]], 0, WX[eb[e]], WY[eb[e]], 0, 'sky', 0.12);
    let nbr = 0, partner = -1;
    for (let d = 0; d < 6; d++) {
      const qq = q0 + DQ[d], rr = DR[d];
      if (Math.max(Math.abs(qq), Math.abs(rr), Math.abs(qq + rr)) > RAD) continue;
      const j = at[(qq + RAD) * 13 + rr + RAD];
      nbr++;
      if (partner < 0 || d === 0) partner = j;
      g.line(cx, cy, 0, WX[j], WY[j], 0, 'white', 0.7);
    }
    for (let m = 0; m < 96; m++) {
      const a0 = TWO_PI * m / 96, a1 = TWO_PI * (m + 1) / 96;
      g.line(cx + A * Math.cos(a0), cy + A * Math.sin(a0), 0, cx + A * Math.cos(a1), cy + A * Math.sin(a1), 0, 'sky', 0.55);
    }
    const mx = (cx + WX[partner]) / 2, my = (cy + WY[partner]) / 2;
    g.line(cx, cy, 0, mx, my, 0.5, 'white', 0.8);
    g.line(mx, my, 0.5, WX[partner], WY[partner], 0, 'white', 0.8);
    let brute = 0;
    for (let i = 0; i < NP; i++) {
      const on = i === sel, adj = norm(Q[i] - q0, R[i]) === 1;
      if (adj) brute++;
      g.point(WX[i], WY[i], 0, on || adj ? 'white' : 'sky', on ? 0.95 : (adj ? 0.85 : 0.42), on ? 5 : (adj ? 3.4 : 2.2), on || adj);
    }
    return {
      formula: '\u0394q\u00b2+\u0394q\u0394r+\u0394r\u00b2 = 1',
      detail: '(' + q0 + ',0): ' + nbr + ' unit neighbours among 127 pins',
      value: 'degree ' + nbr,
      metrics: { q: q0, neighbours: nbr, bruteNeighbours: brute, points: NP, unitPairs: NE }
    };
  };
})); }

// 14 Sequence & Proof: forward differences of i^d for i = 0..19, eight rows in a half-pitch triangular ledger.
{ P.registerPlate(makeStudy('deepmind_erdos_oeis', function init(g) {
  const NT = 20, NRW = 8, PITCH = 0.1, Y0 = 0.52, DY = 0.15, ZH = 0.3;
  const FACT = [1, 1, 2, 6, 24, 120, 720];
  const V = new Float64Array(NRW * NT), MX = new Float64Array(NRW);
  const px = (i, r) => (i + r / 2 - 9.5) * PITCH, py = (r) => Y0 - r * DY;
  const zOf = (r, i) => MX[r] > 0 ? V[r * NT + i] / MX[r] * ZH : 0;
  let vis = 8;
  const ledger = (s, t, p) => {
    const r = Math.round(t * (NRW - 1)), w = NT - r - 1;
    let i = Math.round(s * (NT - 1));
    if (i > w) i = w;
    p.x = px(i, r); p.y = py(r); p.z = zOf(r, i);
    p.alpha = r < vis ? 1 : 0.25;
  };
  const VIS = [1, 5, 8];
  return function update(d, u, act) {
    vis = VIS[act - 1];
    for (let i = 0; i < NT; i++) V[i] = Math.pow(i, d);
    for (let r = 1; r < NRW; r++) for (let i = 0; i < NT - r; i++) V[r * NT + i] = V[(r - 1) * NT + i + 1] - V[(r - 1) * NT + i];
    for (let r = 0; r < NRW; r++) {
      let m = 0;
      for (let i = 0; i < NT - r; i++) { const a = Math.abs(V[r * NT + i]); if (a > m) m = a; }
      MX[r] = m;
    }
    let constOk = 1, zeroOk = 1;
    for (let i = 0; i < NT - d; i++) if (V[d * NT + i] !== FACT[d]) constOk = 0;
    for (let i = 0; i < NT - d - 1; i++) if (V[(d + 1) * NT + i] !== 0) zeroOk = 0;
    g.mesh(NT - 1, NRW - 1, 'sail', 'mint', 0.42, ledger, false, false);
    for (let r = 0; r < NRW - 1; r++) for (let i = 0; i < NT - r - 1; i++) {
      const lo = r < vis ? 0.22 : 0.08, cz = zOf(r + 1, i);
      g.line(px(i, r), py(r), zOf(r, i), px(i, r + 1), py(r + 1), cz, 'mint', lo);
      g.line(px(i + 1, r), py(r), zOf(r, i + 1), px(i, r + 1), py(r + 1), cz, 'mint', lo);
    }
    for (let r = 0; r < NRW; r++) for (let i = 0; i < NT - r; i++) {
      const hot = r === d || r === d + 1;
      g.point(px(i, r), py(r), zOf(r, i), r === d ? 'white' : 'mint', hot ? 0.9 : (r < vis ? 0.6 : 0.2), hot ? 3.8 : 2.2, hot);
    }
    let detail;
    if (act === 1) { detail = 'a: '; for (let i = 0; i < 6; i++) detail += (i ? ',' : '') + V[i]; detail += '\u2026'; }
    else if (act === 2) { detail = '\u0394: '; for (let i = 0; i < 5; i++) detail += (i ? ',' : '') + V[NT + i]; detail += '\u2026'; }
    else detail = 'row ' + d + ': ' + (NT - d) + ' \u00d7 ' + FACT[d] + ', next row 0';
    return {
      formula: '\u0394^' + d + ' (i^' + d + ') = ' + d + '! = ' + FACT[d],
      detail,
      value: d + '! = ' + FACT[d],
      metrics: { d, factorial: FACT[d], constantRowLength: NT - d, constantRowOk: constOk, zeroRowOk: zeroOk, row0Last: V[NT - 1], row1First: V[NT] }
    };
  };
})); }

// 15 Sixty-Four Corners: the regular simplex e_i - 1/64 in R^64 mapped to a pleated crown of 64 tips.
{ P.registerPlate(makeStudy('borsuk_63', function init(g) {
  const NV = 64, TWO_PI = Math.PI * 2, S = 0.9, RIN = 0.45, ZIN = -0.32;
  const TX = new Float64Array(NV), TY = new Float64Array(NV), TZ = new Float64Array(NV);
  for (let i = 0; i < NV; i++) {
    const a = TWO_PI * i / NV;
    TX[i] = S * Math.cos(a); TY[i] = S * Math.sin(a); TZ[i] = S * ((i & 1) ? -0.25 : 0.25);
  }
  const V = new Float64Array(NV * NV);
  for (let i = 0; i < NV; i++) for (let c = 0; c < NV; c++) V[i * NV + c] = (c === i ? 1 : 0) - 1 / NV;
  const crown = (s, t, p) => {
    const j = Math.round(s * 2 * NV), tip = (j & 1) === 0, a = TWO_PI * j / (2 * NV);
    const ro = tip ? S : S * 0.94, zo = tip ? S * (((j >> 1) & 1) ? -0.25 : 0.25) : 0;
    const ri = S * (RIN / 0.9);
    p.x = (ri + t * (ro - ri)) * Math.cos(a); p.y = (ri + t * (ro - ri)) * Math.sin(a); p.z = ZIN + t * (zo - ZIN);
  };
  const PF = [1, 0.62, 0.25];
  return function update(x, u, act) {
    const h = (x | 0) % NV;
    g.mesh(2 * NV, 4, 'crown', 'floss', 0.4, crown, true, false);
    let sMin = 1e9, sMax = 0, mMin = 1e9, mMax = 0;
    for (let j = 0; j < NV; j++) {
      if (j === h) continue;
      let d2 = 0;
      for (let c = 0; c < NV; c++) { const dd = V[h * NV + c] - V[j * NV + c]; d2 += dd * dd; }
      const sd = Math.sqrt(d2), md = Math.hypot(TX[h] - TX[j], TY[h] - TY[j], TZ[h] - TZ[j]);
      if (sd < sMin) sMin = sd; if (sd > sMax) sMax = sd;
      if (md < mMin) mMin = md; if (md > mMax) mMax = md;
      g.line(TX[h], TY[h], TZ[h], TX[j], TY[j], TZ[j], 'floss', 0.3);
    }
    for (let m = 0; m < 24; m++) {
      const a0 = TWO_PI * m / 24, a1 = TWO_PI * (m + 1) / 24;
      g.line(0.12 * Math.cos(a0), 0.12 * Math.sin(a0), ZIN, 0.12 * Math.cos(a1), 0.12 * Math.sin(a1), ZIN, 'floss', 0.15);
    }
    for (let j = 0; j < NV; j++) {
      const hub = j === h, ix = RIN / 0.9 * S;
      const bx = ix * Math.cos(TWO_PI * j / NV), by = ix * Math.sin(TWO_PI * j / NV);
      for (let m = 0; m < 3; m++) {
        const f = PF[m], tg = hub || m === 0;
        g.point(bx + f * (TX[j] - bx), by + f * (TY[j] - by), ZIN + f * (TZ[j] - ZIN), hub ? 'white' : 'floss',
          hub ? 0.95 : (m === 0 ? 0.7 : 0.38), hub ? 4.6 : (m === 0 ? 3 : 2), tg);
      }
    }
    return {
      formula: '|e_i \u2212 e_j| = \u221a2, i \u2260 j',
      detail: 'hub ' + (x | 0) + ': source ' + sMin.toFixed(4) + '; map ' + mMin.toFixed(2) + '\u2013' + mMax.toFixed(2),
      value: '63 \u00d7 \u221a2',
      metrics: { hub: x | 0, partners: NV - 1, sourceMin: sMin, sourceMax: sMax, mapMin: mMin, mapMax: mMax, pairs: NV * (NV - 1) / 2, circumradius: Math.sqrt(1 - 1 / NV) }
    };
  };
})); }
