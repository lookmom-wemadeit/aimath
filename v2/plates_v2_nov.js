// v2 nov studies. Registration order is independent of the timeline in catalog.json.
// Joined inside the shell IIFE after makeStudy; every plate keeps its tables and scratch in init(g).

// 43 Influential Coordinate: f = (4x1+2x2+x3+...+x7)/11 on all 128 sign vectors; veils split by the chosen sign.
{ P.registerPlate(makeStudy('aaronson_ambainis', function init(g) {
  const W = [4, 2, 1, 1, 1, 1, 1], DEN = 11, GRAY = [0, 1, 3, 2, 6, 7, 5, 4];
  const VW = 0.8, VH = 1.3, ZS = 0.55, half = (VW + 0.42) / 2;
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
  const lo = new Float64Array(64), hi = new Float64Array(64);
  const others = new Int32Array(6);
  const veil = (side) => (s, t, p) => {
    const q = Math.round(s * 7), r = Math.round(t * 7);
    const f = (side ? hi : lo)[r * 8 + q];
    p.x = (side ? half : -half) + (s - 0.5) * VW;
    p.y = (t - 0.5) * VH;
    p.z = ZS * f;
  };
  const evL = veil(0), evR = veil(1);
  return function update(x, u, act) {
    const ci = (x | 0) - 1, wi = W[ci];
    for (let k = 0, m = 0; k < 7; k++) if (k !== ci) others[m++] = k;
    for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) {
      const gr = GRAY[r], gc = GRAY[q];
      let sum = 0;
      for (let b = 0; b < 3; b++) {
        sum += W[others[b]] * ((gr >> b & 1) ? 1 : -1);
        sum += W[others[3 + b]] * ((gc >> b & 1) ? 1 : -1);
      }
      lo[r * 8 + q] = (sum - wi) / DEN;
      hi[r * 8 + q] = (sum + wi) / DEN;
    }
    g.mesh(7, 7, 'glass', 'sky', act === 1 ? 0.3 : 0.38, evL, false, false);
    g.mesh(7, 7, 'glass', 'sky', act === 1 ? 0.3 : 0.38, evR, false, false);
    // Keep the two facing hems distinct even when the 64 projections align.
    for (let r = 0; r < 7; r++) {
      const y = (r / 7 - 0.5) * VH, y1 = y + VH / 7, lip = half - VW / 2;
      g.line(-lip, y, ZS * lo[8 * r + 7], -lip, y1, ZS * lo[8 * r + 15], 'sky', 0.73);
      g.line(lip, y, ZS * hi[8 * r], lip, y1, ZS * hi[8 * r + 8], 'sky', 0.73);
    }
    const pairAl = act === 2 ? 0.075 : 0.046;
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
    // Project both ends of the struck pair onto one depth gauge, bisected at the mean.
    const ix = SEL_R * 8 + SEL_C, mx = (SEL_C / 7 - 0.5) * VW, my = (SEL_R / 7 - 0.5) * VH;
    const zl = ZS * lo[ix], zh = ZS * hi[ix], gy = my + VH / 14;
    g.line(mx - half, my, zl, 0, gy, zl, 'sky', 0.83);
    g.line(0, gy, zh, mx + half, my, zh, 'sky', 0.83);
    g.line(0, gy, zl, 0, gy, zh, 'white', 0.95);
    for (let j = 0; j <= 2; j++) {
      const z = zl + (zh - zl) * j / 2, h = j === 1 ? 0.03 : 0.056;
      g.line(0, gy - h, z, 0, gy + h, z, 'white', 0.95);
    }
    // Each weight bar is the left edge of its influence square, in units of 1/121.
    const unit = 1 / DEN, gap = 0.065, y0 = -1.105;
    let bx = -(1 + 6 * gap) / 2;
    for (let k = 0; k < 7; k++) {
      const h = unit * W[k], sel = k === ci, col = sel ? 'white' : 'sky';
      for (let j = 0; j <= W[k]; j++) {
        const d = j * unit, rim = j === 0 || j === W[k], al = rim ? (sel ? 0.93 : 0.49) : (sel ? 0.52 : 0.22);
        g.line(bx + d, y0, 0, bx + d, y0 + h, 0, col, al);
        g.line(bx, y0 + d, 0, bx + h, y0 + d, 0, col, al);
      }
      g.point(bx, y0, 0, col, 0.6, 1.8);
      g.point(bx, y0 + h / 2, 0, col, 0.6, 1.8);
      g.point(bx, y0 + h, 0, col, sel ? 1 : 0.6, sel ? 3.6 : 2.4);
      bx += h + gap;
    }
    const w2 = wi * wi;
    return {
      formula: 'Inf' + (ci + 1) + '=(' + wi + '/11)^2=' + w2 + '/121',
      detail: 'flip moves f by ' + (2 * wi) + '/11; sum Inf=25/121',
      value: w2 + '/121',
      metrics: { coordinate: ci + 1, weight: wi, deltaF: 2 * wi / DEN, influence: infl[ci], totalInfluence: totalInf, variance, influenceOverVariance: infl[ci] / variance }
    };
  };
}, { axis: [1, 4, 7], axisLabel: v => 'i=' + v })); }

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
  let A = 1;
  const sheet = (s, t, p) => {
    const X = 2 * PI * s, Y = 2 * PI * t, psi = Math.sin(X) * Math.sin(Y) * A;
    p.x = (X - PI) / PI; p.y = (Y - PI) / PI; p.z = ZH * psi;
    p.alpha = 0.3 + 0.5 * Math.abs(psi);
  };
  return function update(x, u, act) {
    A = Math.exp(-2 * NU * x);
    g.mesh(40, 40, 'sail', 'pink', 0.42, sheet, false, false);
    const edge = 0.35;
    g.line(-1, 0, 0, 1, 0, 0, 'pink', edge); g.line(0, -1, 0, 0, 1, 0, 'pink', edge);
    g.line(-1, -1, 0, 1, -1, 0, 'white', 0.2); g.line(1, -1, 0, 1, 1, 0, 'white', 0.2);
    g.line(1, 1, 0, -1, 1, 0, 'white', 0.2); g.line(-1, 1, 0, -1, -1, 0, 'white', 0.2);
    for (let ci = 0; ci < 2; ci++) for (let cj = 0; cj < 2; cj++) {
      const sg = (ci + cj) & 1 ? -1 : 1, ox = ci * PI, oy = cj * PI;
      for (let li = 0; li < 3; li++) {
        const hz = ZH * sg * LEV[li] * A, last = li === 2;
        // Sweep a direction tick along the exact level, slowing with the envelope.
        // Its phase is a contour parameter, not the trajectory of a fluid particle.
        const phase = PI / 2 + li * 0.52 + sg * (1 - A) / (2 * NU);
        const head = phase * NL / (2 * PI);
        for (let k = 0; k < NL; k++) {
          const k2 = (k + 1) % NL, a = (li * NL + k) * 2, b = (li * NL + k2) * 2;
          const behind = (sg * (head - k - 0.5) + 2 * NL) % NL;
          const al = behind < 12 ? 0.98 - behind * 0.05 : 0.34;
          g.line((ox + CXF[a] - PI) / PI, (oy + CXF[a + 1] - PI) / PI, hz, (ox + CXF[b] - PI) / PI, (oy + CXF[b + 1] - PI) / PI, hz, 'white', al);
        }
        const X = PI / 2 - Math.acos(LEV[li]) * Math.cos(phase);
        const low = Math.asin(Math.min(1, LEV[li] / Math.sin(X))), Y = Math.sin(phase) >= 0 ? low : PI - low;
        const bx = (ox + X - PI) / PI, by = (oy + Y - PI) / PI;
        const dx = sg * Math.sin(X) * Math.cos(Y), dy = -sg * Math.cos(X) * Math.sin(Y);
        const l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
        g.line(bx, by, hz, bx - 0.05 * ux + 0.03 * uy, by - 0.05 * uy - 0.03 * ux, hz, 'white', 0.8);
        g.line(bx, by, hz, bx - 0.05 * ux - 0.03 * uy, by - 0.05 * uy + 0.03 * ux, hz, 'white', 0.8);
        for (let kk = 0; kk < NS; kk++) {
          const k3 = sg > 0 ? kk : NS - 1 - kk, c = (li * NS + k3) * 2;
          g.point((ox + CXY[c] - PI) / PI, (oy + CXY[c + 1] - PI) / PI, hz, sg > 0 ? 'pink' : 'white', last ? 0.8 : 0.5, last ? 2.6 : 1.9, last);
        }
      }
    }
    // In this 2D example, integrate (psi_y, -psi_x) around [pi/2,3pi/2]^2.
    // The corner values alternate ±A, so each pair of faces carries ±2A.
    // Mark the boundary on the lifted sheet; the normals sit on its zero lines.
    const flux = 2 * A, halfArrow = 0.11 * flux, tip = 0.27 * halfArrow;
    for (let side = -1; side <= 1; side += 2) {
      const edgePos = side * 0.5;
      for (let k = 0; k < 20; k++) {
        const a = (k - 10) / 20, b = (k - 9) / 20;
        const za = side * ZH * A * Math.sin(PI * a), zb = side * ZH * A * Math.sin(PI * b);
        const al = act === 2 ? 0.78 : 0.59;
        g.line(edgePos, a, za, edgePos, b, zb, 'floss', al);
        g.line(a, edgePos, za, b, edgePos, zb, 'floss', al);
      }
      const outside = edgePos + side * halfArrow, inside = edgePos - side * halfArrow;
      g.line(inside, 0, 0, outside, 0, 0, 'white', 0.98);
      g.line(0, outside, 0, 0, inside, 0, 'white', 0.98);
      for (let wing = -1; wing <= 1; wing += 2) {
        g.line(outside, 0, 0, outside - side * tip, wing * tip * 0.65, 0, 'white', 0.98);
        g.line(0, inside, 0, wing * tip * 0.65, inside + side * tip, 0, 'white', 0.98);
      }
    }
    // Separate, fixed 3D scale comparison. Width represents sqrt(T-t),
    // height the reciprocal prefactor, never the velocity of the 2D field.
    const left = -1.53, unit = 0.38;
    for (let j = 0; j < 2; j++) {
      const x1 = left + (j ? unit / 2 : unit), y0 = j ? -0.84 : 0.31;
      const y1 = y0 + (j ? 2 * unit : unit);
      g.line(left, y0, 0, x1, y0, 0, 'pink', 0.94);
      g.line(left, y1, 0, x1, y1, 0, 'pink', 0.54);
      g.line(left, y0, 0, left, y1, 0, 'white', 0.87);
      g.line(x1, y0, 0, x1, y1, 0, 'white', 0.51);
      if (j) g.line(left, y0 + unit, 0, x1, y0 + unit, 0, 'white', 0.65);
      else g.line(left + unit / 2, y0, 0, left + unit / 2, y1, 0, 'pink', 0.65);
    }
    // amplitude bars at t = 0, 4 and now
    for (let b = 0; b < 3; b++) {
      const bx = 1.15 + 0.1 * b, hh = 1.2 * (b === 0 ? 1 : b === 1 ? 1 / Math.E : A), col = b === 2 ? 'white' : 'pink';
      g.line(bx, -0.9, 0, bx, -0.9 + hh, 0, col, b === 2 ? 0.9 : 0.4);
      g.point(bx, -0.9 + hh, 0, col, 0.85, 3);
    }
    return {
      formula: '2D psi=sin x sin y e^(-t/4)',
      detail: '2D E=' + (0.5 * meanU2 * A * A).toFixed(4) + ' | 3D scales: (T-t)/4 → L/2, 2U',
      value: 'A=' + A.toFixed(3),
      metrics: { time: x, amplitude: A, peakPsi: A, peakVorticity: 2 * A, kineticEnergy: 0.5 * meanU2 * A * A, peakSpeed: maxSpeed * A, maxDivergence: maxDiv }
    };
  };
}, { axis: [0, 4, 8], axisLabel: v => 't=' + v })); }

