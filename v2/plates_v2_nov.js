// v2 nov batch: aaronson_ambainis, navier_stokes, grh_anthropic, vp_neq_vnp, quantum_ip, strassen_euclidean,
// omega_nine_fourths, polygon_vc6, strongly_poly_lp, poly_hirsch_disproof, hadwiger_cover_3d, google_factoring.
// Joined inside the shell IIFE after makeStudy; every plate keeps its tables and scratch in init(g).

// 43 Influential Coordinate: f = (4x1+2x2+x3+...+x7)/11 on all 128 sign vectors; veils split by the chosen sign.
{ P.registerPlate(makeStudy('aaronson_ambainis', function init(g) {
  const W = [4, 2, 1, 1, 1, 1, 1], DEN = 11, GRAY = [0, 1, 3, 2, 6, 7, 5, 4];
  const VW = 0.8, VH = 1.3, ZS = 0.55, GAPS = [0.22, 0.42, 0.7];
  const SEL_R = 5, SEL_C = 5; // gray index 5 -> bits 111: all other bits +1
  // brute-force influences over all 128 sign vectors, once
  const infl = new Float64Array(7);
  let variance = 0;
  {
    let m1 = 0, m2 = 0;
    for (let v = 0; v < 128; v++) {
      let f = 0;
      for (let k = 0; k < 7; k++) f += W[k] * ((v >> k & 1) ? 1 : -1);
      m1 += f / DEN; m2 += f * f / (DEN * DEN);
      for (let i = 0; i < 7; i++) {
        const s = (v >> i & 1) ? 1 : -1;
        const fp = f + W[i] * (1 - s), fm = f - W[i] * (1 + s); // x_i forced to +1 and to -1
        const d = (fp - fm) / DEN / 2;
        infl[i] += d * d / 128;
      }
    }
    m1 /= 128; variance = m2 / 128 - m1 * m1;
  }
  let totalInf = 0; for (let i = 0; i < 7; i++) totalInf += infl[i];
  const base = new Float64Array(64), lo = new Float64Array(64), hi = new Float64Array(64);
  const others = new Int32Array(6);
  let wi = 4, half = 0.6;
  const veil = (side) => (s, t, p) => {
    const q = Math.round(s * 7), r = Math.round(t * 7);
    const f = (side ? hi : lo)[r * 8 + q];
    p.x = (side ? half : -half) + (s - 0.5) * VW;
    p.y = (t - 0.5) * VH;
    p.z = ZS * f;
  };
  const evL = veil(0), evR = veil(1);
  return function update(x, u, act) {
    const ci = (x | 0) - 1;
    wi = W[ci];
    for (let k = 0, m = 0; k < 7; k++) if (k !== ci) others[m++] = k;
    for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) {
      const gr = GRAY[r], gc = GRAY[q];
      let sum = 0;
      for (let b = 0; b < 3; b++) {
        sum += W[others[b]] * ((gr >> b & 1) ? 1 : -1);
        sum += W[others[3 + b]] * ((gc >> b & 1) ? 1 : -1);
      }
      base[r * 8 + q] = sum;
      lo[r * 8 + q] = (sum - wi) / DEN;
      hi[r * 8 + q] = (sum + wi) / DEN;
    }
    half = VW / 2 + GAPS[act - 1] / 2;
    g.mesh(7, 7, 'glass', 'sky', act === 1 ? 0.3 : 0.38, evL, false, false);
    g.mesh(7, 7, 'glass', 'sky', act === 1 ? 0.3 : 0.38, evR, false, false);
    const pairAl = act === 2 ? 0.24 : 0.13;
    for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) {
      const y = ((r / 7) - 0.5) * VH, xl = -half + (q / 7 - 0.5) * VW, xr = half + (q / 7 - 0.5) * VW;
      const sel = r === SEL_R && q === SEL_C;
      g.line(xl, y, ZS * lo[r * 8 + q], xr, y, ZS * hi[r * 8 + q], sel ? 'white' : 'sky', sel ? 0.95 : pairAl);
    }
    for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) {
      const y = ((r / 7) - 0.5) * VH, sel = r === SEL_R && q === SEL_C;
      g.point(-half + (q / 7 - 0.5) * VW, y, ZS * lo[r * 8 + q], sel ? 'white' : 'sky', sel ? 0.95 : 0.55, sel ? 4 : 2.2, sel);
    }
    for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) {
      const y = ((r / 7) - 0.5) * VH, sel = r === SEL_R && q === SEL_C;
      g.point(half + (q / 7 - 0.5) * VW, y, ZS * hi[r * 8 + q], sel ? 'white' : 'sky', sel ? 0.95 : 0.55, sel ? 4 : 2.2, sel);
    }
    // weight bars below the veils
    for (let k = 0; k < 7; k++) {
      const bx = (k - 3) * 0.2, h = 0.55 * W[k] / 4, sel = k === ci;
      const col = sel ? 'white' : 'sky', al = sel ? 0.9 : act === 3 ? 0.4 : 0.25;
      g.line(bx, -1.0, 0, bx, -1.0 + h, 0, col, al);
      g.point(bx, -1.0, 0, col, al + 0.1, 1.8);
      g.point(bx, -1.0 + h / 2, 0, col, al + 0.1, 1.8);
      g.point(bx, -1.0 + h, 0, col, al + 0.15, sel ? 3.6 : 2.4);
    }
    const w2 = wi * wi;
    return {
      formula: 'Inf' + (ci + 1) + '=(' + wi + '/11)^2=' + w2 + '/121',
      detail: 'flip moves f by ' + (2 * wi) + '/11; sum Inf=25/121',
      value: w2 + '/121',
      metrics: { coordinate: ci + 1, weight: wi, deltaF: 2 * wi / DEN, influence: infl[ci], totalInfluence: totalInf, variance, influenceOverVariance: infl[ci] / variance },
      ticks: ['1/121', '16/121']
    };
  };
})); }

