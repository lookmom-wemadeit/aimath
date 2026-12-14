// v2 sep_oct batch: flt_lean4, kothe_disproof, phi_mixing_clt, n_conjecture4, eternal_domination, dittert,
// subquad_3sum_apsp, openai_matmul_oct, local_smoothing, eth_disproof, yang_mills.
// Joined inside the shell IIFE after makeStudy; every plate keeps its tables and scratch in init(g).

// 31 Fermat in Lean: finite sections x^n + y^n = 5^n for n = 2..7 stacked in depth; exact integer lattice test below 5.
{ P.registerPlate(makeStudy('flt_lean4', function init(g) {
  const NMIN = 2, NMAX = 7, NP = NMAX - NMIN + 1, SEG = 64, SITES = 32, SC = 1.7, ZS = 0.24, HALF = Math.PI / 2;
  // angle warp with zero slope at both ends: samples gather where x^(2/n) or y^(2/n) turns steeply onto an axis
  const wp = (f) => f - Math.sin(TAU * f) / TAU;
  const zOf = (n) => (n - 4.5) * ZS;
  const cx = (c) => (c - 0.5) * SC;
  // profile polylines (SEG+1 points per exponent) and crystal sites, built once
  const PX = new Float64Array(NP * (SEG + 1)), PY = new Float64Array(NP * (SEG + 1));
  const SX = new Float64Array(NP * SITES), SY = new Float64Array(NP * SITES);
  for (let q = 0; q < NP; q++) {
    const e = 2 / (NMIN + q);
    for (let i = 0; i <= SEG; i++) {
      const th = HALF * wp(i / SEG);
      PX[q * (SEG + 1) + i] = Math.pow(Math.abs(Math.cos(th)), e);
      PY[q * (SEG + 1) + i] = Math.pow(Math.abs(Math.sin(th)), e);
    }
    for (let j = 0; j < SITES; j++) {
      const th = HALF * (j + 0.5) / SITES;
      SX[q * SITES + j] = Math.pow(Math.abs(Math.cos(th)), e);
      SY[q * SITES + j] = Math.pow(Math.abs(Math.sin(th)), e);
    }
  }
  const ipow = (b, e) => { let r = 1; for (let i = 0; i < e; i++) r *= b; return r; };
  let nTop = 3;
  const sheet = (s, t, p) => {
    const th = HALF * wp(s), nn = NMIN + (NMAX - NMIN) * t, e = 2 / nn;
    p.x = cx(Math.pow(Math.abs(Math.cos(th)), e));
    p.y = cx(Math.pow(Math.abs(Math.sin(th)), e));
    p.z = zOf(nn);
    p.alpha = nn <= nTop + 1e-9 ? 1 : 0.3;
  };
  return function update(x, u, act) {
    const n = x | 0;
    nTop = n;
    g.mesh(64, 20, 'sail', 'pink', 0.46, sheet, false, false);
    // sections: the chosen exponent bright, the rest lit by act
    for (let q = 0; q < NP; q++) {
      const nn = NMIN + q;
      const lit = act === 1 ? nn === 2 : nn <= n;
      const sel = nn === n;
      const col = sel ? 'white' : lit ? 'pink' : 'ice';
      const al = sel ? 0.95 : lit ? 0.5 : 0.18;
      const z = zOf(nn), o = q * (SEG + 1);
      for (let i = 0; i < SEG; i++)
        g.line(cx(PX[o + i]), cx(PY[o + i]), z, cx(PX[o + i + 1]), cx(PY[o + i + 1]), z, col, al);
    }
    // lattice pins (a,b), 1..4: exact integer test a^n + b^n = 5^n
    const z0 = zOf(NMIN), z1 = zOf(NMAX), zn = zOf(n), full = ipow(5, n);
    let hits = 0, bestGap = Infinity, bestA = 0, bestB = 0, bestS = 0;
    // the two axis-end generators of the stacked sheet
    g.line(cx(1), cx(0), z0, cx(1), cx(0), z1, 'pink', 0.3);
    g.line(cx(0), cx(1), z0, cx(0), cx(1), z1, 'pink', 0.3);
    const pinAl = act === 3 ? 0.5 : 0.14;
    for (let a = 1; a <= 4; a++) for (let b = 1; b <= 4; b++) {
      const s = ipow(a, n) + ipow(b, n), gap = Math.abs(s - full);
      if (gap < bestGap) { bestGap = gap; bestA = a; bestB = b; bestS = s; }
      const hit = s === full;
      if (hit) hits++;
      const X = cx(a / 5), Y = cx(b / 5);
      g.line(X, Y, z0, X, Y, z1, hit ? 'white' : 'sky', hit ? 0.7 : pinAl);
      if (hit) {
        const r = 0.07;
        g.line(X - r, Y, zn, X, Y + r, zn, 'white', 0.9); g.line(X, Y + r, zn, X + r, Y, zn, 'white', 0.9);
        g.line(X + r, Y, zn, X, Y - r, zn, 'white', 0.9); g.line(X, Y - r, zn, X - r, Y, zn, 'white', 0.9);
      }
    }
    for (let q = 0; q < NP; q++) {
      const z = zOf(NMIN + q), sel = NMIN + q === n;
      for (let j = 0; j < SITES; j++)
        g.point(cx(SX[q * SITES + j]), cx(SY[q * SITES + j]), z, sel ? 'white' : 'pink', sel ? 0.85 : 0.4, sel ? 2.6 : 1.9);
    }
    for (let a = 1; a <= 4; a++) for (let b = 1; b <= 4; b++) {
      const hit = ipow(a, n) + ipow(b, n) === full;
      g.point(cx(a / 5), cx(b / 5), zn, hit ? 'white' : 'sky', hit ? 0.95 : 0.5, hit ? 5 : 3, hit);
    }
    return {
      formula: bestA + '^' + n + '+' + bestB + '^' + n + '=' + bestS + ' vs ' + full,
      detail: hits + ' exact hit(s) below 5; gap ' + bestGap,
      value: hits ? hits + ' hits' : 'no hit',
      metrics: { n, hits, fifthPower: full, nearestGap: bestGap, nearestA: bestA, nearestB: bestB, nearestSum: bestS }
    };
  };
})); }

