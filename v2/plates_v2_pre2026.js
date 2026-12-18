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
    // Leave four of the last twelve columns clear for the coefficient teeth.
    const back = kk - 1 - idx;
    p.alpha = (0.24 + 0.32 * Math.max(0, 2 - back)) * Math.min(1, Math.max(0, 6 * back - 2));
  };
  const col = (n) => (n & 1) ? 'ice' : 'sky';
  return function update(x, u, act) {
    const k = x | 0;
    kk = k;
    // Twelve samples per pleat so every convergent fold lands exactly on a grid column.
    g.mesh(12 * (k - 1), 6, 'sail', 'sky', 0.36, strip, false, false);
    for (let n = 0; n + 2 < k; n++) {
      g.line(ox[n], -0.45, zz[n], ox[n], 0.45, zz[n], col(n), 0.22);
      g.line(ox[n], 0.45, zz[n], ox[n + 2], 0.45, zz[n + 2], col(n), 0.5);
      g.line(ox[n], -0.45, zz[n], ox[n + 2], -0.45, zz[n + 2], col(n), 0.5);
    }
    // Transfer both offsets to a common depth just past the last fold.
    const end = k - 1, teeth = A[end], sight = zz[end] + 0.092;
    for (let n = k - 2; n < k; n++) {
      g.line(ox[n], -0.45, zz[n], ox[n], 0.45, zz[n], col(n), 0.62);
      g.line(ox[n], 0, zz[n], ox[n], 0, sight, col(n), 0.65);
      g.line(ox[n], -0.052, sight, ox[n], 0.052, sight, 'white', 0.92);
      g.line(ox[n], 0, sight, 0, 0, sight, col(n), 0.97);
    }
    g.line(0, -0.025, sight, 0, 0.025, sight, 'white', 1);
    // Count the last partial quotient in short teeth on the newest face.
    for (let j = 0; j < teeth; j++) {
      const y = 0.84 * ((j + 0.5) / teeth - 0.5);
      g.line(ox[end], y, zz[end], 0.72 * ox[end] + 0.28 * ox[end - 1], y,
        0.72 * zz[end] + 0.28 * zz[end - 1], 'white', 0.94);
    }
    const base = Math.floor(192 / k), extra = 192 - base * k;
    for (let n = 0; n < k; n++) {
      const c = base + (n < extra ? 1 : 0), fresh = n >= k - 2;
      for (let m = 0; m < c; m++) {
        const y = -0.45 + 0.9 * (m + 0.5) / c;
        g.point(ox[n], y, zz[n], fresh ? 'white' : col(n), fresh ? 0.85 : 0.45, fresh ? 4.2 : 2.2, fresh);
      }
    }
    const p = pn[k - 1], q = qn[k - 1], e = er[k - 1];
    const det = Math.abs(p * qn[k - 2] - pn[k - 2] * q);
    let terms = '[' + A[0];
    for (let n = 1; n < k; n++) terms += (n === 1 ? ';' : ',') + A[n];
    terms += ']';
    return {
      formula: terms + ' = ' + p + '/' + q,
      detail: 'p/q ' + (e > 0 ? '> e' : '< e') + ' by ' + Math.abs(e).toExponential(2) + ' · |det|=' + det,
      value: p + '/' + q,
      metrics: {
        k, p, q, error: e, absError: Math.abs(e), decimal: p / q,
        det,
        bracket: Math.abs(p / q - pn[k - 2] / qn[k - 2]),
        offset: ox[k - 1]
      }
    };
  };
})); }

// 02 Slope & Signature: a signed trial error measured in units of the theorem's bound.
{ P.registerPlate(makeStudy('deepmind_knots', function init(g) {
  const N = 256, S = 0.29, R0 = 0.096, TWO_PI = Math.PI * 2;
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
  const seam = (k, out) => {
    for (let j = 0; j < N; j++) {
      const o = j * 3, ps = PSI0 + TWO_PI * k * j / N, ca = Math.cos(ps) * R0, sa = Math.sin(ps) * R0;
      out[o] = C[o] + ca * Nn[o] + sa * Bb[o];
      out[o + 1] = C[o + 1] + ca * Nn[o + 1] + sa * Bb[o + 1];
      out[o + 2] = C[o + 2] + ca * Nn[o + 2] + sa * Bb[o + 2];
    }
  };
  // Keep the diagnostic winding calculation separate from the fixed two-turn ruler.
  const links = new Int16Array(7), known = new Uint8Array(7);
  const linkAt = (k) => {
    if (!known[k + 3]) {
      seam(k, Sm); links[k + 3] = linking(); known[k + 3] = 1;
    }
    return links[k + 3];
  };
  const lk0 = linkAt(0), ruler = new Float64Array(3 * N), trial = new Float64Array(3 * N);
  seam(2, ruler);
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
    const ratio = k / 2, abs = Math.abs(ratio), status = abs > 1 ? 'outside' : abs === 1 ? 'boundary' : 'inside';
    for (let q = 0; q < trial.length; q++) trial[q] = C[q] + ratio * (ruler[q] - C[q]);
    g.mesh(N, 24, 'tube', 'pink', 0.26, tube, true, true);
    for (let j = 0; j < N; j++) {
      const o = j * 3, next = ((j + 1) % N) * 3;
      if (ratio !== 0) g.line(C[o], C[o + 1], C[o + 2], C[next], C[next + 1], C[next + 2], 'pink', 0.29);
      g.line(trial[o], trial[o + 1], trial[o + 2], trial[next], trial[next + 1], trial[next + 2], 'white', 0.92);
      // A short exposed bridge exists only for the excess beyond the permitted tube.
      if (abs > 1 && j % 8 === 0) {
        const sign = Math.sign(ratio);
        g.line(C[o] + sign * (ruler[o] - C[o]), C[o + 1] + sign * (ruler[o + 1] - C[o + 1]),
          C[o + 2] + sign * (ruler[o + 2] - C[o + 2]), trial[o], trial[o + 1], trial[o + 2], 'ice', 0.68);
      }
    }
    // One stationary collar: the positive half is solid and the negative half broken.
    {
      const o = i0 * 3;
      for (let m = 0; m < 32; m++) {
        const a = TWO_PI * m / 32, b = TWO_PI * (m + 1) / 32;
        const c0 = R0 * Math.cos(a), s0 = R0 * Math.sin(a), c1 = R0 * Math.cos(b), s1 = R0 * Math.sin(b);
        g.line(C[o] + c0 * Nn[o] + s0 * Bb[o], C[o + 1] + c0 * Nn[o + 1] + s0 * Bb[o + 1], C[o + 2] + c0 * Nn[o + 2] + s0 * Bb[o + 2],
          C[o] + c1 * Nn[o] + s1 * Bb[o], C[o + 1] + c1 * Nn[o + 1] + s1 * Bb[o + 1], C[o + 2] + c1 * Nn[o + 2] + s1 * Bb[o + 2], 'pink', 0.74);
      }
      const vx = ruler[o] - C[o], vy = ruler[o + 1] - C[o + 1], vz = ruler[o + 2] - C[o + 2];
      g.line(C[o], C[o + 1], C[o + 2], ruler[o], ruler[o + 1], ruler[o + 2], 'ice', 0.94);
      for (let m = 0; m < 5; m += 2) {
        const a = m / 5, b = (m + 1) / 5;
        g.line(C[o] - a * vx, C[o + 1] - a * vy, C[o + 2] - a * vz,
          C[o] - b * vx, C[o + 1] - b * vy, C[o + 2] - b * vz, 'ice', 0.86);
      }
    }
    for (let j = 0; j < N; j++) {
      const q = j * 3, tg = isTarget[j] === 1;
      g.point(ruler[q], ruler[q + 1], ruler[q + 2], tg ? 'white' : 'pink', tg ? 0.9 : 0.42, tg ? 4.2 : 2, tg);
    }
    const lk = linkAt(k), signed = (k > 0 ? '+' : '') + ratio;
    return {
      formula: '|Re(λ/μ) − 2σ| ≤ B = c·vol/inj³',
      detail: 'Trial gap / B = k/2 = ' + signed + ' : ' + status,
      value: 'trial ' + signed + ' B',
      metrics: { k, trialRatio: ratio, withinBound: abs <= 1, excessRatio: Math.max(0, abs - 1),
        linking: lk, linking0: lk0, linkingShift: lk - lk0, crossings: cI.length, holonomyDeg: holo * 180 / Math.PI }
    };
  };
})); }

