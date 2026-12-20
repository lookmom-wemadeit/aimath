// v2 sep_oct studies. Registration order is independent of the timeline in catalog.json.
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
      PX[q * (SEG + 1) + i] = i === SEG ? 0 : Math.pow(Math.abs(Math.cos(th)), e);
      PY[q * (SEG + 1) + i] = Math.pow(Math.abs(Math.sin(th)), e);
    }
    for (let j = 0; j < SITES; j++) {
      const th = HALF * (j + 0.5) / SITES;
      SX[q * SITES + j] = Math.pow(Math.abs(Math.cos(th)), e);
      SY[q * SITES + j] = Math.pow(Math.abs(Math.sin(th)), e);
    }
  }
  const ipow = (b, e) => { let r = 1; for (let i = 0; i < e; i++) r *= b; return r; };
  // Move along the ray through a pin until the n-norm is five. The segment is
  // geometric clearance, not the integer power difference in the readout.
  const clearance = (a, b, sum, full, n, z, col) => {
    const f = Math.pow(full / sum, 1 / n), X = cx(a / 5), Y = cx(b / 5);
    const ex = cx(a * f / 5), ey = cx(b * f / 5), dx = 0.009 * b, dy = 0.009 * a;
    g.line(X, Y, z, ex, ey, z, col, 0.95);
    g.line(X - dx, Y + dy, z, X + dx, Y - dy, z, col, 0.95);
    g.line(ex - dx, ey + dy, z, ex + dx, ey - dy, z, 'white', 0.95);
  };
  const eye = (x, z) => {
    let px = x + 0.047, py = x;
    for (let i = 1; i <= 12; i++) {
      const theta = TAU * i / 12, nx = x + 0.047 * Math.cos(theta), ny = x + 0.047 * Math.sin(theta);
      g.line(px, py, z, nx, ny, z, 'sky', 0.98);
      px = nx; py = ny;
    }
  };
  let nTop = 3;
  const sheet = (s, t, p) => {
    const th = HALF * wp(s), nn = NMIN + (NMAX - NMIN) * t, e = 2 / nn;
    p.x = cx(s === 1 ? 0 : Math.pow(Math.abs(Math.cos(th)), e));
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
      const triple = a + b === 7;
      g.line(X, Y, z0, X, Y, z1, hit ? 'white' : 'sky', hit ? 0.7 : triple ? 0.55 : pinAl);
      if (!hit && triple) clearance(a, b, s, full, n, zn, 'sky');
      if (!triple && !(a === 4 && b === 4 && n === 6)) g.line(X - 0.023, Y, zn, X + 0.023, Y, zn, 'sky', 0.5);
      if (hit) {
        const r = 0.07;
        g.line(X - r, Y, zn, X, Y + r, zn, 'white', 0.9); g.line(X, Y + r, zn, X + r, Y, zn, 'white', 0.9);
        g.line(X + r, Y, zn, X, Y - r, zn, 'white', 0.9); g.line(X, Y - r, zn, X - r, Y, zn, 'white', 0.9);
      }
    }
    if (!hits && bestA + bestB !== 7) clearance(bestA, bestB, bestS, full, n, zn, 'pink');
    // Express the cubic section in units of 25 and the sixth in units of 5.
    // At equal angles (X,Y) on the sixth maps to (X²,Y²) on the cubic.
    if (n === 3 || n === 6) {
      const sixth = (6 - NMIN) * (SEG + 1), cube = (3 - NMIN) * (SEG + 1);
      for (let i = 16; i <= 48; i += 8) {
        const x6 = cx(PX[sixth + i]), y6 = cx(PY[sixth + i]);
        const x3 = cx(PX[cube + i]), y3 = cx(PY[cube + i]);
        g.line(x6, y6, zOf(6), x3, y3, zOf(3), 'ice', 0.82);
        const xx = n === 6 ? x3 : x6, yy = n === 6 ? y3 : y6, z = zOf(9 - n);
        g.line(xx, yy, z - 0.035, xx, yy, z + 0.035, 'white', 0.85);
      }
      const pin = cx(4 / 5), image = cx(16 / 25);
      g.line(pin, pin, zOf(6), image, image, zOf(3), 'sky', 0.95);
      eye(pin, zOf(6)); eye(image, zOf(3));
    }
    for (let q = 0; q < NP; q++) {
      const z = zOf(NMIN + q), sel = NMIN + q === n;
      for (let j = 0; j < SITES; j++)
        g.point(cx(SX[q * SITES + j]), cx(SY[q * SITES + j]), z, sel ? 'white' : 'pink', sel ? 0.85 : 0.4, sel ? 2.6 : 1.9);
    }
    for (let a = 1; a <= 4; a++) for (let b = 1; b <= 4; b++) {
      const hit = hits > 0 && ipow(a, n) + ipow(b, n) === full;
      g.point(cx(a / 5), cx(b / 5), zn, hit ? 'white' : 'sky', hit ? 0.95 : 0.5, hit ? 5 : 3, hit);
    }
    return {
      formula: bestA + '^' + n + '+' + bestB + '^' + n + '=' + bestS + ' vs ' + full,
      detail: hits + ' exact hit(s) below 5; gap ' + bestGap,
      value: hits ? hits + ' hits' : 'no hit',
      metrics: { n, hits, fifthPower: full, nearestGap: bestGap, nearestA: bestA, nearestB: bestB, nearestSum: bestS }
    };
  };
}, { yaw: [32, 17], pitch: [9, 19] })); }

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
  const powers = [[1, 0, 0, 1]];
  for (let i = 1; i <= 8; i++) powers.push(mul(SW, powers[i - 1]));
  const stopY = 0.105;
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
    const Pk = powers[k];
    const port = Pk[2] === 1 ? 2 : 1;
    const tr = Pk[0] + Pk[3];
    // EC columns per elbow, so every turn of the zigzag lands on a mesh vertex
    g.mesh(EC * k, 3, 'sail', 'mint', act === 1 ? 0.2 : 0.44, ribbon, false, false);
    // front ribbon rails and port posts
    const half = k / 2;
    // dead-end copies at the back: E12 above (2 -> 1), E21 below (1 -> 2), a cross at the arrival port
    const deadA = act === 1 ? 0.8 : 0.45;
    for (let c = 0; c < 2; c++) {
      const dir = c === 0 ? 1 : -1, xs = dir * PXX, xe = -xs, y = dir * stopY;
      for (let i = 0; i < ARC; i++) {
        const f0 = i / ARC, f1 = (i + 1) / ARC;
        g.line(xs + (xe - xs) * f0, y + dir * AMP * Math.sin(Math.PI * f0), BZ,
          xs + (xe - xs) * f1, y + dir * AMP * Math.sin(Math.PI * f1), BZ, 'mint', deadA);
      }
      const r = 0.065;
      g.line(xe - r, y - r, BZ, xe + r, y + r, BZ, 'white', deadA + 0.2);
      g.line(xe - r, y + r, BZ, xe + r, y - r, BZ, 'white', deadA + 0.2);
    }
    // The last transfer runs down the centre of the silk. A straight tie
    // joins its landing to the same port two applications earlier.
    const end = half * ST, dest = port === 2 ? PXX : -PXX;
    if (k >= 2) g.line(dest, 0, end - 2 * ST, dest, 0, end, 'pink', 0.95);
    for (let i = 0; i < EC; i++) {
      const f = i / EC, h = (i + 1) / EC;
      g.line(dest * (2 * f - 1), -dest * AMP / PXX * Math.sin(Math.PI * f), end + (f - 1) * ST,
        dest * (2 * h - 1), -dest * AMP / PXX * Math.sin(Math.PI * h), end + (h - 1) * ST, 'mint', 0.95);
    }
    // H = [[0,E12],[E21,0]] on two copies of F2². Restrict to the
    // port states (e1,0), (0,e2): the columns of S^j are their two images.
    // The return strand is the second column; their sum is fixed by H.
    for (let j = 0; j < k; j++) {
      const xs = powers[j][3] ? PXX : -PXX, z = (j - half) * ST;
      for (let m = 0; m < EC; m++) {
        const f = m / EC, h = (m + 1) / EC;
        g.line(xs * (1 - 2 * f), xs * AMP / PXX * Math.sin(Math.PI * f), z + f * ST,
          xs * (1 - 2 * h), xs * AMP / PXX * Math.sin(Math.PI * h), z + h * ST, 'ice', j + 1 === k ? 0.85 : 0.36);
      }
    }
    // Carry the last two transfers out past the folds. Their teeth identify
    // the original states, not the ports, even when k is held at an even power.
    for (let j = k - 1; j <= k; j++) {
      const z = (j - half) * ST, last = j === k, a = last ? 0.98 : 0.74;
      g.line(-PXX, 0, z, PXX, 0, z, 'white', last ? 0.48 : 0.26);
      for (let sign = -1; sign <= 1; sign += 2) {
        const single = sign === (powers[j][2] ? 1 : -1), col = single ? 'mint' : 'ice';
        const px = sign * PXX, tab = px + 0.11 * (sign + (last ? 1 : -1));
        const neck = sign * 0.3, tip = sign * 0.46;
        g.line(px, 0, z, tab, neck, z, col, a);
        if (single) g.line(tab, neck, z, tab, tip, z, col, a);
        else for (let tooth = -1; tooth <= 1; tooth += 2) {
          const fork = tab + tooth * 0.055, y = neck + sign * 0.048;
          g.line(tab, neck, z, fork, y, z, col, a);
          g.line(fork, y, z, fork, tip, z, col, a);
        }
      }
    }
    const tipY = -dest * AMP / PXX;
    for (let sign = -1; sign <= 1; sign += 2)
      g.line(0, tipY, end - ST / 2, -0.12 * dest, tipY + sign * 0.05, end - 0.56 * ST, 'white', 0.95);
    // stations on the two elbows (80 each); the elbow just used lights the end nearest the active port
    const usedDir = k % 2 === 1 ? -1 : 1; // odd k last step was 1->2 (E21, below); even k: E12 above
    for (let c = 0; c < 2; c++) {
      const dir = c === 0 ? 1 : -1, xs = c === 0 ? PXX : -PXX, xe = -xs;
      const used = dir === usedDir;
      for (let i = 0; i < STN; i++) {
        const near = i >= STN - 20;
        g.point(xs + (xe - xs) * ax[i], dir * (stopY + ay[i]), BZ, used && near ? 'white' : 'mint',
          used && near ? 0.95 : 0.42, used && near ? 3.6 : 2.0, used && near);
      }
    }
    for (let j = 0; j <= k; j++) {
      const px = (j & 1) ? PXX : -PXX;
      g.point(px, 0, (j - half) * ST, j === k ? 'pink' : 'white', j === k ? 0.95 : 0.6, j === k ? 5 : 3);
    }
    const word = k % 2 === 0 ? 'S^k = I; E12^2 = E21^2 = 0' : 'S^k = S, a swap; squares are 0';
    return {
      formula: 'S^' + (k - 1) + ' e1=e' + (3 - port) + ' → S^' + k + ' e1=e' + port,
      detail: word,
      value: 'port ' + port,
      metrics: { k, port, traceSk: tr, nilNorm, swapSquaredIsIdentity: isId, entry00: Pk[0], entry01: Pk[1] }
    };
  };
}, { yaw: [36, 54], pitch: [14, 21] })); }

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
  // Each pair of columns is one probability mass, not a density between sums.
  const cols = 2 * M - 1, halfBin = 0.9 / N;
  const lip = (s, p) => {
    const j = Math.round(s * cols), m = j >> 1;
    p.x = bx[m] + ((j & 1) ? halfBin : -halfBin);
    p.y = YB + HS * h[m];
  };
  const ridge = (s, t, p) => {
    lip(s, p);
    p.z = (t - 0.5) * 2 * ZH;
  };
  const wall = (s, t, p) => {
    lip(s, p);
    p.y = YB + (p.y - YB) * t;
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
    g.mesh(cols, 4, 'sail', 'sky', act === 1 ? 0.2 : 0.4, ridge, false, false);
    g.mesh(cols, 6, 'glass', 'ice', 0.2, wall, false, false);
    const baseA = act === 1 ? 0.18 : 0.3;
    for (let m = 0; m < M; m++) {
      const top = YB + HS * h[m];
      const left = bx[m] - halfBin, right = bx[m] + halfBin;
      g.line(left, YB, ZH, left, top, ZH, 'sky', baseA);
      g.line(right, YB, ZH, right, top, ZH, 'sky', baseA);
      g.line(left, top, ZH, right, top, ZH, 'sky', 0.85);
      g.line(bx[m], top, -ZH, bx[m], top, ZH, 'sky', baseA + 0.1);
    }
    g.line(bx[0] - halfBin, YB, ZH, bx[N] + halfBin, YB, ZH, 'white', 0.35);
    // Two one-standard-deviation spans, in the horizontal units of the sums.
    const sd = Math.sqrt(varS), span = sd * halfBin, ref = Math.sqrt(N) * halfBin;
    const rule = YB - 0.105;
    g.line(-span, rule, ZH, span, rule, ZH, 'sky', 0.85);
    g.line(-ref, rule, ZH, ref, rule, ZH, 'white', 0.9);
    for (let side = -1; side <= 1; side += 2) {
      g.line(side * span, rule - 0.035, ZH, side * span, YB, ZH, 'sky', 0.9);
      g.line(side * ref, rule - 0.035, ZH, side * ref, rule + 0.035, ZH, 'white', 0.9);
    }
    // Separate three-atom law, in units of its own standard deviation.
    // With q = 1-p and Q² = 1/(2q), the two rare atoms carry all the
    // variance even while their probability vanishes. Not a chain limit.
    const spread = 0.09 / Math.sqrt(qr);
    // The largest end bar is at p=.99. Keep both the shelf and the unit
    // reference fixed, independent of the rise of the chain beneath them.
    const shelf = 0.51, height = 0.87, centre = shelf + height * pr;
    g.line(-0.9, shelf, -ZH, 0.9, shelf, -ZH, 'ice', 0.4);
    g.line(0, shelf, -ZH, 0, centre, -ZH, 'white', 0.95);
    g.line(-0.04, centre, -ZH, 0.04, centre, -ZH, 'white', 0.95);
    for (let side = -1; side <= 1; side += 2) {
      g.line(side * 0.075, shelf + height, -ZH, side * 0.14, shelf + height, -ZH, 'ice', 0.72);
      const pos = side * spread, y = shelf + height * qr / 2;
      g.line(pos, shelf, -ZH, pos, y, -ZH, 'sky', 0.95);
      g.line(pos - 0.055, y, -ZH, pos + 0.055, y, -ZH, 'sky', 1);
      // Keep the width of the cap constant, never inflate a vanishing mass.
      g.line(pos, shelf - 0.02, -ZH, pos, shelf - 0.065, -ZH, 'sky', 0.86);
      // The width is the standardized position, not the probability.
      const bar = shelf - 0.065;
      g.line(0, bar, -ZH, pos, bar, -ZH, 'ice', 0.45);
    }
    // independent outline (p = 1/2) at the same scale
    const oa = act === 1 ? 0.9 : 0.5;
    for (let m = 0; m < N; m++)
      g.line(bx[m], YB + HS * bin[m], ZH + 0.02, bx[m + 1], YB + HS * bin[m + 1], ZH + 0.02, 'white', oa);
    for (let m = 0; m < M; m++) {
      const top = YB + HS * h[m], tie = h[m] >= hmax * (1 - 1e-9);
      for (let j = 0; j < SITES; j++)
        g.point(bx[m], top, -ZH + 2 * ZH * (j + 0.5) / SITES, tie ? 'white' : 'sky', tie ? (act === 3 ? 1 : 0.85) : 0.45, tie ? 3.6 : 2.1, tie);
    }
    const edge = 0.5 * Math.pow(pr, N - 1);
    return {
      formula: 'P(S=16) = p^15/2 = ' + edge.toFixed(4),
      detail: 'sd ' + sd.toFixed(2) + ' here vs 4.00 if independent',
      value: 'sd ' + sd.toFixed(2),
      metrics: { p: pr, sd, variance: varS, theoryVariance: theo, edgeP16: edge, dpEdgeP16: h[M - 1], mass, peak: hmax }
    };
  };
}, { yaw: [-17, 11], pitch: [12, 7] })); }