// 44 Unforced Vortices: 2D Taylor-Green psi = sin x sin y exp(-t/4); streamline contours keep plan shape, lose height.
{ P.registerPlate(makeStudy('navier_stokes', function init(g) {
  const PI = Math.PI, NU = 0.125, ZH = 0.5, LEV = [0.3, 0.6, 0.9], NS = 24;
  const CXY = new Float64Array(3 * NS * 2);
  for (let li = 0; li < 3; li++) {
    const c = LEV[li], half = PI / 2 - Math.asin(c);
    for (let k = 0; k < NS; k++) {
      const lower = k < 12, tau = PI * (lower ? k + 0.5 : 23 - k + 0.5) / 12;
      const xx = PI / 2 - half * Math.cos(tau), sy = Math.asin(c / Math.sin(xx));
      CXY[(li * NS + k) * 2] = xx;
      CXY[(li * NS + k) * 2 + 1] = lower ? sy : PI - sy;
    }
  }
  // finer closed outline of each streamline (same level curve, both turning points included) for the drawn contour
  const NB = 32, NL = 2 * NB, CXF = new Float64Array(3 * NL * 2);
  for (let li = 0; li < 3; li++) {
    const c = LEV[li], half = PI / 2 - Math.asin(c);
    for (let k = 0; k < NL; k++) {
      const lower = k <= NB, i = lower ? k : NL - k, xx = PI / 2 - half * Math.cos(PI * i / NB);
      const sy = Math.asin(Math.min(1, c / Math.sin(xx)));
      CXF[(li * NL + k) * 2] = xx;
      CXF[(li * NL + k) * 2 + 1] = lower ? sy : PI - sy;
    }
  }
  // shape integrals once: mean |u|^2 and max divergence by central differences on a 24 x 24 grid
  let meanU2 = 0, maxSpeed = 0, maxDiv = 0;
  {
    const N = 24, h = 2 * PI / N, e = 1e-4;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const X = (i + 0.5) * h, Y = (j + 0.5) * h;
      const ux = Math.sin(X) * Math.cos(Y), uy = -Math.cos(X) * Math.sin(Y);
      const sp = ux * ux + uy * uy; meanU2 += sp / (N * N); if (Math.sqrt(sp) > maxSpeed) maxSpeed = Math.sqrt(sp);
      const dux = (Math.sin(X + e) * Math.cos(Y) - Math.sin(X - e) * Math.cos(Y)) / (2 * e);
      const duy = (-Math.cos(X) * Math.sin(Y + e) + Math.cos(X) * Math.sin(Y - e)) / (2 * e);
      const dv = Math.abs(dux + duy); if (dv > maxDiv) maxDiv = dv;
    }
  }
  let A = 1, hs = 1;
  const sheet = (s, t, p) => {
    const X = 2 * PI * s, Y = 2 * PI * t, psi = Math.sin(X) * Math.sin(Y) * A;
    p.x = (X - PI) / PI; p.y = (Y - PI) / PI; p.z = ZH * hs * psi;
    p.alpha = 0.3 + 0.5 * Math.abs(psi);
  };
  return function update(x, u, act) {
    A = Math.exp(-2 * NU * x);
    hs = act === 1 ? 0.3 : 1;
    g.mesh(40, 40, 'sail', 'pink', 0.42, sheet, false, false);
    const edge = 0.35;
    g.line(-1, 0, 0, 1, 0, 0, 'pink', edge); g.line(0, -1, 0, 0, 1, 0, 'pink', edge);
    g.line(-1, -1, 0, 1, -1, 0, 'white', 0.2); g.line(1, -1, 0, 1, 1, 0, 'white', 0.2);
    g.line(1, 1, 0, -1, 1, 0, 'white', 0.2); g.line(-1, 1, 0, -1, -1, 0, 'white', 0.2);
    for (let ci = 0; ci < 2; ci++) for (let cj = 0; cj < 2; cj++) {
      const sg = (ci + cj) & 1 ? -1 : 1, ox = ci * PI, oy = cj * PI;
      for (let li = 0; li < 3; li++) {
        const hz = ZH * hs * sg * LEV[li] * A, last = li === 2;
        for (let k = 0; k < NL; k++) {
          const k2 = (k + 1) % NL, a = (li * NL + k) * 2, b = (li * NL + k2) * 2;
          g.line((ox + CXF[a] - PI) / PI, (oy + CXF[a + 1] - PI) / PI, hz, (ox + CXF[b] - PI) / PI, (oy + CXF[b + 1] - PI) / PI, hz, 'white', 0.5);
        }
        // arrowhead at sample 5 along the flow (counter-clockwise for +, clockwise for -)
        const ka = sg > 0 ? 5 : NS - 6, kb = sg > 0 ? 6 : NS - 7;
        const a = (li * NS + ka) * 2, b = (li * NS + kb) * 2;
        const ax = (ox + CXY[a] - PI) / PI, ay = (oy + CXY[a + 1] - PI) / PI, bx = (ox + CXY[b] - PI) / PI, by = (oy + CXY[b + 1] - PI) / PI;
        const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
        g.line(bx, by, hz, bx - 0.05 * ux + 0.03 * uy, by - 0.05 * uy - 0.03 * ux, hz, 'white', 0.8);
        g.line(bx, by, hz, bx - 0.05 * ux - 0.03 * uy, by - 0.05 * uy + 0.03 * ux, hz, 'white', 0.8);
        for (let kk = 0; kk < NS; kk++) {
          const k3 = sg > 0 ? kk : NS - 1 - kk, c = (li * NS + k3) * 2;
          g.point((ox + CXY[c] - PI) / PI, (oy + CXY[c + 1] - PI) / PI, hz, sg > 0 ? 'pink' : 'white', last ? 0.8 : 0.5, last ? 2.6 : 1.9, last);
        }
      }
    }
    // amplitude bars at t = 0, 4 and now
    const bars = [1, Math.exp(-1), A];
    for (let b = 0; b < 3; b++) {
      const bx = 1.15 + 0.1 * b, hh = 1.2 * bars[b], col = b === 2 ? 'white' : 'pink';
      g.line(bx, -0.9, 0, bx, -0.9 + hh, 0, col, b === 2 ? 0.9 : 0.4);
      g.point(bx, -0.9 + hh, 0, col, 0.85, 3);
    }
    return {
      formula: 'psi=sin x sin y e^(-t/4)',
      detail: 'peak psi ' + A.toFixed(3) + ', energy ' + (0.5 * meanU2 * A * A).toFixed(4),
      value: 'A=' + A.toFixed(3),
      metrics: { time: x, amplitude: A, peakPsi: A, peakVorticity: 2 * A, kineticEnergy: 0.5 * meanU2 * A * A, peakSpeed: maxSpeed * A, maxDivergence: maxDiv },
      ticks: ['t=0', 't=4', 't=8']
    };
  };
})); }

// 45 An L-Series in Profile: partial sums of sum_{k<64} (-1)^k (2k+1)^(-1/2 - it), one per depth, ribbon between them.
{ P.registerPlate(makeStudy('grh_anthropic', function init(g) {
  const NT = 64, ZR = 1.8, WD = 0.035, CXO = 0.35, SC = 1.0;
  const LN = new Float64Array(NT), AM = new Float64Array(NT);
  for (let k = 0; k < NT; k++) { LN[k] = Math.log(2 * k + 1); AM[k] = Math.pow(2 * k + 1, -0.5); }
  const PR = new Float64Array(NT), PI_ = new Float64Array(NT);
  const zOf = (k) => (k / (NT - 1) - 0.5) * ZR;
  const px = (k) => (PR[k] - CXO) * SC, py = (k) => PI_[k] * SC;
  const ribbon = (s, t, p) => {
    const idx = s * (NT - 1);
    let j = Math.floor(idx); if (j > NT - 2) j = NT - 2;
    const f = idx - j;
    const dx = px(j + 1) - px(j), dy = py(j + 1) - py(j), l = Math.hypot(dx, dy) || 1;
    p.x = px(j) + dx * f - dy / l * (t - 0.5) * WD;
    p.y = py(j) + dy * f + dx / l * (t - 0.5) * WD;
    p.z = zOf(j) + ZR / (NT - 1) * f;
  };
  return function update(x, u, act) {
    let re = 0, im = 0;
    for (let k = 0; k < NT; k++) {
      const a = x * LN[k], sg = (k & 1) ? -1 : 1;
      re += sg * AM[k] * Math.cos(a); im -= sg * AM[k] * Math.sin(a); // (2k+1)^(-it) = cos(t ln) - i sin(t ln)
      PR[k] = re; PI_[k] = im;
    }
    g.mesh(63, 2, 'tube', 'ice', 0.45, ribbon, false, false);
    const zb = -1.0;
    for (let k = 0; k < NT - 1; k++) {
      const hot = act === 1 ? k < 4 : act === 2 ? k >= 56 : false;
      g.line(px(k), py(k), zOf(k), px(k + 1), py(k + 1), zOf(k + 1), hot ? 'white' : 'ice', hot ? 0.9 : 0.35);
      g.line(px(k), py(k), zb, px(k + 1), py(k + 1), zb, 'ice', act === 3 ? 0.4 : 0.14);
    }
    g.line(px(NT - 1), py(NT - 1), zOf(NT - 1), px(NT - 1), py(NT - 1), zb, 'white', act === 3 ? 0.9 : 0.4);
    g.line(0 - CXO * SC, 0, zb, 1 * SC - CXO * SC, 0, zb, 'ice', 0.12);
    for (let k = 0; k < NT; k++) {
      const last = k >= NT - 2;
      g.point(px(k), py(k), zOf(k), last ? 'white' : 'ice', last ? 0.95 : 0.6, last ? 4 : 2.4, last);
      if (k < NT - 1) for (let m = 1; m <= 3; m++) {
        const f = m / 4, tg = k >= NT - 3;
        g.point(px(k) + (px(k + 1) - px(k)) * f, py(k) + (py(k + 1) - py(k)) * f, zOf(k) + ZR / (NT - 1) * f, tg ? 'white' : 'ice', tg ? 0.8 : 0.3, tg ? 2.6 : 1.6, tg);
      }
    }
    const e = NT - 1, ab = Math.hypot(PR[e], PI_[e]);
    const f4 = Math.hypot(PR[3], PI_[3]);
    return {
      formula: 'S64(1/2+it), t=' + x.toFixed(2),
      detail: '|S|=' + ab.toFixed(3) + ', last term ' + AM[e].toFixed(3),
      value: PR[e].toFixed(3) + (PI_[e] < 0 ? '-' : '+') + Math.abs(PI_[e]).toFixed(3) + 'i',
      metrics: { height: x, re: PR[e], im: PI_[e], modulus: ab, lastTerm: AM[e], modulusAfterFour: f4, terms: NT },
      ticks: ['0', '8', '16']
    };
  };
})); }