// 05 Global Descent: x = e^{-at} cos t, y = e^{-at} sin t / sqrt 2 is lifted onto V = x^2 + 2y^2, so V = e^{-2at}.
{ P.registerPlate(makeStudy('meta_lyapunov', function init(g) {
  const TWO_PI = Math.PI * 2, TMAX = 4 * Math.PI, R2 = Math.SQRT1_2, NC = 8, NT = 24, SEG = 36 * (NC - 1), FLOOR = -0.56, NA = 96, NF = 48;
  const BEAD_T = [0, 4 * Math.PI, 3 * Math.PI];
  const bowl = (s, t, p) => {
    const a = TWO_PI * t;
    p.x = s * Math.cos(a); p.z = s * R2 * Math.sin(a); p.y = s * s - 0.5;
  };
  return function update(a, u, act) {
    g.mesh(32, 96, 'glass', 'mint', 0.3, bowl, false, true);
    for (let j = 0; j < NC; j++) {
      const tj = j * TMAX / (NC - 1), rj = Math.exp(-a * tj), yj = rj * rj - 0.5;
      // Start both contours and their first grain exactly on the spiral.
      if (j > 0 && j < NC - 1) {
        const x = rj * Math.cos(tj), z = rj * R2 * Math.sin(tj);
        g.line(x, FLOOR, z, x, yj, z, 'ice', 0.32);
      }
      for (let m = 0; m < NA; m++) {
        const a0 = tj + TWO_PI * m / NA, a1 = tj + TWO_PI * (m + 1) / NA;
        g.line(rj * Math.cos(a0), yj, rj * R2 * Math.sin(a0), rj * Math.cos(a1), yj, rj * R2 * Math.sin(a1), 'mint', j === 0 ? 0.4 : 0.2);
      }
      for (let m = 0; m < NF; m++) {
        const a0 = tj + TWO_PI * m / NF, a1 = tj + TWO_PI * (m + 1) / NF;
        g.line(rj * Math.cos(a0), FLOOR, rj * R2 * Math.sin(a0), rj * Math.cos(a1), FLOOR, rj * R2 * Math.sin(a1), 'ice', 0.1);
      }
      for (let i = 0; i < NT; i++) {
        const ph = tj + TWO_PI * i / NT, tg = i === 0;
        g.point(rj * Math.cos(ph), yj, rj * R2 * Math.sin(ph), tg ? 'white' : 'mint', tg ? 0.85 : 0.38, tg ? 3.6 : 2, tg);
      }
    }
    let px = 1, py = 0, pV = 1;
    for (let s = 1; s <= SEG; s++) {
      const t = TMAX * s / SEG, e = Math.exp(-a * t), x = e * Math.cos(t), y = e * Math.sin(t) * R2, V = x * x + 2 * y * y;
      g.line(px, pV - 0.5, py, x, V - 0.5, y, 'mint', 0.93);
      g.line(px, FLOOR, py, x, FLOOR, y, 'ice', 0.38);
      px = x; py = y; pV = V;
    }
    const tb = BEAD_T[act - 1], eb = Math.exp(-a * tb);
    const bx = eb * Math.cos(tb), by = eb * Math.sin(tb) * R2, bV = bx * bx + 2 * by * by;
    const xd = -a * bx - Math.SQRT2 * by, yd = bx * R2 - a * by, Vd = 2 * bx * xd + 4 * by * yd;
    const vl = Math.hypot(xd, Vd, yd) || 1;
    g.line(bx, bV - 0.5, by, bx, FLOOR, by, 'white', 0.55);
    // Resolve a single tangent into its level component and its signed vertical loss.
    const dt = 0.36 / vl, hx = bx + dt * xd, hz = by + dt * yd, top = bV - 0.5;
    g.line(bx, top, by, hx, top, hz, 'ice', 0.58);
    g.line(hx, top, hz, hx, top + dt * Vd, hz, 'white', 0.95);
    g.line(bx, top, by, hx, top + dt * Vd, hz, 'white', 0.93);
    const cap = 0.042 / Math.hypot(xd, yd);
    g.line(hx - cap * yd, top + dt * Vd, hz + cap * xd, hx + cap * yd, top + dt * Vd, hz - cap * xd, 'white', 1);
    g.point(bx, bV - 0.5, by, 'white', 0.95, 5.5, true);
    return {
      formula: 'V = x\u00b2 + 2y\u00b2,  dV/dt = \u22122aV',
      detail: 't=' + tb.toFixed(2) + ': V=' + bV.toFixed(4) + ', dV/dt=' + Vd.toFixed(4),
      value: 'V = ' + bV.toFixed(4),
      metrics: { a, t: tb, V: bV, vExact: Math.exp(-2 * a * tb), dVdt: Vd, ratio: bV > 0 ? Vd / bV : 0, lastLevel: Math.exp(-2 * a * TMAX) }
    };
  };
})); }