// 34 Four Terms to Zero: 1 + 2 + k - (k+3) = 0 on a balance; the radical of 2k(k+3) collapses repeated primes.
{ P.registerPlate(makeStudy('n_conjecture4', function init(g) {
  const SLOTS = 6, GR = 40, Y0 = 0.8, LEN = 1.6, XL = -0.4, XA = 0.25, XB = 0.45, RAILY = Y0 - LEN - 0.35;
  const primes = new Int32Array(8), exps = new Int32Array(8);
  const slotX = new Float64Array(SLOTS);
  const D = 0.12, stops = [0, 1 - D, 1 + D, 3 - D, 3 + D, 12];
  const segLo = [0, 1, 3, 0], segHi = [1, 3, 12, 12], segX = [XA, XB, XA, XL];
  const yAt = (uu) => Y0 - LEN * uu / stops[5];
  const sm = (a) => { const c = a < 0 ? 0 : a > 1 ? 1 : a; return c * c * (3 - 2 * c); };
  const xPoly = (uu) => XA + (XB - XA) * (sm((uu - 1 + D) / (2 * D)) - sm((uu - 3 + D) / (2 * D)));
  // mesh columns per stretch of the unit axis: flat runs, then the two smooth steps at 1 and 3 (2D wide)
  const SNS = [3, 14, 4, 14, 6], SNC = 41;
  const silk = (s, t, p) => {
    const b = stops;
    let c = s * SNC, seg = 0;
    while (seg < 4 && c > SNS[seg]) { c -= SNS[seg]; seg++; }
    const uu = b[seg] + (b[seg + 1] - b[seg]) * (c / SNS[seg] > 1 ? 1 : c / SNS[seg]);
    p.x = XL + (xPoly(uu) - XL) * t;
    p.y = yAt(uu);
    p.z = 0.16 * Math.sin(Math.PI * t);
  };
  return function update(x, u, act) {
    const k = x | 0, L = k + 3;
    stops[5] = segHi[2] = segHi[3] = L;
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
    // For even k the second thread starts on the short side. Carry it
    // over the face to the left channel without crossing the thread from 2.
    const odd = k % 2, evenX = odd ? XL : XA, evenY = yAt(odd ? L / 2 : (3 + L) / 2);
    for (let j = 0; j < 8; j++) {
      const t = j / 8, next = (j + 1) / 8;
      const z = 0.16 * Math.sin(Math.PI * t), nz = 0.16 * Math.sin(Math.PI * next);
      for (let stop = 1; stop <= 3; stop += 2) {
        const y = yAt(stop), width = xPoly(stop) - XL;
        g.line(XL + width * t, y, z, XL + width * next, y, nz, 'pink', 0.75);
      }
      if (!odd) g.line(XL + (XA - XL) * t, evenY, z, XL + (XA - XL) * next, evenY, nz, 'pink', 0.95);
    }
    // Keep both arrivals outside the fan of twos until the common foot.
    const pitch = 1.48 / np, foot = 0.5 * (pitch - 1.48), merged = act === 3;
    const fan = merged ? 0 : (exps[0] - 1) * 0.5 * Math.min(0.105, 0.84 * pitch / exps[0]);
    const left = foot - fan - 0.076, right = foot + fan + 0.076, joinY = RAILY + 0.21;
    const twoY = yAt(2), bend = Y0 - LEN - 0.05;
    g.line(XL, evenY, 0, -0.65, evenY, 0, 'pink', 0.95);
    g.line(-0.65, evenY, 0, left, joinY, 0, 'pink', 0.95);
    g.line(XB, twoY, 0, 0.51, twoY, 0, 'pink', 0.95);
    g.line(0.51, twoY, 0, 0.43, bend, 0, 'pink', 0.95);
    g.line(0.43, bend, 0, right, joinY, 0, 'pink', 0.95);
    g.line(left, joinY, 0, foot, RAILY, 0, 'pink', 0.95);
    g.line(right, joinY, 0, foot, RAILY, 0, 'pink', 0.95);
    g.line(evenX, evenY - 0.04, 0, evenX, evenY + 0.04, 0, 'pink', 1);
    g.line(XB - 0.045, twoY, 0, XB, twoY, 0, 'pink', 1);
    // The separate coprime subsequence has H >= u^9 and R <= C u^8.
    // Count exponents from a common origin, never magnitudes of this toy.
    for (let powers = 9; powers >= 8; powers--) {
      const x0 = powers === 9 ? 0.65 : 0.81, ink = powers === 9 ? 'sky' : 'ice';
      g.line(x0, -0.61, 0, x0, -0.61 + 0.14 * powers, 0, ink, 0.87);
      for (let j = 0; j <= powers; j++) {
        const y = -0.61 + 0.14 * j, d = j === 0 || j === powers ? 0.058 : 0.032;
        g.line(x0 - d, y, 0, x0 + d, y, 0, ink, 0.93);
      }
    }
    // Each prime has one foot, even before its copies fold together.
    g.line(-0.8, RAILY, 0, 0.8, RAILY, 0, 'white', 0.4);
    for (let i = 0; i < SLOTS; i++) {
      if (i >= np) {
        slotX[i] = (i & 1 ? -1 : 1) * (0.79 - 0.025 * (i >> 1));
        continue;
      }
      const sx = slotX[i] = pitch * (i + 0.5 - np / 2), e = exps[i];
      const spacing = Math.min(0.105, 0.84 * pitch / e);
      for (let r = 0; r < (merged ? 1 : e); r++) {
        const tip = merged ? sx : sx + (r - (e - 1) / 2) * spacing;
        const y = RAILY + (merged ? 0.095 : 0.185);
        g.line(sx, RAILY, 0, tip, y, 0, 'floss', 0.75);
        g.line(tip - 0.024, y, 0, tip + 0.024, y, 0, 'pink', 0.95);
      }
      g.line(sx, RAILY, 0, sx, RAILY - 0.07, 0, 'white', 0.8);
    }
    // grains: arm 1 (u 0..1), arm 2 (1..3), arm 3 (3..L), long arm (0..L)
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
      formula: '1+2+' + k + '-' + L + '=0; gcd(2,' + (odd ? -L : k) + ')=2',
      detail: prod + '=' + fact + '; family: H≥u^9, R≤Cu^8',
      value: 'rad ' + rad,
      metrics: { k, longArm: L, sum: 1 + 2 + k - L, product: prod, radical: rad, distinctPrimes: np, ratio: L / rad }
    };
  };
}, { yaw: [-18, 16], pitch: [9, 12] })); }