// 46 Determinant vs Permanent: six permutation lanes of the 3x3 matrix (diagonal d, off-diagonal 1); odd lanes twist in the determinant bundle.
{ P.registerPlate(makeStudy('vp_neq_vnp', function init(g) {
  const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const SIGN = new Int32Array(6), FIX = new Int32Array(6), PROD = new Float64Array(6);
  for (let p = 0; p < 6; p++) {
    const q = PERMS[p]; let inv = 0, fx = 0;
    for (let i = 0; i < 3; i++) { if (q[i] === i) fx++; for (let j = i + 1; j < 3; j++) if (q[i] > q[j]) inv++; }
    SIGN[p] = inv & 1 ? -1 : 1; FIX[p] = fx;
  }
  const LV = [-0.2, 0, 0.2], SX = [-1, -0.5, 0, 0.5, 1], BOFF = [0.55, -0.55];
  const KY = new Float64Array(6 * 5), ZL = new Float64Array(6);
  for (let p = 0; p < 6; p++) {
    ZL[p] = (p - 2.5) * 0.12;
    const e = (p - 2.5) * 0.06, q = PERMS[p];
    KY[p * 5] = e; KY[p * 5 + 1] = LV[q[0]]; KY[p * 5 + 2] = LV[q[1]]; KY[p * 5 + 3] = LV[q[2]]; KY[p * 5 + 4] = e;
  }
  const sm = (v) => { v = v < 0 ? 0 : v > 1 ? 1 : v; return v * v * (3 - 2 * v); };
  const yAt = (p, xx) => {
    let k = Math.floor((xx + 1) / 0.5); if (k > 3) k = 3;
    const f = (xx + 1) / 0.5 - k;
    return KY[p * 5 + k] + (KY[p * 5 + k + 1] - KY[p * 5 + k]) * sm(f);
  };
  const phiAt = (xx) => Math.PI * sm((xx - 0.1) / 0.7);
  const alp = new Float64Array(12);
  const fns = [];
  for (let b = 0; b < 2; b++) for (let p = 0; p < 6; p++) {
    const twist = b === 1 && SIGN[p] < 0;
    fns.push((s, t, pt) => {
      const xx = -1 + 2 * s, ph = twist ? phiAt(xx) : 0, w = (t - 0.5) * 0.07;
      pt.x = xx; pt.y = yAt(p, xx) + BOFF[b] + w * Math.cos(ph); pt.z = ZL[p] + w * Math.sin(ph);
      pt.alpha = alp[b * 6 + p];
    });
  }
  return function update(x, u, act) {
    let perm = 0, det = 0;
    for (let p = 0; p < 6; p++) {
      const q = PERMS[p]; let pr = 1;
      for (let r = 0; r < 3; r++) pr *= (r === q[r]) ? x : 1;
      PROD[p] = pr; perm += pr; det += SIGN[p] * pr;
    }
    for (let b = 0; b < 2; b++) for (let p = 0; p < 6; p++) {
      const odd = SIGN[p] < 0;
      alp[b * 6 + p] = b === 1 && odd && act === 2 ? 0.95 : 0.45;
    }
    for (let b = 0; b < 2; b++) for (let p = 0; p < 6; p++) {
      const odd = SIGN[p] < 0;
      g.mesh(36, 2, 'sail', b === 1 && odd ? 'white' : 'mint', 0.5, fns[b * 6 + p], false, false);
    }
    for (let b = 0; b < 2; b++) for (let p = 0; p < 6; p++) {
      const odd = SIGN[p] < 0, tp = FIX[p] === 1, col = b === 1 && odd ? 'white' : 'mint';
      for (let k = 0; k < 32; k++) {
        const xx = -1 + 2 * (k + 0.5) / 32;
        const hit = tp && k === 31;
        g.point(xx, yAt(p, xx) + BOFF[b], ZL[p], col, hit ? 0.95 : 0.55, hit ? 4 : 2, hit);
      }
    }
    const hP = 1.8 * perm / 40, hD = 1.8 * det / 40, ba = act === 3 ? 0.95 : 0.5;
    g.line(1.15, -0.9, 0, 1.15, -0.9 + hP, 0, 'mint', ba); g.line(1.3, -0.9, 0, 1.3, -0.9 + hD, 0, 'white', ba);
    g.line(1.1, -0.9, 0, 1.35, -0.9, 0, 'mint', 0.25);
    g.point(1.15, -0.9 + hP, 0, 'mint', 0.9, 3.4); g.point(1.3, -0.9 + hD, 0, 'white', 0.9, 3.4);
    const r1 = (v) => (+v.toFixed(3)).toString();
    return {
      formula: 'perm ' + r1(perm) + '  det ' + r1(det),
      detail: 'perm-det=6d=' + r1(perm - det) + '; d^3\u00b13d+2',
      value: r1(perm) + ' | ' + r1(det),
      metrics: { d: x, permanent: perm, determinant: det, difference: perm - det, identityTerm: PROD[0], transpositionTerm: PROD[1] },
      ticks: ['0', '20', '40']
    };
  };
})); }