// 07 The Prime Stair: both one-sided values at every jump of psi(t) - t.
{ P.registerPlate(makeStudy('gauss_pnt', function init(g) {
  const LIM = 997, X = (t) => 2 * t / LIM - 1, Y = (v) => -0.78 + 0.2 * v / LIM;
  const base = new Int16Array(LIM + 1), exponent = new Uint8Array(LIM + 1), composite = new Uint8Array(LIM + 1);
  const piC = new Int16Array(LIM + 1), lastPrime = new Int16Array(LIM + 1), jumpCount = new Int16Array(LIM + 1);
  for (let p = 2; p <= LIM; p++) if (!composite[p]) {
    for (let a = p * p; a <= LIM; a += p) composite[a] = 1;
    for (let v = p, r = 1; v <= LIM; v *= p, r++) { base[v] = p; exponent[v] = r; }
  }
  for (let t = 2; t <= LIM; t++) {
    piC[t] = piC[t - 1] + (exponent[t] === 1 ? 1 : 0);
    lastPrime[t] = exponent[t] === 1 ? t : lastPrime[t - 1];
    jumpCount[t] = jumpCount[t - 1] + (base[t] ? 1 : 0);
  }
  const NU = 2 * jumpCount[LIM], at = new Int16Array(NU + 1), sum = new Float64Array(NU + 1);
  for (let t = 2; t <= LIM; t++) if (base[t]) {
    const j = 2 * jumpCount[t];
    at[j - 1] = at[j] = t;
    sum[j - 1] = sum[j - 2]; sum[j] = sum[j - 1] + Math.log(base[t]);
  }
  // Keep both sides of the last seven jumps. Within the detail the axes are
  // affine in t and psi(t)-t, including the final run up to a non-power cutoff.
  const jumps = 7, end = 2 * jumps + 1;
  const dx = new Float64Array(end + 1), dy = new Float64Array(end + 1);
  const nx = new Float64Array(end), ny = new Float64Array(end);
  let stop = 0, cutoff = 0, runs = 0;
  // Give the true error trace width in its own plane. Two columns per run
  // bevel the corners without extending a sharp jump past either limit.
  const web = (s, t, p) => {
    const col = Math.round(s * (2 * runs - 1)), run = col >> 1, j = run + (col & 1);
    const side = 2 * t - 1;
    p.x = dx[j] + side * nx[run]; p.y = dy[j] + side * ny[run]; p.z = 0;
  };
  // Duplicate cursor columns distinguish the cut stair from its continuation.
  const stair = (s, t, p) => {
    const j = Math.round(s * (NU + 2)), c = j <= stop ? j : j <= stop + 2 ? stop : j - 2;
    p.x = X(j > stop && j <= stop + 2 ? cutoff : at[c]); p.y = Y(t * sum[c]); p.z = 0;
    p.alpha = j <= stop + 1 ? 1 : 0.16;
  };
  return function update(x) {
    cutoff = x; stop = 2 * jumpCount[x];
    const psi = sum[stop], error = psi - x, count = piC[x], est = x / Math.log(x), last = at[stop];
    // Even the lowest detent, x=10, includes seven prime powers.
    const start = stop - 2 * jumps, from = at[start], scale = 1.88 / (x - from);
    let low = Math.min(-5, error), high = Math.max(3, error);
    for (let m = 0; m < end; m++) {
      const j = start + m, e = sum[j] - at[j];
      dx[m] = -0.96 + (at[j] - from) * scale; dy[m] = e;
      low = Math.min(low, e); high = Math.max(high, e);
    }
    dx[end] = 0.92; dy[end] = error;
    const gain = 0.925 / (high - low), zero = -0.235 - gain * low;
    for (let m = 0; m <= end; m++) dy[m] = zero + gain * dy[m];
    runs = x === last ? end - 1 : end;
    for (let m = 0; m < runs; m++) {
      const tx = dx[m + 1] - dx[m], ty = dy[m + 1] - dy[m];
      const width = 0.009 / Math.hypot(tx, ty);
      nx[m] = -ty * width; ny[m] = tx * width;
    }
    g.mesh(2 * runs - 1, 2, 'sail', 'floss', 0.24, web, false, false);
    g.mesh(NU + 2, 3, 'glass', 'sky', 0.24, stair, false, false);
    g.line(dx[0], zero, 0, dx[end], zero, 0, 'foam', 0.51);
    g.line(-1, Y(0), 0, 1, Y(LIM), 0, 'foam', 0.18);
    // The full stair has subpixel rises. Open just the bracketed treads on
    // the error trace's time axis, with a common scale for psi(t) and t.
    const floor = Math.min(from, sum[start]), rise = 0.185 / (Math.max(x, psi) - floor);
    const guide = -0.49 + rise * (from - floor), slope = rise * (x - from);
    for (let i = 0; i < 16; i++) {
      const a = i / 16, b = (i + 0.55) / 16;
      g.line(dx[0] + 1.88 * a, guide + slope * a, 0, dx[0] + 1.88 * b, guide + slope * b, 0, 'foam', 0.36);
    }
    let tread = -0.49 + rise * (sum[start] - floor);
    for (let j = 2; j <= NU; j += 2) {
      const v = at[j], b = X(v), prime = exponent[v] === 1, active = j <= stop;
      const y = Y(sum[j]), stairInk = prime ? 'sky' : 'ice';
      // Split the tread containing x so the faint continuation begins exactly there.
      const a = j === stop + 2 ? x : at[j - 2], y0 = Y(sum[j - 1]);
      const selected = j > start && active;
      g.line(X(a), y0, 0, b, y0, 0, 'sky', selected ? 1 : active ? 0.55 : 0.16);
      g.line(b, y0, 0, b, y, 0, stairInk, selected ? 1 : active ? 0.66 : 0.2);
      if (selected) {
        const m = j - start, l = dx[m], h = dy[m], ink = prime ? 'floss' : 'pink';
        const top = -0.49 + rise * (sum[j] - floor);
        g.line(dx[m - 2], tread, 0, l, tread, 0, 'sky', 1);
        g.line(l, tread, 0, l, top, 0, stairInk, 1);
        tread = top;
        g.line(dx[m - 2], dy[m - 2], 0, l, dy[m - 1], 0, 'floss', 0.96);
        g.line(l, dy[m - 1], 0, l, h, 0, ink, 0.96);
        if (prime) g.line(l - 0.024, h, 0, l + 0.024, h, 0, ink, 0.9);
        else {
          g.line(l - 0.034, h + 0.056, 0, l, h, 0, 'ice', 1);
          g.line(l, h, 0, l + 0.034, h + 0.056, 0, 'ice', 1);
        }
        g.point(l, h, 0, j === stop ? 'white' : ink, 0.84, prime ? 2.5 : 4, j === stop);
      } else g.point(b, y, 0, stairInk, active ? 0.6 : 0.19, prime ? 2.5 : 4);
    }
    if (x > last) {
      g.line(dx[end - 1], dy[end - 1], 0, dx[end], dy[end], 0, 'floss', 0.96);
      g.line(dx[end - 1], tread, 0, dx[end], tread, 0, 'sky', 1);
      g.line(X(last), Y(psi), 0, X(x), Y(psi), 0, 'sky', 1);
    }
    // The detached right stop cannot conceal a vertical jump when x itself is a prime power.
    g.line(dx[end], zero, 0, 1.025, zero, 0, 'foam', 0.84);
    g.line(1, zero, 0, 1, dy[end], 0, 'white', 1);
    g.line(dx[end], dy[end], 0, 1.025, dy[end], 0, 'white', 0.96);
    g.line(X(from), Y(sum[start]), 0, X(from), -0.54, 0, 'ice', 0.75);
    g.line(X(x), Y(psi), 0, X(x), -0.54, 0, 'white', 0.85);
    g.line(X(from), -0.54, 0, X(x), -0.54, 0, 'white', 0.91);
    const signed = (error >= 0 ? '+' : '') + error.toFixed(3), weight = sum[stop] - sum[stop - 1];
    return {
      formula: 'ψ(' + x + ')=' + psi.toFixed(3) + ' · ψ−x=' + signed,
      detail: '(' + from + ',' + x + '] ' + last + '=' + base[last] + '^' + exponent[last] + ' +' + weight.toFixed(3) + ' · π=' + count + ' vs ' + est.toFixed(1),
      value: 'ψ−x ' + signed,
      metrics: { x, psi, psiResidual: error, lastJump: last, logWeight: weight, basePrime: base[last], exponent: exponent[last],
        jumps: jumpCount[x], higherPowers: jumpCount[x] - count, detailFrom: from, detailJumps: jumps,
        count, estimate: est, residual: count - est,
        ratio: count / est, lastPrime: lastPrime[x], totalPrimes: piC[LIM] }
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
      g.line(x0, y0, 0.12, x1, y1, 0.12, 'pink', 0.44);
      // Measure on the rim plane: two facing radii leave a gap, meet, or cross.
      const dx = (x1 - x0) / chord, dy = (y1 - y0) / chord;
      const ax = x0 + dx, ay = y0 + dy, bx = x1 - dx, by = y1 - dy;
      if (gap > 1e-9) {
        g.line(ax, ay, 0, bx, by, 0, 'white', 0.9);
        g.line(ax - dy * 0.09, ay + dx * 0.09, 0, ax + dy * 0.09, ay - dx * 0.09, 0, 'white', 0.85);
        g.line(bx - dy * 0.09, by + dx * 0.09, 0, bx + dy * 0.09, by - dx * 0.09, 0, 'white', 0.85);
      } else if (gap < -1e-9) {
        // Parallel slices of the common lens terminate on the two true circles.
        for (let h = 1; h < 6; h++) {
          const f = h / 6, x = ax + (bx - ax) * f, y = ay + (by - ay) * f;
          const r = 1 + gap * Math.min(f, 1 - f), w = Math.sqrt(1 - r * r);
          g.line(x - dy * w, y + dx * w, 0, x + dy * w, y - dx * w, 0, 'white', h === 3 ? 0.9 : 0.44);
        }
      } else {
        g.line(ax - dy * 0.17, ay + dx * 0.17, 0, ax + dy * 0.17, ay - dx * 0.17, 0, 'white', 0.9);
      }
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
    // A single zero stop for both measures, below even the lowest possible rim.
    const left = -S, right = left + chord * S, bar = -3 * S - 0.13, lower = bar - 0.13;
    g.line(left, bar + 0.04, 0, left, lower - 0.04, 0, 'white', 0.83);
    g.line(left, bar, 0, S, bar, 0, 'white', 0.86);
    g.line(S, bar - 0.04, 0, S, bar + 0.04, 0, 'white', 0.86);
    g.line(left, lower, 0, right, lower, 0, 'pink', 0.91);
    g.line(right, lower - 0.04, 0, right, lower + 0.04, 0, 'pink', 0.91);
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

// 09 Seven Hundred Problems: five conditional counts, each with its own full-width denominator.
{ P.registerPlate(makeStudy('gemini_erdos700', function init(g) {
  const counts = [700, 212, 200, 63, 13, 2], kept = ['flagged', 'graded', 'technical', 'meaningful', 'autonomous'];
  const rest = ['unflagged', 'ambiguous', 'flawed', 'vacuous', 'other meaningful'];
  const bands = counts.length - 1, radii = new Float64Array(bands), share = new Float64Array(bands);
  const half = 0.072, hub = -0.46;
  for (let j = 0; j < bands; j++) { radii[j] = 0.34 + j * 0.18; share[j] = counts[j + 1] / counts[j]; }
  let focus = 0, spread = 0, lift = 0;
  const angle = (f) => (f - 0.5) * spread;
  // The seventy pleats are the fan's backing; the count scales are engraved on its ribs.
  const fan = (s, t, p) => {
    const a = angle(s), r = radii[0] - half + (radii[bands - 1] - radii[0] + 2 * half) * t;
    p.x = r * Math.sin(a); p.y = hub + r * Math.cos(a); p.z = Math.round(s * 140) & 1 ? -0.028 : 0;
    p.alpha = 0.35 + 0.55 * t;
  };
  const flap = (s, t, p) => {
    const a = angle(s * share[focus]), r = radii[focus] + (2 * t - 1) * half;
    p.x = r * Math.sin(a); p.y = hub + r * Math.cos(a); p.z = lift * t;
  };
  return function update(x) {
    const i = x | 0, pos = (i - 1) * bands / counts[0];
    focus = Math.floor(pos);
    spread = 1.75 + 1.05 * (i - 1) / (counts[0] - 1);
    lift = 0.12 + 0.16 * Math.sin(Math.PI * (pos - focus));
    g.mesh(140, 10, 'sail', 'foam', 0.28, fan, false, false);
    g.mesh(70, 3, 'glass', 'foam', 0.46, flap, false, false);
    for (let j = 0; j < bands; j++) {
      const n = counts[j], take = counts[j + 1], unit = n >= 100 ? 10 : 1, active = j === focus;
      const r = radii[j] + half, z = active ? lift : 0;
      for (let part = 0; part < 2; part++) {
        // Leave a hairline break after each measured stop without displacing the tick scale.
        const start = part ? share[j] + Math.min(0.024 / (r * spread), (1 - share[j]) / 4) : 0;
        const end = part ? 1 : share[j];
        const segments = Math.ceil((end - start) * 70), depth = part ? 0 : z;
        let a = angle(start), x0 = r * Math.sin(a), y0 = hub + r * Math.cos(a);
        for (let m = 1; m <= segments; m++) {
          a = angle(start + (end - start) * m / segments);
          const x1 = r * Math.sin(a), y1 = hub + r * Math.cos(a);
          g.line(x0, y0, depth, x1, y1, depth, part ? 'foam' : 'white', part ? 0.25 : active ? 1 : 0.72);
          x0 = x1; y0 = y1;
        }
      }
      for (let m = 0; m < n; m += unit) {
        const a = angle(m / n), si = Math.sin(a), co = Math.cos(a), depth = m < take ? z : 0;
        const inner = r - (m % (10 * unit) === 0 ? 0.066 : 0.026);
        g.line(r * si, hub + r * co, depth, inner * si, hub + inner * co, depth * (inner - r + 2 * half) / (2 * half), 'foam', 0.49);
        g.point(r * si, hub + r * co, depth, 'foam', m < take ? 0.68 : 0.29, 2.4);
      }
      const a = angle(share[j]), si = Math.sin(a), co = Math.cos(a);
      g.line((r - 2 * half) * si, hub + (r - 2 * half) * co, 0, r * si, hub + r * co, z, 'white', 0.93);
      g.line(r * si, hub + r * co, z, (r + 0.026) * si, hub + (r + 0.026) * co, z, 'white', 1);
      if (active) {
        const e = angle(1), sx = Math.sin(e), sy = Math.cos(e);
        g.line((r - 0.06) * sx, hub + (r - 0.06) * sy, 0, r * sx, hub + r * sy, 0, 'foam', 0.88);
      }
      if (active) g.line(r * si, hub + r * co, z, r * si, hub + r * co, 0, 'ice', 0.8);
      g.point(r * si, hub + r * co, z, 'white', 0.96, 4.5, active);
    }
    const bank = Math.floor((i - 1) / 100), leaf = Math.floor((i - 1) % 100 / 10), slot = (i - 1) % 10;
    const total = counts[focus], retained = counts[focus + 1], other = total - retained;
    return {
      formula: '700 → 212 → 200 → 63 → 13 → 2',
      detail: retained + ' ' + (focus === 2 ? 'technically correct' : kept[focus]) + ' + ' + other + ' ' + rest[focus] + ' = ' + total,
      value: retained + '/' + total + ' ' + kept[focus],
      metrics: { i, stage: focus + 1, total, retained, other, share: share[focus], attempted: counts[0], flagged: counts[1],
        graded: counts[2], ambiguous: counts[1] - counts[2], technical: counts[3], meaningful: counts[4], autonomous: counts[5],
        bank, leaf, slot, leafIndex: 10 * bank + leaf, recomposed: 100 * bank + 10 * leaf + slot + 1, leaves: 70, slots: 10 }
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
  // A mixed root pair u,v with u·v = 1 generates the hexagon ±u, ±v, ±(v−u).
  // Choose a broad face once in the fixed Coxeter plane, never by apparent distance.
  const hex = new Int16Array(6);
  let area = -1;
  for (const i of nb) if (i >= NI) {
    const a = Math.abs(D[0] * D[4 * i + 1] - D[1] * D[4 * i]);
    if (a > area) { area = a; hex[1] = i; }
  }
  for (let i = 0; i < NR; i++) {
    const a = dot8(i, 0), b = dot8(i, hex[1]);
    if (a === -1 && b === 1) hex[2] = i;
    if (a === -2) hex[3] = i;
    if (b === -2) hex[4] = i;
    if (a === 1 && b === -1) hex[5] = i;
  }
  const onHex = new Uint8Array(NR);
  for (const i of hex) onHex[i] = 1;
  const PX = new Float64Array(NR), PY = new Float64Array(NR), PZ = new Float64Array(NR);
  const sail = (s, t, p) => {
    const c = Math.round(s * NU), tr = (c / 3) | 0, m = c - 3 * tr;
    let id = 0;
    if (t > 0.5 && tr < T && m < 2) id = tri[2 * tr + m];
    p.x = PX[id]; p.y = PY[id]; p.z = PZ[id];
    // Leave the two outer corners of each incident sail clear of the selected section.
    const incident = tr < T && (onHex[tri[2 * tr]] || onHex[tri[2 * tr + 1]]);
    p.alpha = id === 0 ? .009 : incident ? .036 : .16;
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
    for (let k = 0; k < nb.length; k++) {
      const b = nb[k];
      if (b === hex[1] || b === hex[5]) continue;
      g.line(PX[0], PY[0], PZ[0], PX[b], PY[b], PZ[b], 'ice', b < NI ? .28 : act === 1 ? .055 : .18);
    }
    for (let k = 0; k < T; k++) {
      const a = tri[2 * k], b = tri[2 * k + 1];
      if (a < NI && b < NI) g.line(PX[a], PY[a], PZ[a], PX[b], PY[b], PZ[b], 'ice', .12);
    }
    // All six sides have squared length two before projection, just like the spokes.
    for (let k = 0; k < 6; k++) {
      const a = hex[k], b = hex[(k + 1) % 6];
      g.line(PX[a], PY[a], PZ[a], PX[b], PY[b], PZ[b], 'white', act === 1 ? .24 : .94);
      // A short radial tick crosses each real root in the projected section.
      g.line(0.91 * PX[a], 0.91 * PY[a], 0.91 * PZ[a], 1.09 * PX[a], 1.09 * PY[a], 1.09 * PZ[a], 'white', 0.94);
    }
    for (let i = 0; i < NR; i++) {
      const half = i >= NI, tg = i === 0 || isNb[i] === 1;
      // Keep the six radial cuts free of the shorter family marks.
      if (!onHex[i]) {
        const x = PX[i], y = PY[i], z = PZ[i];
        if (half) g.line(x, y - .018, z, x, y + .018, z, 'floss', act === 1 ? .08 : .56);
        else g.line(x - .018, y, z, x + .018, y, z, 'sky', .62);
      }
      const strength = onHex[i] ? .98 : half && act === 1 ? .12 : tg ? .9 : half ? .77 : .74;
      g.point(PX[i], PY[i], PZ[i], half ? 'white' : 'ice', strength, (half ? 3.9 : 2.9) + (onHex[i] ? 1.3 : tg ? .8 : 0), tg);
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
  const TWO_PI = Math.PI * 2, RAD = 0.72, ARCH = 0.3, PIN_Z = 0.58, NE = 18, ND = 13;
  const VX = new Float64Array(5), VY = new Float64Array(5), ORDER = [0, 2, 4, 1, 3];
  for (let i = 0; i < 5; i++) { VX[i] = RAD * Math.cos(Math.PI / 2 + TWO_PI * i / 5); VY[i] = RAD * Math.sin(Math.PI / 2 + TWO_PI * i / 5); }
  let ex = 0, ey = 0, ez = 0;
  const isDiag = (i, j) => { const d = (j - i + 5) % 5; return d === 2 || d === 3; };
  const edgePt = (i, j, f) => {
    ex = VX[i] + (VX[j] - VX[i]) * f; ey = VY[i] + (VY[j] - VY[i]) * f;
    ez = isDiag(i, j) ? ARCH * Math.sin(Math.PI * f) : 0;
  };
  let fi = 0, fj = 1;
  const chosen = (a, b) => (a === fi && b === fj) || (a === fj && b === fi);
  const star = (s, t, p) => {
    let e = Math.floor(s * 5);
    if (e > 4) e = 4;
    edgePt(ORDER[e], ORDER[(e + 1) % 5], s * 5 - e);
    const w = 1 + (t - 0.5) * 0.12;
    p.x = ex * w; p.y = ey * w; p.z = ez;
    p.alpha = chosen(ORDER[e], ORDER[(e + 1) % 5]) ? 0.045 : 0.39;
  };
  const rim = (s, t, p) => {
    let e = Math.floor(s * 5);
    if (e > 4) e = 4;
    edgePt(e, (e + 1) % 5, s * 5 - e);
    const w = 1 + (t - 0.5) * 0.14;
    p.x = ex * w; p.y = ey * w; p.z = 0;
    p.alpha = chosen(e, (e + 1) % 5) ? 0.13 : 0.66;
  };
  // Arch edge i-j from f0 to f1 in n chords, so the lifted diagonals read as curves.
  const arch = (i, j, f0, f1, n, color, alpha) => {
    edgePt(i, j, f0);
    let x0 = ex, y0 = ey, z0 = ez;
    for (let q = 1; q <= n; q++) {
      edgePt(i, j, f0 + (f1 - f0) * q / n);
      g.line(x0, y0, z0, ex, ey, ez, color, alpha);
      x0 = ex; y0 = ey; z0 = ez;
    }
  };
  const dashes = (x0, y0, z0, x1, y1, z1, color, alpha) => {
    for (let m = 0; m < ND; m += 2) {
      const f0 = m / ND, f1 = (m + 1) / ND;
      g.line(x0 + (x1 - x0) * f0, y0 + (y1 - y0) * f0, z0 + (z1 - z0) * f0, x0 + (x1 - x0) * f1, y0 + (y1 - y0) * f1, z0 + (z1 - z0) * f1, color, alpha);
    }
  };
  // Enumerate all ten base triples once, then the ten through pin six for each mask.
  let baseMono = 0;
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) {
    if (isDiag(i, j) === isDiag(i, k) && isDiag(i, j) === isDiag(j, k)) baseMono++;
  }
  const mono = new Uint8Array(32), firstI = new Uint8Array(32), firstJ = new Uint8Array(32);
  for (let m = 0; m < 32; m++) for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
    const c = isDiag(i, j) ? 1 : 0;
    if (((m >> i) & 1) === c && ((m >> j) & 1) === c) {
      if (!mono[m]) { firstI[m] = i; firstJ[m] = j; }
      mono[m]++;
    }
  }
  // Single rings mark the selected base pins; a double ring distinguishes the apex.
  const seat = (x, y, z, r) => {
    let ax = x + r, ay = y;
    for (let i = 1; i <= 16; i++) {
      const a = TWO_PI * i / 16, bx = x + r * Math.cos(a), by = y + r * Math.sin(a);
      g.line(ax, ay, z, bx, by, z, 'white', 0.96);
      ax = bx; ay = by;
    }
  };
  const bit = new Uint8Array(5);
  return function update(m, u, act) {
    for (let i = 0; i < 5; i++) bit[i] = (m >> i) & 1;
    fi = firstI[m]; fj = firstJ[m];
    const count = baseMono + mono[m];
    g.mesh(30, 3, 'glass', 'mint', 0.3, rim, true, false);
    g.mesh(80, 3, 'sail', 'mint', 0.4, star, true, false);
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
      const hot = i === fi && j === fj;
      if (!isDiag(i, j)) g.line(VX[i], VY[i], 0, VX[j], VY[j], 0, hot ? 'white' : 'mint', hot ? 1 : 0.48);
      else {
        for (let q = 0; q < ND; q += 2) arch(i, j, q / ND, (q + 1) / ND, 3, hot ? 'white' : 'foam', hot ? 1 : 0.52);
      }
    }
    for (let i = 0; i < 5; i++) {
      const hot = i === fi || i === fj;
      if (bit[i] === 0) g.line(0, 0, PIN_Z, VX[i], VY[i], 0, hot ? 'white' : 'mint', hot ? 1 : 0.48);
      else dashes(0, 0, PIN_Z, VX[i], VY[i], 0, hot ? 'white' : 'foam', hot ? 1 : 0.52);
    }
    // Rule only the forced face, leaving all three edge patterns intact.
    for (let q = 2; q < ND; q += 2) {
      edgePt(fi, fj, (q + 0.5) / ND);
      g.line(0, 0, PIN_Z, ex, ey, ez, 'foam', 0.36);
    }
    seat(VX[fi], VY[fi], 0, 0.043);
    seat(VX[fj], VY[fj], 0, 0.043);
    seat(0, 0, PIN_Z, 0.04);
    seat(0, 0, PIN_Z, 0.069);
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
      detail: 'first: 6,' + (fi + 1) + ',' + (fj + 1) + (bit[fi] ? ' dashed' : ' solid') + ' · K5 alone: ' + baseMono,
      value: 'mono ' + count,
      metrics: { mask: m, mono: count, baseMono, firstI: fi + 1, firstJ: fj + 1, triples: 20, cycleEdges: 5, diagonalEdges: 5 }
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
  // Cyclic order keeps each sixty-degree compass sector attached to its lattice ray.
  const DQ = [1, 0, -1, -1, 0, 1], DR = [0, 1, 1, 0, -1, -1];
  const hexDist = (x, y) => {
    const r = 2 * y / (A * Math.sqrt(3)), q = x / A - r / 2;
    return Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
  };
  const ZOFF = [-0.07, -0.11, -0.15], ANG = [0, Math.PI / 3, 2 * Math.PI / 3];
  let fam = 0, compassX = 0;
  const strips = (s, t, p) => {
    const ca = Math.cos(ANG[fam]), sa = Math.sin(ANG[fam]), uu = (s - 0.5) * 2.1, w = (t - 0.5) * 1.9;
    const cv = Math.cos(TWO_PI * w / PER);
    const x = uu * ca - w * sa, y = uu * sa + w * ca, hd = hexDist(x, y);
    const k = hd > RAD + 0.5 ? (RAD + 0.5) / hd : 1;
    p.x = x * k; p.y = y * k; p.z = ZOFF[fam] + 0.03 * cv;
    const nar = (cv - 0.2) * 3, a = (RAD + 1 - hd) * 0.8;
    const dx = p.x - compassX, d2 = (dx * dx + p.y * p.y) / (A * A);
    const backing = Math.min(1, Math.max(0.045, (d2 - 1.6) * 0.55));
    p.alpha = backing * (a < 0 ? 0 : a > 1 ? 1 : a) * (nar < 0 ? 0 : nar > 1 ? 1 : nar);
  };
  const patch = (s, t, p) => {
    const ang = TWO_PI * t, ph = ang % (Math.PI / 3), rb = 6.45 * A * RT / Math.cos(ph - Math.PI / 6);
    p.x = s * rb * Math.cos(ang); p.y = s * rb * Math.sin(ang); p.z = 0;
  };
  const FAM_ALPHA = [[0.14, 0.12, 0.12], [0.19, 0.24, 0.24], [0.19, 0.24, 0.24]];
  return function update(x, u, act) {
    const q0 = x | 0, sel = at[(q0 + RAD) * 13 + RAD], cx = WX[sel], cy = WY[sel];
    compassX = cx;
    g.mesh(6, 72, 'glass', 'sky', 0.2, patch, false, true);
    // The cosine ripple has about 14.6 periods across the strip: 16 samples per period keeps its narrow crests intact.
    for (fam = 0; fam < 3; fam++) g.mesh(24, 240, 'sail', fam === 1 ? 'ice' : 'sky', FAM_ALPHA[act - 1][fam], strips, false, false);
    for (let e = 0; e < NE; e++) {
      const a = ea[e], b = eb[e];
      if (a !== sel && b !== sel) g.line(WX[a], WY[a], 0, WX[b], WY[b], 0, 'sky', 0.12);
    }
    let nbr = 0, partner = -1;
    for (let d = 0; d < 6; d++) {
      const qq = q0 + DQ[d], rr = DR[d];
      const inside = Math.max(Math.abs(qq), Math.abs(rr), Math.abs(qq + rr)) <= RAD;
      if (inside) {
        const j = at[(qq + RAD) * 13 + rr + RAD];
        nbr++;
        if (partner < 0 || d === q0 % 6) partner = j;
        g.line(cx, cy, 0, WX[j], WY[j], 0, 'white', 0.88);
        const vx = 0.16 * (WX[j] - cx), vy = 0.16 * (WY[j] - cy);
        g.line(WX[j] - vx - vy, WY[j] - vy + vx, 0, WX[j], WY[j], 0, 'white', 0.99);
        g.line(WX[j] - vx + vy, WY[j] - vy - vx, 0, WX[j], WY[j], 0, 'white', 0.99);
      }
      // The full unit circle survives the corner; only sectors missing a pin break into dashes.
      for (let m = -8; m < 8; m += inside ? 1 : 4) {
        const a0 = TWO_PI * (16 * d + m) / 96, a1 = a0 + TWO_PI * (inside ? 1 : 2) / 96;
        g.line(cx + A * Math.cos(a0), cy + A * Math.sin(a0), 0, cx + A * Math.cos(a1), cy + A * Math.sin(a1), 0,
          inside ? 'ice' : 'sky', inside ? 0.82 : 0.46);
      }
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

// 14 Sequence & Proof: two independent reported counts folded into strips of ten bundles.
{ P.registerPlate(makeStudy('deepmind_erdos_oeis', function init(g) {
  const totals = [353, 492], solved = [9, 44], left = [-0.94, 0.06], width = 0.88;
  let span = 0, rowsA = 0, rowsB = 0, pitch = 0;
  const fold = (row) => (row & 1 ? -1 : 1) * 0.038;
  const top = (row) => 0.68 - row * pitch;
  const X = (book, col) => left[book] + width * col / span;
  // Repeated boundary rows leave no visible triangles between strips or books.
  // Two copies of the exact cut give the retained portion a vertical lip.
  const ledger = (s, t, p) => {
    const q = Math.round(t * (4 * (rowsA + rowsB) - 1)), r = q >> 2, b = r < rowsA ? 0 : 1;
    const row = b ? r - rowsA : r, edge = (q & 3) >= 2 ? 1 : 0;
    const len = Math.min(span, totals[b] - row * span), take = Math.min(len, Math.max(0, solved[b] - row * span));
    const m = Math.round(s * 21), raised = m <= 10;
    const col = raised ? take * m / 10 : take + (len - take) * (m - 11) / 10;
    p.x = X(b, col); p.y = top(row + edge);
    p.z = fold(row + edge) + (raised && take > 0 || take === len ? 0.19 : 0);
    p.alpha = (q & 3) === 0 || (q & 3) === 3 ? 0 : raised ? 1 : 0.44;
  };
  // Retain the original finite-difference diagnostics separately from the reported counts.
  const V = new Float64Array(20), FACT = [1, 1, 2, 6, 24, 120, 720];
  return function update(d) {
    span = 10 * d;
    rowsA = Math.ceil(totals[0] / span); rowsB = Math.ceil(totals[1] / span); pitch = 1.36 / rowsB;
    g.mesh(21, 4 * (rowsA + rowsB) - 1, 'sail', 'mint', 0.42, ledger, false, false);
    for (let b = 0; b < 2; b++) {
      const rows = b ? rowsB : rowsA;
      for (let r = 0; r < rows; r++) {
        const len = Math.min(span, totals[b] - r * span), take = Math.min(len, Math.max(0, solved[b] - r * span));
        const y = top(r), z = fold(r), y1 = top(r + 1), z1 = fold(r + 1);
        if (take > 0) {
          g.line(left[b], y, z + 0.19, X(b, take), y, z + 0.19, 'white', 0.93);
          g.line(X(b, take), y, z + 0.19, X(b, take), y1, z1 + 0.19, 'white', 0.9);
          for (let m = 1; m <= take; m++) {
            const x = X(b, m - 0.5), fifth = (r * span + m) % 5 === 0, depth = fifth ? 0.8 : 0.32;
            g.line(x, y, z + 0.19, x, y - pitch * depth, z + depth * (z1 - z) + 0.19,
              fifth ? 'white' : 'mint', fifth ? 0.99 : 0.72);
          }
          if (r * span + take === solved[b]) {
            g.line(left[b], y1, z1 + 0.19, X(b, take), y1, z1 + 0.19, 'white', 0.86);
            g.line(X(b, take), y1, z1 + 0.19, X(b, take), y1, z1, 'ice', 0.85);
          }
        }
        if (take < len) g.line(X(b, take), y, z, X(b, len), y, z, 'mint', 0.45);
        for (let m = 0; m < len; m += d) {
          const end = Math.min(m + d, len), x = X(b, m), hot = m < take;
          if (!hot || m === 0) g.line(x, y, z + (hot ? 0.19 : 0), x, y1, z1 + (hot ? 0.19 : 0), 'mint', hot ? 0.53 : 0.22);
          const last = hot && end >= take && r * span + take === solved[b];
          g.point(X(b, last ? take : end), y1, z1 + (hot ? 0.19 : 0), hot ? 'white' : 'mint',
            hot ? 0.88 : 0.35, hot ? 3.6 : 2.2, last);
        }
        if (r === rows - 1) g.line(left[b], y1, z1, X(b, len), y1, z1, 'mint', 0.6);
      }
    }
    for (let i = 0; i < 20; i++) V[i] = Math.pow(i, d);
    const row0Last = V[19], row1First = V[1] - V[0];
    let constantRowOk = 1, zeroRowOk = 1;
    for (let r = 1; r <= d + 1; r++) for (let i = 0; i < 20 - r; i++) {
      V[i] = V[i + 1] - V[i];
      if (r === d && V[i] !== FACT[d]) constantRowOk = 0;
      if (r === d + 1 && V[i] !== 0) zeroRowOk = 0;
    }
    return {
      formula: 'Reported: Erdős 9/353 · OEIS 44/492',
      detail: 'Lean proofs counted · ' + span + ' per full row',
      value: d + ' per bundle',
      metrics: { d, perRow: span, erdosTotal: totals[0], erdosSolved: solved[0], erdosRows: rowsA,
        oeisTotal: totals[1], oeisProved: solved[1], oeisRows: rowsB, factorial: FACT[d], constantRowLength: 20 - d,
        constantRowOk, zeroRowOk, row0Last, row1First }
    };
  };
})); }

// 15 Sixty-Four Corners: the regular simplex e_i - 1/64 in R^64 mapped to a pleated crown of 64 tips.
{ P.registerPlate(makeStudy('borsuk_63', function init(g) {
  const NV = 64, TWO_PI = Math.PI * 2, RIN = 0.5, ZIN = -0.32 / 0.9;
  const TX = new Float64Array(NV), TY = new Float64Array(NV), TZ = new Float64Array(NV);
  for (let i = 0; i < NV; i++) {
    const a = TWO_PI * i / NV;
    TX[i] = Math.cos(a); TY[i] = Math.sin(a); TZ[i] = (i & 1) ? -0.25 : 0.25;
  }
  const V = new Float64Array(NV * NV);
  for (let i = 0; i < NV; i++) for (let c = 0; c < NV; c++) V[i * NV + c] = (c === i ? 1 : 0) - 1 / NV;
  let hubIndex = 0;
  const crown = (s, t, p) => {
    const j = Math.round(s * 2 * NV), tip = (j & 1) === 0, a = TWO_PI * j / (2 * NV);
    const ro = tip ? 1 : 0.94, zo = tip ? TZ[(j >> 1) % NV] : 0;
    const r = RIN + t * (ro - RIN), offset = (j - 2 * hubIndex + 2 * NV) % (2 * NV);
    p.x = r * Math.cos(a); p.y = r * Math.sin(a); p.z = ZIN + t * (zo - ZIN);
    p.alpha = offset <= 4 || offset === 2 * NV - 1 ? 0.09 : 0.87;
  };
  const PF = [1, 0.62, 0.25];
  return function update(x, u, act) {
    const h = (x | 0) % NV;
    hubIndex = h;
    g.mesh(2 * NV, 4, 'crown', 'floss', 0.4, crown, true, false);
    let sMin = 1e9, sMax = 0, mMin = 1e9, mMax = 0;
    for (let j = 0; j < NV; j++) {
      if (j === h) continue;
      let d2 = 0;
      for (let c = 0; c < NV; c++) { const dd = V[h * NV + c] - V[j * NV + c]; d2 += dd * dd; }
      const sd = Math.sqrt(d2), md = Math.hypot(TX[h] - TX[j], TY[h] - TY[j], TZ[h] - TZ[j]);
      if (sd < sMin) sMin = sd; if (sd > sMax) sMax = sd;
      if (md < mMin) mMin = md; if (md > mMax) mMax = md;
      // Even offsets share height; odd offsets cross tiers. Compare one shortest
      // mapped chord (two steps) with one longest (one step short of opposite).
      const step = (j - h + NV) % NV, extreme = step === 2 || step === NV / 2 - 1;
      g.line(TX[h], TY[h], TZ[h], TX[j], TY[j], TZ[j], extreme ? 'white' : 'floss', extreme ? 0.96 : 0.19);
      if (extreme) {
        // Equal-length hatches refer to the source simplex, not the crown.
        const x = (TX[h] + TX[j]) / 2, y = (TY[h] + TY[j]) / 2, z = (TZ[h] + TZ[j]) / 2;
        const vx = TX[j] - TX[h], vy = TY[j] - TY[h], f = 0.072 / Math.hypot(vx, vy);
        g.line(x - f * vy, y + f * vx, z, x + f * vy, y - f * vx, z, 'white', 0.96);
      }
    }
    const bx0 = RIN * TX[h], by0 = RIN * TY[h];
    g.line(bx0, by0, ZIN, TX[h], TY[h], TZ[h], 'white', 0.86);
    for (let j = 0; j < NV; j++) {
      const hub = j === h, bx = RIN * TX[j], by = RIN * TY[j];
      for (let m = 0; m < 3; m++) {
        const f = PF[m], tg = hub || m === 0;
        g.point(bx + f * (TX[j] - bx), by + f * (TY[j] - by), ZIN + f * (TZ[j] - ZIN), hub ? 'white' : 'floss',
          hub ? 0.95 : (m === 0 ? 0.7 : 0.38), hub ? 4.6 : (m === 0 ? 3 : 2), tg);
      }
    }
    return {
      formula: '|e_i \u2212 e_j| = \u221a2, i \u2260 j',
      detail: 'hub ' + (x | 0) + ': source √2; map ' + mMin.toFixed(5) + '–' + mMax.toFixed(5),
      value: '63 \u00d7 \u221a2',
      metrics: { hub: x | 0, partners: NV - 1, sourceMin: sMin, sourceMax: sMax, mapMin: mMin, mapMax: mMax, pairs: NV * (NV - 1) / 2, circumradius: Math.sqrt(1 - 1 / NV) }
    };
  };
})); }