// 45 An L-Series in Profile: partial sums of sum_{k<64} (-1)^k (2k+1)^(-1/2 - it), one per depth, ribbon between them.
{ P.registerPlate(makeStudy('grh_anthropic', function init(g) {
  const NT = 64, ZR = 3.25, base = 0.32;
  // The drafting plane is (Re, -Im) in world x,z. Only the raised copy
  // moves into a local frame; its translation never changes a stitch vector.
  let shiftR = 0, shiftI = 0;
  const LN = new Float64Array(NT), AM = new Float64Array(NT);
  for (let k = 0; k < NT; k++) { LN[k] = Math.log(2 * k + 1); AM[k] = Math.pow(2 * k + 1, -0.5); }
  const PR = new Float64Array(NT), PI_ = new Float64Array(NT);
  const lift = (k) => base + k * (ZR / (NT - 1));
  const px = (k) => PR[k] + shiftR, pz = (k) => shiftI - PI_[k];
  // Weave between the odd and even sums. Each cross-section is a real
  // stitch, with the original walk crossing diagonally to the next fold.
  const folds = NT / 2 - 1;
  const ribbon = (s, t, p) => {
    const j = 2 * Math.round(s * folds);
    p.x = px(j) + (PR[j + 1] - PR[j]) * t;
    p.y = lift(j + t);
    p.z = pz(j) + (PI_[j] - PI_[j + 1]) * t;
  };
  return function update(x, u, act) {
    let re = 0, im = 0;
    for (let k = 0; k < NT; k++) {
      const a = x * LN[k], sg = (k & 1) ? -1 : 1;
      re += sg * AM[k] * Math.cos(a); im -= sg * AM[k] * Math.sin(a); // (2k+1)^(-it) = cos(t ln) - i sin(t ln)
      PR[k] = re; PI_[k] = im;
    }
    // Register the midpoint of the last stitch over the fixed first sum, 1.
    // The two tips still turn; the tail no longer sweeps sideways as a unit.
    const e = NT - 1, cx = PR[e - 1], cy = PI_[e - 1];
    shiftR = 1 - (cx + re) / 2;
    shiftI = (cy + im) / 2;
    g.mesh(folds, 2, 'sail', 'sky', 0.48, ribbon, false, false);
    // Fixed unit axes for the unshifted sums. The first step runs from 0 to 1.
    g.line(-1, 0, 0, 3, 0, 0, 'sky', 0.36);
    g.line(0, 0, -2, 0, 0, 2, 'sky', 0.21);
    for (let k = -2; k <= 2; k++) {
      g.line(k + 1, 0, -0.065, k + 1, 0, 0.065, 'ice', 0.73);
      if (k) g.line(-0.065, 0, k, 0.065, 0, k, 'ice', 0.73);
    }
    g.line(0, 0, 0, 1, 0, 0, 'ice', 0.81);
    for (let k = 0; k < e; k++) {
      const hot = act === 1 ? k < 4 : act === 2 ? k >= 56 : false;
      g.line(px(k), lift(k), pz(k), px(k + 1), lift(k + 1), pz(k + 1), hot ? 'white' : 'ice', hot ? 1.08 : 0.78);
      g.line(PR[k], 0, -PI_[k], PR[k + 1], 0, -PI_[k + 1], 'sky', (act === 3 ? 0.65 : 0.46) / (1 + k / 13));
    }
    // The dashed leader joins S64 in the two frames. Only the solid span
    // from the complex origin to the shadow measures the finite modulus.
    for (let j = 1; j < 24; j += 2) {
      const a = j / 24, b = (j + 1) / 24;
      g.line(re + shiftR * a, lift(e) * a, shiftI * a - im,
             re + shiftR * b, lift(e) * b, shiftI * b - im, 'ice', act === 3 ? 0.73 : 0.4);
    }
    g.line(0, 0, 0, re, 0, -im, 'mint', 1.1);
    // The circle measures only the last term, not the omitted tail.
    const rad = AM[e];
    g.line(cx, 0, -cy, re, 0, -im, 'white', 1);
    let rx = cx + rad, ry = cy;
    for (let k = 1; k <= 24; k++) {
      const a = k * Math.PI / 12, tx = cx + rad * Math.cos(a), ty = cy + rad * Math.sin(a);
      g.line(rx, 0, -ry, tx, 0, -ty, 'ice', 1.1);
      rx = tx; ry = ty;
    }
    // Join like parities to keep the folds legible between successive turns.
    for (let k = 8; k < NT; k++) {
      g.line(px(k - 2), lift(k - 2), pz(k - 2), px(k), lift(k), pz(k), k & 1 ? 'sky' : 'ice', k & 1 ? 0.74 : 0.37);
    }
    g.point(0, 0, 0, 'white', 0.95, 3.4);
    g.point(re, 0, -im, 'mint', 1, 3.4);
    for (let k = 0; k < NT; k++) {
      const last = k >= e - 1;
      g.point(px(k), lift(k), pz(k), last ? 'white' : 'ice', last ? 0.95 : 0.6, last ? 4 : 2.4, last);
      if (k < e) for (let m = 1; m <= 3; m++) {
        const f = m / 4, tg = k >= e - 2;
        g.point(px(k) + (PR[k + 1] - PR[k]) * f, lift(k + f), pz(k) + (PI_[k] - PI_[k + 1]) * f, tg ? 'white' : 'ice', tg ? 0.8 : 0.3, tg ? 2.6 : 1.6, tg);
      }
    }
    const ab = Math.hypot(re, im);
    const f4 = Math.hypot(PR[3], PI_[3]);
    return {
      formula: 'S64(1/2+it), t=' + (+x.toFixed(4)) + '  |S64|=' + ab.toFixed(3),
      detail: 'Last term ' + AM[e].toFixed(3) + '; tail omitted: no zero test',
      value: PR[e].toFixed(3) + (PI_[e] < 0 ? '-' : '+') + Math.abs(PI_[e]).toFixed(3) + 'i',
      metrics: { height: x, re: PR[e], im: PI_[e], modulus: ab, lastTerm: AM[e], modulusAfterFour: f4, terms: NT }
    };
  };
}, { axis: [0, 8, 16], yaw: [-14, -31], pitch: [29, 49] })); }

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
  const r1 = (v) => (+v.toFixed(3)).toString();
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
      alp[b * 6 + p] = PROD[p] === 0 ? 0.1 : b === 1 && odd && act === 2 ? 0.95 : 0.66;
    }
    for (let b = 0; b < 2; b++) for (let p = 0; p < 6; p++) {
      const odd = SIGN[p] < 0;
      g.mesh(36, 2, 'sail', b === 1 && odd ? 'white' : 'mint', 0.5, fns[b * 6 + p], false, false);
    }
    for (let b = 0; b < 2; b++) for (let p = 0; p < 6; p++) {
      const odd = SIGN[p] < 0, tp = FIX[p] === 1, col = b === 1 && odd ? 'white' : 'mint';
      // Follow a single selvage: only the odd lower lanes exchange edges.
      let lx = -1, ly = BOFF[b] + KY[p * 5] + 0.035, lz = ZL[p];
      for (let k = 1; k <= 36; k++) {
        const xx = -1 + k / 18, ph = b && odd ? phiAt(xx) : 0;
        const yy = yAt(p, xx) + BOFF[b] + 0.035 * Math.cos(ph), zz = ZL[p] + 0.035 * Math.sin(ph);
        g.line(lx, ly, lz, xx, yy, zz, col, alp[b * 6 + p] * (odd ? 0.95 : 0.55));
        lx = xx; ly = yy; lz = zz;
      }
      for (let r = 0; r < 3; r++) if (PERMS[p][r] === r) {
        const xx = SX[r + 1], yy = BOFF[b] + LV[r];
        g.line(xx, yy - 0.055, ZL[p], xx, yy + 0.055, ZL[p], col, 0.8);
      }
      for (let k = 0; k < 32; k++) {
        const xx = -1 + 2 * (k + 0.5) / 32;
        const hit = tp && k === 31;
        g.point(xx, yAt(p, xx) + BOFF[b], ZL[p], col, hit ? 0.95 : 0.55, hit ? 4 : 2, hit);
      }
    }
    // Split at the common even subtotal. Each transposition adds d on one
    // side and subtracts d on the other, landing exactly on zero at d=1.
    const scale = 2 / 40, base = -1, even = base + scale * (PROD[0] + PROD[3] + PROD[4]);
    g.line(1.04, base, 0, 1.55, base, 0, 'white', 0.85);
    g.line(1.06, even, 0, 1.53, even, 0, 'mint', 0.91);
    for (let b = 0; b < 2; b++) {
      const bx = b ? 1.45 : 1.14, col = b ? 'white' : 'mint', step = (b ? -1 : 1) * scale * PROD[1];
      const end = base + scale * (b ? det : perm);
      g.line(bx, base, 0, bx, end, 0, col, 0.79);
      // A three-step return from the common rail ends at the true total.
      if (x > 0) for (let j = 1; j <= 3; j++) {
        const y = even + j * step, sx = bx + (b ? -1 : 1) * (4 - j) * 0.04;
        g.line(sx, y - step, 0, sx, y, 0, col, 0.98);
        g.line(sx, y, 0, sx + (b ? 0.04 : -0.04), y, 0, col, 0.98);
      }
      g.point(bx, end, 0, col, 0.95, 3.4);
    }
    return {
      formula: 'perm ' + r1(perm) + '  det ' + r1(det),
      detail: 'perm-det=6d=' + r1(perm - det) + '; d^3\u00b13d+2',
      value: r1(perm) + ' | ' + r1(det),
      metrics: { d: x, permanent: perm, determinant: det, difference: perm - det, identityTerm: PROD[0], transpositionTerm: PROD[1] }
    };
  };
}, { axis: [0, 1, 2, 3], axisLabel: v => 'd=' + v })); }