// 47 Return Channel: |0> sent along a track, returned as cos t|0> + sin t|1>; the Born probabilities fill two slots.
{ P.registerPlate(makeStudy('quantum_ip', function init(g) {
  const HW = 0.26, X0 = -1, XL = 1.9, SL0 = 1.05, SLW = 0.95;
  let ang = 0, p0 = 1, p1 = 0;
  const sm = (v) => { v = v < 0 ? 0 : v > 1 ? 1 : v; return v * v * (3 - 2 * v); };
  const bladePt = (s, t, o) => {
    const a = ang * sm((s - 0.42) / 0.16), w = (t - 0.5) * 2 * HW;
    o.x = X0 + XL * s * 0.9 + w * Math.sin(a); o.y = w * Math.cos(a); o.z = 0.1 * (1 - 4 * (t - 0.5) * (t - 0.5));
  };
  const blade = (s, t, p) => bladePt(s, t, p);
  const slotA = (s, t, p) => { p.x = SL0 + s * (0.05 + SLW * p0); p.y = 0.45 + (t - 0.5) * 0.22; p.z = 0; };
  const slotB = (s, t, p) => { p.x = SL0 + s * (0.05 + SLW * p1); p.y = -0.45 + (t - 0.5) * 0.22; p.z = 0; };
  const tmp = { x: 0, y: 0, z: 0 };
  return function update(x, u, act) {
    ang = x * Math.PI / 180;
    // state = rotation matrix applied to |0>
    const c = Math.cos(ang), s = Math.sin(ang);
    const R = [c, -s, s, c], v0 = R[0] * 1 + R[1] * 0, v1 = R[2] * 1 + R[3] * 0;
    p0 = v0 * v0; p1 = v1 * v1;
    g.mesh(48, 4, 'sail', 'floss', 0.45, blade, false, false);
    g.mesh(8, 2, 'glass', 'floss', act === 3 ? 0.6 : 0.35, slotA, false, false);
    g.mesh(8, 2, 'glass', 'floss', act === 3 ? 0.6 : 0.35, slotB, false, false);
    // slot frames at full width
    for (let k = 0; k < 2; k++) {
      const y = k ? -0.45 : 0.45;
      g.line(SL0, y - 0.11, 0, SL0 + SLW + 0.05, y - 0.11, 0, 'white', 0.2);
      g.line(SL0, y + 0.11, 0, SL0 + SLW + 0.05, y + 0.11, 0, 'white', 0.2);
      g.line(SL0 + SLW + 0.05, y - 0.11, 0, SL0 + SLW + 0.05, y + 0.11, 0, 'white', 0.2);
    }
    // amplitude diagram at the junction (x = X0 + 0.9 * XL * 0.5)
    const jx = X0 + XL * 0.45, R0 = 0.5, zz = 0.14;
    const tx = jx + R0 * s, ty = R0 * c, al = act === 2 ? 0.95 : 0.6;
    g.line(jx, 0, zz, jx, R0, zz, 'white', 0.7);
    g.line(jx, 0, zz, tx, ty, zz, 'white', al);
    g.line(jx - 0.03, R0 - 0.05, zz, jx, R0, zz, 'white', 0.7); g.line(jx + 0.03, R0 - 0.05, zz, jx, R0, zz, 'white', 0.7);
    g.line(tx, ty, zz, jx, ty, zz, 'floss', 0.6);
    g.line(tx, ty, zz, tx, 0, zz, 'floss', 0.6);
    g.line(jx - 0.12, 0, zz, jx + 0.6, 0, zz, 'floss', 0.2);
    for (let k = 0; k < 16; k++) {
      const a0 = ang * k / 16, a1 = ang * (k + 1) / 16;
      g.line(jx + 0.3 * Math.sin(a0), 0.3 * Math.cos(a0), zz, jx + 0.3 * Math.sin(a1), 0.3 * Math.cos(a1), zz, 'white', 0.45);
    }
    // 80 bevel sites on each track half, then slot lips
    for (let k = 0; k < 160; k++) {
      bladePt((k + 0.5) / 160, 1, tmp);
      g.point(tmp.x, tmp.y, tmp.z, k < 80 ? 'white' : 'floss', 0.6, 2, false);
    }
    for (let k = 0; k < 40; k++) {
      const f = (k + 0.5) / 40;
      g.point(SL0 + f * (0.05 + SLW * p0), 0.56, 0, 'floss', 0.55, 1.8);
      g.point(SL0 + f * (0.05 + SLW * p1), -0.34, 0, 'floss', 0.55, 1.8);
    }
    g.point(jx, 0, zz, 'white', 0.95, 4.5, true);
    g.point(SL0 + 0.05 + SLW * p0, 0.45, 0, 'white', 0.95, 4.5, true);
    g.point(SL0 + 0.05 + SLW * p1, -0.45, 0, 'white', 0.95, 4.5, true);
    return {
      formula: 'p0=cos^2(' + (+x.toFixed(1)) + '\u00b0)=' + p0.toFixed(3),
      detail: 'amps ' + v0.toFixed(3) + ', ' + v1.toFixed(3) + '; p1=' + p1.toFixed(3),
      value: 'accept ' + p0.toFixed(3),
      metrics: { thetaDeg: x, amplitude0: v0, amplitude1: v1, probability0: p0, probability1: p1, probabilitySum: p0 + p1 },
      ticks: ['0\u00b0', '45\u00b0', '90\u00b0']
    };
  };
})); }

// 48 Euclidean Spectrum: T = sum_{i<=a, j<=3} e_i x f_j x g_ij; flattening ranks a, 3 (and 3a) give the log-rank point (log2 a, log2 3).
{ P.registerPlate(makeStudy('strassen_euclidean', function init(g) {
  const AX = 0.18, LX = 6 * AX, LY = 0.72, RW = 0.14;
  const M1 = new Float64Array(8 * 72), M2 = new Float64Array(3 * 192), M3 = new Float64Array(24 * 24);
  const rank = (M, r, c) => {
    let rk = 0;
    for (let col = 0; col < c && rk < r; col++) {
      let piv = -1, best = 1e-9;
      for (let i = rk; i < r; i++) { const v = Math.abs(M[i * c + col]); if (v > best) { best = v; piv = i; } }
      if (piv < 0) continue;
      if (piv !== rk) for (let k = 0; k < c; k++) { const t = M[rk * c + k]; M[rk * c + k] = M[piv * c + k]; M[piv * c + k] = t; }
      for (let i = rk + 1; i < r; i++) {
        const f = M[i * c + col] / M[rk * c + col];
        if (f !== 0) for (let k = col; k < c; k++) M[i * c + k] -= f * M[rk * c + k];
      }
      rk++;
    }
    return rk;
  };
  const tri = (v) => Math.abs(v - Math.floor(v) - 0.5) * 2;
  let pa = 4;
  const r1 = (s, t, p) => { p.x = s * LX; p.y = -(t * RW); p.z = 0.07 * tri(pa * s); };
  // columns so that every peak and trough of the triangle wave is a mesh vertex
  const cols1 = (n) => 2 * n * Math.ceil(24 / n);
  const r2 = (s, t, p) => { p.x = -(t * RW); p.y = s * LY; p.z = 0.07 * tri(3 * s); };
  return function update(x, u, act) {
    const a = x | 0; pa = a;
    const m = 3 * a;
    M1.fill(0, 0, a * 3 * m); M2.fill(0, 0, 3 * a * m); M3.fill(0, 0, m * m);
    for (let i = 0; i < a; i++) for (let j = 0; j < 3; j++) {
      const mm = i * 3 + j;
      M1[i * (3 * m) + j * m + mm] = 1;
      M2[j * (a * m) + i * m + mm] = 1;
      M3[mm * (a * 3) + i * 3 + j] = 1;
    }
    const k1 = rank(M1, a, 3 * m), k2 = rank(M2, 3, a * m), k3 = rank(M3, m, a * 3);
    const la = Math.log2(k1), l3 = Math.log2(k2);
    const vx = la * AX, vy = l3 * AX, norm = Math.hypot(la, l3);
    g.mesh(cols1(a), 2, 'sail', 'sky', 0.45, r1, false, false);
    g.mesh(48, 2, 'sail', 'sky', 0.45, r2, false, false);
    for (let k = 0; k <= 6; k++) g.line(k * AX, 0, 0, k * AX, 0.04, 0, 'white', 0.35);
    for (let k = 0; k <= 4; k++) g.line(0, k * AX, 0, 0.04, k * AX, 0, 'white', 0.35);
    g.line(0, 0, 0, LX, 0, 0, 'white', 0.25); g.line(0, 0, 0, 0, LY, 0, 'white', 0.25);
    const al1 = act === 1 ? 0.3 : 0.85, al2 = act === 3 ? 0.95 : 0.3;
    g.line(0, 0, 0.02, vx, vy, 0.02, 'white', al1);
    g.line(vx, vy, 0.02, vx, 0, 0.02, 'sky', 0.5); g.line(vx, vy, 0.02, 0, vy, 0.02, 'sky', 0.5);
    g.line(0, 0, 0.02, 2 * vx, 2 * vy, 0.02, 'white', al2);
    g.line(2 * vx, 2 * vy, 0.02, 2 * vx, 0, 0.02, 'sky', 0.35); g.line(2 * vx, 2 * vy, 0.02, 0, 2 * vy, 0.02, 'sky', 0.35);
    for (let k = 0; k < 72; k++) { const s = (k + 0.5) / 72; g.point(s * LX, 0.0, 0.07 * tri(a * s) + 0.01, 'sky', 0.55, 1.9); }
    for (let k = 0; k < 72; k++) { const s = (k + 0.5) / 72; g.point(0.0, s * LY, 0.07 * tri(3 * s) + 0.01, 'sky', 0.55, 1.9); }
    g.point(vx, 0, 0.05, 'white', 0.9, 4, true);
    g.point(0, vy, 0.05, 'white', 0.9, 4, true);
    g.point(2 * vx, 2 * vy, 0.02, 'white', 0.95, 5, true);
    const f3 = (v) => v.toFixed(3);
    return {
      formula: 'ranks (' + k1 + ',3) -> (' + (k1 * k1) + ',9)',
      detail: 'log2 point (' + la.toFixed(2) + ', ' + l3.toFixed(2) + '), |v|=' + f3(norm),
      value: '|v|=' + f3(norm),
      metrics: { a, rankMode1: k1, rankMode2: k2, rankMode3: k3, log2Rank1: la, log2Rank2: l3, norm, normDoubled: 2 * norm, squareRank1: k1 * k1, squareRank2: k2 * k2 },
      ticks: ['a=1', 'a=4', 'a=8']
    };
  };
})); }