// 32 The Non-Nil Sum: 2x2 matrix units E12, E21 square to zero; their sum S swaps ports and S^2 = I.
{ P.registerPlate(makeStudy('kothe_disproof', function init(g) {
  const PXX = 0.8, AMP = 0.45, ST = 0.12, ARC = 40, STN = 80, BZ = -0.95, EC = 16;
  const mul = (a, b) => [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3]];
  const E12 = [0, 1, 0, 0], E21 = [0, 0, 1, 0];
  const SW = [0, 1, 1, 0];
  const sq12 = mul(E12, E12), sq21 = mul(E21, E21), sw2 = mul(SW, SW);
  const nilNorm = Math.abs(sq12[0]) + Math.abs(sq12[1]) + Math.abs(sq12[2]) + Math.abs(sq12[3]) +
    Math.abs(sq21[0]) + Math.abs(sq21[1]) + Math.abs(sq21[2]) + Math.abs(sq21[3]);
  const isId = sw2[0] === 1 && sw2[1] === 0 && sw2[2] === 0 && sw2[3] === 1 ? 1 : 0;
  // elbow arc tables: dir +1 (E12: port 2 to port 1, above), -1 (E21: port 1 to port 2, below)
  const ax = new Float64Array(STN), ay = new Float64Array(STN);
  for (let i = 0; i < STN; i++) { const f = (i + 0.5) / STN; ax[i] = f; ay[i] = AMP * Math.sin(Math.PI * f); }
  let kk = 4;
  const ribbon = (s, t, p) => {
    const idx = s * kk;
    let j = Math.floor(idx);
    if (j > kk - 1) j = kk - 1;
    const ss = idx - j, odd = j & 1;
    p.x = (odd ? PXX : -PXX) * (1 - 2 * ss);
    p.y = (odd ? 1 : -1) * AMP * Math.sin(Math.PI * ss);
    p.z = (idx - kk / 2) * ST + (t - 0.5) * 0.12;
  };
  return function update(x, u, act) {
    const k = x | 0;
    kk = k;
    let Pk = [1, 0, 0, 1];
    for (let i = 0; i < k; i++) Pk = mul(SW, Pk);
    const port = Pk[2] === 1 ? 2 : 1;
    const tr = Pk[0] + Pk[3];
    // EC columns per elbow, so every turn of the zigzag lands on a mesh vertex
    g.mesh(EC * k, 3, 'sail', 'mint', act === 1 ? 0.2 : 0.44, ribbon, false, false);
    // front ribbon rails and port posts
    const half = k / 2;
    g.line(-PXX, -0.62, -half * ST, -PXX, 0.62, -half * ST, 'white', 0.35);
    g.line(PXX, -0.62, -half * ST, PXX, 0.62, -half * ST, 'white', 0.35);
    g.line(-PXX, -0.62, half * ST, -PXX, 0.62, half * ST, 'white', 0.35);
    g.line(PXX, -0.62, half * ST, PXX, 0.62, half * ST, 'white', 0.35);
    // dead-end copies at the back: E12 above (2 -> 1), E21 below (1 -> 2), a cross at the arrival port
    const deadA = act === 1 ? 0.8 : 0.4;
    for (let c = 0; c < 2; c++) {
      const dir = c === 0 ? 1 : -1, xs = c === 0 ? PXX : -PXX, xe = -xs;
      for (let i = 0; i < ARC; i++) {
        const f0 = i / ARC, f1 = (i + 1) / ARC;
        g.line(xs + (xe - xs) * f0, dir * AMP * Math.sin(Math.PI * f0), BZ,
          xs + (xe - xs) * f1, dir * AMP * Math.sin(Math.PI * f1), BZ, 'mint', deadA);
      }
      const r = 0.07;
      g.line(xe - r, -r, BZ, xe + r, r, BZ, 'white', deadA + 0.2);
      g.line(xe - r, r, BZ, xe + r, -r, BZ, 'white', deadA + 0.2);
    }
    // spine of the alternating path
    g.line(-PXX, 0, -half * ST, PXX, 0, -half * ST, 'ice', 0.2);
    // stations on the two elbows (80 each); the elbow just used lights the end nearest the active port
    const usedDir = k % 2 === 1 ? -1 : 1; // odd k last step was 1->2 (E21, below); even k: E12 above
    for (let c = 0; c < 2; c++) {
      const dir = c === 0 ? 1 : -1, xs = c === 0 ? PXX : -PXX, xe = -xs;
      const used = dir === usedDir;
      for (let i = 0; i < STN; i++) {
        const near = i >= STN - 20;
        g.point(xs + (xe - xs) * ax[i], dir * ay[i], BZ, used && near ? 'white' : 'mint',
          used && near ? 0.95 : 0.42, used && near ? 3.6 : 2.0, used && near);
      }
    }
    for (let j = 0; j <= k; j++) {
      const px = (j & 1) ? PXX : -PXX;
      g.point(px, 0, (j - half) * ST, j === k ? 'pink' : 'white', j === k ? 0.95 : 0.6, j === k ? 5 : 3);
    }
    const word = k % 2 === 0 ? 'S^k = I; E12^2 = E21^2 = 0' : 'S^k = S, a swap; squares are 0';
    return {
      formula: 'S^' + k + ' e1 = ' + (port === 1 ? 'e1' : 'e2'),
      detail: word,
      value: 'port ' + port,
      metrics: { k, port, traceSk: tr, nilNorm, swapSquaredIsIdentity: isId, entry00: Pk[0], entry01: Pk[1] }
    };
  };
})); }

// 33 Dependent Steps: exact law of the sum of 16 signs from a symmetric two-state chain with persistence p.
{ P.registerPlate(makeStudy('phi_mixing_clt', function init(g) {
  const N = 16, M = N + 1, HS = 2.0, YB = -0.5, SITES = 12, ZH = 0.17;
  let fp = new Float64Array(M), fm = new Float64Array(M), gp = new Float64Array(M), gm = new Float64Array(M);
  const h = new Float64Array(M), bin = new Float64Array(M);
  {
    let c = 1;
    for (let m = 0; m <= N; m++) { bin[m] = c / 65536; c = c * (N - m) / (m + 1); }
  }
  const bx = new Float64Array(M);
  for (let m = 0; m < M; m++) bx[m] = -0.9 + 1.8 * m / N;
  const ridge = (s, t, p) => {
    const idx = s * N;
    let i0 = Math.floor(idx);
    if (i0 > N - 1) i0 = N - 1;
    const f = idx - i0;
    p.x = -0.9 + 1.8 * s;
    p.y = YB + HS * (h[i0] * (1 - f) + h[i0 + 1] * f);
    p.z = (t - 0.5) * 2 * ZH;
  };
  const wall = (s, t, p) => {
    const idx = s * N;
    let i0 = Math.floor(idx);
    if (i0 > N - 1) i0 = N - 1;
    const f = idx - i0;
    p.x = -0.9 + 1.8 * s;
    p.y = YB + HS * (h[i0] * (1 - f) + h[i0 + 1] * f) * t;
    p.z = ZH;
  };
  return function update(x, u, act) {
    const pr = x, qr = 1 - pr;
    fp.fill(0); fm.fill(0);
    fp[1] = 0.5; fm[0] = 0.5;
    for (let step = 2; step <= N; step++) {
      for (let m = 0; m <= step; m++) {
        gp[m] = m > 0 ? fp[m - 1] * pr + fm[m - 1] * qr : 0;
        gm[m] = fm[m] * pr + fp[m] * qr;
      }
      for (let m = step + 1; m < M; m++) { gp[m] = 0; gm[m] = 0; }
      let t0 = fp; fp = gp; gp = t0;
      t0 = fm; fm = gm; gm = t0;
    }
    let mass = 0, varS = 0, hmax = 0;
    for (let m = 0; m < M; m++) {
      h[m] = fp[m] + fm[m];
      mass += h[m];
      const S = 2 * m - N;
      varS += h[m] * S * S;
      if (h[m] > hmax) hmax = h[m];
    }
    const rho = 2 * pr - 1;
    let theo = N, rk = 1;
    for (let k = 1; k < N; k++) { rk *= rho; theo += 2 * (N - k) * rk; }
    g.mesh(64, 4, 'sail', 'sky', act === 1 ? 0.2 : 0.4, ridge, false, false);
    g.mesh(64, 6, 'glass', 'ice', 0.2, wall, false, false);
    const baseA = act === 1 ? 0.18 : 0.3;
    for (let m = 0; m < M; m++) {
      const top = YB + HS * h[m];
      g.line(bx[m], YB, -ZH, bx[m], top, -ZH, 'sky', baseA);
      g.line(bx[m], YB, ZH, bx[m], top, ZH, 'sky', baseA);
      g.line(bx[m], top, -ZH, bx[m], top, ZH, 'sky', baseA + 0.1);
    }
    g.line(-0.95, YB, ZH, 0.95, YB, ZH, 'white', 0.35);
    // independent outline (p = 1/2) at the same scale
    const oa = act === 1 ? 0.9 : 0.5;
    for (let m = 0; m < N; m++)
      g.line(bx[m], YB + HS * bin[m], ZH + 0.02, bx[m + 1], YB + HS * bin[m + 1], ZH + 0.02, 'white', oa);
    for (let m = 0; m < M; m++) {
      const top = YB + HS * h[m], tie = h[m] >= hmax * (1 - 1e-9);
      for (let j = 0; j < SITES; j++)
        g.point(bx[m], top, -ZH + 2 * ZH * (j + 0.5) / SITES, tie ? 'white' : 'sky', tie ? (act === 3 ? 1 : 0.85) : 0.45, tie ? 3.6 : 2.1, tie);
    }
    const sd = Math.sqrt(varS), edge = 0.5 * Math.pow(pr, N - 1);
    return {
      formula: 'P(S=16) = p^15/2 = ' + edge.toFixed(4),
      detail: 'sd ' + sd.toFixed(2) + ' here vs 4.00 if independent',
      value: 'sd ' + sd.toFixed(2),
      metrics: { p: pr, sd, variance: varS, theoryVariance: theo, edgeP16: edge, dpEdgeP16: h[M - 1], mass, peak: hmax }
    };
  };
})); }