// 47 Return Channel: |0> sent along a track, returned as cos t|0> + sin t|1>; the Born probabilities fill two slots.
{ P.registerPlate(makeStudy('quantum_ip', function init(g) {
  const HW = 0.26, X0 = -1, XL = 1.9, SL0 = 1.05, SLW = 0.95;
  let ang = 0, p0 = 1, p1 = 0;
  const sm = (v) => { v = v < 0 ? 0 : v > 1 ? 1 : v; return v * v * (3 - 2 * v); };
  const bladePt = (s, t, o) => {
    const a = ang * sm((s - 0.42) / 0.16), w = (t - 0.5) * 2 * HW;
    o.x = X0 + XL * s * 0.9 + w * Math.sin(a); o.y = w * Math.cos(a); o.z = 0.1 * (1 - 4 * (t - 0.5) * (t - 0.5));
  };
  const slotA = (s, t, p) => { p.x = SL0 + s * SLW * p0; p.y = 0.45 + (t - 0.5) * 0.22; p.z = 0; };
  const slotB = (s, t, p) => { p.x = SL0 + SLW * (1 - (1 - s) * p1); p.y = -0.45 + (t - 0.5) * 0.22; p.z = 0; };
  const tmp = { x: 0, y: 0, z: 0 };
  return function update(x, u, act) {
    ang = x * Math.PI / 180;
    // state = rotation matrix applied to |0>
    const c = x === 90 ? 0 : Math.cos(ang), s = Math.sin(ang);
    const v0 = c, v1 = s;
    p0 = v0 * v0; p1 = v1 * v1;
    g.mesh(48, 4, 'sail', 'floss', 0.45, bladePt, false, false);
    // Keep the actual two bevels and the turned end legible on paper.
    for (let side = 0; side <= 1; side++) {
      bladePt(0, side, tmp);
      let bx = tmp.x, by = tmp.y;
      for (let j = 20; j <= 28; j++) {
        bladePt(j / 48, side, tmp);
        g.line(bx, by, 0, tmp.x, tmp.y, 0, 'floss', 0.67);
        bx = tmp.x; by = tmp.y;
      }
      bladePt(1, side, tmp);
      g.line(bx, by, 0, tmp.x, tmp.y, 0, 'floss', 0.67);
    }
    for (let end = 0; end <= 1; end++) {
      bladePt(end, 0, tmp);
      for (let j = 1; j <= 4; j++) {
        const bx = tmp.x, by = tmp.y, bz = tmp.z;
        bladePt(end, j / 4, tmp);
        g.line(bx, by, bz, tmp.x, tmp.y, tmp.z, 'floss', 0.63);
      }
    }
    if (p0 > 0) g.mesh(8, 2, 'glass', 'floss', act === 3 ? 0.6 : 0.45, slotA, false, false);
    if (p1 > 0) g.mesh(8, 2, 'glass', 'floss', act === 3 ? 0.6 : 0.45, slotB, false, false);
    // Opposed fills share one travelling boundary because p0 + p1 = 1.
    const cut = SL0 + SLW * p0;
    for (let k = 0; k < 2; k++) {
      const y = k ? -0.45 : 0.45, edge = k ? SL0 + SLW : SL0;
      for (let j = -1; j <= 1; j += 2) {
        const yy = y + j * 0.11;
        g.line(SL0, yy, 0, SL0 + SLW, yy, 0, 'white', 0.28);
        g.line(edge, yy, 0, cut, yy, 0, 'floss', 0.85);
      }
      g.line(edge, y - 0.11, 0, edge, y + 0.11, 0, 'floss', 0.6);
      g.line(cut, y - 0.11, 0, cut, y + 0.11, 0, 'white', 0.95);
    }
    // For two outcomes total variation from uniform is exactly |p0 - 1/2|.
    const middle = SL0 + 0.5 * SLW;
    for (let sign = -1; sign <= 1; sign += 2) {
      g.line(middle, sign * 0.28, 0, middle, sign * 0.38, 0, 'sky', 0.92);
      g.line(cut, sign * 0.34, 0, cut, sign * 0.096, 0, 'floss', 0.54);
    }
    g.line(cut, -0.096, 0, cut, 0.096, 0, 'pink', 1.06);
    g.line(middle, -0.041, 0, middle, 0.041, 0, 'sky', 1);
    g.line(middle, 0, 0, cut, 0, 0, 'white', 1.04);
    // amplitude diagram at the junction (x = X0 + 0.9 * XL * 0.5)
    const jx = X0 + XL * 0.45, R0 = 0.69, zz = 0.14;
    const tx = jx + R0 * s, ty = R0 * c, al = act === 2 ? 0.95 : 0.6;
    g.line(jx, 0, zz, jx, R0, zz, 'white', 0.7);
    // The altitude from (0,cos theta) divides the unit hypotenuse at cos² theta.
    const fx = jx + p0 * R0 * s, fy = p0 * ty;
    g.line(jx, 0, zz, fx, fy, zz, 'white', al);
    g.line(fx, fy, zz, tx, ty, zz, 'floss', 0.95);
    g.line(jx, ty, zz, fx, fy, zz, 'white', 0.7);
    g.line(tx, ty, zz, tx - 0.06 * s + 0.035 * c, ty - 0.06 * c - 0.035 * s, zz, 'white', 0.9);
    g.line(tx, ty, zz, tx - 0.06 * s - 0.035 * c, ty - 0.06 * c + 0.035 * s, zz, 'white', 0.9);
    g.line(jx - 0.03, R0 - 0.05, zz, jx, R0, zz, 'white', 0.7); g.line(jx + 0.03, R0 - 0.05, zz, jx, R0, zz, 'white', 0.7);
    for (let k = 0; k < 10; k += 2) {
      const a = k / 10, b = (k + 1) / 10;
      g.line(jx + a * R0 * s, ty, zz, jx + b * R0 * s, ty, zz, 'floss', 0.65);
      g.line(tx, a * ty, zz, tx, b * ty, zz, 'floss', 0.65);
    }
    g.line(jx - 0.12, 0, zz, jx + R0 + 0.05, 0, zz, 'floss', 0.42);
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
      g.point(SL0 + f * SLW, 0.56, 0, 'floss', f <= p0 ? 0.65 : 0.12, 1.8);
      g.point(SL0 + f * SLW, -0.34, 0, 'floss', f >= p0 ? 0.65 : 0.12, 1.8);
    }
    g.point(jx, 0, zz, 'white', 0.95, 4.5, true);
    g.point(cut, 0.45, 0, 'white', 0.95, 4.5, true);
    g.point(cut, -0.45, 0, 'white', 0.95, 4.5, true);
    return {
      formula: 'p0=cos²(' + (+x.toFixed(4)) + '°)≈' + p0.toFixed(3),
      detail: 'amps ' + v0.toFixed(3) + ',' + v1.toFixed(3) + ' p1=' + p1.toFixed(3) + ' TV(unif)=' + Math.abs(p0 - 0.5).toFixed(3),
      value: 'p0=' + p0.toFixed(3),
      metrics: { thetaDeg: x, amplitude0: v0, amplitude1: v1, probability0: p0, probability1: p1, probabilitySum: p0 + p1 }
    };
  };
}, { axis: [0, 45, 90], axisLabel: v => v + '\u00b0' })); }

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
    // Trace both pleated edges and every fold at its true extremum.
    for (let axis = 0; axis < 2; axis++) {
      const n = axis ? 3 : a, step = (axis ? LY : LX) / (2 * n);
      for (let j = 0; j <= 2 * n; j++) {
        const t = j * step, z = j % 2 ? 0 : 0.07;
        if (axis) g.line(0, t, z, -RW, t, z, 'sky', 0.57);
        else g.line(t, 0, z, t, -RW, z, 'sky', 0.57);
        if (!j) continue;
        for (let edge = 0; edge <= 1; edge++) {
          const w = -RW * edge;
          if (axis) g.line(w, t - step, 0.07 - z, w, t, z, 'sky', 0.7);
          else g.line(t - step, w, 0.07 - z, t, w, z, 'sky', 0.7);
        }
      }
    }
    for (let k = 0; k <= 6; k++) g.line(k * AX, 0, 0, k * AX, 0.04, 0, 'white', 0.35);
    for (let k = 0; k <= 4; k++) g.line(0, k * AX, 0, 0.04, k * AX, 0, 'white', 0.35);
    g.line(0, 0, 0, LX, 0, 0, 'white', 0.25); g.line(0, 0, 0, 0, LY, 0, 'white', 0.25);
    // Place the tensor-square increment head to tail. The translated right
    // triangle has exactly the same two log-rank legs as the first.
    const ux = la / norm, uy = l3 / norm;
    for (let j = 1; j <= 2; j++) {
      const tx = j * vx, ty = j * vy, col = j === 1 ? 'white' : 'sky';
      const al = j === 1 || act === 3 ? 0.94 : 0.59;
      g.line(tx - vx, ty - vy, 0.02, tx, ty, 0.02, col, al);
      for (let sign = -1; sign <= 1; sign += 2) {
        g.line(tx, ty, 0.02, tx - 0.06 * ux + sign * 0.026 * uy, ty - 0.06 * uy - sign * 0.026 * ux, 0.02, col, al);
      }
      for (let k = 0; k < j * 12; k += 2) {
        const f = k / 12, h = (k + 1) / 12;
        if (vx > 0) {
          g.line(tx, vy * f, 0.02, tx, vy * h, 0.02, 'sky', 0.57);
          g.line(vx * f, ty, 0.02, vx * h, ty, 0.02, 'sky', 0.57);
        }
      }
    }
    if (vx > 0) g.line(vx, vy, 0.02, 2 * vx, vy, 0.02, 'sky', 0.68);
    // On the same unit scale compare the direct wire to the normalized
    // mean width of {O, (vx,0), (vx,vy)}. At a=1 the sites reduce to two.
    const wire = norm * AX, halfPerimeter = (vx + vy + wire) / 2;
    const rail = LY + 0.055;
    g.line(0, rail, 0, wire, rail, 0, 'white', 0.92);
    g.line(0, rail + 0.065, 0, halfPerimeter, rail + 0.065, 0, 'sky', 0.89);
    g.line(wire, rail - 0.02, 0, wire, rail + 0.085, 0, 'white', 0.74);
    g.line(halfPerimeter, rail + 0.04, 0, halfPerimeter, rail + 0.09, 0, 'sky', 0.89);
    for (let j = 0; j <= 2; j++) {
      const mark = j === 0 ? 0 : j === 1 ? vx / 2 : (vx + vy) / 2;
      g.line(mark, rail + 0.04, 0, mark, rail + 0.09, 0, 'sky', 0.75);
    }
    g.point(vx, vy, 0.02, 'white', 0.95, 3.8);
    for (let k = 0; k < 72; k++) { const s = (k + 0.5) / 72; g.point(s * LX, 0.0, 0.07 * tri(a * s) + 0.01, 'sky', 0.55, 1.9); }
    for (let k = 0; k < 72; k++) { const s = (k + 0.5) / 72; g.point(0.0, s * LY, 0.07 * tri(3 * s) + 0.01, 'sky', 0.55, 1.9); }
    g.point(vx, 0, 0.05, 'white', 0.9, 4, true);
    g.point(0, vy, 0.05, 'white', 0.9, 4, true);
    g.point(2 * vx, 2 * vy, 0.02, 'white', 0.95, 5, true);
    return {
      formula: 'ranks (' + k1 + ',3) -> (' + (k1 * k1) + ',9); v=(' + la.toFixed(2) + ',' + l3.toFixed(2) + ')',
      detail: 'sites: wire ' + norm.toFixed(3) + ', half-perim ' + (halfPerimeter / AX).toFixed(3),
      value: '|v|=' + norm.toFixed(3),
      metrics: { a, rankMode1: k1, rankMode2: k2, rankMode3: k3, log2Rank1: la, log2Rank2: l3, norm, normDoubled: 2 * norm, squareRank1: k1 * k1, squareRank2: k2 * k2 }
    };
  };
}, { axis: [1, 4, 8], axisLabel: v => 'a=' + v })); }

// 49 Nine Fourths: model cost n^(9/4) = 2^(9k/4) on log2 axes, staircase of integer levels, cubic comparator 2^(3k).
{ P.registerPlate(makeStudy('omega_nine_fourths', function init(g) {
  const KM = 12, LM = 36, SLOPE = 2.25;
  const wx = (k) => k / KM * 1.8 - 0.9, wy = (l) => l / LM * 1.8 - 0.9;
  let kc = 4;
  const strip = (s, t, p) => { const k = KM * s; p.x = wx(k); p.y = wy(SLOPE * k); p.z = (t - 0.5) * 0.16; p.alpha = k <= kc + 1e-9 ? 1 : 0.2; };
  // An exact tread and a vertical face for every whole output level.
  const LVN = KM * SLOPE, SCOLS = LVN * 2;
  const stair = (s, t, p) => {
    const edge = Math.round(SCOLS * s), k = Math.ceil(edge / 2) / SLOPE;
    p.x = wx(k); p.y = wy(Math.floor(edge / 2)); p.z = (t - 0.5) * 0.16 - 0.14; p.alpha = k <= kc + 1e-9 ? 1 : 0.2;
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
      g.line(wx(ka), wy(3 * ka), 0, wx(kb), wy(3 * kb), 0, 'sky', ka < k ? 1.08 : 0.67);
    }
    // Fixed slope witness from the tripod comparison: three pair distances
    // of 2 over a run of 8/3. This is a ratio, not a fractional input trial.
    // Put the comparison above the strip, clear of the catches beneath it.
    const start = KM - 8 / 3, left = wx(start), top = wy(LVN);
    g.line(left, top, 0, wx(KM), top, 0, 'white', 0.82);
    g.line(left, wy(LVN - 6), 0, left, top, 0, 'white', 0.89);
    for (let j = 0; j <= 8; j++) {
      const tx = wx(start + j / 3), h = j % 3 === 0 ? 0.053 : 0.03;
      g.line(tx, top, 0, tx, top + h, 0, 'white', 0.9);
    }
    for (let j = 0; j <= 3; j++) {
      const h = wy(LVN - 2 * j);
      g.line(left - 0.045, h, 0, left, h, 0, 'white', 0.91);
    }
    // Trace the exact rear hem, including levels still ahead of the stop.
    for (let j = 1; j <= LVN; j++) {
      const x0 = wx((j - 1) / SLOPE), x1 = wx(j / SLOPE), y0 = wy(j - 1);
      const al = j <= rise ? 0.82 : 0.48;
      g.line(x0, y0, -0.22, x1, y0, -0.22, 'pink', al);
      g.line(x1, y0, -0.22, x1, wy(j), -0.22, 'pink', al);
    }
    g.line(wx(0), wy(0), 0, wx(KM), top, 0, 'pink', 0.53);
    // four input teeth: vertical catches from baseline to the strip; nine output risers: horizontal catches from the left axis to the strip
    const lm = SLOPE * k, lc = 3 * k;
    if (k > 0) {
      g.line(wx(k), wy(lm), 0, wx(k), wy(lc), 0, 'white', 0.84);
      g.line(wx(k) - 0.055, wy(lc), 0, Math.min(wx(KM), wx(k) + 0.055), wy(lc), 0, 'sky', 1.12);
    }
    // At the origin park the catches on the two axes instead of piling them up.
    for (let j = 0; j < 4; j++) {
      const xj = k * (j + 1) / 4, yj = SLOPE * xj;
      const bx = wx(xj);
      if (k) {
        g.line(bx, -0.9, 0, bx, wy(yj), 0, 'floss', act === 1 ? 0.95 : 0.71);
        g.line(bx, -0.9, 0, bx, -0.96, 0, 'pink', 1.05);
      }
      for (let m = 1; m <= 12; m++) {
        const end = m === 12;
        if (k) g.point(bx, wy(yj * m / 12), 0, end ? 'white' : 'pink', end ? 0.95 : 0.5, end ? 4 : 1.9, end);
        else g.point(wx((12 * j + m) / 4), wy(0), 0, 'pink', 0.23, 1.9);
      }
    }
    for (let r = 0; r < 9; r++) {
      const xe = k * (r + 1) / 9, ye = SLOPE * xe;
      const by = wy(ye);
      if (k) {
        g.line(-0.9, by, 0, wx(xe), by, 0, 'pink', act === 2 ? 0.77 : 0.55);
        g.line(-0.9, by, 0, -0.96, by, 0, 'pink', 1.05);
      }
      for (let m = 1; m <= 12; m++) {
        const end = m === 12, tg = end && r === 8;
        if (k) g.point(wx(xe * m / 12), by, 0, end ? 'white' : 'pink', end ? 0.95 : 0.5, end ? 4 : 1.9, tg);
        else g.point(wx(0), wy((12 * r + m) / 3), 0, 'pink', 0.23, 1.9);
      }
    }
    if (!k) g.point(wx(0), wy(0), 0, 'white', 0.95, 4, true);
    return {
      formula: 'k=log₂ n=' + k + '; log₂ model cost=9k/4=' + (+lm.toFixed(2)),
      detail: 'log₂ cubic cost=' + lc + '; ' + rise + ' whole levels crossed',
      value: 'log₂ cost ' + (+lm.toFixed(2)),
      metrics: { k, n: Math.pow(2, k), modelLog2: lm, cubicLog2: lc, gapLog2: lc - lm, wholeLevels: rise, exponent: SLOPE }
    };
  };
}, { yaw: [-19, -9], pitch: [-10, -16], axis: [0, 6, 12], axisLabel: v => 'k=' + v })); }