// 49 Nine Fourths: model cost n^(9/4) = 2^(9k/4) on log2 axes, staircase of integer levels, cubic comparator 2^(3k).
{ P.registerPlate(makeStudy('omega_nine_fourths', function init(g) {
  const KM = 12, LM = 36, SLOPE = 2.25;
  const wx = (k) => k / KM * 1.8 - 0.9, wy = (l) => l / LM * 1.8 - 0.9;
  const sm = (v) => { v = v < 0 ? 0 : v > 1 ? 1 : v; return v * v * (3 - 2 * v); };
  let kc = 4;
  const strip = (s, t, p) => { const k = KM * s; p.x = wx(k); p.y = wy(SLOPE * k); p.z = (t - 0.5) * 0.16; p.alpha = k <= kc + 1e-9 ? 1 : 0.2; };
  // the staircase is sampled by level: 27 levels x 10 columns, so each riser (0.3 of a level) spans three columns exactly
  const LVN = KM * SLOPE, SCOLS = LVN * 10;
  const stair = (s, t, p) => {
    const v = LVN * s, k = v / SLOPE, fl = Math.floor(v + 1e-9);
    p.x = wx(k); p.y = wy(fl + sm((v - fl - 0.7) / 0.3)); p.z = (t - 0.5) * 0.16 - 0.14; p.alpha = k <= kc + 1e-9 ? 1 : 0.2;
  };
  return function update(x, u, act) {
    const k = x | 0; kc = k;
    g.mesh(48, 2, 'sail', 'pink', 0.5, strip, false, false);
    g.mesh(SCOLS, 2, 'glass', 'pink', 0.42, stair, false, false);
    // frame, ticks, cubic comparator
    g.line(-0.9, -0.9, 0, 0.9, -0.9, 0, 'white', 0.3); g.line(-0.9, -0.9, 0, -0.9, 0.9, 0, 'white', 0.3);
    g.line(0.9, -0.9, 0, 0.9, 0.9, 0, 'white', 0.12); g.line(-0.9, 0.9, 0, 0.9, 0.9, 0, 'white', 0.12);
    for (let q = 0; q <= KM; q++) g.line(wx(q), -0.9, 0, wx(q), -0.9 + (q <= k ? 0.05 : 0.025), 0, 'white', q <= k ? 0.6 : 0.2);
    const rise = Math.floor(SLOPE * k + 1e-9);
    for (let l = 0; l <= LM; l++) g.line(-0.9, wy(l), 0, -0.9 + (l <= rise ? 0.07 : 0.025), wy(l), 0, 'white', l <= rise ? 0.6 : 0.15);
    for (let i = 0; i < 36; i += 2) {
      const ka = i / 3, kb = (i + 1) / 3;
      g.line(wx(ka), wy(3 * ka), 0.05, wx(kb), wy(3 * kb), 0.05, 'white', kb <= k + 0.34 ? (act === 3 ? 0.85 : 0.6) : 0.15);
    }
    // four input teeth: vertical catches from baseline to the strip; nine output risers: horizontal catches from the left axis to the strip
    for (let j = 0; j < 4; j++) {
      const xj = k * (j + 1) / 4, yj = SLOPE * xj;
      const bx = wx(xj);
      g.line(bx, -0.9, 0.02, bx, wy(yj), 0.02, 'pink', act === 1 ? 0.7 : 0.3);
      for (let m = 1; m <= 12; m++) {
        const end = m === 12;
        g.point(bx, -0.9 + (wy(yj) + 0.9) * m / 12, 0.02, end ? 'white' : 'pink', end ? 0.95 : 0.5, end ? 4 : 1.9, end);
      }
    }
    for (let r = 0; r < 9; r++) {
      const xe = k * (r + 1) / 4, ye = SLOPE * k * (r + 1) / 9;
      const by = wy(ye);
      g.line(-0.9, by, 0.02, wx(xe), by, 0.02, 'pink', act === 2 ? 0.7 : 0.3);
      for (let m = 1; m <= 12; m++) {
        const end = m === 12, tg = end && r === 8;
        g.point(-0.9 + (wx(xe) + 0.9) * m / 12, by, 0.02, end ? 'white' : 'pink', end ? 0.95 : 0.5, end ? 4 : 1.9, tg);
      }
    }
    const lm = SLOPE * k, lc = 3 * k;
    return {
      formula: 'n=2^' + k + ' model n^(9/4)=2^' + (+lm.toFixed(2)),
      detail: 'cubic 2^' + lc + '; ' + rise + ' whole levels crossed',
      value: 'log2 cost ' + (+lm.toFixed(2)),
      metrics: { k, n: Math.pow(2, k), modelLog2: lm, cubicLog2: lc, gapLog2: lc - lm, wholeLevels: rise, exponent: SLOPE },
      ticks: ['k=0', 'k=6', 'k=12']
    };
  };
})); }