// 34 Four Terms to Zero: 1 + 2 + k - (k+3) = 0 on a balance; the radical of 2k(k+3) collapses repeated primes.
{ P.registerPlate(makeStudy('n_conjecture4', function init(g) {
  const SLOTS = 6, GR = 40, Y0 = 0.8, LEN = 1.6, XL = -0.4, XA = 0.25, XB = 0.45, RAILY = Y0 - LEN - 0.25;
  const primes = new Int32Array(8), exps = new Int32Array(8);
  const slotX = new Float64Array(SLOTS);
  for (let i = 0; i < SLOTS; i++) slotX[i] = -0.65 + 1.3 * (i + 0.5) / SLOTS;
  let kU = 9, D = 0.15;
  const sm = (a) => { const c = a < 0 ? 0 : a > 1 ? 1 : a; return c * c * (3 - 2 * c); };
  const xPoly = (uu) => XA + (XB - XA) * (sm((uu - 1 + D) / (2 * D)) - sm((uu - 3 + D) / (2 * D)));
  // mesh columns per stretch of the unit axis: flat runs, then the two smooth steps at 1 and 3 (2D wide)
  const SNS = [3, 14, 4, 14, 6], SNC = 41;
  const silk = (s, t, p) => {
    const L = kU + 3, b = [0, 1 - D, 1 + D, 3 - D, 3 + D, L];
    let c = s * SNC, seg = 0;
    while (seg < 4 && c > SNS[seg]) { c -= SNS[seg]; seg++; }
    const uu = b[seg] + (b[seg + 1] - b[seg]) * (c / SNS[seg] > 1 ? 1 : c / SNS[seg]);
    p.x = XL + (xPoly(uu) - XL) * t;
    p.y = Y0 - LEN * uu / L;
    p.z = 0.16 * Math.sin(Math.PI * t);
  };
  return function update(x, u, act) {
    const k = x | 0, L = k + 3, sc = LEN / L;
    kU = k; D = 0.12;
    const prod = 2 * k * L;
    let m = prod, np = 0, rad = 1;
    for (let p = 2; p * p <= m; p++) {
      if (m % p === 0) {
        let e = 0;
        while (m % p === 0) { m = (m / p) | 0; e++; }
        primes[np] = p; exps[np] = e; np++; rad *= p;
      }
    }
    if (m > 1) { primes[np] = m; exps[np] = 1; np++; rad *= m; }
    g.mesh(SNC, 8, 'sail', 'floss', act === 1 ? 0.4 : 0.22, silk, false, false);
    const yAt = (uu) => Y0 - sc * uu;
    // pin beam, long arm and bottom rail (the two ends meet at the same level)
    g.line(XL, Y0, 0, XA, Y0, 0, 'white', 0.7);
    g.line(XL, Y0, 0, XL, yAt(L), 0, 'floss', 0.85);
    g.line(XL, yAt(L), 0, XA, yAt(L), 0, 'white', 0.7);
    // three short arms folded at the cumulative stops 1 and 3
    g.line(XA, yAt(0), 0, XA, yAt(1), 0, 'floss', 0.85);
    g.line(XA, yAt(1), 0, XB, yAt(1), 0, 'white', 0.5);
    g.line(XB, yAt(1), 0, XB, yAt(3), 0, 'floss', 0.85);
    g.line(XB, yAt(3), 0, XA, yAt(3), 0, 'white', 0.5);
    g.line(XA, yAt(3), 0, XA, yAt(L), 0, 'floss', 0.85);
    g.line(XL - 0.05, yAt(1), 0, XL + 0.05, yAt(1), 0, 'white', 0.8);
    g.line(XL - 0.05, yAt(3), 0, XL + 0.05, yAt(3), 0, 'white', 0.8);
    // prime rail: one notch per distinct prime; repeats stack as posts until the third act merges them
    g.line(-0.8, RAILY, 0, 0.8, RAILY, 0, 'white', 0.4);
    for (let i = 0; i < np; i++) {
      const e = act === 3 ? 1 : exps[i], sx = slotX[i];
      if (act >= 2) for (let r = 0; r < e && r < 8; r++) {
        const yy = RAILY + 0.045 * (r + 1);
        g.line(sx - 0.05, yy, 0, sx + 0.05, yy, 0, act === 3 ? 'pink' : 'floss', 0.7);
      }
      g.line(sx, RAILY, 0, sx, RAILY - 0.07, 0, 'white', 0.8);
    }
    // grains: arm 1 (u 0..1), arm 2 (1..3), arm 3 (3..L), long arm (0..L)
    const segLo = [0, 1, 3, 0], segHi = [1, 3, L, L], segX = [XA, XB, XA, XL];
    for (let a = 0; a < 4; a++) {
      for (let j = 0; j < GR; j++) {
        const uu = segLo[a] + (segHi[a] - segLo[a]) * (j + 0.5) / GR;
        g.point(segX[a], yAt(uu), 0, a === 3 ? 'white' : 'floss', a === 3 ? 0.55 : 0.6, 2.2);
      }
    }
    for (let i = 0; i < SLOTS; i++) {
      const used = i < np;
      g.point(slotX[i], RAILY, 0, used ? 'white' : 'ice', used ? 0.95 : 0.12, used ? 4.6 : 1.8, used);
    }
    let fact = '';
    for (let i = 0; i < np; i++) fact += (i ? '*' : '') + primes[i] + (exps[i] > 1 ? '^' + exps[i] : '');
    return {
      formula: '1+2+' + k + '-' + L + '=0',
      detail: prod + '=' + fact + ' -> rad ' + rad,
      value: 'rad ' + rad,
      metrics: { k, longArm: L, sum: 1 + 2 + k - L, product: prod, radical: rad, distinctPrimes: np, ratio: L / rad }
    };
  };
})); }