// 50 Six Sightlines: eye (x,1) in the L-shaped polygon; target (1,j) visible iff x - (x-1)/(j-1) <= 2.
{ P.registerPlate(makeStudy('polygon_vc6', function init(g) {
  const SC = 0.25, J0 = 3, NJ = 6;
  const wx = (px) => (px - 4) * SC, wy = (py) => (py - 4) * SC;
  const THR = new Float64Array(NJ);
  for (let q = 0; q < NJ; q++) { const j = J0 + q; THR[q] = (2 * j - 3) / (j - 2); }
  // The six distinct stops decrease with height. Each removes one pin
  // strictly after grazing, giving one more prefix than there are stops.
  const patterns = NJ + 1;
  const stopLabels = ['3', '5/2', '7/3', '9/4', '11/5', '13/6'];
  const RX0 = new Float64Array(NJ), RY0 = new Float64Array(NJ), RX1 = new Float64Array(NJ), RY1 = new Float64Array(NJ);
  const poly = [0, 0, 8, 0, 8, 2, 2, 2, 2, 8, 0, 8];
  const armA = (s, t, p) => { p.x = wx(8 * s); p.y = wy(2 * t); p.z = 0; };
  const armB = (s, t, p) => { p.x = wx(2 * s); p.y = wy(2 + 6 * t); p.z = 0; };
  const sails = [];
  for (let q = 0; q < NJ; q++) sails.push((s, t, p) => {
    p.x = wx(RX0[q] + (RX1[q] - RX0[q]) * s); p.y = wy(RY0[q] + (RY1[q] - RY0[q]) * s); p.z = 0.14 * t;
  });
  return function update(x, u, act) {
    g.mesh(8, 2, 'glass', 'foam', 0.2, armA, false, false);
    g.mesh(2, 6, 'glass', 'foam', 0.2, armB, false, false);
    for (let e = 0; e < 6; e++) {
      const a = e * 2, b = ((e + 1) % 6) * 2;
      const inner = e === 2 || e === 3;
      g.line(wx(poly[a]), wy(poly[a + 1]), 0, wx(poly[b]), wy(poly[b + 1]), 0, inner ? 'mint' : 'foam', inner ? 1.01 : 0.63);
    }
    // The grazing line through (2,2) sweeps the target column. Clip it at
    // the top wall until the intersection actually enters that column.
    if (x >= 2) {
      const reaches = x >= THR[NJ - 1];
      const h = reaches ? 2 + 1 / (x - 2) : 8, tx = reaches ? 1 : 2 - 6 * (x - 2);
      g.line(wx(x), wy(1), 0, wx(2), wy(2), 0, 'white', 1.1);
      g.line(wx(2), wy(2), 0, wx(tx), wy(h), 0, 'white', 1.1);
      if (reaches) g.line(wx(0.68), wy(h), 0, wx(1.32), wy(h), 0, 'white', 1.04);
    }
    let mask = 0, vis = 0, nearQ = 0, nearD = Infinity, bits = '';
    for (let q = 0; q < NJ; q++) {
      const j = J0 + q, x2 = x - (x - 1) / (j - 1), seen = x <= THR[q];
      if (seen) { mask |= 1 << q; vis++; }
      bits += seen ? '1' : '0';
      const d = Math.abs(x - THR[q]); if (d < nearD) { nearD = d; nearQ = q; }
      RX0[q] = x; RY0[q] = 1;
      if (seen) { RX1[q] = 1; RY1[q] = j; } else { RX1[q] = x2; RY1[q] = 2; }
      const grazing = x === THR[q], dye = seen ? 'mint' : 'pink';
      g.mesh(10, 2, 'sail', dye, seen ? (act === 2 ? 0.41 : 0.32) : 0.19, sails[q], false, false);
      // At equality the single white boundary is the sightline itself.
      if (!grazing) g.line(wx(x), wy(1), 0, wx(RX1[q]), wy(RY1[q]), 0, dye, seen ? 0.98 : 0.86);
      g.line(wx(RX1[q]), wy(RY1[q]), 0, wx(RX1[q]), wy(RY1[q]), 0.14, grazing ? 'white' : dye, 0.95);
      if (seen) {
        if (!grazing) g.line(wx(0.76), wy(j), 0, wx(1.24), wy(j), 0, 'mint', 1.05);
      } else {
        // An open pin remains at the actual target even after the wall clips its ray.
        for (let dir = -1; dir <= 1; dir += 2) {
          g.line(wx(1 + dir * 0.14), wy(j), 0, wx(1), wy(j - 0.14), 0, 'pink', 0.73);
          g.line(wx(1 + dir * 0.14), wy(j), 0, wx(1), wy(j + 0.14), 0, 'pink', 0.73);
        }
      }
      if (!seen) for (let m = 0; m < 16; m += 2) {
        const a = m / 16, b = (m + 1) / 16;
        g.line(wx(x2 + (1 - x2) * a), wy(2 + (j - 2) * a), 0, wx(x2 + (1 - x2) * b), wy(2 + (j - 2) * b), 0, 'floss', 0.19);
      }
    }
    for (let q = 0; q < NJ; q++) {
      const lit = (mask >> q & 1) === 1;
      for (let k = 0; k < 32; k++) {
        const s = (k + 0.5) / 32;
        g.point(wx(RX0[q] + (RX1[q] - RX0[q]) * s), wy(RY0[q] + (RY1[q] - RY0[q]) * s), 0.07, lit ? 'foam' : 'floss', lit ? 0.6 : 0.3, lit ? 2 : 1.6);
      }
    }
    g.point(wx(x), wy(1), 0.02, 'white', 0.95, 4.5);
    for (let q = 0; q < NJ; q++) {
      const lit = (mask >> q & 1) === 1;
      g.point(wx(1), wy(J0 + q), 0, lit ? 'white' : 'floss', lit ? 0.9 : 0.32, 3.4, q === nearQ);
    }
    g.point(wx(2), wy(2), 0, 'white', 0.9, 4, true);
    const next = vis ? THR[vis - 1] : 0;
    // A rounded coordinate must not look equal to a stop just passed.
    const eye = nearD < 0.001 ? (nearD === 0 ? '' : x < THR[nearQ] ? '<' : '>') + stopLabels[nearQ] : x.toFixed(3);
    return {
      formula: 'eye (' + eye + ',1) bits ' + bits,
      detail: vis ? vis + ' of 6 seen; next loss past x=' + stopLabels[vis - 1] : '0 of 6 seen; all six blocked',
      value: bits,
      metrics: { x, visibleCount: vis, visibleMask: mask, nextThreshold: next, sweepPatterns: patterns, thresholdFirst: THR[0], thresholdLast: THR[NJ - 1] }
    };
  };
}, { yaw: [-12, -4], pitch: [8, 13], axis: [1, 4, 7], axisLabel: v => 'x=' + v })); }

// 51 Supporting Line: maximize c.v with c = (cos t, sin t) over the pentagon [0,4]^2, x + y <= 6; the winning corner or tied edge is lifted.
{ P.registerPlate(makeStudy('strongly_poly_lp', function init(g) {
  const V = [0, 0, 4, 0, 4, 2, 2, 4, 0, 4], ZK = 0.13, EPS = 1e-9;
  const wx = (px) => (px - 2) * 0.5;
  let cs = 1, sn = 0, sx = 0, sy = 0, reach = 0, dz = 0;
  const zOf = (px, py) => ZK * (cs * (px - 2) + sn * (py - 2));
  const floor = (s, t, p) => {
    // Parallel columns meet the cut at x=2 without a collapsed central fan.
    const px = 4 * s, py = t * Math.min(4, 6 - px);
    p.x = wx(px); p.y = wx(py); p.z = zOf(px, py);
  };
  const ribbon = (s, t, p) => {
    const l = (s - 0.5) * 2 * reach;
    p.x = wx(sx - sn * l); p.y = wx(sy + cs * l); p.z = dz + t * 0.22;
  };
  const val = new Float64Array(5);
  return function update(x, u, act) {
    const th = x * Math.PI / 180; cs = Math.cos(th); sn = Math.sin(th);
    let best = -Infinity;
    for (let i = 0; i < 5; i++) { val[i] = cs * V[2 * i] + sn * V[2 * i + 1]; if (val[i] > best) best = val[i]; }
    let nOpt = 0, first = -1, last = -1;
    for (let i = 0; i < 5; i++) if (best - val[i] <= EPS) { nOpt++; if (first < 0) first = i; last = i; }
    sx = (V[2 * first] + V[2 * last]) / 2; sy = (V[2 * first + 1] + V[2 * last + 1]) / 2;
    reach = nOpt > 1 ? Math.hypot(sx - V[2 * first], sy - V[2 * first + 1]) : 1.4;
    dz = zOf(sx, sy);
    g.mesh(12, 10, 'glass', 'pink', 0.38, floor, false, false);
    g.mesh(12, 2, 'sail', 'pink', act === 2 ? 0.55 : 0.4, ribbon, false, false);
    g.line(wx(sx - sn * reach), wx(sy + cs * reach), dz + 0.22, wx(sx + sn * reach), wx(sy - cs * reach), dz + 0.22, 'white', 0.78);
    if (nOpt > 1) for (let j = 0; j < 2; j++) {
      const a = 2 * (j ? last : first), px = wx(V[a]), py = wx(V[a + 1]);
      g.line(px, py, dz, px, py, dz + 0.22, 'white', 0.96);
      g.line(px - 0.06 * cs, py - 0.06 * sn, dz, px + 0.06 * cs, py + 0.06 * sn, dz, 'white', 0.9);
    }
    // Parallel sections of the objective plane, each one unit below the last.
    for (let k = 1; k <= 5; k++) {
      const level = best - k, z = ZK * (level - 2 * (cs + sn));
      let ax = 0, ay = 0, found = false;
      for (let i = 0; i < 5; i++) {
        const j = (i + 1) % 5;
        if ((val[i] < level) === (val[j] < level)) continue;
        const f = (level - val[i]) / (val[j] - val[i]);
        const px = wx(V[2 * i] + f * (V[2 * j] - V[2 * i]));
        const py = wx(V[2 * i + 1] + f * (V[2 * j + 1] - V[2 * i + 1]));
        if (found) { g.line(ax, ay, z, px, py, z, 'pink', 0.34); break; }
        ax = px; ay = py; found = true;
      }
    }
    // Unit objective direction lifted onto the same plane.
    g.line(0, 0, 0, 0.5 * cs, 0.5 * sn, ZK, 'white', 0.92);
    for (let sign = -1; sign <= 1; sign += 2) {
      g.line(0.5 * cs, 0.5 * sn, ZK, 0.4 * cs + sign * 0.055 * sn, 0.4 * sn - sign * 0.055 * cs, 0.8 * ZK, 'white', 0.92);
    }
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
      formula: 'max(x cos θ+y sin θ)≈' + r3(best) + '  θ=' + (+x.toFixed(4)) + '°',
      detail: tie ? 'tie on edge (' + V[2 * first] + ',' + V[2 * first + 1] + ')-(' + V[2 * last] + ',' + V[2 * last + 1] + ')' : 'unique corner (' + V[2 * first] + ',' + V[2 * first + 1] + ')',
      value: r3(best),
      metrics: { thetaDeg: x, best, optimalCorners: nOpt, tie: tie ? 1 : 0, winnerX: V[2 * first], winnerY: V[2 * first + 1] }
    };
  };
}, { axis: [0, 90, 180], axisLabel: v => v + '\u00b0' })); }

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
    const f = idx - j, k = 1 + 0.03 * (t - 0.5) * 2;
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
    // The middle sweep runs from n=24 to n=6. At each size grow the
    // reached subgraph on both rims, one rung behind on the upper rim.
    const front = act === 1 ? 0 : act === 2 ? (1 - u) * diam : diam;
    const level = Math.round(front);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      for (let layer = 0; layer < 2; layer++) {
        const a = dist[layer * n + i], b = dist[layer * n + j], z = layer ? H : -H;
        const d = Math.max(a, b), lit = d <= front;
        g.line(CX[i], CY[i], z, CX[j], CY[j], z, 'sky', lit ? 0.62 : 0.26);
        if (a !== b && front > d - 1 && front < d) {
          const f = a < b ? front - a : a - front;
          g.line(CX[a < b ? i : j], CY[a < b ? i : j], z, CX[i] + (CX[j] - CX[i]) * f, CY[i] + (CY[j] - CY[i]) * f, z, 'white', 0.94);
        }
      }
      const d = dist[i], rise = Math.min(1, Math.max(0, front - d));
      g.line(CX[i], CY[i], -H, CX[i], CY[i], H, 'sky', 0.23);
      if (rise > 0) g.line(CX[i], CY[i], -H, CX[i], CY[i], H * (2 * rise - 1), 'white', rise < 1 ? 0.95 : 0.46);
      if (d === level || d + 1 === level) {
        const z = d === level ? -H : H;
        g.line(CX[i] * 0.92, CY[i] * 0.92, z, CX[i] * 1.08, CY[i] * 1.08, z, 'white', 0.96);
      }
    }
    for (let i = 0; i < m; i++) g.line(CX[i], CY[i], -H, CX[i + 1], CY[i + 1], -H, 'white', i < level ? 0.9 : 0.32);
    // The shortest path needs one more move after the last rim edge.
    g.line(CX[m], CY[m], -H, CX[m], CY[m], H, 'white', level === diam ? 1 : 0.68);
    for (let side = -1; side <= 1; side += 2) {
      g.line(CX[m] * 0.93, CY[m] * 0.93, side * H, CX[m] * 1.07, CY[m] * 1.07, side * H, 'white', 0.9);
    }
    for (let i = 0; i < 15; i += 2) {
      const f0 = i / 15, f1 = (i + 1) / 15;
      g.line(CX[0] + (CX[m] - CX[0]) * f0, CY[0] + (CY[m] - CY[0]) * f0, -H + 2 * H * f0, CX[0] + (CX[m] - CX[0]) * f1, CY[0] + (CY[m] - CY[0]) * f1, -H + 2 * H * f1, 'white', act === 3 ? 0.95 : 0.73);
    }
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
      metrics: { n, diameter: diam, farDistance: dist[far], vertices: 2 * n, edges: 3 * n, chordLength: chord }
    };
  };
}, { axis: [6, 15, 24], axisLabel: v => 'n=' + v })); }