// 35 Mobile Guards: one guard per pair of C6 sites toggles on each request; closed neighbourhoods always cover all six.
{ P.registerPlate(makeStudy('eternal_domination', function init(g) {
  const R = 0.75, RIM = 24, RR = 0.1, REQ = [1, 3, 5, 0, 2, 4], HOOD = ['sky', 'ice', 'foam'];
  const sx = new Float64Array(6), sz = new Float64Array(6);
  for (let v = 0; v < 6; v++) { sx[v] = R * Math.cos(v * Math.PI / 3); sz[v] = R * Math.sin(v * Math.PI / 3); }
  const rimC = new Float64Array(RIM), rimS = new Float64Array(RIM);
  for (let i = 0; i < RIM; i++) { rimC[i] = Math.cos(TAU * i / RIM); rimS[i] = Math.sin(TAU * i / RIM); }
  const guard = new Int32Array(3), cov = new Uint8Array(6), occ = new Uint8Array(6), tgt = new Uint8Array(6);
  let curV = 0, arrival = -1;
  const crown = (v, s) => {
    if (v === arrival) return 0.4;
    if ((v + 1) % 6 === arrival && s > 0.5) return 0.34 - 0.18 * Math.sin(TAU * (s - 0.5));
    if ((v + 5) % 6 === arrival && s < 0.5) return 0.34 - 0.18 * Math.sin(TAU * s);
    return 0.34;
  };
  const hood = (s, t, p) => {
    const th = curV * Math.PI / 3 + (s - 0.5) * 2 * Math.PI / 3, r = R + (t - 0.5) * 0.22, c = 2 * t - 1;
    p.x = r * Math.cos(th);
    p.z = r * Math.sin(th);
    p.y = 0.1 + crown(curV, s) * Math.sin(Math.PI * s) * (1 - 0.5 * c * c);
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
    arrival = to;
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
      const dx = sx[to] - sx[from], dz = sz[to] - sz[from];
      for (let side = -1; side <= 1; side += 2)
        g.line(sx[to] - 0.16 * dx, 0.03, sz[to] - 0.16 * dz,
          sx[to] - 0.34 * dx + side * 0.09 * dz, 0.03, sz[to] - 0.34 * dz - side * 0.09 * dx, 'pink', 1);
    }
    for (let j = 0; j < 3; j++) {
      const v = guard[j];
      g.line(sx[v], 0, sz[v], sx[v], 0.5, sz[v], 'white', 0.7);
      const col = v === to ? 'pink' : HOOD[j], a = v === to ? 0.95 : 0.55;
      const start = (v + 5) % 6, end = (v + 1) % 6;
      let px = sx[start], py = 0.1, pz = sz[start];
      g.line(px, 0, pz, px, py, pz, col, a);
      for (let i = 1; i <= 24; i++) {
        const th = (v - 1 + i / 12) * Math.PI / 3;
        const xx = R * Math.cos(th), yy = 0.1 + crown(v, i / 24) * Math.sin(Math.PI * i / 24), zz = R * Math.sin(th);
        g.line(px, py, pz, xx, yy, zz, col, a);
        px = xx; py = yy; pz = zz;
      }
      g.line(sx[end], 0.1, sz[end], sx[end], 0, sz[end], col, a);
    }
    for (let v = 0; v < 6; v++) {
      const o = occ[v] === 1;
      if (cov[v]) for (let i = 0; i < RIM; i += 2) {
        const h = (i + 2) % RIM;
        g.line(sx[v] + RR * rimC[i], 0, sz[v] + RR * rimS[i], sx[v] + RR * rimC[h], 0, sz[v] + RR * rimS[h],
          v === to ? 'pink' : o ? 'white' : 'sky', tgt[v] ? 0.85 : 0.45);
      }
      for (let i = 0; i < RIM; i++)
        g.point(sx[v] + RR * rimC[i], 0, sz[v] + RR * rimS[i], o ? 'white' : 'sky', o ? 0.9 : 0.42, o ? 3.4 : 2.2, tgt[v] === 1);
    }
    const gs = guard; // The three permanent pairs are already ordered.
    const set = '{' + gs.join(',') + '}';
    const atStart = (mask === 0b010101) ? 1 : 0;
    return {
      formula: k ? 'req ' + req + ': ' + from + '->' + to + ' | ' + set : 'start ' + set + ', no request',
      detail: 'covered ' + covered + '/6 by closed neighbourhoods',
      value: 'covered ' + covered + '/6',
      metrics: { k, covered, guardMask: mask, request: k ? req : -1, from, to, atStart, guards: gs[0] * 100 + gs[1] * 10 + gs[2] }
    };
  };
}, { yaw: [21, 40], pitch: [39, 52] })); }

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
      g.line(X, py, pz, X, ny, nz, 'white', act === 3 ? 1 : 0.8);
      py = ny; pz = nz;
    }
    const top = yMap(phi(t, 0));
    // Phi(t,0) is constant on x²+y²=t². The plane is tangent to that
    // contour at its own summit; the fall from the centre is exactly t².
    if (t !== 0) {
      const apex = yMap(phi(0, 0));
      let ax = X, az = 0;
      for (let j = 1; j <= 64; j++) {
        const th = TAU * j / 64, bx = X * Math.cos(th), bz = X * Math.sin(th);
        g.line(ax, top, az, bx, top, bz, 'mint', 0.8);
        ax = bx; az = bz;
      }
      g.line(0, apex, 0, X, apex, 0, 'white', 0.65);
      g.line(X, apex, 0, X, top, 0, 'pink', 1);
      g.line(X - 0.115, apex, 0, X + 0.115, apex, 0, 'white', 0.95);
      g.line(X, apex, -0.095, X, apex, 0.095, 'white', 0.85);
    }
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
      g.point(X, yMap(phi(t, b)), SC * b, 'white', 0.7, 2.4);
    }
    g.point(X, top, 0, 'pink', 1, 5.4, true);
    const F = phi(t, 0), colP = 1 - t * t;
    return {
      formula: 'Phi(t,0) = 1 + (1-t^2) - 1/2 = ' + F.toFixed(3),
      detail: 'rows 1, cols ' + colP.toFixed(3) + ', perm 0.500',
      value: 'peak ' + F.toFixed(3),
      metrics: { t, sectionMax: F, centre: phi(0, 0), gapToCentre: phi(0, 0) - F, columnProduct: colP, permanent: 0.5, rowProduct: 1 }
    };
  };
}, { yaw: [-38, -21], pitch: [25, 19] })); }