// 50 Six Sightlines: eye (x,1) in the L-shaped polygon; target (1,j) visible iff x - (x-1)/(j-1) <= 2.
{ P.registerPlate(makeStudy('polygon_vc6', function init(g) {
  const SC = 0.25, J0 = 3, NJ = 6, EPS = 1e-12;
  const wx = (px) => (px - 4) * SC, wy = (py) => (py - 4) * SC;
  const THR = new Float64Array(NJ);
  for (let q = 0; q < NJ; q++) { const j = J0 + q; THR[q] = (2 * j - 3) / (j - 2); }
  // distinct visibility sets along the sweep x in [1,7], counted once
  let patterns = 0;
  {
    let prev = -1;
    for (let i = 0; i <= 600; i++) {
      const xx = 1 + 6 * i / 600; let mask = 0;
      for (let q = 0; q < NJ; q++) if (xx - (xx - 1) / (J0 + q - 1) <= 2 + EPS) mask |= 1 << q;
      if (mask !== prev) { patterns++; prev = mask; }
    }
  }
  const RX0 = new Float64Array(NJ), RY0 = new Float64Array(NJ), RX1 = new Float64Array(NJ), RY1 = new Float64Array(NJ);
  const armA = (s, t, p) => { p.x = wx(8 * s); p.y = wy(2 * t); p.z = 0; };
  const armB = (s, t, p) => { p.x = wx(2 * s); p.y = wy(2 + 6 * t); p.z = 0; };
  const sails = [];
  for (let q = 0; q < NJ; q++) sails.push((s, t, p) => {
    p.x = wx(RX0[q] + (RX1[q] - RX0[q]) * s); p.y = wy(RY0[q] + (RY1[q] - RY0[q]) * s); p.z = 0.14 * t;
  });
  return function update(x, u, act) {
    g.mesh(8, 2, 'glass', 'foam', 0.2, armA, false, false);
    g.mesh(2, 6, 'glass', 'foam', 0.2, armB, false, false);
    const poly = [0, 0, 8, 0, 8, 2, 2, 2, 2, 8, 0, 8];
    for (let e = 0; e < 6; e++) {
      const a = e * 2, b = ((e + 1) % 6) * 2;
      g.line(wx(poly[a]), wy(poly[a + 1]), 0, wx(poly[b]), wy(poly[b + 1]), 0, 'white', 0.5);
    }
    g.line(wx(3), wy(1), 0, wx(1), wy(3), 0, 'white', 0.22);
    let mask = 0, vis = 0, nearQ = 0, nearD = Infinity, bits = '';
    for (let q = 0; q < NJ; q++) {
      const j = J0 + q, x2 = x - (x - 1) / (j - 1), seen = x2 <= 2 + EPS;
      if (seen) { mask |= 1 << q; vis++; }
      bits += seen ? '1' : '0';
      const d = Math.abs(x - THR[q]); if (d < nearD) { nearD = d; nearQ = q; }
      RX0[q] = x; RY0[q] = 1;
      if (seen) { RX1[q] = 1; RY1[q] = j; } else { RX1[q] = x2; RY1[q] = 2; }
      const ax = act === 2 ? 0.6 : 0.5;
      g.mesh(10, 2, 'sail', 'foam', seen ? ax : 0.2, sails[q], false, false);
      g.line(wx(x), wy(1), 0, wx(RX1[q]), wy(RY1[q]), 0, 'foam', seen ? 0.6 : 0.4);
      if (!seen) g.line(wx(x2), wy(2), 0, wx(1), wy(j), 0, 'foam', 0.07);
    }
    for (let q = 0; q < NJ; q++) {
      const lit = (mask >> q & 1) === 1;
      for (let k = 0; k < 32; k++) {
        const s = (k + 0.5) / 32;
        g.point(wx(RX0[q] + (RX1[q] - RX0[q]) * s), wy(RY0[q] + (RY1[q] - RY0[q]) * s), 0.07, 'foam', lit ? 0.6 : 0.3, lit ? 2 : 1.6);
      }
    }
    g.point(wx(x), wy(1), 0.02, 'white', 0.95, 4.5);
    for (let q = 0; q < NJ; q++) {
      const lit = (mask >> q & 1) === 1;
      g.point(wx(1), wy(J0 + q), 0.02, lit ? 'white' : 'foam', lit ? 0.9 : 0.4, 3.4, q === nearQ);
    }
    g.point(wx(2), wy(2), 0.02, 'white', 0.9, 4, true);
    let next = Infinity;
    for (let q = 0; q < NJ; q++) if (THR[q] > x + 1e-9 && THR[q] < next) next = THR[q];
    return {
      formula: 'eye (' + x.toFixed(2) + ',1) bits ' + bits,
      detail: vis + ' of 6 seen; ' + (next < Infinity ? 'next flip at x=' + next.toFixed(3) : 'all six blocked'),
      value: bits,
      metrics: { x, visibleCount: vis, visibleMask: mask, nextThreshold: next < Infinity ? next : 0, sweepPatterns: patterns, thresholdFirst: THR[0], thresholdLast: THR[NJ - 1] },
      ticks: ['x=1', 'x=4', 'x=7']
    };
  };
})); }

// 51 Supporting Line: maximize c.v with c = (cos t, sin t) over the pentagon [0,4]^2, x + y <= 6; the winning corner or tied edge is lifted.
{ P.registerPlate(makeStudy('strongly_poly_lp', function init(g) {
  const V = [0, 0, 4, 0, 4, 2, 2, 4, 0, 4], ZK = 0.13, EPS = 1e-9;
  const wx = (px) => (px - 2) * 0.5;
  let cs = 1, sn = 0, sx = 0, sy = 0, dx = 0, dz = 0;
  const zOf = (px, py) => ZK * (cs * (px - 2) + sn * (py - 2));
  const floor = (s, t, p) => {
    let e = Math.floor(s * 5); if (e > 4) e = 4;
    const f = s * 5 - e, a = e * 2, b = ((e + 1) % 5) * 2;
    const bx = V[a] + (V[b] - V[a]) * f, by = V[a + 1] + (V[b + 1] - V[a + 1]) * f;
    const px = 2 + t * (bx - 2), py = 2 + t * (by - 2);
    p.x = wx(px); p.y = wx(py); p.z = zOf(px, py);
  };
  const ribbon = (s, t, p) => {
    const l = (s - 0.5) * 2 * 1.4;
    p.x = wx(sx - sn * l); p.y = wx(sy + cs * l); p.z = dz + t * 0.22;
  };
  const val = new Float64Array(5);
  return function update(x, u, act) {
    const th = x * Math.PI / 180; cs = Math.cos(th); sn = Math.sin(th);
    let best = -Infinity;
    for (let i = 0; i < 5; i++) { val[i] = cs * V[2 * i] + sn * V[2 * i + 1]; if (val[i] > best) best = val[i]; }
    let nOpt = 0, first = -1, last = -1;
    for (let i = 0; i < 5; i++) if (best - val[i] <= EPS) { nOpt++; if (first < 0) first = i; last = i; }
    sx = V[2 * first]; sy = V[2 * first + 1]; dz = zOf(sx, sy);
    g.mesh(40, 3, 'glass', 'pink', 0.38, floor, true, false);
    g.mesh(12, 2, 'sail', 'pink', act === 2 ? 0.55 : 0.4, ribbon, false, false);
    for (let i = 0; i < 5; i++) {
      const j = (i + 1) % 5, a = 2 * i, b = 2 * j, opt = best - val[i] <= EPS, optB = best - val[j] <= EPS, onFace = opt && optB;
      g.line(wx(V[a]), wx(V[a + 1]), zOf(V[a], V[a + 1]), wx(V[b]), wx(V[b + 1]), zOf(V[b], V[b + 1]), onFace ? 'white' : 'pink', onFace ? 0.95 : 0.5);
      g.line(wx(V[a]), wx(V[a + 1]), -0.45, wx(V[a]), wx(V[a + 1]), zOf(V[a], V[a + 1]), opt ? 'white' : 'pink', opt ? 0.8 : 0.25);
    }
    for (let i = 0; i < 5; i++) {
      const j = (i + 1) % 5, a = 2 * i, b = 2 * j;
      for (let k = 0; k < 36; k++) {
        const f = (k + 0.5) / 36, px = V[a] + (V[b] - V[a]) * f, py = V[a + 1] + (V[b + 1] - V[a + 1]) * f;
        const tied = best - val[i] <= EPS && best - val[j] <= EPS;
        g.point(wx(px), wx(py), zOf(px, py), tied ? 'white' : 'pink', tied ? 0.8 : 0.5, 1.9);
      }
    }
    for (let i = 0; i < 5; i++) {
      const opt = best - val[i] <= EPS;
      g.point(wx(V[2 * i]), wx(V[2 * i + 1]), zOf(V[2 * i], V[2 * i + 1]), opt ? 'white' : 'pink', opt ? 0.95 : 0.6, opt ? 5 : 3, opt);
    }
    const tie = nOpt > 1, r3 = (v) => v.toFixed(3);
    return {
      formula: 'max cos' + (+x.toFixed(1)) + '\u00b7x+sin\u00b7y = ' + r3(best),
      detail: tie ? 'tie on edge (' + V[2 * first] + ',' + V[2 * first + 1] + ')-(' + V[2 * last] + ',' + V[2 * last + 1] + ')' : 'unique corner (' + V[2 * first] + ',' + V[2 * first + 1] + ')',
      value: r3(best),
      metrics: { thetaDeg: x, best, optimalCorners: nOpt, tie: tie ? 1 : 0, winnerX: V[2 * first], winnerY: V[2 * first + 1] },
      ticks: ['0\u00b0', '90\u00b0', '180\u00b0']
    };
  };
})); }