// 53 Eight Smaller Cubes: copies of side s anchored at the eight corners of [0,1]^3; covered volume min(1,2s)^3.
{ P.registerPlate(makeStudy('hadwiger_cover_3d', function init(g) {
  const WS = 1.5;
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
      LO[c * 3 + a] = bit ? 1 - s : 0; HI[c * 3 + a] = bit ? 1 : s;
    }
    // Reduce the stacked glass as the three overlap widths grow; the
    // true wire edges and the common diagonal stay at their full strength.
    const glass = (0.18 + 0.5 * Math.max(0, 0.5 - s)) / (1 + 4 * Math.max(0, 2 * s - 1));
    for (let c = 0; c < 8; c++) g.mesh(16, 2, 'glass', 'ice', glass, fns[c], true, false);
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
        // Three inward edges per copy close on the centre. Beyond contact
        // just their common portions bound the eight-way intersection.
        const inner = (i & 1) !== (c >> o1 & 1) && (i >> 1 & 1) !== (c >> o2 & 1);
        g.line(w(A[0]), w(A[1]), w(A[2]), w(B[0]), w(B[1]), w(B[2]), 'ice', inner ? 0.45 : 0.25);
        if (inner && s !== 0.5) {
          const low = (c >> a & 1) === 0;
          const span = s < 0.5 ? 0.09 : 2 * s - 1;
          // In overlap both copies trace the same edge; draw it once.
          if (s < 0.5 || low) {
            const start = low ? B[a] - span : A[a];
            g.line(w(a === 0 ? start : A[0]), w(a === 1 ? start : A[1]), w(a === 2 ? start : A[2]),
              w(a === 0 ? start + span : B[0]), w(a === 1 ? start + span : B[1]), w(a === 2 ? start + span : B[2]),
              s < 0.5 ? 'floss' : 'mint', 0.84);
          }
        }
        for (let k = 0; k < 2; k++) {
          const f = k ? 0.65 : 0.35;
          g.point(w(A[0] + (B[0] - A[0]) * f), w(A[1] + (B[1] - A[1]) * f), w(A[2] + (B[2] - A[2]) * f), 'ice', 0.6, 2.2);
        }
      }
    }
    // body diagonal: faint throughout, bright through the central gap (s < 1/2) or the overlap (s > 1/2)
    g.line(w(0), w(0), w(0), w(1), w(1), w(1), 'white', 0.18);
    const gl = Math.min(s, 1 - s), gh = Math.max(s, 1 - s);
    if (gl < gh) {
      const col = s < 0.5 ? 'pink' : 'mint';
      g.line(w(gl), w(gl), w(gl), w(gh), w(gh), w(gh), col, 1.17);
      // End caps in a plane normal to (1,1,1), shrinking to contact.
      const arm = Math.min(0.045, (gh - gl) / 3);
      for (let j = 0; j < 2; j++) {
        const t = w(j ? gh : gl);
        g.line(t - arm, t + arm, t, t + arm, t - arm, t, col, 1);
        g.line(t - arm, t - arm, t + 2 * arm, t + arm, t + arm, t - 2 * arm, col, 0.88);
      }
    }
    g.point(0, 0, 0, 'white', 0.95, 5, true);
    // exact 1D cover: [0,s] and [1-s,1]; the union of the eight cubes is the product of three such sets
    const m1 = Math.min(1, 2 * s), vol = m1 * m1 * m1, sum = 8 * s * s * s;
    const gap = Math.sqrt(3) * Math.max(0, 1 - 2 * s), un = 1 - vol;
    const common = Math.sqrt(3) * Math.max(0, 2 * s - 1);
    return {
      formula: s > 0.5 ? 'gap 0; overlap diag sqrt3(2s-1)=' + common.toFixed(3)
        : 'gap diag = sqrt3(1-2s) = ' + gap.toFixed(3),
      detail: 'union volume ' + vol.toFixed(3) + ' of 1; 8s^3=' + sum.toFixed(3),
      value: gap > 0 ? 'gap ' + gap.toFixed(3) : s > 0.5 ? 'overlap' : 'exact tiling',
      metrics: { s, coveredVolume: vol, sumCopyVolumes: sum, uncoveredVolume: un, overlapExcess: Math.max(0, sum - vol), gapDiagonal: gap }
    };
  };
}, { yaw: [26, 39], pitch: [22, 30], axis: [0.3, 0.5, 0.7] })); }

// 54 Smooth Resonance (Fermat difference of squares): N = 221, trial side a; cut a square of area a^2 - 221; at 15 it is 2 x 2 and the L hinges into 13 x 17.
{ P.registerPlate(makeStudy('google_factoring', function init(g) {
  const N = 221, SC = 0.075, OX = 12, OY = 10, HP = Math.PI / 2;
  const gcd = (p, q) => { while (q) { const t = p % q; p = q; q = t; } return p; };
  let pa = 15, pb = 2, hinge = false;
  const sx = (px) => (px - OX) * SC, sy = (py) => (py - OY) * SC;
  const tb = (px, py, o) => {
    // A rigid clockwise quarter turn about (a/2, a/2-b).
    o.x = hinge ? py + pb : px; o.y = hinge ? pa - pb - px : py;
  };
  const t0 = { x: 0, y: 0 };
  const barA = (s, t, p) => { p.x = sx(pa * s); p.y = sy((pa - pb) * t); p.z = 0; };
  const barB = (s, t, p) => { tb((pa - pb) * s, (pa - pb) + pb * t, t0); p.x = sx(t0.x); p.y = sy(t0.y); p.z = 0; };
  return function update(x, u, act) {
    const a = x | 0, d = a * a - N, beta = Math.sqrt(d), b = Math.round(beta), isSq = b * b === d;
    pa = a; pb = beta; hinge = isSq && act === 3;
    const wd = a - beta;
    g.mesh(6, 2, 'glass', 'floss', 0.42, barA, false, false);
    g.mesh(6, 6, 'glass', 'floss', 0.42, barB, false, false);
    // cut square outline: crisp on whole numbers, ghosted otherwise
    const ca = isSq ? 0.9 : 0.25, nx0 = sx(wd), nx1 = sx(a), ny0 = sy(wd), ny1 = sy(a);
    g.line(nx0, ny0, 0, nx1, ny0, 0, 'white', ca); g.line(nx1, ny0, 0, nx1, ny1, 0, 'white', ca);
    g.line(nx1, ny1, 0, nx0, ny1, 0, 'white', ca); g.line(nx0, ny1, 0, nx0, ny0, 0, 'white', ca);
    if (hinge) {
      for (let k = 0; k < wd; k++) g.line(sx(k), sy(a), 0, sx(k + 0.52), sy(a), 0, 'floss', 0.35);
      for (let k = 0; k < beta; k++) g.line(sx(0), sy(wd + k), 0, sx(0), sy(wd + k + 0.52), 0, 'floss', 0.35);
    } else {
      g.line(sx(0), sy(0), 0, sx(a), sy(0), 0, 'floss', 0.5);
      g.line(sx(0), sy(0), 0, sx(0), sy(a), 0, 'floss', 0.5);
      g.line(sx(0), sy(a), 0, sx(wd), sy(a), 0, 'floss', 0.5);
    }
    g.line(sx(a), sy(0), 0, sx(a), sy(wd), 0, 'floss', 0.5);
    // The ghost cut passes between unit ticks. An integral cut can engage
    // the grid, and its outer corner sweeps a true quarter-circle to the join.
    for (let k = 1; k < a; k++) {
      if (!hinge || k > wd) g.line(sx(k), sy(a), 0, sx(k), sy(a - 0.24), 0, 'floss', 0.54);
      g.line(sx(a), sy(k), 0, sx(a - 0.24), sy(k), 0, 'floss', 0.54);
    }
    if (!isSq) {
      for (let k = 1; k < 2 * beta; k++) {
        const lo = Math.max(0, k - beta), hi = Math.min(k, beta);
        g.line(sx(a - lo), sy(a - hi), 0, sx(a - hi), sy(a - lo), 0, 'floss', 0.21);
      }
    } else {
      g.line(sx(a - 1), ny0, 0, sx(a - 1), ny1, 0, 'white', 0.83);
      g.line(nx0, sy(a - 1), 0, nx1, sy(a - 1), 0, 'white', 0.83);
      g.line(sx(0), ny0, 0, nx0, ny0, 0, 'floss', 0.72);
    }
    if (hinge) {
      const ox = a / 2, oy = ox - beta;
      let px = sx(0), py = sy(a);
      for (let k = 1; k <= 36; k++) {
        const phi = k * HP / 36, co = Math.cos(phi), si = Math.sin(phi);
        const qx = sx(ox - ox * co + (a - oy) * si), qy = sy(oy + ox * si + (a - oy) * co);
        if (k % 3) g.line(px, py, 0, qx, qy, 0, 'floss', 0.63);
        px = qx; py = qy;
      }
      for (let k = 1; k < a + beta; k++) g.line(sx(k), sy(0), 0, sx(k), sy(0.26), 0, 'floss', 0.6);
      g.line(sx(a + 1), sy(0), 0, sx(a + 1), ny0, 0, 'floss', 0.65);
      const x1 = sx(a + beta), y1 = sy(wd);
      g.line(sx(0), sy(0), 0.01, x1, sy(0), 0.01, 'white', 0.9); g.line(x1, sy(0), 0.01, x1, y1, 0.01, 'white', 0.9);
      g.line(x1, y1, 0.01, sx(0), y1, 0.01, 'white', 0.9); g.line(sx(0), y1, 0.01, sx(0), sy(0), 0.01, 'white', 0.9);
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
      metrics: { a, remainder: d, cutSide: beta, isSquare: isSq ? 1 : 0, factorGcd: f, notchCells: notch, survivors: surv, areaCheck: a * a - beta * beta }
    };
  };
}, { axis: [15, 17, 20] })); }

// One spin, two separate cuts. The sign selects the experiment, not a
// negative temperature. The north pin is the actual Bloch vector tip.
{ P.registerPlate(makeStudy('memory_axes', function init(g) {
  const small = P.isNarrow(), N = small ? 96 : 160, K = small ? 80 : 144;
  const lanes = small ? 11 : 19, panels = 6;
  const neck = new Float64Array(N+1), height = new Float64Array(N+1);
  const ca = new Float64Array(K+1), sa = new Float64Array(K+1);
  for (let i=0; i<=N; i++) {
    const a = PI*i/N;
    height[i] = -Math.cos(a);
    neck[i] = i===N ? 0 : Math.sin(a);
  }
  for (let j=0; j<=K; j++) {
    ca[j] = Math.cos(TAU*j/K); sa[j] = Math.sin(TAU*j/K);
  }
  const metrics = {}, result = { formula: '', detail: '', value: '', metrics };
  let sn, cs, waist, turn, centre, tint;
  function shell(t,v,q) {
    const i = Math.round(t*N), y = height[i], cut = 2*v-1;
    const a = centre + turn*y + cut*(.29+.13*neck[i]);
    const r = waist*neck[i]*(1-.19*cut*cut);
    const dx = r*Math.cos(a);
    q.x = sn*y + cs*dx; q.y = cs*y - sn*dx; q.z = r*Math.sin(a);
    q.alpha = neck[i]*(.56+.44*Math.abs(cut));
  }
  function hoop(y,r,dye,gain) {
    let x = sn*y+cs*r, b = cs*y-sn*r, z = 0;
    for (let j=1; j<=K; j++) {
      const dx = r*ca[j], ex = sn*y+cs*dx, ey = cs*y-sn*dx, ez = r*sa[j];
      g.line(x,b,z,ex,ey,ez,dye,gain);
      x=ex; b=ey; z=ez;
    }
  }
  const p = {};
  return function update(x,u,act) {
    const T = x<0 ? -x : 0, h = x>0 ? x : 0;
    const gap = Math.hypot(1,h), m = T ? Math.tanh(.5/T) : 1;
    const excited = (1-m)/2;
    cs = 1/gap; sn = h/gap;
    waist = .43+1.84*excited;
    turn = .67+.78*m;
    tint = T ? 'floss' : 'ice';
    const bx = m*sn, by = m*cs;
    g.point(bx,by,0,'white',1,6.3,true);
    g.point(0,0,0,'mint',.83,3.8,true);
    g.line(0,0,0,bx,by,0,'white',1.22);
    g.line(0,0,0,-sn,-cs,0,tint,.38);
    if (T) g.line(bx,by,0,0,1,0,'ice',.38);
    // The fixed north reference and the arc of ground-state directions.
    if (h) g.line(0,0,0,0,1,0,'ice',.43);
    for (let j=1; j<=K/8; j++)
      g.line(sa[j-1],ca[j-1],0,sa[j],ca[j],0,'ice',h && gap*sa[j]<=h ? .85 : .28);
    for (let j=0; j<=K/8; j+=K/8)
      g.line(.967*sa[j],.967*ca[j],0,1.036*sa[j],1.036*ca[j],0,'ice',.74);
    for (let k=0; k<panels; k++) {
      centre = TAU*k/panels;
      const dye = k%2 ? tint : 'sky';
      g.mesh(N,8,'sail',dye,.31,shell,false,false);
      for (let j=0; j<lanes; j++) {
        const v = j/(lanes-1), edge = !j || j===lanes-1, spine = v===.5;
        const gain = edge ? .54 : spine ? .49 : .13;
        let ax=-sn, ay=-cs, az=0;
        for (let i=1; i<=N; i++) {
          shell(i/N,v,p);
          const crest = P.REDUCED_MOTION ? 0 : bank(height[i],m,.21);
          g.line(ax,ay,az,p.x,p.y,p.z,spine ? 'ice' : dye,
            gain*neck[i]*(.82+.46*v+.91*crest));
          ax=p.x; ay=p.y; az=p.z;
        }
      }
      shell(.5,.5,p);
      g.point(p.x,p.y,p.z,dye,.58,2.8,true);
    }
    hoop(0,waist,'mint',.44);
    for (let sign=-1; sign<=1; sign+=2) {
      hoop(.6*sign,.8*waist,tint,.35);
      hoop(.8*sign,.6*waist,tint,.22);
    }
    g.point(-sn,-cs,0,tint,.74,3.4,true);
    if (excited>0) {
      const r = waist*Math.sqrt((1-m)*(1+m));
      hoop(m,r,'floss',.93);
      for (let side=-1; side<=1; side+=2) {
        g.line(0,m,0,side*r,m,0,'floss',.48);
        g.point(side*r,m,0,'floss',.87,3.4,true);
      }
    }
    metrics.temperature=T; metrics.field=h; metrics.gap=gap;
    metrics.blochX=bx; metrics.blochZ=by; metrics.length=m;
    metrics.excited=excited; metrics.tiltDegrees=Math.atan(h)*180/PI;
    result.formula = T ? 'h = 0 · m = tanh(1/(2T))' : h ? 'T = 0 · Δ = √(1+h²)' : 'T = h = 0 · m = Δ = 1';
    result.detail = 'spin ('+bx.toFixed(3)+', 0, '+by.toFixed(3)+') · Δ '+gap.toFixed(3);
    result.value = T ? 'T '+T.toFixed(3) : h ? 'h '+h.toFixed(3) : 'origin';
    return result;
  };
}, { yaw: [-16,19], pitch: [18,29], axis: [-1,0,1],
     axisLabel: v => v<0 ? 'T 1' : v>0 ? 'h 1' : '0' })); }