// 37 Thin Products: C = AB with a 3-wide middle; every shared middle index k closes one triangle on the edge i -> i.
{ P.registerPlate(makeStudy('subquad_3sum_apsp', function init(g) {
  const NI = 8, NK = 3, BEV = 8, BR = 0.05;
  const eye = 0.12, arcX = new Float64Array(BEV), arcY = new Float64Array(BEV);
  for (let b = 0; b < BEV; b++) {
    const a = Math.PI * ((b + 0.5) / BEV - 0.5);
    arcX[b] = eye * Math.cos(a); arcY[b] = eye * Math.sin(a);
  }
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
    const base = act === 1 ? 0.13 : 0.07;
    for (let k = 0; k < NK; k++) {
      const shared = mask[i] & (1 << k), col = shared ? 'white' : 'pink';
      const stop = shared ? 0 : (eye + 0.09) / Math.hypot(LX, ly[i] - my[k]);
      for (let r = 0; r < NI; r++) {
        const a = r === i ? (shared ? 0.95 : 0.78) : base, f = r === i ? stop : 0;
        const y = my[k] + f * (ly[r] - my[k]);
        if (A[r * NK + k]) g.line(LX, ly[r], LZ, LX * f, y, LZ * f, r === i ? col : 'pink', a);
        if (B[k * NI + r]) g.line(RX * f, y, RZ * f, RX, ly[r], RZ, r === i ? col : 'pink', a);
      }
      // One semicircle for each present factor. Only a product of one
      // leaves an unbroken eye; a lone edge cannot complete the loop.
      for (let b = 0; b < BEV; b++) {
        const left = b >= BEV / 4 && b < 3 * BEV / 4, h = (b + 1) % BEV;
        if (left ? A[i * NK + k] : B[k * NI + i])
          g.line(eye * bc[b], my[k] + eye * bs[b], 0, eye * bc[h], my[k] + eye * bs[h], 0, col, 0.95);
      }
    }
    for (let r = 0; r < NI; r++) {
      g.line(LX, ly[r], LZ, RX, ly[r], RZ, 'sky', r === i ? (act === 3 ? 0.9 : 0.55) : 0.08);
      if (r === i) for (let b = 0; b < BEV; b++) {
        const h = (b + 1) % BEV;
        g.line(LX + BR * bc[b], ly[r] + BR * bs[b], LZ, LX + BR * bc[h], ly[r] + BR * bs[h], LZ, 'sky', 0.9);
        g.line(RX + BR * bc[b], ly[r] + BR * bs[b], RZ, RX + BR * bc[h], ly[r] + BR * bs[h], RZ, 'sky', 0.9);
      }
    }
    for (let r = 0; r < NI; r++) {
      const sel = r === i;
      for (let b = 0; b < BEV; b++) g.point(LX + BR * bc[b], ly[r] + BR * bs[b], LZ, sel ? 'white' : 'pink', sel ? 0.9 : 0.5, sel ? 3.2 : 2.1, !c && sel && b === BEV / 2);
    }
    for (let k = 0; k < NK; k++) {
      const m = (mask[i] >> k) & 1, side = B[k * NI + i] - A[i * NK + k];
      // A lone factor carries its grains only on the occupied half. With no
      // matches nominate the query ends, not an arbitrary middle crystal.
      for (let b = 0; b < BEV; b++) {
        if (side) g.point(side * arcX[b], my[k] + arcY[b], 0, 'pink', 0.72, 2.2);
        else g.point(BR * bc[b], my[k] + BR * bs[b], 0, m ? 'white' : 'ice', m ? 0.95 : 0.32, m ? 4.4 : 2.2, m === 1 && b === 0);
      }
    }
    for (let r = 0; r < NI; r++) {
      const sel = r === i;
      for (let b = 0; b < BEV; b++) g.point(RX + BR * bc[b], ly[r] + BR * bs[b], RZ, sel ? 'white' : 'pink', sel ? 0.9 : 0.5, sel ? 3.2 : 2.1, !c && sel && b === 0);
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
}, { yaw: [-18, 8], pitch: [8, 11] })); }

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
    // Keep the chamber open around the one measured cross-section.
    for (let j = 0; j < BEAMS; j++) {
      const xx = bx[j];
      g.line(mx(xx), my(al * xx), -ZH, mx(xx), my(al * xx), ZH, 'ice', gapA);
      if (j % 4 === 0 && Math.abs(xx - XR) > 1)
        g.line(mx(xx), my(2 * xx), 0, mx(xx), my(al * xx), 0, 'ice', gapA);
    }
    // At x = 10 each interval is one doubling, not a timing sample.
    const rx = mx(XR), ry = my(al * XR);
    g.line(rx, my(2 * XR), 0, rx, ry, 0, 'sky', 0.9);
    g.line(rx, ry, 0, rx, my(3 * XR), 0, 'white', 0.95);
    for (let bit = 2 * XR; bit <= 3 * XR; bit++) {
      const tick = bit % 5 === 0 ? 0.052 : 0.025;
      g.line(rx - tick, my(bit), 0, rx + tick, my(bit), 0, bit < al * XR ? 'sky' : 'white', 0.75);
    }
    // The fixed 9/4 reference is an exponent slope, not a finite cost.
    const ref = my(XR * 9 / 4);
    for (let side = -1; side <= 1; side += 2) {
      g.line(rx + side * 0.045, ref, 0, rx + side * 0.122, ref, 0, 'sky', 0.98);
      g.line(rx + side * 0.122, ref, 0, rx + side * 0.122, ref + 0.036, 0, 'sky', 0.98);
    }
    g.line(rx, ry, -ZH, rx, ry, ZH, 'pink', 0.95);
    g.line(rx - 0.038, ry, 0, rx + 0.038, ry, 0, 'pink', 1);
    for (let j = 0; j < BEAMS; j++) for (let m = 0; m < PINS; m++) {
      const top = m === PINS - 1, y = 2 * bx[j] + (al * bx[j] - 2 * bx[j]) * m / (PINS - 1);
      g.point(mx(bx[j]), my(y), 0, top ? 'white' : 'ice', top ? 0.92 : 0.38, top ? 3.4 : 1.9, top);
    }
    g.point(mx(XR), my(2 * XR), 0, 'sky', 0.95, 4.2);
    g.point(mx(XR), my(al * XR), 0, 'white', 0.95, 5);
    g.point(mx(XR), my(3 * XR), 0, 'pink', 0.95, 4.2);
    const lr = XR * al, cubic = 3 * XR, ratio = Math.pow(2, cubic - lr), factor = ratio.toFixed(1);
    // Carry the same decimal place through alpha and 10 alpha. Near a
    // rounding boundary show more digits until the printed powers agree.
    let digits = 4, exponent = lr.toFixed(digits);
    while (Math.pow(2, cubic - Number(exponent)).toFixed(1) !== factor) exponent = lr.toFixed(++digits);
    return {
      formula: 'n=1024: 2^' + cubic + ' / 2^' + exponent,
      detail: 'cubic/roof ' + factor + 'x; output 2^20',
      value: 'α ' + (Number(exponent) / XR).toFixed(digits + 1),
      metrics: { alpha: al, log2Roof: lr, log2Cubic: cubic, log2Output: 2 * XR, ratioCubicOverRoof: ratio, openWidth: al - 2 }
    };
  };
}, { yaw: [-20, -5], pitch: [10, 16] })); }