// 52 The Long Way Round: prism over a regular n-gon; BFS distances from one corner, diameter floor(n/2)+1.
{ P.registerPlate(makeStudy('poly_hirsch_disproof', function init(g) {
  const R = 0.85, H = 0.3;
  const CX = new Float64Array(25), CY = new Float64Array(25);
  const dist = new Int32Array(48), queue = new Int32Array(48);
  const PX = new Float64Array(16), PY = new Float64Array(16), PZ = new Float64Array(16);
  let nn = 12, pm = 7;
  const skin = (s, t, p) => {
    let e = Math.floor(s * nn); if (e > nn - 1) e = nn - 1;
    const f = s * nn - e;
    p.x = CX[e] + (CX[e + 1] - CX[e]) * f; p.y = CY[e] + (CY[e + 1] - CY[e]) * f; p.z = (t - 0.5) * 2 * H;
  };
  const band = (s, t, p) => {
    const idx = s * (pm + 1);
    let j = Math.floor(idx); if (j > pm) j = pm;
    const f = idx - j, k = 1.04 + 0.03 * (t - 0.5) * 2;
    p.x = (PX[j] + (PX[j + 1] - PX[j]) * f) * k; p.y = (PY[j] + (PY[j + 1] - PY[j]) * f) * k; p.z = PZ[j] + (PZ[j + 1] - PZ[j]) * f;
  };
  return function update(x, u, act) {
    const n = x | 0, m = n >> 1; nn = n; pm = m;
    for (let i = 0; i <= n; i++) { const a = 2 * Math.PI * (i % n) / n; CX[i] = R * Math.cos(a); CY[i] = R * Math.sin(a); }
    // BFS over 2n vertices: bottom i, top n + i; ring edges and rungs
    dist.fill(-1, 0, 2 * n);
    let qh = 0, qt = 0; dist[0] = 0; queue[qt++] = 0;
    while (qh < qt) {
      const v = queue[qh++], layer = v >= n ? n : 0, i = v - layer, d = dist[v] + 1;
      const nb0 = layer + (i + 1) % n, nb1 = layer + (i + n - 1) % n, nb2 = i + (layer ? 0 : n);
      if (dist[nb0] < 0) { dist[nb0] = d; queue[qt++] = nb0; }
      if (dist[nb1] < 0) { dist[nb1] = d; queue[qt++] = nb1; }
      if (dist[nb2] < 0) { dist[nb2] = d; queue[qt++] = nb2; }
    }
    let diam = 0; for (let v = 0; v < 2 * n; v++) if (dist[v] > diam) diam = dist[v];
    const far = n + m;
    for (let i = 0; i <= m; i++) { PX[i] = CX[i]; PY[i] = CY[i]; PZ[i] = -H; }
    PX[m + 1] = CX[m]; PY[m + 1] = CY[m]; PZ[m + 1] = H;
    // whole columns per face / per band leg, so every polygon corner is a mesh vertex
    g.mesh(n * Math.max(1, Math.round(144 / n)), 2, 'glass', 'sky', 0.22, skin, true, false);
    g.mesh((m + 1) * Math.ceil(24 / (m + 1)), 2, 'tube', 'white', 0.6, band, false, false);
    for (let i = 0; i < n; i++) {
      g.line(CX[i], CY[i], -H, CX[i + 1], CY[i + 1], -H, 'sky', 0.4);
      g.line(CX[i], CY[i], H, CX[i + 1], CY[i + 1], H, 'sky', 0.4);
      g.line(CX[i], CY[i], -H, CX[i], CY[i], H, 'sky', 0.3);
    }
    for (let i = 0; i < m; i++) g.line(CX[i], CY[i], -H, CX[i + 1], CY[i + 1], -H, 'white', 0.9);
    g.line(CX[m], CY[m], -H, CX[m], CY[m], H, 'white', 0.9);
    for (let i = 0; i < 14; i += 2) {
      const f0 = i / 14, f1 = (i + 1) / 14;
      g.line(CX[0] + (CX[m] - CX[0]) * f0, CY[0] + (CY[m] - CY[0]) * f0, -H + 2 * H * f0, CX[0] + (CX[m] - CX[0]) * f1, CY[0] + (CY[m] - CY[0]) * f1, -H + 2 * H * f1, 'white', act === 3 ? 0.8 : 0.4);
    }
    const level = act === 1 ? 1 : act === 2 ? (diam + 1) >> 1 : diam;
    for (let v = 0; v < 2 * n; v++) {
      const i = v >= n ? v - n : v, z = v >= n ? H : -H, d = dist[v], tg = d === level;
      g.point(CX[i], CY[i], z, tg ? 'white' : 'sky', 0.9 - 0.5 * d / diam, tg ? 4.2 : 2.6, tg);
    }
    for (let v = 0; v < 2 * n; v++) {
      const i = v >= n ? v - n : v, z = v >= n ? H : -H, al = 0.15 + 0.35 * (1 - dist[v] / diam);
      for (let k = 0; k < 10; k++) {
        const f = (k + 0.5) / 10;
        g.point(CX[i] + (CX[i + 1] - CX[i]) * f, CY[i] + (CY[i + 1] - CY[i]) * f, z, 'sky', al, 1.6);
      }
    }
    const chord = Math.hypot(CX[m] - CX[0], CY[m] - CY[0], 2 * H);
    return {
      formula: 'diam = floor(' + n + '/2)+1 = ' + diam,
      detail: 'BFS from corner 0; far corner top ' + m + ', d=' + dist[far],
      value: 'diameter ' + diam,
      metrics: { n, diameter: diam, farDistance: dist[far], vertices: 2 * n, edges: 3 * n, chordLength: chord },
      ticks: ['n=6', 'n=15', 'n=24']
    };
  };
})); }