// 35 Mobile Guards: one guard per pair of C6 sites toggles on each request; closed neighbourhoods always cover all six.
{ P.registerPlate(makeStudy('eternal_domination', function init(g) {
  const R = 0.75, RIM = 24, RR = 0.1, REQ = [1, 3, 5, 0, 2, 4], HOOD = ['sky', 'ice', 'foam'];
  const sx = new Float64Array(6), sz = new Float64Array(6);
  for (let v = 0; v < 6; v++) { sx[v] = R * Math.cos(v * Math.PI / 3); sz[v] = R * Math.sin(v * Math.PI / 3); }
  const rimC = new Float64Array(RIM), rimS = new Float64Array(RIM);
  for (let i = 0; i < RIM; i++) { rimC[i] = Math.cos(TAU * i / RIM); rimS[i] = Math.sin(TAU * i / RIM); }
  const guard = new Int32Array(3), cov = new Uint8Array(6), occ = new Uint8Array(6), tgt = new Uint8Array(6);
  let curV = 0;
  const hood = (s, t, p) => {
    const th = curV * Math.PI / 3 + (s - 0.5) * 2 * Math.PI / 3, r = R + (t - 0.5) * 0.22, c = 2 * t - 1;
    p.x = r * Math.cos(th);
    p.z = r * Math.sin(th);
    p.y = 0.1 + 0.34 * Math.sin(Math.PI * s) * (1 - 0.5 * c * c);
  };
  return function update(x, u, act) {
    const k = x | 0;
    guard[0] = 0; guard[1] = 2; guard[2] = 4;
    let from = -1, to = -1, req = -1;
    for (let i = 0; i < k; i++) {
      req = REQ[i];
      const j = req >> 1;
      from = guard[j]; to = req; guard[j] = req;
    }
    cov.fill(0); occ.fill(0); tgt.fill(0);
    for (let j = 0; j < 3; j++) {
      const v = guard[j];
      occ[v] = 1; cov[v] = 1; cov[(v + 1) % 6] = 1; cov[(v + 5) % 6] = 1;
    }
    let covered = 0, mask = 0;
    for (let v = 0; v < 6; v++) { covered += cov[v]; mask |= occ[v] << v; }
    if (k > 0) { tgt[to] = 1; tgt[(to + 1) % 6] = 1; tgt[(to + 5) % 6] = 1; }
    else for (let v = 0; v < 6; v++) tgt[v] = occ[v];
    const hoodA = act === 3 ? 0.46 : 0.22;
    for (let j = 0; j < 3; j++) { curV = guard[j]; g.mesh(24, 6, 'sail', HOOD[j], hoodA, hood, false, false); }
    // graph edges, permanent pairing, request edge
    for (let v = 0; v < 6; v++) {
      const w = (v + 1) % 6, paired = (v & 1) === 0;
      g.line(sx[v], 0, sz[v], sx[w], 0, sz[w], paired ? 'white' : 'sky', paired ? 0.75 : 0.35);
    }
    if (k > 0) {
      g.line(sx[from], 0.03, sz[from], sx[to], 0.03, sz[to], 'pink', act === 2 ? 1 : 0.7);
      g.line(sx[to], 0, sz[to], sx[to], 0.75, sz[to], 'pink', 0.4);
    }
    for (let j = 0; j < 3; j++) {
      const v = guard[j];
      g.line(sx[v], 0, sz[v], sx[v], 0.5, sz[v], 'white', 0.7);
    }
    if (act === 1) for (let j = 0; j < 3; j++) {
      const v = 2 * j;
      g.line(sx[v], 0, sz[v], sx[v], 0.28, sz[v], 'ice', 0.55);
    }
    for (let v = 0; v < 6; v++) {
      const o = occ[v] === 1;
      for (let i = 0; i < RIM; i++)
        g.point(sx[v] + RR * rimC[i], 0, sz[v] + RR * rimS[i], o ? 'white' : 'sky', o ? 0.9 : 0.42, o ? 3.4 : 2.2, tgt[v] === 1);
    }
    const gs = [guard[0], guard[1], guard[2]].sort((a, b) => a - b);
    const set = '{' + gs.join(',') + '}';
    const atStart = (mask === 0b010101) ? 1 : 0;
    return {
      formula: k ? 'req ' + req + ': ' + from + '->' + to + ' | ' + set : 'start ' + set + ', no request',
      detail: 'covered ' + covered + '/6 by closed neighbourhoods',
      value: 'covered ' + covered + '/6',
      metrics: { k, covered, guardMask: mask, request: k ? req : -1, from, to, atStart, guards: gs[0] * 100 + gs[1] * 10 + gs[2] }
    };
  };
})); }