// 40 Local Smoothing: a travelling packet u = exp(-(x-t)^2) cos(6(x-t)) crosses the window |x| <= 1; its energy is traced.
{ P.registerPlate(makeStudy('local_smoothing', function init(g) {
  const NS = 192, XM = 3.6, SXC = 0.4, NT = 193, TM = 3, TR = 24, YB = -1.32, YS = 0.73, HW = 0.2, ENV = 120, TRL = 96;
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
  let tc = 0, E = 0;
  const belt = (s, t, p) => {
    const xx = -XM + 2 * XM * s, y = xx - tc;
    p.x = SXC * xx;
    p.y = 0.55 * Math.exp(-y * y) * Math.cos(6 * y);
    p.z = (t - 0.5) * 2 * HW;
    p.alpha = Math.abs(xx) <= 1 ? 1 : 0.5;
  };
  const trace = (s, t, p) => {
    const tau = -TM + (tc + TM) * s;
    p.x = SXC * tau;
    p.y = YB + YS * (s === 1 ? E : at(Et, tau));
    p.z = (t - 0.5) * 2 * HW;
  };
  return function update(x, u, act) {
    tc = x; E = Ew(x);
    g.mesh(192, 4, 'sail', 'foam', act === 1 ? 0.5 : 0.36, belt, false, false);
    if (tc > -TM) g.mesh(144, 2, 'glass', 'ice', act === 3 ? 0.55 : 0.3, trace, false, false);
    // packet envelope +-exp(-(x-t)^2) and the crest line of the energy trace
    for (let i = 0; i < ENV; i++) {
      const x0 = -XM + 2 * XM * i / ENV, x1 = -XM + 2 * XM * (i + 1) / ENV;
      const e0 = 0.55 * Math.exp(-(x0 - tc) * (x0 - tc)), e1 = 0.55 * Math.exp(-(x1 - tc) * (x1 - tc));
      g.line(SXC * x0, e0, 0, SXC * x1, e1, 0, 'foam', 0.2);
      g.line(SXC * x0, -e0, 0, SXC * x1, -e1, 0, 'foam', 0.2);
    }
    let t0 = -TM, h0 = YB + YS * Et[0];
    if (tc > -TM) for (let i = 1; i <= TRL; i++) {
      const t1 = -TM + (tc + TM) * i / TRL, h1 = YB + YS * (i === TRL ? E : at(Et, t1));
      g.line(SXC * t0, h0, 0, SXC * t1, h1, 0, 'ice', 0.7);
      t0 = t1; h0 = h1;
    }
    g.line(SXC * tc, YB, 0, SXC * tc, YB + YS * E, 0, 'pink', 0.95);
    // fixed gate |x| <= 1
    const gx = SXC, gy = 0.7, gz = 0.35, ga = act === 2 ? 0.95 : 0.55;
    for (let s1 = -1; s1 <= 1; s1 += 2) for (let s2 = -1; s2 <= 1; s2 += 2) {
      g.line(s1 * gx, s2 * gy, -gz, s1 * gx, s2 * gy, gz, 'white', ga);
      g.line(s1 * gx, -gy, s2 * gz, s1 * gx, gy, s2 * gz, 'white', ga);
      g.line(-gx, s1 * gy, s2 * gz, gx, s1 * gy, s2 * gz, 'white', ga);
    }
    // A comb on the gate floor folds negative troughs up as well as crests.
    // The teeth are samples of the very same integrand used by Simpson.
    let prev = 0, incoming = 0, outgoing = 0;
    for (let i = 0; i <= 40; i++) {
      const xx = -1 + i / 20, d = xx - tc, v = Math.exp(-d * d) * Math.cos(6 * d);
      const height = -gy + 0.4 * v * v;
      if (i === 0) incoming = v * v;
      if (i === 40) outgoing = v * v;
      if (i) g.line(SXC * (xx - 0.05), prev, gz, SXC * xx, height, gz, 'foam', 0.75);
      if (!(i & 1)) g.line(SXC * xx, -gy, gz, SXC * xx, height, gz, 'foam', 0.45);
      prev = height;
    }
    g.line(SXC * -TM, YB, 0, SXC * TM, YB, 0, 'white', 0.3);
    // For a translated profile, (u²)_t = -(u²)_x. The endpoint teeth
    // give the two fluxes; the trace tangent uses their signed difference.
    g.line(-gx, -gy, gz, -gx, -gy + 0.4 * incoming, gz, 'pink', 1);
    g.line(gx, -gy, gz, gx, -gy + 0.4 * outgoing, gz, 'pink', 1);
    const dt = 0.38, rise = dt * YS * (incoming - outgoing), level = YB + YS * E;
    const tip = SXC * tc, arm = SXC * dt, base = YB - dt * YS - 0.075;
    g.line(tip - arm, level - rise, 0, tip + arm, level + rise, 0, 'pink', 0.95);
    // On the tangent's time scale the difference of these heights equals
    // the rise of its right half. The left tooth is inflow, the right outflow.
    g.line(tip - arm, base, 0, tip + arm, base, 0, 'ice', 0.6);
    for (let j = -1; j <= 1; j += 2) {
      const xx = tip + j * arm / 2, top = base + dt * YS * (j < 0 ? incoming : outgoing);
      g.line(xx, base, 0, xx, top, 0, 'foam', 0.9);
      g.line(xx - 0.052, top, 0, xx + 0.052, top, 0, 'pink', 0.95);
    }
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
      const tau = -TM + (tc + TM) * (j + 0.5) / TR;
      g.point(SXC * tau, YB + YS * at(Et, tau), 0, 'ice', 0.6, 2.2);
    }
    const acc = at(cum, x);
    return {
      formula: 'E(t) = int u^2 dx on [-1,1] = ' + E.toFixed(3),
      detail: 'accumulated ' + acc.toFixed(3) + ' over [-3, t]',
      value: 'E ' + E.toFixed(3),
      metrics: { t: x, energyWindow: E, accumulated: acc, crestSamples: crests, centre: x }
    };
  };
}, { yaw: [-21, 10], pitch: [12, 16] })); }