// 53 Eight Smaller Cubes: copies of side s anchored at the eight corners of [0,1]^3; covered volume min(1,2s)^3.
{ P.registerPlate(makeStudy('hadwiger_cover_3d', function init(g) {
  const WS = 1.5, INS = 0.012;
  const LO = new Float64Array(24), HI = new Float64Array(24), A = new Float64Array(3), B = new Float64Array(3);
  const CB = [0, 1, 1, 0, 0], CC = [0, 0, 1, 1, 0];
  const w = (v) => (v - 0.5) * WS;
  const fns = [];
  for (let c = 0; c < 8; c++) fns.push((s, t, p) => {
    const o = c * 3, e4 = s * 4;
    let e = Math.floor(e4); if (e > 3) e = 3;
    const f = e4 - e;
    const x0 = CB[e] ? HI[o] : LO[o], x1 = CB[e + 1] ? HI[o] : LO[o];
    const y0 = CC[e] ? HI[o + 1] : LO[o + 1], y1 = CC[e + 1] ? HI[o + 1] : LO[o + 1];
    p.x = w(x0 + (x1 - x0) * f); p.y = w(y0 + (y1 - y0) * f); p.z = w(LO[o + 2] + (HI[o + 2] - LO[o + 2]) * t);
  });
  return function update(x, u, act) {
    const s = x;
    for (let c = 0; c < 8; c++) for (let a = 0; a < 3; a++) {
      const bit = c >> a & 1;
      LO[c * 3 + a] = (bit ? 1 - s : 0) + INS; HI[c * 3 + a] = (bit ? 1 : s) - INS;
    }
    for (let c = 0; c < 8; c++) g.mesh(16, 2, 'glass', 'ice', act === 1 ? 0.34 : 0.28, fns[c], true, false);
    // parent outline
    for (let i = 0; i < 12; i++) {
      const a = i >> 2, o1 = (a + 1) % 3, o2 = (a + 2) % 3;
      A[a] = 0; B[a] = 1; A[o1] = B[o1] = i & 1; A[o2] = B[o2] = i >> 1 & 1;
      g.line(w(A[0]), w(A[1]), w(A[2]), w(B[0]), w(B[1]), w(B[2]), 'white', 0.2);
    }
    // eight copies: wire edges and paired pins at 0.35 and 0.65 of each edge
    for (let c = 0; c < 8; c++) {
      const o = c * 3;
      for (let i = 0; i < 12; i++) {
        const a = i >> 2, o1 = (a + 1) % 3, o2 = (a + 2) % 3;
        A[a] = LO[o + a]; B[a] = HI[o + a];
        A[o1] = B[o1] = (i & 1) ? HI[o + o1] : LO[o + o1];
        A[o2] = B[o2] = (i >> 1 & 1) ? HI[o + o2] : LO[o + o2];
        g.line(w(A[0]), w(A[1]), w(A[2]), w(B[0]), w(B[1]), w(B[2]), 'ice', 0.4);
        for (let k = 0; k < 2; k++) {
          const f = k ? 0.65 : 0.35;
          g.point(w(A[0] + (B[0] - A[0]) * f), w(A[1] + (B[1] - A[1]) * f), w(A[2] + (B[2] - A[2]) * f), 'ice', 0.6, 2.2);
        }
      }
    }
    // body diagonal: faint throughout, bright through the central gap (s < 1/2) or the overlap (s > 1/2)
    g.line(w(0), w(0), w(0), w(1), w(1), w(1), 'white', 0.18);
    const gl = Math.min(s, 1 - s), gh = Math.max(s, 1 - s);
    g.line(w(gl), w(gl), w(gl), w(gh), w(gh), w(gh), s < 0.5 ? 'white' : 'foam', act === 2 ? 0.95 : 0.7);
    g.point(0, 0, 0, 'white', 0.95, 5, true);
    // exact 1D cover: [0,s] and [1-s,1]; the union of the eight cubes is the product of three such sets
    const m1 = s + s - Math.max(0, 2 * s - 1), vol = m1 * m1 * m1, sum = 8 * s * s * s;
    const gap = Math.sqrt(3) * Math.max(0, 1 - 2 * s), un = Math.pow(Math.max(0, 1 - 2 * s), 3);
    return {
      formula: 'gap diag = sqrt3(1-2s) = ' + gap.toFixed(3),
      detail: 'covered ' + vol.toFixed(3) + ' of 1; 8s^3=' + sum.toFixed(3),
      value: gap > 0 ? 'gap ' + gap.toFixed(3) : s > 0.5 + 1e-9 ? 'overlap' : 'exact tiling',
      metrics: { s, coveredVolume: vol, sumCopyVolumes: sum, uncoveredVolume: un, overlapExcess: Math.max(0, sum - vol), gapDiagonal: gap },
      ticks: ['0.3', '0.5', '0.7']
    };
  };
})); }

// 54 Smooth Resonance (Fermat difference of squares): N = 221, trial side a; cut a square of area a^2 - 221; at 15 it is 2 x 2 and the L hinges into 13 x 17.
{ P.registerPlate(makeStudy('google_factoring', function init(g) {
  const N = 221, SC = 0.075, OX = 12, OY = 10, HP = Math.PI / 2;
  const gcd = (p, q) => { while (q) { const t = p % q; p = q; q = t; } return p; };
  let pa = 15, pb = 2, hinge = 0;
  const sx = (px) => (px - OX) * SC, sy = (py) => (py - OY) * SC;
  const tb = (px, py, o) => {
    const wd = pa - pb, cbx = wd / 2, cby = pa - pb / 2, cx2 = pa + pb / 2, cy2 = wd / 2;
    const dx = px - cbx, dy = py - cby;
    // rotate by -90 degrees about the centre of the short bar and slide it to the end of the long bar
    const ang = -HP * hinge, c = Math.cos(ang), s = Math.sin(ang);
    o.x = cbx + (cx2 - cbx) * hinge + dx * c - dy * s; o.y = cby + (cy2 - cby) * hinge + dx * s + dy * c;
  };
  const t0 = { x: 0, y: 0 };
  const barA = (s, t, p) => { p.x = sx(pa * s); p.y = sy((pa - pb) * t); p.z = 0; };
  const barB = (s, t, p) => { tb((pa - pb) * s, (pa - pb) + pb * t, t0); p.x = sx(t0.x); p.y = sy(t0.y); p.z = 0; };
  return function update(x, u, act) {
    const a = x | 0, d = a * a - N, beta = Math.sqrt(d), b = Math.round(beta), isSq = b * b === d;
    pa = a; pb = beta; hinge = act === 3 ? 1 : 0;
    const wd = a - beta;
    g.mesh(6, 2, 'glass', 'floss', 0.42, barA, false, false);
    g.mesh(6, 6, 'glass', 'floss', 0.42, barB, false, false);
    // cut square outline: crisp on whole numbers, ghosted otherwise
    const ca = isSq ? 0.9 : 0.25, nx0 = sx(wd), nx1 = sx(a), ny0 = sy(wd), ny1 = sy(a);
    g.line(nx0, ny0, 0, nx1, ny0, 0, 'white', ca); g.line(nx1, ny0, 0, nx1, ny1, 0, 'white', ca);
    g.line(nx1, ny1, 0, nx0, ny1, 0, 'white', ca); g.line(nx0, ny1, 0, nx0, ny0, 0, 'white', ca);
    g.line(sx(0), sy(0), 0, sx(a), sy(0), 0, 'floss', 0.5); g.line(sx(0), sy(0), 0, sx(0), sy(a), 0, 'floss', 0.5);
    g.line(sx(0), sy(a), 0, sx(wd), sy(a), 0, 'floss', 0.5); g.line(sx(a), sy(0), 0, sx(a), sy(wd), 0, 'floss', 0.5);
    if (act === 3) {
      const x1 = sx(a + beta), y1 = sy(wd);
      g.line(sx(0), sy(0), 0.01, x1, sy(0), 0.01, 'white', isSq ? 0.9 : 0.4); g.line(x1, sy(0), 0.01, x1, y1, 0.01, 'white', isSq ? 0.9 : 0.4);
      g.line(x1, y1, 0.01, sx(0), y1, 0.01, 'white', isSq ? 0.9 : 0.4); g.line(sx(0), y1, 0.01, sx(0), sy(0), 0.01, 'white', isSq ? 0.9 : 0.4);
    }
    // one crystal per unit-cell centre of the trial square; notch cells are lifted out, the short-bar cells follow the hinge
    let notch = 0, tgt = 0;
    for (let j = 0; j < a; j++) for (let i = 0; i < a; i++) {
      const cx = i + 0.5, cy = j + 0.5, inN = cx > wd && cy > wd, inB = !inN && cy > wd && cx < wd;
      let px = cx, py = cy, z = 0, col = 'floss', al = 0.55, sz = 1.9, tg = false;
      if (inN) { notch++; z = 0.32; col = 'white'; al = 0.9; sz = 3.4; if (tgt < 4) { tg = true; tgt++; } }
      else if (inB && hinge) { tb(cx, cy, t0); px = t0.x; py = t0.y; }
      g.point(sx(px), sy(py), z, col, al, sz, tg);
    }
    const surv = a * a - notch;
    let formula, detail, value, f = 0;
    if (isSq) {
      f = gcd(a - b, N);
      formula = a + '^2-221=' + d + '=' + b + '^2';
      detail = '221=(' + a + '-' + b + ')(' + a + '+' + b + ')=' + (a - b) + 'x' + (a + b);
      value = (a - b) + ' x ' + (a + b);
    } else {
      const fl = Math.floor(beta);
      formula = a + '^2-221=' + d + ', not a square';
      detail = 'floor sqrt ' + fl + ', gap ' + (d - fl * fl) + '; cut ghosted';
      value = 'no square';
    }
    return {
      formula, detail, value,
      metrics: { a, remainder: d, cutSide: beta, isSquare: isSq ? 1 : 0, factorGcd: f, notchCells: notch, survivors: surv, areaCheck: a * a - beta * beta },
      ticks: ['15', '17', '20']
    };
  };
})); }