// 36 The Dittert Peak: rows' product + columns' product - permanent = 3/2 - x^2 - y^2 on a 2x2 slice.
{ P.registerPlate(makeStudy('dittert', function init(g) {
  const G = 17, SC = 1.8, YBASE = -0.75;
  const yMap = (F) => (F - 1.25) * 1.8;
  const yGhost = (v) => -0.2 + (v - 0.5) * 0.9;
  const phi = (a, b) => 1 + (1 - (a + b) * (a + b)) - (0.5 - 2 * a * b);
  const main = (s, t, p) => { const a = s - 0.5, b = t - 0.5; p.x = SC * a; p.z = SC * b; p.y = yMap(phi(a, b)); };
  const colG = (s, t, p) => { const a = s - 0.5, b = t - 0.5; p.x = SC * a; p.z = SC * b; p.y = yGhost(1 - (a + b) * (a + b)); };
  const perG = (s, t, p) => { const a = s - 0.5, b = t - 0.5; p.x = SC * a; p.z = SC * b; p.y = yGhost(0.5 - 2 * a * b); };
  return function update(x, u, act) {
    const t = x;
    g.mesh(24, 24, 'sail', 'mint', 0.42, main, false, false);
    // rim of the slice: the four parabolic edges of the surface
    for (let i = 0; i < 32; i++) {
      const e0 = -0.5 + i / 32, e1 = -0.5 + (i + 1) / 32;
      for (let sgn = -1; sgn <= 1; sgn += 2) {
        g.line(SC * sgn * 0.5, yMap(phi(sgn * 0.5, e0)), SC * e0, SC * sgn * 0.5, yMap(phi(sgn * 0.5, e1)), SC * e1, 'mint', 0.22);
        g.line(SC * e0, yMap(phi(e0, sgn * 0.5)), SC * sgn * 0.5, SC * e1, yMap(phi(e1, sgn * 0.5)), SC * sgn * 0.5, 'mint', 0.22);
      }
    }
    if (act === 1) g.mesh(18, 18, 'glass', 'ice', 0.2, colG, false, false);
    if (act === 2) g.mesh(18, 18, 'glass', 'floss', 0.2, perG, false, false);
    // vertical cutting plane x = t, section curve, summit drop to the two sliders
    const X = SC * t, zc = 0.5 * SC;
    g.line(X, -0.55, -zc, X, 0.55, -zc, 'white', 0.35); g.line(X, -0.55, zc, X, 0.55, zc, 'white', 0.35);
    g.line(X, -0.55, -zc, X, -0.55, zc, 'white', 0.35); g.line(X, 0.55, -zc, X, 0.55, zc, 'white', 0.35);
    const SEG = 32;
    let py = yMap(phi(t, -0.5)), pz = -0.5 * SC;
    for (let i = 1; i <= SEG; i++) {
      const b = -0.5 + i / SEG, ny = yMap(phi(t, b)), nz = b * SC;
      g.line(X, py + 0.012, pz, X, ny + 0.012, nz, 'white', act === 3 ? 1 : 0.8);
      py = ny; pz = nz;
    }
    const top = yMap(phi(t, 0));
    g.line(-0.9, YBASE, 1.1, 0.9, YBASE, 1.1, 'sky', 0.5);
    g.line(-1.1, YBASE, -0.9, -1.1, YBASE, 0.9, 'sky', 0.5);
    g.line(X, top, 0, X, YBASE, 0, 'pink', act === 3 ? 0.9 : 0.55);
    g.line(X, YBASE, 0, X, YBASE, 1.1, 'pink', act === 3 ? 0.9 : 0.55);
    g.line(X, YBASE, 0, -1.1, YBASE, 0, 'pink', act === 3 ? 0.9 : 0.55);
    g.point(X, YBASE, 1.1, 'white', 0.95, 4);
    g.point(-1.1, YBASE, 0, 'white', 0.95, 4);
    for (let i = 0; i < G; i++) {
      const a = -0.5 + i / (G - 1);
      for (let j = 0; j < G; j++) {
        const b = -0.5 + j / (G - 1), centre = i === 8 && j === 8;
        g.point(SC * a, yMap(phi(a, b)), SC * b, centre ? 'white' : 'mint', centre ? 0.95 : 0.5, centre ? 4.4 : 2.2, centre);
      }
    }
    for (let j = 0; j < G; j++) {
      const b = -0.5 + j / (G - 1);
      g.point(X, yMap(phi(t, b)) + 0.012, SC * b, 'white', 0.7, 2.4);
    }
    g.point(X, top + 0.012, 0, 'pink', 1, 5.4, true);
    const F = phi(t, 0), colP = 1 - t * t;
    return {
      formula: 'Phi(t,0) = 1 + (1-t^2) - 1/2 = ' + F.toFixed(3),
      detail: 'rows 1, cols ' + colP.toFixed(3) + ', perm 0.500',
      value: 'peak ' + F.toFixed(3),
      metrics: { t, sectionMax: F, centre: phi(0, 0), gapToCentre: phi(0, 0) - F, columnProduct: colP, permanent: 0.5, rowProduct: 1 }
    };
  };
})); }

// 37 Thin Products: C = AB with a 3-wide middle; every shared middle index k closes one triangle on the edge i -> i.
{ P.registerPlate(makeStudy('subquad_3sum_apsp', function init(g) {
  const NI = 8, NK = 3, BEV = 8, BR = 0.05;
  const A = new Uint8Array(NI * NK), B = new Uint8Array(NK * NI), diag = new Uint8Array(NI), mask = new Uint8Array(NI);
  let nnzA = 0, nnzB = 0, total = 0;
  for (let i = 0; i < NI; i++) for (let k = 0; k < NK; k++) { A[i * NK + k] = (i + k) % 3 !== 0 ? 1 : 0; nnzA += A[i * NK + k]; }
  for (let k = 0; k < NK; k++) for (let j = 0; j < NI; j++) { B[k * NI + j] = ((2 * j + k) % 4) < 2 ? 1 : 0; nnzB += B[k * NI + j]; }
  for (let i = 0; i < NI; i++) for (let k = 0; k < NK; k++)
    if (A[i * NK + k] && B[k * NI + i]) { diag[i]++; mask[i] |= 1 << k; total++; }
  const ly = new Float64Array(NI), my = new Float64Array(NK), bc = new Float64Array(BEV), bs = new Float64Array(BEV);
  for (let i = 0; i < NI; i++) ly[i] = 0.85 - 1.7 * i / (NI - 1);
  for (let k = 0; k < NK; k++) my[k] = 0.42 * (1 - k);
  for (let b = 0; b < BEV; b++) { bc[b] = Math.cos(TAU * b / BEV); bs[b] = Math.sin(TAU * b / BEV); }
  const LX = -0.95, RX = 0.95, LZ = -0.25, RZ = 0.25;
  let lyS = 0, ryS = 0, mk = 0;
  const shuttle = (s, t, p) => {
    const y = -0.65 + 1.3 * t, a = TAU * s;
    let bump = 0;
    for (let k = 0; k < NK; k++) { const d = (y - my[k]) / 0.11; bump += Math.exp(-d * d); }
    const r = 0.07 + 0.08 * bump;
    p.x = r * Math.cos(a); p.y = y; p.z = r * Math.sin(a);
  };
  const tri = (s, t, p) => {
    const bx = LX + t * (RX - LX), by = lyS + t * (ryS - lyS), bz = LZ + t * (RZ - LZ);
    p.x = bx * (1 - s); p.y = by * (1 - s) + my[mk] * s; p.z = bz * (1 - s);
  };
  return function update(x, u, act) {
    const i = x | 0, c = diag[i];
    lyS = ly[i]; ryS = ly[i];
    g.mesh(36, 48, 'tube', 'pink', 0.3, shuttle, true, false);
    if (act === 3) for (let k = 0; k < NK; k++) if (mask[i] & (1 << k)) { mk = k; g.mesh(8, 8, 'sail', 'ice', 0.42, tri, false, false); }
    // every edge of A and B, faint; the chosen row and column lit
    const base = act === 1 ? 0.2 : 0.1;
    for (let r = 0; r < NI; r++) for (let k = 0; k < NK; k++) if (A[r * NK + k]) {
      const lit = r === i && act >= 2;
      g.line(LX, ly[r], LZ, 0, my[k], 0, lit ? 'white' : 'pink', lit ? 0.85 : base);
    }
    for (let k = 0; k < NK; k++) for (let j = 0; j < NI; j++) if (B[k * NI + j]) {
      const lit = j === i && act >= 2;
      g.line(0, my[k], 0, RX, ly[j], RZ, lit ? 'white' : 'pink', lit ? 0.85 : base);
    }
    for (let r = 0; r < NI; r++) g.line(LX, ly[r], LZ, RX, ly[r], RZ, 'sky', r === i && act === 3 ? 0.9 : 0.12);
    for (let r = 0; r < NI; r++) {
      const sel = r === i;
      for (let b = 0; b < BEV; b++) g.point(LX + BR * bc[b], ly[r] + BR * bs[b], LZ, sel ? 'white' : 'pink', sel ? 0.9 : 0.5, sel ? 3.2 : 2.1);
    }
    for (let k = 0; k < NK; k++) {
      const m = (mask[i] >> k) & 1;
      for (let b = 0; b < BEV; b++) g.point(BR * bc[b], my[k] + BR * bs[b], 0, m ? 'white' : 'ice', m ? 0.95 : 0.45, m ? 4.4 : 2.8, m === 1 && b === 0);
    }
    for (let r = 0; r < NI; r++) {
      const sel = r === i;
      for (let b = 0; b < BEV; b++) g.point(RX + BR * bc[b], ly[r] + BR * bs[b], RZ, sel ? 'white' : 'pink', sel ? 0.9 : 0.5, sel ? 3.2 : 2.1);
    }
    let ks = '';
    for (let k = 0; k < NK; k++) if (mask[i] & (1 << k)) ks += (ks ? ',' : '') + k;
    return {
      formula: 'C[' + i + '][' + i + '] = sum A[' + i + '][k]*B[k][' + i + '] = ' + c,
      detail: c ? 'closing k=' + ks + '; diagonal sum ' + total : 'no closing k; diagonal sum ' + total,
      value: c + ' closed',
      metrics: { i, closed: c, diagonalTotal: total, nnzA, nnzB, closeMask: mask[i] }
    };
  };
})); }