// 41 The Exponential Question: a complete binary tree of 8 tiers beside the growth curves n and sqrt(n) in log2 work.
{ P.registerPlate(makeStudy('eth_disproof', function init(g) {
  const LV = 8, NN = (1 << LV) - 1, TREE = 1.34, PX0 = 0.84, PXW = 1.28, CS = 40;
  const nx = new Float64Array(NN), ny = new Float64Array(NN), lev = new Int32Array(NN);
  for (let l = 0; l < LV; l++) for (let i = 0; i < (1 << l); i++) {
    const id = (1 << l) - 1 + i;
    nx[id] = ((i + 0.5) / (1 << l) - 0.5) * TREE; ny[id] = 0.9 - 0.2 * l; lev[id] = l;
  }
  const cvx = new Float64Array(CS + 1), cvy = new Float64Array(CS + 1);
  // square-root samples gather toward n = 0, where the slope is steepest
  for (let i = 0; i <= CS; i++) { const nn = 100 * (i / CS) * (i / CS); cvx[i] = PX0 + PXW * nn / 100; cvy[i] = -0.55 + 1.4 * Math.sqrt(nn) / 100; }
  const pX = (n) => PX0 + PXW * n / 100, pY = (v) => -0.55 + 1.4 * v / 100;
  const fork = (s, t, p) => {
    const l = t * (LV - 1), per = Math.pow(2, l) * s, f = per - Math.floor(per);
    p.x = (s - 0.5) * TREE; p.y = 0.9 - 0.2 * l; p.z = 0.1 * (1 - Math.abs(2 * f - 1));
    p.alpha = 1 - 0.78 * t * t;
  };
  return function update(x, u, act) {
    const n = x | 0, sq = Math.sqrt(n), q = n & 7, pnode = 7 + q, lo = q << 4, hi = lo + 15;
    const treeA = act === 3 ? 0.2 : 0.5;
    g.mesh(256, 7, 'glass', 'pink', act === 3 ? 0.2 : 0.3, fork, false, false);
    for (let id = 1; id < NN; id++) {
      const par = (id - 1) >> 1, l = lev[id];
      // Heap indices shifted to the same depth agree exactly along the
      // three-bit prefix and throughout its four remaining binary forks.
      const branch = l <= 3 ? (pnode + 1) >> (3 - l) === id + 1 : (id + 1) >> (l - 3) === pnode + 1;
      const hot = act !== 1 || l <= 1;
      const taper = l < 5 ? 1 : 1 / (1 << (l - 4));
      g.line(nx[par], ny[par], 0, nx[id], ny[id], 0, branch ? 'white' : hot ? 'pink' : 'ice',
        branch ? (l <= 3 ? 0.95 : 0.75 * Math.sqrt(taper)) : (hot ? treeA : 0.1) * taper);
    }
    const first = (1 << (LV - 1)) - 1, left = nx[first + lo], right = nx[first + hi], yLeaf = ny[first];
    g.line(left, yLeaf - 0.044, 0, right, yLeaf - 0.044, 0, 'white', 0.95);
    g.line(left, yLeaf, 0, left, yLeaf - 0.044, 0, 'white', 0.95);
    g.line(right, yLeaf, 0, right, yLeaf - 0.044, 0, 'white', 0.95);
    // growth panel
    const pa = act === 3 ? 0.95 : 0.4;
    g.line(PX0, pY(0), 0, PX0 + PXW, pY(0), 0, 'white', 0.4);
    g.line(PX0, pY(0), 0, PX0, pY(100), 0, 'white', 0.4);
    g.line(pX(0), pY(0), 0, pX(100), pY(100), 0, 'pink', pa);
    // ETH compares against every fixed positive linear slope. Two sample
    // slopes meet sqrt(n) at n = 1/delta², independent of the tree.
    for (let den = 4; den <= 8; den *= 2) {
      const cross = den * den, cx = pX(cross), cy = pY(den);
      g.line(pX(0), pY(0), 0, pX(100), pY(100 / den), 0, 'ice', 0.48);
      const a = n >= cross ? 0.95 : 0.55;
      g.line(cx, cy, 0, cx, pY(0) - 0.08, 0, 'ice', 0.53);
      g.line(cx - 0.043, pY(0) - 0.08, 0, cx + 0.043, pY(0) - 0.08, 0, 'white', a);
      g.line(cx - 0.03, cy, 0, cx + 0.03, cy, 0, 'white', a);
      g.line(pX(n) - 0.038, pY(n / den), 0, pX(n) + 0.038, pY(n / den), 0, 'ice', 0.9);
    }
    for (let i = 0; i < CS; i++) g.line(cvx[i], cvy[i], 0, cvx[i + 1], cvy[i + 1], 0, 'sky', pa);
    // Step off sqrt(n) bits against n bits. Only a square input closes
    // the final interval exactly; never round away a partial interval.
    g.line(pX(n), pY(0), 0, pX(n), pY(sq), 0, 'sky', 0.95);
    g.line(pX(n), pY(sq), 0, pX(n), pY(n), 0, 'white', 0.95);
    for (let j = 2; j < sq; j++)
      g.line(pX(n) - 0.022, pY(j * sq), 0, pX(n) + 0.022, pY(j * sq), 0, 'white', 0.75);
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
}, { yaw: [-10, 8], pitch: [7, 9] })); }

// 42 Around a Plaquette: oriented SU(2) links around a square; one carries diag(e^{it}, e^{-it}); half trace = cos t.
{ P.registerPlate(makeStudy('yang_mills', function init(g) {
  const TK = 48, NV = 32, HW = 0.1, VL = 0.17, D2R = Math.PI / 180;
  const cxs = [-0.7, 0.7, 0.7, -0.7], cys = [-0.7, -0.7, 0.7, 0.7];
  const tx = [1, 0, -1, 0], ty = [0, 1, 0, -1];
  const M = new Float64Array(8), Ma = new Float64Array(8), Ui = new Float64Array(8), Uid = new Float64Array(8);
  // 2x2 complex matrices stored as [a_re,a_im,b_re,b_im,c_re,c_im,d_re,d_im]
  const cmul = (o, a, b) => {
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      const i0 = r * 4, i1 = i0 + 2, j0 = c * 2, j1 = j0 + 4, k = i0 + j0;
      o[k] = a[i0] * b[j0] - a[i0 + 1] * b[j0 + 1] + a[i1] * b[j1] - a[i1 + 1] * b[j1 + 1];
      o[k + 1] = a[i0] * b[j0 + 1] + a[i0 + 1] * b[j0] + a[i1] * b[j1 + 1] + a[i1 + 1] * b[j1];
    }
  };
  Uid[0] = 1; Uid[6] = 1;
  const radius = 0.48, steps = 64, circleX = new Float64Array(steps + 1), circleY = new Float64Array(steps + 1);
  for (let i = 0; i <= steps; i++) {
    circleX[i] = radius * Math.cos(TAU * i / steps);
    circleY[i] = radius * Math.sin(TAU * i / steps);
  }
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
    const tt = x * D2R;
    Ui[0] = Ui[6] = Math.cos(tt); Ui[1] = Math.sin(tt); Ui[7] = -Ui[1];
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
    // On the plaquette face the two diagonal entries are conjugate unit
    // vectors. Their chord bisects at half-trace, one defect from identity.
    const re = radius * half, im = radius * Ma[1];
    for (let i = 0; i < steps; i++)
      g.line(circleX[i], circleY[i], 0, circleX[i + 1], circleY[i + 1], 0, 'mint', 0.35);
    g.line(-radius, 0, 0, radius, 0, 0, 'ice', 0.4);
    g.line(0, -0.035, 0, 0, 0.035, 0, 'white', 0.85);
    g.line(0, 0, 0, re, im, 0, 'mint', 0.95);
    g.line(0, 0, 0, re, -im, 0, 'ice', 0.85);
    g.line(re, -im, 0, re, im, 0, 'white', 0.7);
    g.line(re, 0, 0, radius, 0, 0, 'pink', 0.95);
    g.line(re, -0.045, 0, re, 0.045, 0, 'pink', 1);
    g.line(radius, -0.045, 0, radius, 0.045, 0, 'white', 0.9);
    // Relative Wilson weight of this plaquette at g=1, not a probability.
    // Re tr(I-U) counts both conjugate entries. The full rail is U=I.
    const weight = Math.exp(tr - 2), tip = radius * (2 * weight - 1);
    g.line(-radius, -0.586, 0, radius, -0.586, 0, 'ice', 0.5);
    g.line(-radius, -0.586, 0, tip, -0.586, 0, 'mint', 0.95);
    g.line(-radius, -0.614, 0, -radius, -0.558, 0, 'ice', 0.75);
    g.line(tip, -0.627, 0, tip, -0.545, 0, 'white', 0.95);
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
    g.line(cxs[0], cys[0], 0, cxs[0], cys[0] - 1.4 * VL * half, 1.4 * VL * Ma[1], 'pink', 1);
    if (tt > 0) {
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
    // Increase angle precision only when either rounded reading would change.
    const cosine = half.toFixed(3), defect = (1 - half).toFixed(3);
    let angle = x;
    for (let digits = 2; digits <= 8; digits += 2) {
      const degrees = +x.toFixed(digits), c = Math.cos(degrees * D2R);
      if (c.toFixed(3) === cosine && (1 - c).toFixed(3) === defect) { angle = degrees; break; }
    }
    return {
      formula: '1/2 tr(U1U2U3U4) = cos ' + angle + '°',
      detail: 'defect 1-cos t = ' + defect + '; turn ' + angle + '°',
      value: 'cos ' + cosine,
      metrics: { tDeg: x, halfTrace: half, defect: 1 - half, traceImag: Ma[1] + Ma[7], det, sampleCos: Math.cos(tt) }
    };
  };
}, { yaw: [32, 43], pitch: [10, 14] })); }