// Two Strings Across
{ P.registerPlate(makeStudy('compression', function init(g) {
  // A closed interval labels 25 consecutive integers. Throughout this
  // sweep its length is at least four, so it has two distinct sampled ends.
  const limit = 12, count = 2 * limit + 1, pitch = .093, throat = .23;
  const N = 48, profile = new Float64Array((N + 1) * 6);
  const bow = new Float64Array(N + 1), ease = new Float64Array(N + 1);
  for (let j = 0; j <= N; j++) {
    const t = j / N;
    bow[j] = j === N ? 0 : Math.sin(Math.PI * t);
    ease[j] = t * t * (3 - 2 * t);
  }
  const teeth = new Float64Array(count * 4), labels = new Uint8Array(count);
  let side, lean;
  function tine(s, t, p) {
    const j = Math.round(s * N) * 6, w = 2 * t - 1;
    p.x = side * (profile[j] + w * profile[j + 3]);
    p.y = profile[j + 1] + w * profile[j + 4];
    p.z = side * (profile[j + 2] + w * profile[j + 5]);
  }
  function rail(s, t, p) {
    const v = 2 * s - 1, w = t - .5;
    p.x = side * (1.58 - .46 * v * v + .076 * w);
    p.y = limit * pitch * v;
    p.z = side * (lean * v + .12 * v * v + .105 * w);
  }
  function strand(w, dye, ink) {
    let a = side * (profile[0] + w * profile[3]), b = profile[1] + w * profile[4];
    let c = side * (profile[2] + w * profile[5]);
    for (let j = 1; j <= N; j++) {
      const h = j * 6, x = side * (profile[h] + w * profile[h + 3]);
      const y = profile[h + 1] + w * profile[h + 4], z = side * (profile[h + 2] + w * profile[h + 5]);
      g.line(a, b, c, x, y, z, dye, ink);
      a = x; b = y; c = z;
    }
  }
  const edge = {};
  return function update(x, u, act) {
    const center = (11 - x) / 2;
    let lo = limit, hi = -limit, positives = 0;
    lean = .34 - .68 * u;
    for (let i = -limit; i <= limit; i++) {
      const index = i + limit, o = 4 * index, v = i / limit;
      const distance = Math.abs(i - center);
      labels[index] = +(distance <= x);
      if (labels[index]) {
        lo = Math.min(lo, i); hi = Math.max(hi, i); positives++;
      }
      teeth[o] = 1.58 - .46 * v * v;
      teeth[o + 1] = i * pitch;
      teeth[o + 2] = lean * v + .12 * v * v;
      teeth[o + 3] = .36 + .43 / (1 + .19 * (distance - x) ** 2);
    }
    // Only the two extreme labeled examples cross the air gap. The
    // output needs their coordinates, not the original radius or center.
    for (let e = 0; e < 2; e++) {
      const v = e ? hi : lo, y = pitch * v, z = (e ? 1 : -1) * .105;
      g.line(-throat, y, -z, throat, y, z, 'floss', 1.23);
      g.point(0, y, 0, 'white', 1, 7, true);
      for (let a = -1; a <= 1; a += 2) {
        g.line(a * throat, y - .048, a * z, a * throat, y + .048, a * z, 'white', .96);
      }
    }
    let errors = 0, rebuilt = 0;
    for (side = -1; side <= 1; side += 2) {
      g.mesh(96, 4, 'glass', 'pink', .53, rail, false, false);
      for (let e = 0; e <= 1; e++) {
        rail(0, e, edge);
        let a = edge.x, b = edge.y, c = edge.z;
        for (let j = 1; j <= 96; j++) {
          rail(j / 96, e, edge);
          g.line(a, b, c, edge.x, edge.y, edge.z, 'floss', e ? .89 : .52);
          a = edge.x; b = edge.y; c = edge.z;
        }
      }
      for (let i = -limit; i <= limit; i++) {
        const index = i + limit, o = index * 4;
        const yes = side < 0 ? labels[index] : +(lo <= i && i <= hi);
        if (side > 0) { rebuilt += yes; errors += +(yes !== labels[index]); }
        const keep = i === lo || i === hi, upper = 2 * i > lo + hi;
        const a = teeth[o], b = teeth[o + 1], c = teeth[o + 2];
        const endX = yes ? throat : Math.max(.49, a - teeth[o + 3]);
        const endY = yes ? (upper ? hi : lo) * pitch : b + .095 * i / limit;
        const endZ = yes ? (upper ? .105 : -.105) : c - .22;
        const sign = upper ? 1 : -1, curve = yes ? .16 + .24 * u : .066;
        const dye = yes ? 'pink' : 'ice';
        const width = yes ? .052 : .034;
        for (let j = 0; j <= N; j++) {
          const h = 6 * j, t = j / N, f = ease[j], w = bow[j];
          profile[h] = a + (endX - a) * t;
          profile[h + 1] = b + (endY - b) * f + sign * curve * w;
          profile[h + 2] = c + (endZ - c) * f + w * (yes ? .22 + .17 * sign * (1 - 2 * t) : -.11);
          profile[h + 3] = width * sign * w * (2 * t - 1);
          profile[h + 4] = width * w * (1 - .61 * t);
          profile[h + 5] = width * w * (1.7 * t - .42);
        }
        g.mesh(N, 4, 'glass', dye, keep ? .68 : yes ? .42 : .23, tine, false, false);
        strand(0, keep ? 'floss' : dye, keep ? 1.18 : yes ? .64 : .4);
        strand(sign, dye, yes ? .4 : .22);
        g.point(side * a, b, side * c, keep ? 'white' : dye, keep ? 1 : yes ? .82 : .49,
          keep ? 5.4 : yes ? 3.6 : 2.4, side > 0 && !!yes);
        if (!yes) g.line(side * endX, endY - .02, side * endZ, side * endX, endY + .02, side * endZ, 'ice', .72);
      }
    }
    return {
      formula: 'Keep {' + lo + ', ' + hi + '} → ' + lo + ' ≤ i ≤ ' + hi,
      detail: positives + ' positives · ' + (count - errors) + '/25 labels recovered',
      value: '2 kept · 0 extra',
      metrics: { radius: x, center, lo, hi, positives, rebuilt, errors,
        sampleSize: count, retained: 2, sideBits: 0, vcDimension: 2 }
    };
  };
}, { yaw: [-10, 10], pitch: [8, -5] })); }

// Odd Turns
{ P.registerPlate(makeStudy('fictitious_play', function init(g) {
  // Definition 3 around the half-strength RPS core, D = 2, U0 = 0.
  // B is 51 times the normalized payoff matrix. Both players see the
  // same maximization because B is skew and their histories coincide.
  const B = [[0,-51,-50,-49],[51,0,-12,12],[50,12,0,-12],[49,-12,12,0]];
  const names = ['Start','R','P','S'], dyes = ['white','sky','mint','floss'];
  const last = 145, scores = new Int16Array(4*(last+1));
  const counts = [0,0,0,0], runs = [], frames = [];
  let play = 0, run, ties = 0;
  for (let t = 1; t <= last; t++) {
    if (t > 1) {
      if (!run || run.play !== play) {
        run = { start:t-1, play, index:runs.length };
        runs.push(run);
      }
      run.stop = t;
    }
    counts[play]++;
    const k = 4*t;
    let next = 0;
    for (let i = 0; i < 4; i++) {
      scores[k+i] = scores[k-4+i] + B[i][play];
      if (scores[k+i] > scores[k+next]) next = i;
    }
    const best = scores[k+next];
    let second = -Infinity;
    for (let i = 0; i < 4; i++) if (i !== next) second = Math.max(second,scores[k+i]);
    if (best === second) ties++;
    let a = 2*best, b = 51*t;
    while (b) { const r = a%b; a = b; b = r; }
    const num = 2*best/a, den = 51*t/a;
    frames[t] = {
      formula: `Gap = 2 × ${best} / (51 × ${t}) = ${num}/${den}`,
      detail: `R ${counts[1]} · P ${counts[2]} · S ${counts[3]} · next ${names[next]}`,
      value: `T = ${t} · ${names[play]}`,
      metrics: { t, played:play+1, next:next+1, setup:counts[0], rock:counts[1], paper:counts[2],
        scissors:counts[3], scoreR:scores[k+1], scoreP:scores[k+2], scoreS:scores[k+3],
        best, margin:best-second, ties, runs:runs.length, num, den, gap:num/den }
    };
    play = next;
  }

  // The three score paths are straight within a run. The tapes turn
  // together around the bangle, with matching widths at each join.
  const p = {}, q = {}, knot = [{},{},{}], samples = 32;
  let arc, startAngle, sector, lane, r0, dr, z0, dz;
  function select(i) {
    lane = i;
    const a = 4*sector.start, b = 4*sector.stop;
    const j = i%3+1, k = j%3+1, unit = .00365;
    r0 = 1.09 + unit*(scores[a+i]-50);
    dr = unit*(scores[b+i]-scores[a+i]);
    z0 = unit*(scores[a+j]-scores[a+k])/Math.sqrt(3);
    dz = unit*(scores[b+j]-scores[b+k])/Math.sqrt(3)-z0;
  }
  function silk(s,t,out) {
    const phase = sector.index+s;
    const angle = startAngle + phase*arc;
    const twist = phase*Math.PI/3 + lane*TAU/3;
    const w = (t-.5)*(.066+.011*phase)*(.8+.2*Math.sin(Math.PI*s));
    const r = r0 + dr*s + w*Math.cos(twist);
    out.x = r*Math.sin(angle);
    out.y = r*Math.cos(angle);
    out.z = z0 + dz*s + w*Math.sin(twist) + .22*Math.sin(2*angle);
  }
  function crosscut(s,dye,alpha) {
    silk(s,0,p); silk(s,1,q);
    g.line(p.x,p.y,p.z,q.x,q.y,q.z,dye,alpha);
  }
  return function update(x,u,act) {
    const t = Math.floor(x), frame = frames[t];
    arc = (4.17+1.61*u)/runs.length;
    startAngle = (TAU-arc*runs.length)/2 + .53*(u-.5);
    for (let h = 0; h < runs.length; h++) {
      sector = runs[h];
      const n = sector.stop-sector.start, f = (x-sector.start)/n;
      const active = f >= 0 && (f < 1 || h === runs.length-1);
      const progress = Math.min(1,Math.max(0,f));
      for (let i = 1; i <= 3; i++) {
        select(i);
        const dye = dyes[i], held = sector.play === i;
        // Keep the empty length legible. Let the occupied tape take
        // the broad light; the other two are read chiefly by their edges.
        const energy = held ? .24+.47*progress : .145+.15*progress;
        g.mesh(samples,8,'sail',dye,energy,silk);
        for (let edge = 0; edge <= 1; edge++) {
          const future = edge ? (held ? .69 : .48) : (held ? .39 : .26);
          const past = edge ? (held ? 1.24 : .78) : (held ? .82 : .42);
          silk(0,edge,p);
          for (let j = 1; j <= samples; j++) {
            silk(j/samples,edge,q);
            const ink = future + (past-future)*Math.min(1,Math.max(0,progress*samples-j+1));
            g.line(p.x,p.y,p.z,q.x,q.y,q.z,dye,ink);
            p.x=q.x; p.y=q.y; p.z=q.z;
          }
        }
        if (!h && x !== 1) crosscut(0,dye,.69);
        if (h === runs.length-1 && x !== last) crosscut(1,dye,.91);
        if (active) {
          silk(f,.5,knot[i-1]);
          crosscut(f,i+1 === frame.metrics.next ? 'white' : dye,1.18);
        }
        if (!held) continue;
        if (!h) {
          silk(0,.5,p);
          g.point(p.x,p.y,p.z,'white',.98,6,true);
        }
        for (let j = 1; j <= n && sector.start+j <= t; j++) {
          silk(j/n,.5,p);
          const change = j === n;
          g.point(p.x,p.y,p.z,change ? 'white' : dye,change ? .99 : .7,change ? 5.6 : 2.9,change);
        }
      }
    }
    for (let i = 0; i < 3; i++) {
      const a = knot[i], b = knot[(i+1)%3], best = i+2 === frame.metrics.next;
      g.line(a.x,a.y,a.z,b.x,b.y,b.z,'ice',1.08);
      g.point(a.x,a.y,a.z,best ? 'white' : dyes[i+1],1,best ? 8 : 4.4,true);
    }
    return frame;
  };
}, { yaw: [-14,21], pitch: [17,-18], axis: [1,37,82,145] })); }