// 38 October Upper Bound: log-log roof y = alpha x between the output-size line y = 2x and the cubic y = 3x.
{ P.registerPlate(makeStudy('openai_matmul_oct', function init(g) {
  const XM = 12, YM = 36, BEAMS = 32, PINS = 6, ZH = 0.3, XR = 10;
  const mx = (x) => (x / XM - 0.5) * 1.9, my = (y) => (y / YM - 0.5) * 1.9;
  const bx = new Float64Array(BEAMS);
  for (let j = 0; j < BEAMS; j++) bx[j] = XM * (j + 0.5) / BEAMS;
  let al = 2.8;
  const roof = (s, t, p) => { const xx = XM * s; p.x = mx(xx); p.y = my(al * xx); p.z = (t - 0.5) * 2 * ZH; };
  return function update(x, u, act) {
    al = x;
    g.mesh(24, 4, 'sail', 'ice', act === 2 ? 0.5 : 0.34, roof, false, false);
    const roofA = act === 2 ? 0.95 : 0.6, cubA = act === 1 ? 0.95 : 0.5, gapA = act === 3 ? 0.45 : 0.16;
    for (let z = -1; z <= 1; z += 2) {
      g.line(mx(0), my(0), z * ZH, mx(XM), my(3 * XM), z * ZH, 'white', cubA);
      g.line(mx(0), my(0), z * ZH, mx(XM), my(2 * XM), z * ZH, 'sky', 0.5);
      g.line(mx(0), my(0), z * ZH, mx(XM), my(al * XM), z * ZH, 'ice', roofA);
    }
    g.line(mx(0), my(0), -ZH, mx(0), my(0), ZH, 'white', 0.3);
    g.line(mx(XM), my(2 * XM), -ZH, mx(XM), my(2 * XM), ZH, 'sky', 0.4);
    g.line(mx(XM), my(3 * XM), -ZH, mx(XM), my(3 * XM), ZH, 'white', 0.4);
    g.line(mx(XM), my(al * XM), -ZH, mx(XM), my(al * XM), ZH, 'ice', 0.6);
    // axes
    g.line(mx(0), my(0), 0, mx(XM), my(0), 0, 'white', 0.25);
    g.line(mx(0), my(0), 0, mx(0), my(YM), 0, 'white', 0.25);
    // chamber rulers between output size and the roof, and the slack above the roof up to the cubic
    for (let j = 0; j < BEAMS; j++) g.line(mx(bx[j]), my(2 * bx[j]), 0, mx(bx[j]), my(al * bx[j]), 0, 'ice', gapA);
    for (let xx = 1; xx <= XM; xx++) g.line(mx(xx), my(al * xx), 0, mx(xx), my(3 * xx), 0, 'white', act === 1 ? 0.3 : 0.12);
    // ruler at n = 1024
    g.line(mx(XR), my(2 * XR), 0, mx(XR), my(3 * XR), 0, 'white', 0.8);
    for (let j = 0; j < BEAMS; j++) for (let m = 0; m < PINS; m++) {
      const top = m === PINS - 1, y = 2 * bx[j] + (al * bx[j] - 2 * bx[j]) * m / (PINS - 1);
      g.point(mx(bx[j]), my(y), 0, top ? 'white' : 'ice', top ? 0.92 : 0.38, top ? 3.4 : 1.9, top);
    }
    g.point(mx(XR), my(2 * XR), 0, 'sky', 0.95, 4.2);
    g.point(mx(XR), my(al * XR), 0, 'white', 0.95, 5);
    g.point(mx(XR), my(3 * XR), 0, 'pink', 0.95, 4.2);
    const lr = XR * al, gap = XR * (3 - al);
    return {
      formula: 'n=1024: roof 2^' + lr.toFixed(1) + ', cubic 2^30',
      detail: 'cubic/roof ' + Math.pow(2, gap).toFixed(1) + 'x; output 2^20 below',
      value: 'bound ' + al.toFixed(2),
      metrics: { alpha: al, log2Roof: lr, log2Cubic: 3 * XR, log2Output: 2 * XR, ratioCubicOverRoof: Math.pow(2, gap), openWidth: al - 2 }
    };
  };
})); }