// Conditional information at eight equally probable received triples.
// The two halves of an eye use the same radius scale, in bits.
{ P.registerPlate(makeStudy('noisy_bit', function init(g) {
  const small = P.isNarrow(), N = small ? 64 : 112, lanes = small ? 9 : 15;
  const foot = .23, zero = .59, scale = 1.54, step = TAU/8;
  const metrics = {}, result = { formula: 'I(g(X);Y) ≤ 1 − H₂(p)', detail: '', value: '', metrics };
  const arc = new Float64Array(N+1), curl = new Float64Array(N+1);
  const X = new Float64Array(N+1), Y = new Float64Array(N+1);
  const DX = new Float64Array(N+1), DY = new Float64Array(N+1);
  const Z = new Float64Array(N+1), DZ = new Float64Array(N+1);
  for (let i=0; i<=N; i++) {
    const t=i/N;
    arc[i] = i===N ? 0 : Math.sin(PI*t);
    curl[i] = arc[i]*(1-2*t);
  }
  function bits(q) {
    if (!q) return 1;
    return 1+q*Math.log2(q)+(1-q)*Math.log2(1-q);
  }
  function silk(t,v,p) {
    const i=Math.round(N*t), w=2*v-1;
    p.x=X[i]+w*DX[i]; p.y=Y[i]+w*DY[i]; p.z=Z[i]+w*DZ[i];
    p.alpha=.48+.52*arc[i];
  }
  function vane(angle,side,info,dye,lift,focus) {
    const end=zero+scale*info, reach=end-foot;
    for (let i=0; i<=N; i++) {
      const t=i/N, a=arc[i], r=foot+reach*t;
      const dir=angle+side*(.047*t+.189*a)+.19*curl[i];
      const c=Math.cos(dir), s=Math.sin(dir), width=.127*r*a;
      X[i]=r*c; Y[i]=r*s; Z[i]=side*lift*curl[i];
      DX[i]=-width*s; DY[i]=width*c; DZ[i]=.066*a;
    }
    g.mesh(N,6,'sail',dye,.24+.16*focus,silk,false,false);
    for (let j=0; j<lanes; j++) {
      const w=2*j/(lanes-1)-1, edge=!j || j===lanes-1;
      const power=(edge ? .56 : !w ? .65 : .135)*(.85+.32*focus);
      let ax=X[0], ay=Y[0], az=0;
      for (let i=1; i<=N; i++) {
        const bx=X[i]+w*DX[i], by=Y[i]+w*DY[i], bz=Z[i]+w*DZ[i];
        g.line(ax,ay,az,bx,by,bz,!w && focus ? 'white' : dye,power*(.61+.39*arc[i]));
        ax=bx; ay=by; az=bz;
      }
    }
    g.point(X[N],Y[N],0,dye,.95,focus ? 4.8 : 3.8,true);
  }
  return function update(x,u,act) {
    const p=x, q=1-p, same=p*p*(3-2*p), split=p*p+2*p*q*q;
    const single=bits(p), all=bits(same), mixed=bits(split);
    const majority=(all+3*mixed)/4;
    const lift=.37+.38*single;
    let ax=zero, ay=0;
    for (let i=1; i<=N*2; i++) {
      const a=PI*i/N, bx=zero*Math.cos(a), by=zero*Math.sin(a);
      g.line(ax,ay,0,bx,by,0,'ice',.46);
      ax=bx; ay=by;
    }
    // Opposite spokes correspond to complementary observations.
    for (let k=0; k<8; k++) {
      const unanimous=k%4===0, angle=PI/2-step*k;
      const val=unanimous ? all : mixed, c=Math.cos(angle), s=Math.sin(angle);
      const focus=unanimous && (act!==1 || P.REDUCED_MOTION) ? 1 : 0;
      vane(angle,1,single,'mint',lift,0);
      vane(angle,-1,val,'floss',lift,focus);
      const a=zero+scale*single, b=zero+scale*val;
      const dc=.047, cx=Math.cos(angle+dc), cy=Math.sin(angle+dc);
      const dx=Math.cos(angle-dc), dy=Math.sin(angle-dc);
      g.line(a*cx,a*cy,0,b*dx,b*dy,0,'ice',.72);
      g.line((zero-.043)*c,(zero-.043)*s,0,(zero+.043)*c,(zero+.043)*s,0,'ice',.94);
      g.point(foot*c,foot*s,0,'ice',.58,2.6,true);
    }
    metrics.p=p; metrics.unanimousError=same; metrics.splitError=split;
    metrics.unanimousBits=all; metrics.splitBits=mixed;
    metrics.coordinate=single; metrics.majority=majority; metrics.difference=single-majority;
    metrics.unanimousCount=2; metrics.splitCount=6;
    result.detail='one '+single.toFixed(4)+' · majority '+majority.toFixed(4)+' bits';
    result.value='p = '+p.toFixed(4);
    return result;
  };
}, { yaw: [-13,14], pitch: [20,-16], axis: [0,.125,.25,.5] })); }

// The Last Wishbone
{ P.registerPlate(makeStudy('forbidden_paths', function init(g) {
  // Spine 0--1--2--3. Even tips hang from 0, odd tips from 3.
  const adj = new Uint16Array(12), size = new Uint8Array(4096);
  const complete = new Uint8Array(4096), stable = new Uint8Array(4096);
  complete[0] = stable[0] = 1;
  for (let m = 1; m < 4096; m++) size[m] = 1 + size[m & (m - 1)];
  function join(i, j) {
    adj[i] |= 1 << j; adj[j] |= 1 << i;
  }
  function induced(m) {
    let ends = 0;
    for (let bits = m; bits; bits &= bits - 1) {
      const bit = bits & -bits, d = size[adj[31 - Math.clz32(bit)] & m];
      if (d === 1) ends |= bit;
      else if (d !== 2) return false;
    }
    if (size[ends] !== 2) return false;
    // The degrees alone also admit a shorter path plus a cycle.
    let at = ends & -ends;
    while (at) {
      m ^= at;
      at = adj[31 - Math.clz32(at)] & m;
    }
    return !m;
  }
  let current = -1, focus, rings, result;
  function examine(k) {
    current = k;
    adj.fill(0);
    join(0, 1); join(1, 2); join(2, 3);
    for (let i = 0; i < 8; i++) {
      join(4 + i, i & 1 ? 3 : 0);
      if (i < k) join(4 + i, i & 1 ? 2 : 1);
    }
    let copies = 0, tested = 0, clique = 0;
    rings = focus = 0;
    for (let m = 1; m < 4096; m++) {
      const rest = m & (m - 1), neighbours = adj[31 - Math.clz32(m ^ rest)] & rest;
      complete[m] = complete[rest] && neighbours === rest;
      stable[m] = stable[rest] && !neighbours;
      if (complete[m] && size[m] > clique) clique = size[m];
      if (stable[m] && size[m] > size[rings]) rings = m;
      if (size[m] === 6) {
        tested++;
        if (induced(m)) {
          if (!copies) focus = m;
          copies++;
        }
      }
    }
    // If none survive, keep the last five-edge walk and expose its chords.
    if (!copies) focus = 15 | (3 << 10);
    const chords = size[adj[1] & focus] + size[adj[2] & focus] - 4;
    result = {
      formula: copies ? 'Induced P₆: ' + copies + ' of ' + tested + ' sets' : 'P₆-free · 0 of ' + tested + ' sets',
      detail: 'Clique ' + clique + ' · independent ' + size[rings] + ' · chords ' + chords,
      value: k + ' braces',
      metrics: { braces: k, edges: 11 + k, tested, copies, clique, independent: size[rings],
        selected: focus, chords, free: +(copies === 0) }
    };
  }

  // Four concentric bows on each side. The two banks of a bow
  // meet at exactly one tip, even as the tip slides round the bend.
  const N = 72, C = 40;
  const X = new Float64Array(N + 1), Y = new Float64Array(N + 1), Z = new Float64Array(N + 1);
  const NX = new Float64Array(N + 1), NY = new Float64Array(N + 1);
  const rib = new Float64Array(N + 1), flute = new Float64Array(N + 1);
  const cx = new Float64Array(C + 1), cy = new Float64Array(C + 1);
  for (let j = 0; j <= N; j++) {
    rib[j] = Math.sin(PI * j / N); flute[j] = Math.sin(TAU * j / N);
  }
  for (let j = 0; j <= C; j++) {
    cx[j] = .093 * Math.cos(TAU * j / C); cy[j] = .093 * Math.sin(TAU * j / C);
  }
  function pin(i, x, y, z) {
    const hit = !!(focus & (1 << i));
    g.point(x, y, z, hit ? 'white' : 'ice', hit ? 1 : .72, hit ? 7.6 : 4.6, hit);
    if (rings & (1 << i)) for (let j = 0; j < C; j++)
      g.line(x + cx[j], y + cy[j], z, x + cx[j + 1], y + cy[j + 1], z, 'mint', 1.02);
  }
  let width, twist;
  function pleat(i, v, p) {
    const d = v - .5, w = d * width * (.07 + .93 * rib[i]);
    p.x = X[i] + w * NX[i]; p.y = Y[i] + w * NY[i];
    p.z = Z[i] + w * twist * flute[i] + .095 * (1 - 4 * d * d) * rib[i];
  }
  function blade(t, v, p) { pleat(Math.round(t * N), v, p); }
  const a = {}, b = {};
  function hem(v, ink, strength) {
    pleat(0, v, a);
    for (let j = 1; j <= N; j++) {
      pleat(j, v, b);
      g.line(a.x, a.y, a.z, b.x, b.y, b.z, ink, strength);
      a.x = b.x; a.y = b.y; a.z = b.z;
    }
  }
  function edge(brace, hit, side, scale) {
    width = scale * (brace ? .12 : hit ? .23 : .167);
    twist = side * (brace ? -1.6 : 1.4);
    const ink = brace ? 'pink' : hit ? 'ice' : 'sky';
    for (let j = 0; j <= N; j++) {
      const l = j ? j - 1 : 0, r = j < N ? j + 1 : N;
      const dx = X[r] - X[l], dy = Y[r] - Y[l], len = Math.hypot(dx, dy);
      NX[j] = -dy / len; NY[j] = dx / len;
      if (j) g.line(X[l], Y[l], Z[l], X[j], Y[j], Z[j], hit && !brace ? 'white' : ink, hit ? 1.22 : .53);
    }
    g.mesh(N, 10, hit ? 'petal' : 'glass', ink, hit ? .56 : .33, blade);
    hem(0, ink, hit ? .84 : .35); hem(1, ink, hit ? .84 : .35);
  }
  return function update(x, u, act) {
    const k = Math.round(x);
    if (current !== k) examine(k);
    const gap = .38 + .16 * u, h = .68 + .43 * u;
    const sweep = P.REDUCED_MOTION ? 0 : .24 * (1 - 2 * u);
    for (let j = 0; j <= N; j++) {
      X[j] = gap * (2 * j / N - 1); Y[j] = -h - .25 * rib[j]; Z[j] = .22 * rib[j];
    }
    edge(false, true, 1, .63);
    for (let s = 0; s < 2; s++) {
      const side = 2 * s - 1;
      pin(s ? 3 : 0, side * gap, h, 0);
      pin(s ? 2 : 1, side * gap, -h, 0);
      for (let j = 0; j <= N; j++) {
        X[j] = side * (gap - .21 * rib[j]); Y[j] = h * (1 - 2 * j / N); Z[j] = .3 * rib[j];
      }
      edge(false, true, side, .69);
      for (let r = 0; r < 4; r++) {
        const index = 2 * r + s, i = 4 + index, hit = !!(focus & (1 << i));
        const reach = (.57 + r * .495) * (1.13 - .26 * u);
        const shut = P.REDUCED_MOTION ? +(index < k) : sm(x - index);
        const theta = 1.32 + .62 * shut + .066 * r;
        for (let bank = 0; bank <= +(index < k); bank++) {
          const start = bank ? PI : 0;
          for (let j = 0; j <= N; j++) {
            const angle = j === N ? theta : start + (theta - start) * j / N;
            const out = j ? reach * Math.sin(angle) : 0, c = Math.cos(angle);
            X[j] = side * (gap + out);
            Y[j] = c * (h + out * (.59 + sweep));
            Z[j] = out * (.34 * c + side * sweep);
          }
          edge(!!bank, hit, side, .77 + .12 * r);
        }
        pin(i, X[N], Y[N], Z[N]);
      }
    }
    return result;
  };
}, { yaw: [-9, 9], pitch: [7, -6], axis: [0, 4, 7, 8] })); }