// Three goods, one early bundle value and two equally likely late buyers.
{ P.registerPlate(makeStudy('posted_prices', function init(g) {
  const names = ['–', 'A', 'B', 'AB', 'C', 'AC', 'BC', 'ABC'];
  const size = [0, 1, 1, 2, 1, 2, 2, 3];
  const early = [0, 4, 4, 4, 4, 4, 4, 8];
  function market(a, b, c) {
    const late = [0, a, b, a + b, c, a + c, b + c, a + b + c];
    let optimum = 0, offline = 0;
    // Monotonicity allows handing every remaining good to the late buyer.
    for (let m = 0; m < 8; m++) {
      const w = early[m] + late[7 ^ m];
      if (w > optimum) { optimum = w; offline = m; }
    }
    return { late, optimum, offline };
  }
  const left = market(2, 5, 9), right = market(10, 7, 3);
  const optimum = (left.optimum + right.optimum) / 2;
  function buy(values, remaining, price) {
    let best = 0, surplus = 0;
    for (let m = 1; m < 8; m++) {
      if ((m & remaining) !== m) continue;
      const utility = values[m] - price * size[m];
      if (utility > surplus || (utility === surplus && size[m] < size[best])) {
        best = m; surplus = utility;
      }
    }
    return best;
  }

  // Use the same stations for the rail, the silk and the ten graduations.
  // Only the traveling price wire needs a position between stations.
  const N = 80, wave = new Float64Array(N + 1);
  for (let i = 1; i < N; i++) wave[i] = Math.sin(Math.PI * i / N);
  const pen = {}, tip = {};
  let sign, lane, bend, lift, opening, point, width;
  function reed(t, v, p, f = wave[Math.round(t * N)]) {
    const w = 2 * v - 1;
    const y = lane * (.29 + .39 * t) + bend * f + lift * t * t;
    const wide = width * (.26 + .74 * f);
    p.x = sign * (.105 + 1.19 * t);
    p.y = y + wide * w;
    p.z = sign * (.14 * lane + f * (opening + .062 * (1 - w * w))) + point * t;
  }
  function strand(v, dye, gain) {
    reed(0, v, pen);
    for (let j = 1; j <= N; j++) {
      reed(j / N, v, tip, wave[j]);
      g.line(pen.x, pen.y, pen.z, tip.x, tip.y, tip.z, dye, gain);
      pen.x = tip.x; pen.y = tip.y; pen.z = tip.z;
    }
  }
  function bankOfThree(side, market, first, second, price, phase) {
    sign = side;
    const flex = P.REDUCED_MOTION ? 0 : phase;
    let lastX = 0, lastY = 0, lastZ = 0;
    for (let j = 0; j < 3; j++) {
      lane = 1 - j;
      const bit = 1 << j, value = market.late[bit];
      const held = !!(first & bit), late = !!(second & bit), sold = held || late;
      const dye = held ? 'pink' : late ? 'mint' : 'ice';
      bend = .148 * lane + .11 * flex;
      lift = held ? .215 : late ? .058 : -.18;
      point = held ? .26 : late ? -.13 : 0;
      width = held ? .134 : late ? .105 : .073;
      opening = .14 + lane * .115 + flex * .23;
      g.mesh(N, 8, 'sail', dye, sold ? .32 : .19, reed, false, false);
      // An unsold good keeps both rails and a legible price scale. Fewer
      // interior wires keep its narrower profile open at phone resolution.
      strand(0, dye, sold ? .88 : .57);
      strand(1, dye, sold ? .88 : .57);
      strand(.5, dye, sold ? .55 : .39);
      const divisions = sold ? 10 : 6;
      for (let l = 1; l < divisions; l++) {
        if (2 * l !== divisions) strand(l / divisions, dye, sold ? .16 : .11);
      }
      // The late value gets a full-width stop, even if the early buyer
      // took the item. Shorter graduations are exactly one price unit apart.
      for (let i = 1; i <= 10; i++) {
        const t = i / 10, stop = i === value, inset = stop ? 0 : .19;
        const overhang = stop ? .025 : .009;
        reed(t, inset, pen); reed(t, 1 - inset, tip);
        g.line(pen.x, pen.y - overhang, pen.z, tip.x, tip.y + overhang, tip.z,
          stop ? 'ice' : dye, stop ? 1.06 : .45);
      }
      reed(value / 10, .5, pen);
      g.point(pen.x, pen.y, pen.z, 'ice', late ? 1 : .72, late ? 5.6 : 3.6, late);
      if (held) {
        reed(0, .5, tip);
        g.point(tip.x, tip.y, tip.z, 'pink', .95, 5.6, true);
      }
      // One to three prongs label the item, independently of ownership.
      reed(1, .5, tip);
      for (let i = 0; i <= j; i++) {
        const dy = .05 * (i - j / 2);
        g.line(tip.x, tip.y, tip.z, tip.x + sign * .086, tip.y + dy, tip.z, dye, sold ? .98 : .74);
      }
      reed(price / 10, .5, pen, phase);
      if (j) g.line(lastX, lastY, lastZ, pen.x, pen.y, pen.z, 'floss', 1.08);
      g.point(pen.x, pen.y, pen.z, 'floss', .96, 4.5, true);
      lastX = pen.x; lastY = pen.y; lastZ = pen.z;
    }
  }

  return function update(x, u, act) {
    const first = buy(early, 7, x), remaining = 7 ^ first;
    const l = buy(left.late, remaining, x), r = buy(right.late, remaining, x);
    const a = early[first] + left.late[l], b = early[first] + right.late[r];
    const welfare = (a + b) / 2;
    // One shared early choice; the three teeth to each side are alternate futures.
    for (let j = 0; j < 3; j++) {
      const y = .29 * (1 - j), z = .14 * (1 - j), on = !!(first & (1 << j));
      g.line(-.105, y, -z, .105, y, z, on ? 'pink' : 'ice', on ? 1.12 : .56);
      if (j < 2) g.line(0, y, 0, 0, y - .29, 0, 'pink', .77);
    }
    g.point(0, 0, 0, 'pink', .88, 3.5 + .38 * early[first], true);
    const phase = Math.sin(Math.PI * x / 10);
    bankOfThree(-1, left, first, l, x, phase);
    bankOfThree(1, right, first, r, x, phase);
    return {
      formula: 'Mean welfare ' + welfare + ' · offline ' + optimum,
      detail: 'First ' + names[first] + ' · late L ' + names[l] + ' / R ' + names[r],
      value: 'gap ' + (optimum - welfare),
      metrics: { price:x, first, earlyValue:early[first], leftBundle:l, rightBundle:r,
        leftWelfare:a, rightWelfare:b, welfare, leftOpt:left.optimum, rightOpt:right.optimum,
        leftOfflineFirst:left.offline, rightOfflineFirst:right.offline, optimum, gap:optimum - welfare }
    };
  };
}, { yaw: [-11, 13], pitch: [12, -14], axis: [0, 2, 4, 10] })); }

// The Sky Fold
{ P.registerPlate(makeStudy('log_rank', function init(g) {
  const size = 8, pop = new Uint8Array(256), cases = [];
  for (let m = 1; m < 256; m++) pop[m] = pop[m >> 1] + (m & 1);
  function indices(mask) {
    const list = [];
    for (let i = 0; i < size; i++) if (mask & (1 << ((3 * i) & 7))) list.push(i);
    return list;
  }
  for (let k = 1; k < size; k++) {
    // Search in cyclic coordinates. For each row set, taking every common
    // column of the chosen color is optimal. Prefer a square in an area tie.
    const row = new Uint8Array(size);
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < k; j++) row[i] |= 1 << ((i + j) & 7);
    }
    let area = 0, skew = 8, A = 0, B = 0, bit = 0;
    for (let m = 1; m < 256; m++) {
      let ones = 255, zeros = 255;
      for (let i = 0; i < size; i++) if (m & (1 << i)) {
        ones &= row[i]; zeros &= ~row[i];
      }
      const cols = pop[ones] >= pop[zeros] ? ones : zeros;
      const count = pop[m] * pop[cols], gap = Math.abs(pop[m] - pop[cols]);
      if (count > area || (count === area && gap < skew)) {
        area = count; skew = gap; A = m; B = cols; bit = +(cols === ones);
      }
    }
    // The cyclic k-term sum vanishes precisely on gcd(8,k)-periodic
    // vectors with zero sum over one period. Permuting both axes preserves rank.
    let period = size, r = k;
    while (r) { const next = period % r; period = r; r = next; }
    const rank = size - period + 1, rows = indices(A), cols = indices(B);
    cases[k] = {
      rank, area, rows, cols, bit,
      formula: 'Real rank ' + rank + ' · largest patch ' + rows.length + ' × ' + cols.length,
      detail: 'Rows ' + rows.join(',') + ' · columns ' + cols.join(',') + ' · all ' + bit,
      value: area + '/64 cells'
    };
  }

  // Eight hinged panels. Sample positions, cell outlines and silk all
  // share these hinges, so no mark slips across a crease as the book shuts.
  const px = new Float64Array(9), py = new Float64Array(9), pz = new Float64Array(9);
  const pitch = .158, cell = .222;
  let panel, top, half, depth;
  function page(s, t, p) {
    const i = panel, j = i + 1;
    p.x = px[i] + s * (px[j] - px[i]);
    p.y = py[i] + s * (py[j] - py[i]) - t * 8 * pitch;
    p.z = pz[i] + s * (pz[j] - pz[i]);
  }
  function swatch(s, t, p) {
    p.x = (2 * s - 1) * half; p.y = top - t * depth; p.z = .39;
  }
  const sine = new Float64Array(33), cosine = new Float64Array(33);
  for (let i = 0; i <= 32; i++) {
    sine[i] = Math.sin(i * Math.PI / 16); cosine[i] = Math.cos(i * Math.PI / 16);
  }
  function digit(x, y, z, dx, dy, dz, bit, bright) {
    const ink = bright ? 1.18 : .68, dye = bit ? 'floss' : 'sky';
    if (bit) {
      g.line(x, y - .042, z, x, y + .042, z, dye, ink);
    } else {
      let a = x + dx, b = y + dy, c = z + dz;
      for (let i = 1; i <= 32; i++) {
        const co = cosine[i], X = x + dx * co, Y = y + dy * co + .039 * sine[i], Z = z + dz * co;
        g.line(a, b, c, X, Y, Z, dye, ink);
        a = X; b = Y; c = Z;
      }
    }
  }
  const N = 72, blend = new Float64Array(N + 1), arch = new Float64Array(N + 1);
  for (let i = 1; i <= N; i++) {
    const t = i / N;
    blend[i] = t * t * (3 - 2 * t); arch[i] = 4 * t * (1 - t);
  }
  return function update(x, u, act) {
    const k = Math.round(x), result = cases[k], rows = result.rows, cols = result.cols;
    const nr = rows.length, nc = cols.length, dye = result.bit ? 'floss' : 'sky';
    const opening = .48 - .195 * u, sweep = .94 - .67 * u, pleat = .09 + .23 * u;
    for (let i = 0; i <= 8; i++) {
      const d = (i - 4) / 4;
      px[i] = opening * (i - 4);
      py[i] = -.035 + sweep * d * d;
      pz[i] = (i & 1 ? pleat : -pleat) - .21 * d * d;
    }
    half = nc * cell * .5; depth = nr * cell; top = .46 + depth + .09 * u;
    g.mesh(12, 12, 'sail', dye, .32, swatch, false, false);
    for (let i = 0; i <= nr; i++) {
      const y = top - i * cell;
      g.line(-half, y, .39, half, y, .39, dye, i === 0 || i === nr ? 1.18 : .52);
    }
    for (let j = 0; j <= nc; j++) {
      const a = j * cell - half;
      g.line(a, top, .39, a, top - depth, .39, dye, j === 0 || j === nc ? 1.18 : .52);
    }
    for (panel = 0; panel < size; panel++) {
      const j = panel, l = j + 1, dx = px[l] - px[j], dy = py[l] - py[j], dz = pz[l] - pz[j];
      const a = px[j] + dx * .5, b = py[j] + dy * .5, c = pz[j] + dz * .5;
      const col = cols.indexOf(j);
      g.mesh(4, 16, 'glass', 'sky', j & 1 ? .23 : .35, page, false, false);
      g.line(px[j], py[j], pz[j], px[j], py[j] - 8 * pitch, pz[j], 'ice', j === 0 ? .93 : .43);
      for (let i = 0; i <= size; i++) {
        const offset = i * pitch;
        g.line(px[j], py[j] - offset, pz[j], px[l], py[l] - offset, pz[l], 'sky',
          i === 0 || i === 8 ? .98 : .24);
        if (i === size) break;
        const y = b - offset - pitch * .5, bit = +(((3 * (j - i)) & 7) < k);
        const row = rows.indexOf(i), picked = row >= 0 && col >= 0;
        digit(a, y, c, .107 * dx, .107 * dy, .107 * dz, bit, picked);
        if (!picked) continue;
        const tx = (col + .5) * cell - half, ty = top - (row + .5) * cell;
        digit(tx, ty, .39, .035, 0, 0, bit, true);
        // Each filament starts and finishes on the lower lip of its mark.
        const lip = bit ? .042 : .039;
        g.point(a, y - lip, c, 'white', 1, 3.7, true);
        g.point(tx, ty - lip, .39, 'ice', .91, 2.9, false);
        let X = a, Y = y - lip, Z = c;
        for (let m = 1; m <= N; m++) {
          const t = m / N, f = blend[m], w = arch[m];
          const A = a + (tx - a) * f + .16 * a * w;
          const B = y - lip + (ty - y) * t;
          const C = c + (.39 - c) * f + (.39 + .085 * row) * w;
          g.line(X, Y, Z, A, B, C, dye, .31 + .24 * w);
          X = A; Y = B; Z = C;
        }
      }
    }
    g.line(px[8], py[8], pz[8], px[8], py[8] - 8 * pitch, pz[8], 'ice', .93);
    return {
      formula: result.formula, detail: result.detail, value: result.value,
      metrics: { k, rank: result.rank, rows: nr, columns: nc, bit: result.bit,
        area: result.area, density: result.area / 64, ones: 8 * k }
    };
  };
}, { yaw: [-7, 8], pitch: [7, -5] })); }