// 40 Local Smoothing: a travelling packet u = exp(-(x-t)^2) cos(6(x-t)) crosses the window |x| <= 1; its energy is traced.
{ P.registerPlate(makeStudy('local_smoothing', function init(g) {
  const NS = 192, XM = 3.6, SXC = 0.4, NT = 193, TM = 3, TR = 24, YB = -1.0, YS = 2.3, HW = 0.2, ENV = 120, TRL = 96;
  const Ew = (tau) => {
    const n = 200, h = 2 / n;
    let s = 0;
    for (let i = 0; i <= n; i++) {
      const y = -1 + i * h - tau, c = Math.cos(6 * y), v = Math.exp(-2 * y * y) * c * c;
      s += v * (i === 0 || i === n ? 1 : (i & 1) ? 4 : 2);
    }
    return s * h / 3;
  };
  const Et = new Float64Array(NT), cum = new Float64Array(NT);
  for (let i = 0; i < NT; i++) Et[i] = Ew(-TM + 2 * TM * i / (NT - 1));
  for (let i = 1; i < NT; i++) cum[i] = cum[i - 1] + 0.5 * (Et[i] + Et[i - 1]) * (2 * TM / (NT - 1));
  const at = (tab, tau) => {
    const q = (tau + TM) / (2 * TM) * (NT - 1);
    let i0 = Math.floor(q);
    if (i0 < 0) i0 = 0; if (i0 > NT - 2) i0 = NT - 2;
    const f = q - i0;
    return tab[i0] + (tab[i0 + 1] - tab[i0]) * f;
  };
  let tc = 0, te = 0;
  const belt = (s, t, p) => {
    const xx = -XM + 2 * XM * s, y = xx - tc;
    p.x = SXC * xx;
    p.y = 0.55 * Math.exp(-y * y) * Math.cos(6 * y);
    p.z = (t - 0.5) * 2 * HW;
    p.alpha = Math.abs(xx) <= 1 ? 1 : 0.5;
  };
  const trace = (s, t, p) => {
    const tau = -TM + (te + TM) * s;
    p.x = SXC * tau;
    p.y = YB + YS * at(Et, tau);
    p.z = (t - 0.5) * 2 * HW;
  };
  return function update(x, u, act) {
    tc = x; te = Math.max(x, -TM + 0.3);
    g.mesh(192, 4, 'sail', 'foam', act === 1 ? 0.5 : 0.36, belt, false, false);
    g.mesh(144, 2, 'glass', 'ice', act === 3 ? 0.55 : 0.3, trace, false, false);
    // packet envelope +-exp(-(x-t)^2) and the crest line of the energy trace
    for (let i = 0; i < ENV; i++) {
      const x0 = -XM + 2 * XM * i / ENV, x1 = -XM + 2 * XM * (i + 1) / ENV;
      const e0 = 0.55 * Math.exp(-(x0 - tc) * (x0 - tc)), e1 = 0.55 * Math.exp(-(x1 - tc) * (x1 - tc));
      g.line(SXC * x0, e0, 0, SXC * x1, e1, 0, 'foam', 0.2);
      g.line(SXC * x0, -e0, 0, SXC * x1, -e1, 0, 'foam', 0.2);
    }
    for (let i = 0; i < TRL; i++) {
      const t0 = -TM + (te + TM) * i / TRL, t1 = -TM + (te + TM) * (i + 1) / TRL;
      g.line(SXC * t0, YB + YS * at(Et, t0), 0, SXC * t1, YB + YS * at(Et, t1), 0, 'ice', 0.35);
    }
    // fixed gate |x| <= 1
    const gx = SXC, gy = 0.7, gz = 0.35, ga = act === 2 ? 0.95 : 0.55;
    for (let s1 = -1; s1 <= 1; s1 += 2) for (let s2 = -1; s2 <= 1; s2 += 2) {
      g.line(s1 * gx, s2 * gy, -gz, s1 * gx, s2 * gy, gz, 'white', ga);
      g.line(s1 * gx, -gy, s2 * gz, s1 * gx, gy, s2 * gz, 'white', ga);
      g.line(-gx, s1 * gy, s2 * gz, gx, s1 * gy, s2 * gz, 'white', ga);
    }
    g.line(SXC * -TM, YB, 0, SXC * TM, YB, 0, 'white', 0.3);
    // packet centre guide
    g.line(SXC * x, -0.65, -gz, SXC * x, 0.65, -gz, 'pink', 0.45);
    let crests = 0;
    for (let i = 0; i < NS; i++) {
      const xx = -XM + 2 * XM * i / (NS - 1), y = xx - tc, env = Math.exp(-y * y), c = Math.cos(6 * y);
      const crest = Math.abs(xx) <= 1 && c > 0.7 && env > 0.05;
      if (crest) crests++;
      g.point(SXC * xx, 0.55 * env * c, 0, crest ? 'white' : 'foam', crest ? 0.95 : 0.45, crest ? 3.8 : 2.0, crest);
    }
    for (let j = 0; j < TR; j++) {
      const tau = -TM + (te + TM) * (j + 0.5) / TR;
      g.point(SXC * tau, YB + YS * at(Et, tau), 0, 'ice', 0.6, 2.2);
    }
    const E = Ew(x), acc = at(cum, x);
    return {
      formula: 'E(t) = int u^2 dx on [-1,1] = ' + E.toFixed(3),
      detail: 'accumulated ' + acc.toFixed(3) + ' over [-3, t]',
      value: 'E ' + E.toFixed(3),
      metrics: { t: x, energyWindow: E, accumulated: acc, crestSamples: crests, centre: x }
    };
  };
})); }

// 41 The Exponential Question: a complete binary tree of 8 tiers beside the growth curves n and sqrt(n) in log2 work.
{ P.registerPlate(makeStudy('eth_disproof', function init(g) {
  const LV = 8, NN = (1 << LV) - 1, PX0 = 1.2, PXW = 0.7, CS = 40;
  const nx = new Float64Array(NN), ny = new Float64Array(NN), lev = new Int32Array(NN);
  for (let l = 0; l < LV; l++) for (let i = 0; i < (1 << l); i++) {
    const id = (1 << l) - 1 + i;
    nx[id] = ((i + 0.5) / (1 << l) - 0.5) * 1.8; ny[id] = 0.9 - 0.2 * l; lev[id] = l;
  }
  const cvx = new Float64Array(CS + 1), cvy = new Float64Array(CS + 1);
  // square-root samples gather toward n = 0, where the slope is steepest
  for (let i = 0; i <= CS; i++) { const nn = 100 * (i / CS) * (i / CS); cvx[i] = PX0 + PXW * nn / 100; cvy[i] = -0.55 + 1.4 * Math.sqrt(nn) / 100; }
  const pX = (n) => PX0 + PXW * n / 100, pY = (v) => -0.55 + 1.4 * v / 100;
  const fork = (s, t, p) => {
    const l = t * (LV - 1), per = Math.pow(2, l) * s, f = per - Math.floor(per);
    p.x = (s - 0.5) * 1.8; p.y = 0.9 - 0.2 * l; p.z = 0.1 * (1 - Math.abs(2 * f - 1));
  };
  return function update(x, u, act) {
    const n = x | 0, sq = Math.sqrt(n), q = n & 7, pnode = 7 + q, lo = q << 4, hi = lo + 15;
    const treeA = act === 3 ? 0.2 : 0.5;
    g.mesh(256, 7, 'glass', 'pink', act === 3 ? 0.2 : 0.3, fork, false, false);
    for (let id = 1; id < NN; id++) {
      const par = (id - 1) >> 1, l = lev[id];
      const hot = act === 1 ? l <= 1 : true;
      g.line(nx[par], ny[par], 0, nx[id], ny[id], 0, hot ? 'pink' : 'ice', hot ? treeA : 0.1);
    }
    // path to the displayed prefix node at level 3
    for (let a = pnode; a > 0; a = (a - 1) >> 1) {
      const par = (a - 1) >> 1;
      g.line(nx[par], ny[par], 0.02, nx[a], ny[a], 0.02, 'white', 0.9);
    }
    // growth panel
    const pa = act === 3 ? 0.95 : 0.4;
    g.line(PX0, pY(0), 0, PX0 + PXW, pY(0), 0, 'white', 0.4);
    g.line(PX0, pY(0), 0, PX0, pY(100), 0, 'white', 0.4);
    g.line(pX(0), pY(0), 0, pX(100), pY(100), 0, 'pink', pa);
    for (let i = 0; i < CS; i++) g.line(cvx[i], cvy[i], 0, cvx[i + 1], cvy[i + 1], 0, 'sky', pa);
    g.line(pX(n), pY(sq), 0, pX(n), pY(n), 0, 'white', 0.95);
    g.line(pX(n) - 0.03, pY(n), 0, pX(n) + 0.03, pY(n), 0, 'white', 0.95);
    g.line(pX(n) - 0.03, pY(sq), 0, pX(n) + 0.03, pY(sq), 0, 'white', 0.95);
    for (let id = 0; id < NN; id++) {
      const leaf = lev[id] === LV - 1, k = id - ((1 << (LV - 1)) - 1);
      const hit = leaf && k >= lo && k <= hi;
      g.point(nx[id], ny[id], 0, hit ? 'white' : 'pink', hit ? 0.95 : leaf ? 0.4 : 0.55, hit ? 3.6 : leaf ? 1.8 : 2.6 - 0.2 * lev[id], hit);
    }
    for (let i = 0; i < 10; i++) {
      const nn = 100 * (i + 0.5) / 10;
      g.point(pX(nn), pY(nn), 0, 'pink', 0.45, 2);
      g.point(pX(nn), pY(Math.sqrt(nn)), 0, 'sky', 0.45, 2);
    }
    g.point(pX(n), pY(n), 0, 'white', 0.95, 4.4);
    g.point(pX(n), pY(sq), 0, 'white', 0.95, 4.4);
    return {
      formula: 'log2 work ' + n + ' vs sqrt(n)=' + sq.toFixed(1),
      detail: 'gap ' + (n - sq).toFixed(1) + ' bits; 2^' + n + ' vs 2^' + sq.toFixed(1),
      value: 'ratio ' + sq.toFixed(1),
      metrics: { n, sqrtN: sq, gapBits: n - sq, ratio: n / sq, nodes: NN, leaves: 1 << (LV - 1), prefix: q }
    };
  };
})); }