// Two equally likely signs. Both players can move anywhere in [-1,1].
// The two trees condition on one's own sign, not on the player's identity.
{ P.registerPlate(makeStudy('convex_games', function init(g) {
  const unit = .46, hub = .595, rail = .28, base = -.99, fork = -.41;
  const p = {}, q = {};
  let sign, outcome, weight, centre, target, spread, rise;

  // The lower branches split at the signal; each outer bend is a possible
  // opponent action. Both upper branches end at the same weighted mean.
  function branch(t, v, out) {
    const w = 2 * v - 1, wave = Math.sin(Math.PI * t);
    const f = t * t * (3 - 2 * t), toe = .18 * sign;
    const stem = centre + unit * (toe + (outcome - toe) * f);
    const width = (.013 + .095 * weight) * wave;
    out.x = stem + w * width;
    out.y = base + (fork - base) * t;
    out.z = sign * wave * (.132 * outcome + spread + .048 * (1 - w * w));
  }
  function returnArc(t, v, out) {
    const w = 2 * v - 1, wave = Math.sin(Math.PI * t), f = t * t * (3 - 2 * t);
    const width = (.013 + .095 * weight) * wave;
    out.x = centre + unit * (outcome + (target - outcome) * f) + width * w;
    out.y = fork + (rail - fork) * t;
    out.z = sign * wave * (.26 * outcome - spread + .048 * (1 - w * w));
  }
  function wing(fn, dye) {
    const gain = .21 + .79 * weight;
    g.mesh(48, 8, 'sail', dye, .32 * gain, fn, false, false);
    for (let j = 0; j <= 8; j++) {
      const v = j / 8, strength = gain * (!j || j === 8 ? .61 : j === 4 ? .43 : .18);
      fn(0, v, p);
      for (let i = 1; i <= 48; i++) {
        fn(i / 48, v, q);
        g.line(p.x, p.y, p.z, q.x, q.y, q.z, dye, strength);
        p.x = q.x; p.y = q.y; p.z = q.z;
      }
    }
  }
  function square(t, v, out) {
    out.x = centre + sign * (unit - t * rise);
    out.y = rail + rise * v;
    out.z = 0;
  }
  function panel(s, mismatch) {
    sign = s;
    centre = sign * hub;
    target = sign * (1 - 2 * mismatch);
    const follow = centre + sign * unit, best = centre + unit * target;
    rise = 2 * unit * mismatch;
    const root = centre + .18 * sign * unit;
    g.point(root, base, 0, 'ice', .85, 4.7, true);
    for (let j = 0; j < 2; j++) {
      outcome = j ? -sign : sign;
      weight = j ? mismatch : 1 - mismatch;
      const dye = j ? 'floss' : 'mint';
      if (weight > 0) {
        wing(branch, dye); wing(returnArc, dye);
        g.point(centre + unit * outcome, fork, 0, dye, .24 + .65 * weight, 2.3 + 4.2 * weight, true);
      }
      // Fixed short crosscuts mark the two endpoints even at probability zero.
      const end = centre + unit * outcome;
      g.line(end - .041, fork, 0, end + .041, fork, 0, dye, .53);
    }
    g.line(centre - unit, rail, 0, centre + unit, rail, 0, 'ice', .36);
    for (let j = -4; j <= 4; j++) {
      const x = centre + unit * j / 4;
      g.line(x, rail, 0, x, rail - (j ? .031 : .067), 0, 'ice', j ? .37 : .69);
    }
    if (rise > 0) {
      // In a unit square the side is |signal - best reply| / 2.
      g.mesh(12, 12, 'sail', 'mint', .23, square, false, false);
      const threads = Math.max(1, Math.ceil(31 * mismatch));
      for (let j = 0; j <= threads; j++) {
        const t = j / threads, x = follow - sign * rise * t, y = rail + rise * t;
        const edge = j === 0 || j === threads;
        g.line(x, rail, 0, x, rail + rise, 0, 'mint', edge ? .76 : .21);
        g.line(follow, y, 0, best, y, 0, 'foam', edge ? .71 : .14);
      }
      g.line(follow, rail, 0, best, rail + rise, 0, 'ice', .48);
      g.point(follow, rail, 0, 'floss', .72, 3.9, false);
      g.point(best, rail + rise, 0, 'mint', .55 + .33 * mismatch, 3.5 + 2 * mismatch, true);
    }
    g.point(best, rail, 0, 'white', .93, 5.7, true);
  }
  const num = n => String(+n.toFixed(4));
  return function update(x, u, act) {
    const mean = 1 - 2 * x;
    const followCost = x, fixedCost = .25, bestCost = x * (1 - x);
    const swapGain = x * x, fixedGain = Math.max(0, followCost - fixedCost);
    spread = P.REDUCED_MOTION ? 0 : .14 * Math.sin(Math.PI * u);
    panel(-1, x); panel(1, x);
    return {
      formula: 'Swap gain ' + num(swapGain) + ' · fixed ' + num(fixedGain),
      detail: 'Follow ' + num(followCost) + ' · conditional ' + num(bestCost),
      value: 'reply +: ' + num(mean),
      metrics: { mismatch:x, equalPair:(1 - x) / 2, oppositePair:x / 2,
        replyPlus:mean, replyMinus:-mean, followCost, fixedCost, bestCost, swapGain,
        fixedGain, coarse:x <= .25, correlated:x === 0 }
    };
  };
}, { yaw: [-8, 10], pitch: [8, -12], axis: [0, .25, .5, 1] })); }