// One Edge Short
{ P.registerPlate(makeStudy('edge_deck', function init(g) {
  // The low three bits are the spokes of the claw, then the rim.
  const A = [0, 0, 0, 1, 1, 2], B = [1, 2, 3, 2, 3, 3];
  const id = new Uint8Array(16), perm = new Uint8Array(4);
  const canon = new Uint8Array(64).fill(63);
  for (let e = 0; e < 6; e++) id[4 * A[e] + B[e]] = id[4 * B[e] + A[e]] = 1 << e;
  function relabel(i, used) {
    if (i < 4) {
      for (let j = 0; j < 4; j++) if (!(used & (1 << j))) {
        perm[i] = j;
        relabel(i + 1, used | (1 << j));
      }
      return;
    }
    for (let m = 0; m < 64; m++) {
      let image = 0;
      for (let e = 0; e < 6; e++) if (m & (1 << e)) image |= id[4 * perm[A[e]] + perm[B[e]]];
      if (image < canon[m]) canon[m] = image;
    }
  }
  relabel(0, 0);
  // Compare sorted multisets, not sets or the order of deletion.
  const decks = new Array(64), deals = [];
  for (let m = 0; m < 64; m++) if (m === canon[m]) {
    const cards = [];
    for (let bits = m; bits; bits &= bits - 1) cards.push(canon[m ^ (bits & -bits)]);
    decks[m] = cards.sort((a, b) => a - b);
  }
  for (let m = 3; m <= 6; m++) {
    const cards = decks[canon[(1 << m) - 1]], parents = [], counts = [];
    for (let v = 0; v < 64; v++) {
      const d = decks[v];
      if (!d || d.length !== m) continue;
      let j = 0;
      while (j < m && d[j] === cards[j]) j++;
      if (j === m) parents.push(v);
    }
    for (let j = 0; j < m; j++) {
      if (j === 0 || cards[j] !== cards[j - 1]) counts.push(1);
      else counts[counts.length - 1]++;
    }
    deals[m] = { cards, parents, readout: {
      formula: m + ' cards · copies by type: ' + counts.join(' + '),
      detail: parents.length === 1 ? 'One possible original on four vertices' : 'Two originals: claw or triangle + isolate',
      value: m + ' edges',
      metrics: { vertices: 4, edges: m, cardEdges: m - 1, cards: m, types: counts.length,
        originals: parents.length, first: parents[0], last: parents[parents.length - 1],
        copies1: counts[0], copies2: counts[1] || 0, copies3: counts[2] || 0 }
    } };
  }

  // Identical cards share the same four-seat die. Curl the selvage,
  // keeping the central impression planar even at the ends of the rail.
  const vx = [0, 0, -.84, .84], vy = [0, .94, -.54, -.54];
  const X = new Float64Array(4), Y = new Float64Array(4);
  let cx, cy, cz, w, h, ca, sa, curl, edge, fx, fy, broad;
  function pose(x, y, z, p) {
    p.x = cx + ca * x - sa * y; p.y = cy + sa * x + ca * y; p.z = cz + z;
  }
  function leaf(t, v, p) {
    const x = 2 * t - 1, y = 2 * v - 1;
    const hem = Math.max(0, Math.abs(y) - .68) / .32;
    const bow = (1 - x * x) * hem * hem;
    pose(w * x * (1 - .08 * hem * hem), h * y + .047 * bow, curl * bow, p);
    p.alpha = .31 + .69 * hem;
  }
  const a = {}, b = {};
  function border(v, dye, ink) {
    leaf(0, v, a);
    for (let j = 1; j <= 48; j++) {
      leaf(j / 48, v, b);
      g.line(a.x, a.y, a.z, b.x, b.y, b.z, dye, ink);
      a.x = b.x; a.y = b.y; a.z = b.z;
    }
  }
  function ribbon(t, v, p) {
    const i = A[edge], j = B[edge], y = Math.sin(PI * t);
    const d = (2 * v - 1) * broad * y;
    p.x = mix(X[i], X[j], t) + d * fx;
    p.y = mix(Y[i], Y[j], t) + d * fy;
    p.z = cz + d * (2 - 4 * t) + broad * y * (1 - 4 * (v - .5) * (v - .5));
  }
  function graph(mask, scale, dye, original, strike) {
    for (let i = 0; i < 4; i++) {
      pose(vx[i] * scale, (vy[i] - .2) * scale, 0, a);
      X[i] = a.x; Y[i] = a.y;
      g.point(a.x, a.y, a.z, original || strike ? 'white' : dye, original ? 1 : .88,
        original ? 8 : strike ? 5.6 : 4.6, original || strike);
    }
    for (edge = 0; edge < 6; edge++) if (mask & (1 << edge)) {
      const i = A[edge], j = B[edge], dx = X[j] - X[i], dy = Y[j] - Y[i];
      const length = Math.hypot(dx, dy);
      fx = -dy / length; fy = dx / length;
      broad = original ? .104 : .025;
      g.mesh(original ? 48 : 20, 6, original ? 'petal' : 'glass', dye, original ? .54 : .44, ribbon);
      g.line(X[i], Y[i], cz, X[j], Y[j], cz, original ? 'white' : dye, 1.24);
    }
  }
  const dyes = ['floss', 'ice', 'mint'];
  let half, arch, twist;
  function rail(t, v, p) {
    const q = 2 * t - 1, r = v - .5;
    p.x = half * q;
    p.y = -.075 + arch * q * q + .052 * r;
    p.z = twist * q + .16 * (1 - q * q) + .052 * r * q;
  }
  return function update(x, u, act) {
    const m = Math.round(x), deal = deals[m], parents = deal.parents;
    const sweep = P.REDUCED_MOTION ? 0 : 2 * u - 1;
    for (let i = 0; i < parents.length; i++) {
      cx = (i - (parents.length - 1) / 2) * 1.78;
      cy = .77; cz = .08; ca = 1; sa = 0;
      graph(parents[i], .78, 'floss', true, true);
    }
    half = 1.57 + .84 * u;
    arch = .32 * sweep; twist = -.28 * sweep;
    g.mesh(120, 5, 'glass', 'floss', .42, rail);
    for (let j = 0; j <= 120; j++) {
      rail(j / 120, .5, b);
      if (j) g.line(a.x, a.y, a.z, b.x, b.y, b.z, 'floss', .78);
      a.x = b.x; a.y = b.y; a.z = b.z;
    }
    let type = -1;
    for (let j = 0; j < m; j++) {
      const first = !j || deal.cards[j] !== deal.cards[j - 1];
      if (first) type++;
      const dye = dyes[type], t = (j + .5) / m, q = 2 * t - 1;
      const tilt = .23 * sweep * q;
      ca = Math.cos(tilt); sa = Math.sin(tilt);
      rail(t, .5, a);
      w = .82 * half / m; h = 1.28 * w;
      const drop = h + .22 + .19 * (1 - q * q) * u;
      cx = a.x + sa * drop; cy = a.y - ca * drop; cz = a.z;
      curl = .08 + .073 * q * sweep;
      leaf(.5, 1, b);
      g.line(a.x, a.y, a.z, b.x, b.y, b.z, dye, .74);
      g.mesh(36, 32, 'sail', dye, .28, leaf);
      border(0, dye, .82); border(.055, dye, .38); border(1, dye, .91);
      for (let s = 0; s <= 1; s++) {
        leaf(s, 0, a);
        for (let l = 1; l <= 32; l++) {
          leaf(s, l / 32, b);
          g.line(a.x, a.y, a.z, b.x, b.y, b.z, dye, .56);
          a.x = b.x; a.y = b.y; a.z = b.z;
        }
      }
      graph(deal.cards[j], .87 * w, dye, false, first);
    }
    return deal.readout;
  };
}, { yaw: [-7, 8], pitch: [6, -7], axis: [3, 4, 5, 6] })); }

// The Fifth Fold
{ P.registerPlate(makeStudy('fifth_regret', function init(g) {
  // R = [[5,3],[0,4]]/5, C = [[4,0],[0,2]]/5.
  // p = top weight a/b, q = left weight c/d. Keep both regrets
  // over the common denominator 5bd, including after the correction.
  function regrets(a,b,c,d) {
    const top = 5*c + 3*(d-c), bottom = 4*(d-c);
    const left = 4*a, right = 2*(b-a);
    return {
      r: b*Math.max(top,bottom) - a*top - (b-a)*bottom,
      c: d*Math.max(left,right) - c*left - (d-c)*right,
      den: 5*b*d
    };
  }
  function frac(n,d) {
    let a = n, b = d;
    while (b) { const r = a%b; a = b; b = r; }
    return a === d ? String(n/d) : `${n/a}/${d/a}`;
  }
  const N = 30, profiles = [];
  for (let k = 0; k <= N; k++) {
    const v = regrets(k,N,1,2), {r,c,den} = v;
    const kite = 4*r+c <= den && r+4*c <= den;
    const worst = Math.max(r,c), limit = den/5;
    const mix = kite && worst > limit ? worst-limit : 0;
    let w = v;
    if (mix) {
      // Against q = 1/2, Top earns 4/5 and Bottom earns 2/5.
      if (r > c) w = regrets(k*limit + N*mix,N*worst,1,2);
      else w = regrets(k,N,limit + (4*k >= 2*(N-k) ? 2*mix : 0),2*worst);
    }
    const status = !kite ? 'Outside kite' : !mix ? 'Already within 1/5'
      : `Mix ${r > c ? 'row' : 'col'} ${frac(mix,worst)}`;
    profiles.push({
      formula: `Row ${frac(r,den)} · Col ${frac(c,den)}`,
      detail: mix ? `${status} → ${frac(w.r,w.den)}, ${frac(w.c,w.den)}` : status,
      value: `p = ${frac(k,N)}`,
      metrics: { k, p:k/N, q:.5, row:r/den, column:c/den, kite:+kite, before:worst/den,
        mix:mix/worst, rowAfter:w.r/w.den, columnAfter:w.c/w.den,
        after:Math.max(w.r,w.c)/w.den, passes:+(5*Math.max(w.r,w.c) <= w.den) }
    });
  }

  // Every rib has two leaves, each cut to its own regret. The fifth
  // is a single cord through all 31 pairs, independent of the spread.
  const hub = .32, scale = 2.85, fifth = hub+scale/5;
  const p = {}, q = {}, tip = {}, foot = {};
  let sweep, turn, pitch, angle, side, reach, crest;
  function spoke(a,r,z,out) {
    out.x = r*Math.sin(a);
    out.y = r*Math.cos(a)-.45;
    out.z = z + pitch*r*Math.cos(2*a);
  }
  function leaf(s,t,out) {
    const curl = Math.sin(Math.PI*s), w = .41*(1-.92*s**5);
    const a = angle + side*sweep*(.245+(t-.5)*w+.06*curl);
    const z = crest*s + side*(.07*s*(t-.5)+.065*curl*Math.sin(Math.PI*t));
    spoke(a,hub + s*reach,z,out);
  }
  function rail(r,dye,alpha) {
    spoke(turn-15.5*sweep,r,0,p);
    for (let j = 1; j <= 248; j++) {
      spoke(turn+(j/8-15.5)*sweep,r,0,q);
      g.line(p.x,p.y,p.z,q.x,q.y,q.z,dye,alpha);
      p.x=q.x; p.y=q.y; p.z=q.z;
    }
  }
  return function update(x,u,act) {
    const chosen = Math.round(x);
    sweep = .076+.046*Math.sin(Math.PI*u);
    turn = .39*(.5-u);
    pitch = .32*Math.cos(Math.PI*u);
    rail(hub,'sky',.74);
    rail(fifth,'mint',.96);
    for (let i = 0; i <= N; i++) {
      const m = profiles[i].metrics, hit = i === chosen;
      angle = turn+(i-15)*sweep;
      spoke(angle,hub,0,foot);
      spoke(angle,fifth,0,p);
      g.line(foot.x,foot.y,foot.z,p.x,p.y,p.z,'mint',hit ? .95 : .12);
      g.point(p.x,p.y,p.z,'mint',hit ? 1 : .5,hit ? 5.5 : 2.3,hit);
      if (m.kite) g.point(foot.x,foot.y,foot.z,'mint',.94,hit ? 5 : 3.4,true);
      if (i%5 === 0) g.line(0,-.45,0,foot.x,foot.y,foot.z,'ice',.55);
      for (side = -1; side <= 1; side += 2) {
        const dye = side < 0 ? 'ice' : 'floss';
        reach = scale*(side < 0 ? m.row : m.column);
        crest = (i%2 ? .064 : -.064)*reach + .22*Math.max(0,1-Math.abs(i-x)/2);
        if (reach) {
          g.mesh(24,6,'petal',dye,hit ? .81 : .36,leaf);
          for (let edge = 0; edge <= 1; edge++) {
            leaf(0,edge,p);
            for (let j = 1; j <= 24; j++) {
              leaf(j/24,edge,q);
              g.line(p.x,p.y,p.z,q.x,q.y,q.z,dye,hit ? 1.23 : .41);
              p.x=q.x; p.y=q.y; p.z=q.z;
            }
          }
        }
        leaf(1,.5,tip);
        g.point(tip.x,tip.y,tip.z,dye,hit ? 1 : .56,hit ? 6 : 2.8,hit);
        if (hit && m.mix) {
          const after = side < 0 ? m.rowAfter : m.columnAfter;
          spoke(angle+side*.245*sweep,hub+scale*after,crest,q);
          g.line(tip.x,tip.y,tip.z,q.x,q.y,q.z,'white',1.25);
          g.point(q.x,q.y,q.z,'white',1,5.1,true);
        }
      }
    }
    const a = turn+(x-15)*sweep;
    spoke(a,hub,.05,p);
    g.line(0,-.45,0,p.x,p.y,p.z,'white',1.15);
    g.point(p.x,p.y,p.z,'white',1,5.8,true);
    return profiles[chosen];
  };
}, { yaw: [-9,13], pitch: [10,-13], axis: [0,12,21,30] })); }