// 42 Around a Plaquette: oriented SU(2) links around a square; one carries diag(e^{it}, e^{-it}); half trace = cos t.
{ P.registerPlate(makeStudy('yang_mills', function init(g) {
  const TK = 48, NV = 32, HW = 0.1, VL = 0.17, D2R = Math.PI / 180;
  const cxs = [-0.7, 0.7, 0.7, -0.7], cys = [-0.7, -0.7, 0.7, 0.7];
  const tx = [1, 0, -1, 0], ty = [0, 1, 0, -1];
  const M = new Float64Array(8), Ma = new Float64Array(8), Ui = new Float64Array(8), Uid = new Float64Array(8);
  // 2x2 complex matrices stored as [a_re,a_im,b_re,b_im,c_re,c_im,d_re,d_im]
  const cmul = (o, a, b) => {
    const e = (r, c) => {
      const i0 = (r * 2 + 0) * 2, i1 = (r * 2 + 1) * 2, j0 = (0 * 2 + c) * 2, j1 = (1 * 2 + c) * 2;
      return [a[i0] * b[j0] - a[i0 + 1] * b[j0 + 1] + a[i1] * b[j1] - a[i1 + 1] * b[j1 + 1],
        a[i0] * b[j0 + 1] + a[i0 + 1] * b[j0] + a[i1] * b[j1 + 1] + a[i1 + 1] * b[j1]];
    };
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const v = e(r, c); o[(r * 2 + c) * 2] = v[0]; o[(r * 2 + c) * 2 + 1] = v[1]; }
  };
  Uid[0] = 1; Uid[6] = 1;
  let tt = 1;
  const posQ = (q, o) => {
    let j = Math.floor(q);
    if (j > 3) j = 3;
    const f = q - j, j2 = (j + 1) & 3;
    o.x = cxs[j] + (cxs[j2] - cxs[j]) * f; o.y = cys[j] + (cys[j2] - cys[j]) * f; o.j = j; o.f = f;
  };
  const tmp = { x: 0, y: 0, j: 0, f: 0 };
  const strap = (s, t, p) => {
    posQ(4 * s, tmp);
    p.x = tmp.x; p.y = tmp.y; p.z = (t - 0.5) * 2 * HW;
    p.alpha = tmp.j === 0 ? 1 : 0.6;
  };
  return function update(x, u, act) {
    tt = x * D2R;
    Ui[0] = Math.cos(tt); Ui[1] = Math.sin(tt); Ui[6] = Math.cos(tt); Ui[7] = -Math.sin(tt);
    Ma.set(Ui);
    for (let l = 1; l < 4; l++) { cmul(M, Ma, Uid); Ma.set(M); }
    const tr = Ma[0] + Ma[6], half = tr / 2;
    const det = (Ma[0] * Ma[6] - Ma[1] * Ma[7]) - (Ma[2] * Ma[4] - Ma[3] * Ma[5]);
    g.mesh(64, 3, 'sail', 'mint', act === 1 ? 0.28 : 0.42, strap, true, false);
    for (let j = 0; j < 4; j++) {
      const j2 = (j + 1) & 3;
      g.line(cxs[j], cys[j], -HW, cxs[j2], cys[j2], -HW, j === 0 ? 'white' : 'mint', j === 0 ? 0.8 : 0.4);
      g.line(cxs[j], cys[j], HW, cxs[j2], cys[j2], HW, j === 0 ? 'white' : 'mint', j === 0 ? 0.8 : 0.4);
    }
    // start vane (reference) at corner 0 in the first link frame: outward normal (0,-1), out-of-plane +z
    const nx0 = 0, ny0 = -1;
    const vA = act >= 2 ? 0.55 : 0.15;
    g.line(cxs[0], cys[0], 0, cxs[0] + 1.4 * VL * nx0, cys[0] + 1.4 * VL * ny0, 0, 'white', 0.95);
    for (let i = 0; i < NV; i++) {
      const q = 4 * (i + 0.5) / NV;
      posQ(q, tmp);
      const j = tmp.j, th = j === 0 ? tt * tmp.f : tt;
      const nx = ty[j], ny = -tx[j], c = Math.cos(th), s = Math.sin(th);
      g.line(tmp.x, tmp.y, 0, tmp.x + VL * c * nx, tmp.y + VL * c * ny, VL * s, 'ice', vA);
    }
    if (act === 3) {
      const c = Math.cos(tt), s = Math.sin(tt);
      g.line(cxs[0], cys[0], 0, cxs[0] + 1.4 * VL * c * nx0, cys[0] + 1.4 * VL * c * ny0, 1.4 * VL * s, 'pink', 1);
      const ARCN = Math.max(8, Math.ceil(tt / 0.1));
      let py = 1.5 * VL, pz = 0;
      for (let i = 1; i <= ARCN; i++) {
        const a = tt * i / ARCN, ny = 1.5 * VL * Math.cos(a), nz = 1.5 * VL * Math.sin(a);
        g.line(cxs[0], cys[0] - py, pz, cxs[0], cys[0] - ny, nz, 'pink', 0.7);
        py = ny; pz = nz;
      }
    }
    for (let j = 0; j < 4; j++) {
      const j2 = (j + 1) & 3;
      for (let k = 0; k < TK; k++) {
        const f = (k + 0.5) / TK, corner = (j === 0 && k === 0) || (j === 3 && k === TK - 1);
        g.point(cxs[j] + (cxs[j2] - cxs[j]) * f, cys[j] + (cys[j2] - cys[j]) * f, 0,
          j === 0 ? 'white' : 'mint', corner ? 1 : j === 0 ? 0.6 : 0.45, corner ? 4.4 : 2.1, corner);
      }
    }
    for (let i = 0; i < NV; i++) {
      const q = 4 * (i + 0.5) / NV;
      posQ(q, tmp);
      const j = tmp.j, th = j === 0 ? tt * tmp.f : tt, nx = ty[j], ny = -tx[j];
      g.point(tmp.x + VL * Math.cos(th) * nx, tmp.y + VL * Math.cos(th) * ny, VL * Math.sin(th), 'ice', 0.6, 2.4);
    }
    g.point(cxs[0] + 1.4 * VL * Math.cos(tt) * nx0, cys[0] + 1.4 * VL * Math.cos(tt) * ny0, 1.4 * VL * Math.sin(tt), 'pink', 0.95, 4.6);
    return {
      formula: '1/2 tr(U1U2U3U4) = cos ' + x.toFixed(0),
      detail: 'defect 1-cos t = ' + (1 - half).toFixed(3) + '; vane turned ' + x.toFixed(0) + ' deg',
      value: 'cos t = ' + half.toFixed(3),
      metrics: { tDeg: x, halfTrace: half, defect: 1 - half, traceImag: Ma[1] + Ma[7], det, sampleCos: Math.cos(tt) }
    };
  };
})); }
