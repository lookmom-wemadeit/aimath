// v2 jul_aug batch: cycle_double_cover, dinitz_garg_goemans, crouzeix, non_sofic, ehrhart_volume, gap_cvp, sendov,
// zeta_6725, hadamard_12, elliptic_rank31, sphere6_complex, erdos_rankin4, dying_percolation, openai_prime_gaps.
// Joined inside the shell IIFE after makeStudy; every plate keeps its tables and scratch in init(g).

// 16 Every Edge Twice: K4 face walks counted on the six edges; included faces are collars, doubly covered seams part.
{ P.registerPlate(makeStudy('cycle_double_cover', function init(g) {
  const V = new Float64Array([1, 1, 1, 1, -1, -1, -1, 1, -1, -1, -1, 1]);
  for (let i = 0; i < 12; i++) V[i] *= 0.52;
  const F = new Int8Array([0, 1, 2, 0, 1, 3, 0, 2, 3, 1, 2, 3]);
  const E = new Int8Array([0, 1, 0, 2, 0, 3, 1, 2, 1, 3, 2, 3]);
  const eid = new Int8Array(16);
  for (let e = 0; e < 6; e++) { eid[E[2 * e] * 4 + E[2 * e + 1]] = e; eid[E[2 * e + 1] * 4 + E[2 * e]] = e; }
  const cen = new Float64Array(12);
  for (let f = 0; f < 4; f++) for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) cen[f * 3 + i] += V[F[f * 3 + k] * 3 + i] / 3;
  }
  const cols = ['mint', 'ice', 'foam', 'sky'];
  const mult = new Int8Array(6), t1 = new Float64Array(3), t2 = new Float64Array(3);
  let cf = 0, o0 = 0, o1 = 0;
  // Point at perimeter parameter s of face f, pulled toward the face centre by 1-k.
  const face = (f, s, k, out) => {
    const u = s * 3;
    let sg = Math.floor(u);
    if (sg > 2) sg = 2;
    const w = u - sg, a = F[f * 3 + sg] * 3, b = F[f * 3 + (sg + 1) % 3] * 3, c = f * 3;
    for (let i = 0; i < 3; i++) {
      const q = V[a + i] + (V[b + i] - V[a + i]) * w;
      out[i] = cen[c + i] + (q - cen[c + i]) * k;
    }
  };
  const collar = (s, t, p) => {
    face(cf, s, 1 - (o0 + t * (o1 - o0)), t1);
    p.x = t1[0]; p.y = t1[1]; p.z = t1[2];
  };
  return function update(x, u, act) {
    const nf = x | 0, sep = act === 1 ? 0.12 : act === 2 ? 0.17 : 0.24;
    mult.fill(0);
    for (let fi = 0; fi < nf; fi++) for (let e = 0; e < 3; e++) {
      mult[eid[F[fi * 3 + e] * 4 + F[fi * 3 + (e + 1) % 3]]]++;
    }
    let m0 = 0, m1 = 0, m2 = 0, inc = 0;
    for (let e = 0; e < 6; e++) { if (mult[e] === 0) m0++; else if (mult[e] === 1) m1++; else m2++; inc += mult[e]; }
    for (let fi = 0; fi < nf; fi++) {
      cf = fi; o0 = sep + 0.03; o1 = sep + 0.3;
      g.mesh(24, 4, 'glass', cols[fi], 0.3, collar, true, false);
    }
    for (let e = 0; e < 6; e++) {
      const a = E[2 * e] * 3, b = E[2 * e + 1] * 3, m = mult[e];
      g.line(V[a], V[a + 1], V[a + 2], V[b], V[b + 1], V[b + 2], m === 2 ? 'white' : m === 1 ? 'mint' : 'ice', m === 2 ? 0.5 : m === 1 ? 0.32 : 0.1);
    }
    for (let fi = 0; fi < nf; fi++) {
      const al = act === 1 && fi === 0 ? 0.95 : 0.7;
      for (let e = 0; e < 3; e++) {
        face(fi, e / 3, 1 - sep, t1); face(fi, (e + 1) / 3, 1 - sep, t2);
        g.line(t1[0], t1[1], t1[2], t2[0], t2[1], t2[2], cols[fi], al);
        // One stitch per incidence, meeting the other face only at the true edge midpoint.
        const mid = (e + 0.5) / 3;
        face(fi, mid, 1, t1); face(fi, mid, 1 - sep, t2);
        const a = F[fi * 3 + e], b = F[fi * 3 + (e + 1) % 3], single = mult[eid[4 * a + b]] === 1;
        g.line(t1[0], t1[1], t1[2], t2[0], t2[1], t2[2], single ? 'pink' : cols[fi], 0.95);
        if (single) {
          // A crossbar caps the single stitch until the other collar arrives.
          face(fi, mid - 0.013, 1, t1); face(fi, mid + 0.013, 1, t2);
          g.line(t1[0], t1[1], t1[2], t2[0], t2[1], t2[2], 'pink', 1);
        }
      }
    }
    for (let fi = 0; fi < 4; fi++) for (let e = 0; e < 3; e++) {
      const inFace = fi < nf, m = mult[eid[F[fi * 3 + e] * 4 + F[fi * 3 + (e + 1) % 3]]];
      for (let j = 0; j < 16; j++) {
        face(fi, (e + (j + 0.5) / 16) / 3, inFace ? 1 - sep : 1, t1);
        g.point(t1[0], t1[1], t1[2], inFace ? cols[fi] : 'ice', inFace ? 0.8 : 0.1,
          inFace ? 3.6 : 2, inFace && m === 2);
      }
    }
    return {
      formula: 'edge tally 0/1/2 = ' + m0 + '/' + m1 + '/' + m2,
      detail: nf + ' faces, ' + inc + ' incidences = 3f',
      value: nf + (nf === 1 ? ' face' : ' faces'),
      metrics: { f: nf, m0, m1, m2, incidences: inc, expected: 3 * nf, doubled: m2 }
    };
  };
}, { yaw: [-24, 14], pitch: [11, 24], axis: [1, 2, 3, 4] })); }

// 18 One Demand, Two Routes: toy two-route flow, cheap cap 1/2 at price 0, wide cap 1 at price 2; width encodes load.
{ P.registerPlate(makeStudy('dinitz_garg_goemans', function init(g) {
  const NS = 96, BOW = 0.55, BZ = 0.14, WK = 0.38, WY = 0.8, WZ = 0.6;
  const tmp = new Float64Array(3);
  let sgn = 1, wid = 0.1;
  const route = (sg, s, out) => {
    const b = Math.sin(Math.PI * s);
    out[0] = -1 + 2 * s; out[1] = sg * BOW * b; out[2] = sg * BZ * b;
  };
  const taper = (s) => Math.sin(Math.PI * s);
  const ribbon = (s, t, p) => {
    route(sgn, s, tmp);
    const off = (t - 0.5) * wid * taper(s);
    p.x = tmp[0]; p.y = tmp[1] + WY * off; p.z = tmp[2] + WZ * off;
  };
  // A segment across route sg at s from signed half-widths a to b.
  const across = (sg, s, a, b, col, al) => {
    route(sg, s, tmp);
    const x0 = tmp[0], y0 = tmp[1], z0 = tmp[2];
    g.line(x0, y0 + WY * a, z0 + WZ * a, x0, y0 + WY * b, z0 + WZ * b, col, al);
  };
  const edge = (sg, hw, col, al, every) => {
    for (let c = 0; c < 48; c += 2 * every) for (let i = c; i < c + 2; i++) {
      const s0 = i / 48, s1 = (i + 1) / 48, h0 = hw * taper(s0), h1 = hw * taper(s1);
      for (let k = -1; k <= 1; k += 2) {
        route(sg, s0, tmp);
        const ax = tmp[0], ay = tmp[1] + WY * k * h0, az = tmp[2] + WZ * k * h0;
        route(sg, s1, tmp);
        g.line(ax, ay, az, tmp[0], tmp[1] + WY * k * h1, tmp[2] + WZ * k * h1, col, al);
      }
    }
  };
  return function update(x, u, act) {
    const cheap = x, wide = 1 - x, cost = 2 * wide, feas = x <= 0.5 + 1e-12;
    const over = Math.max(0, x - 0.5);
    // Both widths use one scale. The stops stay put even when the load vanishes.
    for (sgn = 1; sgn >= -1; sgn -= 2) {
      wid = WK * (sgn > 0 ? cheap : wide);
      const cap = WK * (sgn > 0 ? 0.25 : 0.5), dye = sgn > 0 ? 'sky' : 'ice';
      if (wid > 0) g.mesh(72, 6, 'glass', dye, 0.4, ribbon, false, false);
      edge(sgn, cap, 'white', act === 3 && sgn < 0 ? 0.62 : 0.32, 1);
      for (let q = 1; q <= 3; q++) {
        const s = q / 4, stop = cap * taper(s);
        across(sgn, s, -stop, stop, 'white', q === 2 ? 0.95 : 0.5);
      }
      if (wid > 0 && wid !== 2 * cap) edge(sgn, wid / 2, sgn > 0 && over > 0 ? 'pink' : dye, 0.75, 1);
    }
    if (over > 0) {
      for (let q = 0; q < 12; q++) {
        const s = 0.2 + 0.6 * q / 11, tp = WK * taper(s) / 2;
        across(1, s, 0.5 * tp, cheap * tp, 'pink', 0.85);
        across(1, s, -0.5 * tp, -cheap * tp, 'pink', 0.85);
      }
    }
    if (act === 3 && cheap < 1) edge(1, WK / 2, 'pink', 0.38, 2);
    // Independent of x: the published seven-vertex instance, not the price of either bow.
    // The two required paid routes each cost 30. Continue the lower rail as a bound.
    const unit = 0.023, half = 30 * unit, stop = half - 2 * unit;
    g.line(-half, 0.065, 0, stop, 0.065, 0, 'sky', 0.88);
    g.line(-half, -0.065, 0, 0, -0.065, 0, 'ice', 0.8);
    g.line(0, -0.065, 0, half, -0.065, 0, 'pink', 0.84);
    for (let j = 0; j <= 60; j++) {
      const px = (j - 30) * unit, h = j % 30 === 0 ? 0.065 : j % 10 === 0 ? 0.045 : 0.018;
      if (j <= 58) g.line(px, 0.065, 0, px, 0.065 + h, 0, 'sky', 0.62);
      g.line(px, -0.065, 0, px, -0.065 - h, 0, j < 30 ? 'ice' : 'pink', 0.62);
    }
    g.line(stop, 0.065, 0, stop, -0.065, 0, 'white', 0.72);
    g.line(stop, 0, 0, half, 0, 0, 'white', 0.95);
    g.line(half, 0, 0, half, -0.065, 0, 'white', 0.72);
    g.line(half, -0.065, 0, half + 0.07, -0.065, 0, 'pink', 0.7);
    for (let side = -1; side <= 1; side += 2) {
      g.line(half + 0.07, -0.065, 0, half + 0.035, -0.065 + side * 0.026, 0, 'pink', 0.8);
    }
    for (let i = 0; i < NS; i++) {
      const s = (i + 0.5) / NS, q = ((i * 37) % 11) / 10 - 0.5;
      const throat = Math.abs(s - 0.5) < 0.07 && x >= 0.5 - 1e-9;
      route(1, s, tmp);
      let off = q * WK * cheap * taper(s) * 0.8;
      g.point(tmp[0], tmp[1] + WY * off, tmp[2] + WZ * off, throat && over > 0 ? 'pink' : 'sky',
        0.35 + 0.5 * Math.min(1, cheap / 0.5), throat ? 4.4 : 2.6, throat);
      route(-1, s, tmp);
      off = q * WK * wide * taper(s) * 0.8;
      g.point(tmp[0], tmp[1] + WY * off, tmp[2] + WZ * off, 'ice', 0.3 + 0.5 * wide, 2.6, false);
    }
    g.point(-1, 0, 0, 'white', 0.9, 5);
    g.point(1, 0, 0, 'white', 0.9, 5);
    return {
      formula: 'Toy 2(1-x)=' + cost.toFixed(3) + (feas ? '; feasible' : '; over cap by ' + over.toFixed(3)),
      detail: 'Reported (+15): split 58, unsplit ≥ 60',
      value: 'cost ' + cost.toFixed(3),
      metrics: { x, cheapFlow: cheap, wideFlow: wide, cost, feasible: feas ? 1 : 0, overflow: over, unsplitCost: 2, saving: 2 - cost }
    };
  };
}, { yaw: [-12, 10], pitch: [11, 15], axis: [0, 0.5, 1], axisLabel: v => v === 0.5 ? '1/2' : String(v) })); }

// 19 Constant Two: A=[[0,1],[0,0]]; the orbit of x*Ax is a circle of radius |sin 2t|/2 inside the disk of radius 1/2.
{ P.registerPlate(makeStudy('crouzeix', function init(g) {
  const KS = 1.5, RW = 0.5 * KS, TWO_PI = Math.PI * 2;
  // Finite scan of unit vectors x=(cos t, e^{i phi} sin t): |Ax| = sin t and |x*Ax| = sin(2t)/2.
  let normA = 0, wA = 0;
  for (let k = 0; k <= 180; k++) {
    const t = (k / 2) * Math.PI / 180;
    normA = Math.max(normA, Math.sin(t)); wA = Math.max(wA, Math.abs(Math.sin(2 * t)) / 2);
  }
  const dome = (rho) => 0.1 * (1 - rho * rho) + 0.07 * Math.exp(-(((1 - rho) / 0.06) * ((1 - rho) / 0.06)));
  let ring = 0.3;
  const disk = (s, t, p) => {
    const a = TWO_PI * t;
    p.x = RW * s * Math.cos(a); p.y = RW * s * Math.sin(a); p.z = dome(s);
  };
  const rim = (s, t, p) => {
    const a = TWO_PI * s, b = TWO_PI * t, rr = 0.035;
    p.x = (RW + rr * Math.cos(b)) * Math.cos(a); p.y = (RW + rr * Math.cos(b)) * Math.sin(a); p.z = dome(1) + rr * Math.sin(b);
  };
  const orb = (s, t, p) => {
    const a = TWO_PI * s, b = TWO_PI * t, rr = Math.min(0.014, ring / 3), R = ring;
    const zc = dome(Math.min(1, R / RW)) + 0.025;
    p.x = (R + rr * Math.cos(b)) * Math.cos(a); p.y = (R + rr * Math.cos(b)) * Math.sin(a); p.z = zc + rr * Math.sin(b);
  };
  return function update(x, u, act) {
    const t = x * Math.PI / 180, r = x === 90 ? 0 : Math.abs(Math.sin(2 * t)) / 2, sinT = Math.sin(t);
    ring = r * KS;
    const touch = Math.abs(x - 45) < 1e-8;
    // 48 radial rings resolve the narrow lip bump of the dome; the rim and orbit tubes get a rounder section.
    g.mesh(48, 96, 'glass', 'floss', 0.3, disk, false, true);
    g.mesh(96, 10, 'tube', 'floss', 0.45, rim, true, true);
    if (ring > 0) g.mesh(96, 10, 'tube', 'white', act === 1 ? 0.3 : 0.55, orb, true, true);
    const zr = dome(Math.min(1, ring / RW)) + 0.025;
    for (let i = 0; ring > 0 && i < 96; i++) {
      const a0 = TWO_PI * i / 96, a1 = TWO_PI * (i + 1) / 96;
      g.line(ring * Math.cos(a0), ring * Math.sin(a0), zr, ring * Math.cos(a1), ring * Math.sin(a1), zr, touch ? 'pink' : 'white', act === 2 || act === 3 ? 0.85 : 0.5);
    }
    // Transfer both radii to a single diameter beside the unit needle.
    const nx = RW + 0.5 * KS, gauge = nx - 0.27;
    for (let side = -1; side <= 1; side += 2) {
      const y = side * ring, col = side > 0 ? 'white' : 'floss';
      g.line(0, 0, dome(0) + 0.025, 0, y, zr, col, 0.8);
      g.line(0, y, zr, gauge, y, 0, col, 0.59);
      g.line(gauge, 0, 0, gauge, y, 0, col, 0.95);
      g.line(gauge - 0.065, y, 0, gauge + 0.065, y, 0, col, 0.95);
      g.line(gauge - 0.065, side * RW, 0, nx, side * RW, 0, 'floss', 0.78);
      g.line(gauge - 0.065, side * RW, 0, gauge - 0.065, side * (RW - 0.065), 0, 'floss', 0.82);
    }
    g.line(gauge - 0.05, 0, 0, nx + 0.04, 0, 0, 'white', 0.62);
    g.line(nx, -KS / 2, 0, nx, KS / 2, 0, 'floss', act === 1 ? 1 : 0.6);
    g.line(nx - 0.12, -KS / 2, 0, nx - 0.12, -KS / 2 + KS * sinT, 0, 'pink', 0.85);
    g.line(nx - 0.06, -KS / 2, 0, nx + 0.06, -KS / 2, 0, 'floss', 0.6);
    g.line(nx - 0.06, KS / 2, 0, nx + 0.06, KS / 2, 0, 'floss', 0.6);
    g.line(-RW, -KS / 2 - 0.12, 0, RW, -KS / 2 - 0.12, 0, 'white', 0.55);
    g.line(0, -KS / 2 - 0.07, 0, 0, -KS / 2 - 0.17, 0, 'white', 0.65);
    g.line(-RW, -KS / 2 - 0.07, 0, -RW, -KS / 2 - 0.17, 0, 'white', 0.55);
    g.line(RW, -KS / 2 - 0.07, 0, RW, -KS / 2 - 0.17, 0, 'white', 0.55);
    for (let k = 1; k <= 3; k++) {
      const rho = k / 3, rr = RW * rho, z = dome(rho) + 0.02;
      for (let i = 0; i < 64; i++) {
        const a = TWO_PI * (i + 0.5) / 64;
        g.point(rr * Math.cos(a), rr * Math.sin(a), z, 'floss', k === 3 && touch ? 0.9 : 0.5, 2.6, false);
      }
    }
    for (let i = 0; i < 48; i++) {
      const a = TWO_PI * (i + 0.5) / 48;
      g.point(ring * Math.cos(a), ring * Math.sin(a), zr, touch ? 'pink' : 'white', 0.9, 3.6, true);
    }
    return {
      formula: 'r = |sin 2t|/2 = ' + r.toFixed(3),
      detail: touch ? 'orbit touches rim: ||A|| = 2 w(A)' : '|Ax| = ' + sinT.toFixed(3) + ', needle ||A|| = 1',
      value: 'r ' + r.toFixed(3),
      metrics: { t: x, radius: r, sinT, normA, wA, bound2w: 2 * wA, ratio: normA / (2 * wA), rimFraction: r / wA }
    };
  };
}, { yaw: [-18, 4], pitch: [13, 7], axis: [0, 30, 60, 90] })); }

// 20 Closing a Word: a^n walked on Z (ends at n) and on the n-cycle Z/n (ends at 0).
{ P.registerPlate(makeStudy('non_sofic', function init(g) {
  const LK = 24, X0 = -1.1, SX = 2.2, YS = -0.55, CY = 0.35, TWO_PI = Math.PI * 2;
  let nn = 9, R = 0.25, f = 1;
  const sx = (i) => X0 + SX * i / LK;
  const ang = (i) => -Math.PI / 2 + f * TWO_PI * i / nn;
  const ring = (s, t, p) => {
    const a = ang(s * nn), rr = R + (t - 0.5) * 0.06;
    p.x = rr * Math.cos(a); p.y = CY + rr * Math.sin(a); p.z = (t - 0.5) * 0.1;
  };
  const strand = (s, t, p) => {
    p.x = sx(s * LK); p.y = YS + (t - 0.5) * 0.04; p.z = (t - 0.5) * 0.1;
  };
  const rx = (i) => R * Math.cos(ang(i)), ry = (i) => CY + R * Math.sin(ang(i));
  return function update(x, u, act) {
    const n = x | 0;
    nn = n; R = 0.29 + 0.11 * (n - 5) / 19; f = act === 1 ? 0.78 : 1;
    // Walk a^n forward then back, on Z and on Z/n.
    let posZ = 0, posC = 0;
    for (let i = 0; i < n; i++) { posZ++; posC = (posC + 1) % n; }
    const endZ = posZ, endC = posC;
    let bz = posZ, bc = posC;
    for (let i = 0; i < n; i++) { bz--; bc = (bc + n - 1) % n; }
    g.mesh(192, 2, 'sail', 'mint', 0.4, ring, false, false);
    g.mesh(96, 2, 'sail', 'ice', 0.28, strand, false, false);
    for (let i = 0; i < n; i++) g.line(rx(i), ry(i), 0.04, (R + 0.07) * Math.cos(ang(i)), CY + (R + 0.07) * Math.sin(ang(i)), 0.04, 'mint', 0.4);
    for (let i = 0; i <= LK; i++) g.line(sx(i), YS - 0.03, 0, sx(i), YS + 0.03, 0, 'ice', i === 0 || i === n ? 0.8 : 0.3);
    g.line(sx(0), YS - 0.1, 0, sx(LK), YS - 0.1, 0, 'ice', 0.15);
    for (let i = 0; i <= n; i++) {
      // Before clasping, the two copies of residue zero sit at opposite ends of the cut.
      const ends = i === 0 || i === n, col = i === n ? 'pink' : i === 0 ? 'white' : 'mint';
      g.line(sx(i), YS, 0, rx(i), ry(i), 0, col, ends ? 0.9 : 0.17);
      if (ends) g.line(sx(i), YS - 0.1, 0, sx(i), YS + 0.1, 0, col, 0.95);
    }
    if (act === 1) {
      g.line(sx(0), YS + 0.08, 0, sx(1), YS + 0.08, 0, 'mint', 0.9);
      g.line(sx(1), YS + 0.08, 0, sx(1) - 0.03, YS + 0.11, 0, 'mint', 0.9);
      g.line(sx(1), YS + 0.08, 0, sx(1) - 0.03, YS + 0.05, 0, 'mint', 0.9);
      g.line(sx(1), YS - 0.08, 0, sx(0), YS - 0.08, 0, 'pink', 0.9);
      g.line(sx(0), YS - 0.08, 0, sx(0) + 0.03, YS - 0.05, 0, 'pink', 0.9);
      g.line(sx(0), YS - 0.08, 0, sx(0) + 0.03, YS - 0.11, 0, 'pink', 0.9);
    }
    // The last power fixes every residue. In contrast, the fixed shift +5
    // collides with the identity only at n=5 in the displayed range.
    if (act >= 2) for (let i = 0; i < n; i++) {
      const a = ang(i), c = Math.cos(a), s = Math.sin(a), px = R * c, py = CY + R * s;
      const radius = Math.min(0.037, 0.28 * R * TWO_PI / n);
      let x0 = px, y0 = py;
      for (let j = 1; j <= 10; j++) {
        const b = TWO_PI * j / 10, h = radius * (1 - Math.cos(b)), w = radius * Math.sin(b);
        const x1 = px + h * c - w * s, y1 = py + h * s + w * c;
        g.line(x0, y0, 0.04, x1, y1, 0.04, 'mint', 0.72);
        x0 = x1; y0 = y1;
      }
    }
    const fixed = 5, residue = fixed % n, inner = R - 0.085;
    // The five-step mark is already usable while the cut is still open.
    for (let j = 0; j < 30; j++) {
      const a = ang(fixed * j / 30), b = ang(fixed * (j + 1) / 30);
      g.line(inner * Math.cos(a), CY + inner * Math.sin(a), 0, inner * Math.cos(b), CY + inner * Math.sin(b), 0, 'sky', 0.93);
    }
    const a5 = ang(fixed), c5 = Math.cos(a5), s5 = Math.sin(a5);
    g.line(0, CY - R, 0, 0, CY - inner, 0, 'white', 0.85);
    g.line(inner * c5, CY + inner * s5, 0, rx(fixed), ry(fixed), 0, 'sky', 0.95);
    for (let side = -1; side <= 1; side += 2) {
      const h = inner + side * 0.029;
      g.line(inner * c5, CY + inner * s5, 0, h * c5 + 0.05 * s5, CY + h * s5 - 0.05 * c5, 0, 'sky', 1);
    }
    g.line(sx(0), YS - 0.15, 0, sx(fixed), YS - 0.15, 0, 'sky', 0.87);
    g.line(sx(fixed), YS - 0.15, 0, sx(fixed), YS, 0, 'sky', 0.95);
    // Match the last generator on the straight and curled walks.
    for (let i = act === 3 ? 0 : n - 1; i < n; i++) {
      const col = i === n - 1 ? 'pink' : 'white';
      g.line(sx(i), YS + 0.05, 0, sx(i + 1), YS + 0.05, 0, col, 0.95);
      g.line(rx(i), ry(i), 0.06, rx(i + 1), ry(i + 1), 0.06, col, 0.95);
    }
    const dx = rx(n) - rx(n - 1), dy = ry(n) - ry(n - 1), scale = 0.045 / Math.hypot(dx, dy);
    for (let side = -1; side <= 1; side += 2) {
      g.line(rx(n), ry(n), 0.06, rx(n) - scale * (dx + side * 0.6 * dy), ry(n) - scale * (dy - side * 0.6 * dx), 0.06, 'pink', 0.95);
      g.line(sx(n), YS + 0.05, 0, sx(n) - 0.045, YS + 0.05 + side * 0.027, 0, 'pink', 0.95);
    }
    for (let i = 0; i < LK; i++) for (let j = 0; j < 8; j++) {
      const w = i + (j + 0.5) / 8, inWalk = act === 3 && i < n;
      g.point(sx(w), YS, 0.02, inWalk ? 'white' : 'ice', inWalk ? 0.85 : 0.45, inWalk ? 3.2 : 2.2, j === 0 && i <= n);
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) {
      const w = i + (j + 0.5) / 8;
      g.point(R * Math.cos(ang(w)), CY + R * Math.sin(ang(w)), 0.02, 'mint', 0.75, 2.6, j === 0);
    }
    return {
      formula: 'a^' + n + ': 0->' + endZ + ' on Z, 0->' + endC + ' on Z/' + n,
      detail: 'Example +5: 0→' + residue + (residue ? '; moves all ' : '; fixes all ') + n + ' residues',
      value: 'n = ' + n,
      metrics: { n, endZ, endC, backZ: bz, backC: bc, residueLinks: n + 1, gap: endZ - endC }
    };
  };
}, { yaw: [-14, 9], pitch: [9, 6], axis: [5, 12, 18, 24] })); }

// 21 One Interior Point: lattice triangle (-1,-1),(2,-1),(-1,2) under the unimodular shear (x,y)->(x+ky,y); Pick's formula.
{ P.registerPlate(makeStudy('ehrhart_volume', function init(g) {
  const KS = 0.38;
  const V = new Float64Array(6), LX = new Float64Array(16), LY = new Float64Array(16), LZ = new Float64Array(16);
  const LB = new Int8Array(16);
  let hh = 0.2, tl = 0;
  const sail = (s, t, p) => {
    const l1 = s * (1 - t), l2 = s * t, l0 = 1 - s;
    p.x = KS * (l0 * V[0] + l1 * V[2] + l2 * V[4]);
    p.y = KS * (l0 * V[1] + l1 * V[3] + l2 * V[5]);
    p.z = hh * 27 * l0 * l1 * l2 + tl * p.y;
  };
  return function update(x, u, act) {
    const k = Math.round(x);
    V[0] = -1 - k; V[1] = -1; V[2] = 2 - k; V[3] = -1; V[4] = -1 + 2 * k; V[5] = 2;
    hh = act === 1 ? 0.22 : act === 2 ? 0.14 : 0; tl = act === 2 ? 0.08 : 0;
    const det = (V[2] - V[0]) * (V[5] - V[1]) - (V[4] - V[0]) * (V[3] - V[1]);
    let nl = 0, inter = 0, bound = 0;
    for (let y = -2; y <= 3; y++) for (let xx = -7; xx <= 7; xx++) {
      const c0 = (V[2] - V[0]) * (y - V[1]) - (V[3] - V[1]) * (xx - V[0]);
      const c1 = (V[4] - V[2]) * (y - V[3]) - (V[5] - V[3]) * (xx - V[2]);
      const c2 = (V[0] - V[4]) * (y - V[5]) - (V[1] - V[5]) * (xx - V[4]);
      if (c0 < 0 || c1 < 0 || c2 < 0) continue;
      const bd = c0 === 0 || c1 === 0 || c2 === 0;
      if (bd) bound++; else inter++;
      LX[nl] = xx * KS; LY[nl] = y * KS; LB[nl] = bd ? 1 : 0;
      LZ[nl] = hh * 27 * (c0 * c1 * c2) / (det * det * det) + tl * y * KS;
      nl++;
    }
    const area = det / 2, pick = inter + bound / 2 - 1;
    g.mesh(24, 24, 'sail', 'pink', 0.4, sail, false, false);
    for (let e = 0; e < 3; e++) {
      const a = 2 * e, b = 2 * ((e + 1) % 3);
      const ax = V[a] * KS, ay = V[a + 1] * KS, dx = V[b] * KS - ax, dy = V[b + 1] * KS - ay;
      g.line(ax, ay, tl * ay, ax + dx, ay + dy, tl * (ay + dy), 'pink', 0.85);
      // Nine primitive rim intervals give nine triangles of area 1/2 about the origin.
      const tick = 0.035 / Math.hypot(dx, dy);
      for (let j = 0; j < 3; j++) {
        const px = ax + j * dx / 3, py = ay + j * dy / 3;
        g.line(px - tick * dy, py + tick * dx, tl * py, px + tick * dy, py - tick * dx, tl * py, 'white', 0.92);
        g.line(px, py, tl * py, 0, 0, hh, 'white', j === 0 || act === 3 ? 0.76 : 0.53);
      }
      // The vertex spokes continue through the raised pin to the opposite midpoints.
      const mx = ax + dx / 2, my = ay + dy / 2;
      for (let j = 1; j <= 5; j++) {
        const start = (j - 0.62) / 5, end = j / 5;
        g.line(mx * start, my * start, hh + (tl * my - hh) * start, mx * end, my * end, hh + (tl * my - hh) * end,
          'pink', act === 2 ? 0.83 : 0.42);
      }
      for (let j = 0; j < 48; j++) {
        const w = (j + 0.5) / 48, py = ay + w * dy;
        g.point(ax + w * dx, py, tl * py, 'pink', 0.5, 2.2, false);
      }
    }
    if (hh > 0) g.line(0, 0, 0, 0, 0, hh, 'white', 0.95);
    for (let i = 0; i < nl; i++) g.point(LX[i], LY[i], LZ[i], LB[i] ? 'white' : 'pink', 0.95, LB[i] ? 5 : 6.5, true);
    return {
      formula: 'A = i + b/2 - 1 = ' + inter + ' + ' + bound + '/2 - 1',
      detail: 'shear k = ' + k + ', det 1, area by shoelace ' + area,
      value: 'A = ' + (Math.abs(area - 4.5) < 1e-9 ? '9/2' : String(area)),
      metrics: { k, area, interior: inter, boundary: bound, pickArea: pick, det: det / 3 / 3 }
    };
  };
}, { yaw: [-14, 6], pitch: [9, 12], axis: [-2, 0, 2] })); }

// 22 Closest Vector: probe (x,0.35) over a 13x13 patch of the lattice (1,0),(1/2,1); Voronoi cell of the nearest peg.
{ P.registerPlate(makeStudy('gap_cvp', function init(g) {
  const NP = 169, NU = 72, TWO_PI = Math.PI * 2, QY = 0.35, trial = 0.5;
  const PX = new Float64Array(NP), PY = new Float64Array(NP), PI = new Int8Array(NP), PJ = new Int8Array(NP);
  for (let j = -6; j <= 6; j++) for (let ii = -6; ii <= 6; ii++) {
    const idx = (j + 6) * 13 + ii + 6, i = ii - Math.trunc(j / 2);
    PX[idx] = i + j / 2; PY[idx] = j; PI[idx] = i; PJ[idx] = j;
  }
  // At y=.35 a peg in row zero is at most hypot(.5,.35) away; all other
  // rows are at least .65 away. Every possible winner has the full local star.
  let nn = 0;
  for (let i = 0; i < NP; i++) {
    const d = PX[i] * PX[i] + PY[i] * PY[i];
    if (d > 0 && d < 5.76) nn++;
  }
  // The six exact walls are x=±1/2 and ±x/2 ± y=5/8 in the winner's frame.
  const vx = [0, 0.5, 0.5, 0, -0.5, -0.5, 0], vy = [0.625, 0.375, -0.375, -0.625, -0.375, 0.375, 0.625];
  const ux = new Float64Array(NU + 1), uy = new Float64Array(NU + 1);
  for (let k = 0; k <= NU; k++) { ux[k] = Math.cos(TWO_PI * k / NU); uy[k] = Math.sin(TWO_PI * k / NU); }
  let offset = 0;
  const roof = (s, t, p) => {
    const i = Math.min(5, Math.floor(6 * s)), w = 6 * s - i;
    p.x = offset + t * (vx[i] + w * (vx[i + 1] - vx[i]));
    p.y = t * (vy[i] + w * (vy[i + 1] - vy[i]));
    p.z = 0.12 * (1 - t * t);
  };
  const length = (d, y, col) => {
    const end = 2 * (d - trial);
    g.line(-1, y, 0, end, y, 0, col, 0.95);
    g.line(end, y - 0.045, 0, end, y + 0.045, 0, col, 1);
  };
  return function update(x, u, act) {
    let d1 = Infinity, d2 = Infinity, a = -1, b = -1;
    for (let i = 0; i < NP; i++) {
      const dx = PX[i] - x, dy = PY[i] - QY, d = dx * dx + dy * dy;
      if (d < d1) { d2 = d1; b = a; d1 = d; a = i; } else if (d < d2) { d2 = d; b = i; }
    }
    const ax = PX[a], ay = PY[a];
    offset = ax - x;
    const dist1 = Math.sqrt(d1), dist2 = Math.sqrt(d2), tie = Math.abs(dist2 - dist1) < 1e-9;
    const bx = PX[b], by = PY[b];
    const cross = (bx * bx - ax * ax + (QY - by) * (QY - by) - (QY - ay) * (QY - ay)) / (2 * (bx - ax));
    // Translate the drawing, never the query. Keep only the nearby rows in view.
    g.mesh(36, 8, 'glass', 'ice', 0.34, roof, true, false);
    g.line(-1.3, QY, 0, 1.3, QY, 0, 'ice', 0.32);
    for (let j = 0; j < 6; j++) {
      g.line(offset + vx[j], vy[j], 0, offset + vx[j + 1], vy[j + 1], 0, 'ice', 0.73);
    }
    const dx = bx - ax, dy = by - ay, mx = offset + dx / 2, my = ay + dy / 2;
    const scale = 0.83 / Math.hypot(dx, dy), tx = -dy * scale, ty = dx * scale;
    g.line(mx - tx, my - ty, 0, mx + tx, my + ty, 0, 'foam', 0.78);
    for (let k = 0; k < NU; k++) {
      const c = ux[k], s = uy[k], nc = ux[k + 1], ns = uy[k + 1];
      g.line(dist1 * c, QY + dist1 * s, 0, dist1 * nc, QY + dist1 * ns, 0, 'white', 0.79);
      if (!tie && k % 4 < 2) g.line(dist2 * c, QY + dist2 * s, 0, dist2 * nc, QY + dist2 * ns, 0, 'pink', 0.85);
      g.point(dist1 * c, QY + dist1 * s, 0, 'ice', 0.45, 2);
      if (!tie) g.point(dist2 * c, QY + dist2 * s, 0, 'pink', 0.42, 2);
      else g.point(0.5 * dist1 * (c + nc), QY + 0.5 * dist1 * (s + ns), 0, 'ice', 0.45, 2);
    }
    g.line(0, QY, 0, offset, ay, 0, 'white', 1);
    g.line(0, QY, 0, bx - x, by, 0, 'pink', 1);
    g.point(0, QY, 0, 'white', 0.95, 4.5);
    for (let i = 0; i < NP; i++) {
      const px = PX[i] - x, py = PY[i];
      if (Math.abs(px) > 1.32 || py < 0 || py > 1) continue;
      const col = i === a ? 'white' : i === b ? 'pink' : 'ice', r = i === a || i === b ? 0.058 : 0.034;
      g.line(px - r, py, 0, px + r, py, 0, col, 0.9);
      g.line(px, py - r, 0, px, py + r, 0, col, 0.9);
      g.point(px, py, 0, col, 0.85, 4, i === a);
    }
    g.point(cross - x, QY, 0, 'pink', 0.9, 4.2, true);
    // Paired dividers at twice the drawing scale. The cross-rule tests d1
    // against a trial radius; the runner-up is not a promise threshold.
    g.line(-1, -1.09, 0, -1, -0.81, 0, 'ice', 0.65);
    g.line(0, -1.11, 0, 0, -0.79, 0, 'foam', 0.87);
    length(dist1, -0.88, 'white'); length(dist2, -1.02, 'pink');
    return {
      formula: 'd1 = ' + dist1.toFixed(4) + '  d2 = ' + dist2.toFixed(4),
      detail: (tie ? 'tie on bisector' : 'nearest (' + PI[a] + ',' + PJ[a] + ')') + '; d1 ' + (d1 <= trial * trial ? '<=' : '>') + ' trial r = 1/2',
      value: 'd1 ' + dist1.toFixed(3),
      metrics: { x, d1: dist1, d2: dist2, gap: dist2 - dist1, tie: tie ? 1 : 0, nearestI: PI[a], nearestJ: PJ[a], crossingX: cross, neighbours: nn }
    };
  };
}, { yaw: [-12, 8], pitch: [8, 13], axis: [-3, -1, 1, 3] })); }

// 23 Critical Disks: f(z)=z^n-z, zeros 0 and (n-1)-th roots of unity, critical points on radius n^(-1/(n-1)).
{ P.registerPlate(makeStudy('sendov', function init(g) {
  const KS = 0.55, TWO_PI = Math.PI * 2;
  let cx = 0, cy = 0;
  const memb = (s, t, p) => {
    const a = TWO_PI * s;
    p.x = cx + KS * t * Math.cos(a); p.y = cy + KS * t * Math.sin(a); p.z = 0.01 + 0.06 * t * t * t * t;
  };
  return function update(x, u, act) {
    const n = x | 0, m = n - 1, r = Math.pow(n, -1 / m);
    const sel = (((act - 1) * Math.max(1, Math.floor(m / 3))) % m);
    // Residual of f'(c) = n c^(n-1) - 1 at every critical point, and nearest critical point of every zero.
    let res = 0, worst = 0;
    for (let k = 0; k < m; k++) {
      const th = TWO_PI * k / m, rp = n * Math.pow(r, m);
      const re = rp * Math.cos(m * th) - 1, im = rp * Math.sin(m * th);
      res = Math.max(res, Math.hypot(re, im));
    }
    for (let j = -1; j < m; j++) {
      const zx = j < 0 ? 0 : Math.cos(TWO_PI * j / m), zy = j < 0 ? 0 : Math.sin(TWO_PI * j / m);
      let best = Infinity;
      for (let k = 0; k < m; k++) {
        const d = Math.hypot(zx - r * Math.cos(TWO_PI * k / m), zy - r * Math.sin(TWO_PI * k / m));
        if (d < best) best = d;
      }
      if (best > worst) worst = best;
    }
    cx = KS * Math.cos(TWO_PI * sel / m); cy = KS * Math.sin(TWO_PI * sel / m);
    g.mesh(96, 12, 'glass', 'pink', 0.3, memb, true, false);
    for (let i = 0; i < 96; i++) {
      const a0 = TWO_PI * i / 96, a1 = TWO_PI * (i + 1) / 96;
      g.line(KS * Math.cos(a0), KS * Math.sin(a0), 0, KS * Math.cos(a1), KS * Math.sin(a1), 0, 'pink', 0.35);
      g.line(KS * r * Math.cos(a0), KS * r * Math.sin(a0), 0, KS * r * Math.cos(a1), KS * r * Math.sin(a1), 0, 'white', act >= 2 ? 0.7 : 0.4);
    }
    for (let i = 0; i < 96; i++) {
      const a0 = TWO_PI * i / 96, a1 = TWO_PI * (i + 1) / 96;
      g.line(cx + KS * Math.cos(a0), cy + KS * Math.sin(a0), 0.07, cx + KS * Math.cos(a1), cy + KS * Math.sin(a1), 0.07, 'pink', 0.6);
    }
    for (let k = 0; k < m; k++) {
      const c = Math.cos(TWO_PI * k / m), s = Math.sin(TWO_PI * k / m), on = k === sel;
      const zx = KS * c, zy = KS * s, dx = zx * r, dy = zy * r;
      g.line(zx, zy, 0.03, dx, dy, 0.03, on ? 'white' : 'pink', on ? 0.95 : 0.55);
      g.line(0, 0, 0.03, dx, dy, 0.03, 'floss', on ? 0.95 : 0.15);
      const d = on ? 0.055 : 0.026;
      g.line(dx - d * s, dy + d * c, 0.03, dx + d * s, dy - d * c, 0.03, 'white', on ? 1 : 0.68);
      g.line(zx - d * s, zy + d * c, 0.03, zx + d * s, zy - d * c, 0.03, 'pink', 0.8);
      // Adjacent unit disks meet at the origin and at the sum of their centres.
      // Only the exposed arc between those outer intersections forms the scallop.
      if (!on) {
        let px = zx + KS * Math.cos(TWO_PI * (k - 1) / m), py = zy + KS * Math.sin(TWO_PI * (k - 1) / m);
        for (let j = 1; j <= 16; j++) {
          const a = TWO_PI * (k - 1 + j / 8) / m, nx = zx + KS * Math.cos(a), ny = zy + KS * Math.sin(a);
          g.line(px, py, 0.07, nx, ny, 0.07, 'pink', 0.38);
          px = nx; py = ny;
        }
      }
    }
    for (let k = 0; k < m; k++) {
      const ck = Math.cos(TWO_PI * k / m), sk = Math.sin(TWO_PI * k / m);
      for (let i = 0; i < 24; i++) {
        const a = TWO_PI * (i + 0.5) / 24;
        g.point(KS * ck + KS * Math.cos(a), KS * sk + KS * Math.sin(a), 0.02, 'pink', k === sel ? 0.75 : 0.28, k === sel ? 3 : 2, false);
      }
    }
    for (let i = 0; i < 120; i++) {
      const a = TWO_PI * (i + 0.5) / 120;
      g.point(KS * Math.cos(a), KS * Math.sin(a), 0, 'pink', 0.45, 2.4, false);
    }
    for (let k = 0; k < m; k++) {
      g.point(KS * r * Math.cos(TWO_PI * k / m), KS * r * Math.sin(TWO_PI * k / m), 0.03, 'white', 0.95, 5.5, true);
      g.point(KS * Math.cos(TWO_PI * k / m), KS * Math.sin(TWO_PI * k / m), 0.03, 'pink', 0.9, 4, false);
    }
    // The zero at the origin has m equally near critical points, all at distance r.
    for (let j = 0; j < 16; j++) {
      const a = j * TWO_PI / 16, b = (j + 1) * TWO_PI / 16;
      g.line(0.049 * Math.cos(a), 0.049 * Math.sin(a), 0.03, 0.049 * Math.cos(b), 0.049 * Math.sin(b), 0.03, 'white', 0.98);
    }
    g.point(0, 0, 0.03, 'floss', 0.9, 5, false);
    return {
      formula: 'r = n^(-1/(n-1)) = ' + r.toFixed(4),
      detail: 'outer zero to critical point: ' + (1 - r).toFixed(4),
      value: 'max ' + worst.toFixed(3),
      metrics: { n, radius: r, gap: 1 - r, maxNearest: worst, residual: res, zeros: n, critical: m, inspected: sel }
    };
  };
}, { yaw: [-16, 9], pitch: [12, 6], axis: [4, 6, 8, 11] })); }

// 24 On the Critical Line: share k/400 on a fixed 400-division scale; 2/3 and 269/400 are fixed marks, no zeros are sampled.
{ P.registerPlate(makeStudy('zeta_6725', function init(g) {
  const N = 400, Y0 = -0.95, YL = 1.9, TX = 0.55;
  const yAt = (i) => Y0 + YL * i / N;
  const signed = (d) => (d > 0 ? '+' : '') + (Number.isInteger(d) ? d : d.toFixed(2));
  let yk = Y0;
  const fill = (s, t, p) => { p.x = 0.5 + 0.1 * t; p.y = Y0 + s * (yk - Y0); p.z = 0; };
  const rest = (s, t, p) => { p.x = 0.5 + 0.1 * t; p.y = yk + s * (Y0 + YL - yk); p.z = 0; };
  const strip = (s, t, p) => { p.x = -0.9 + 0.7 * s; p.y = Y0 + YL * t; p.z = 0; };
  const fil = (s, t, p) => { p.x = -0.556 + 0.012 * s; p.y = Y0 + YL * t; p.z = 0.012; };
  return function update(x, u, act) {
    const k = x | 0, share = k / N;
    yk = yAt(k);
    g.mesh(4, 16, 'glass', 'ice', 0.14, strip, false, false);
    g.mesh(2, 24, 'sail', 'white', act === 1 ? 0.6 : 0.35, fil, false, false);
    if (k > 0) g.mesh(8, 2, 'sail', 'sky', 0.5, fill, false, false);
    if (k < N) g.mesh(8, 2, 'sail', 'ice', 0.12, rest, false, false);
    g.line(-0.55, Y0 - 0.03, 0, -0.55, Y0 + YL + 0.03, 0, 'white', act === 1 ? 0.95 : 0.65);
    g.line(-0.9, Y0, 0, -0.9, Y0 + YL, 0, 'ice', 0.25);
    g.line(-0.2, Y0, 0, -0.2, Y0 + YL, 0, 'ice', 0.25);
    for (let j = 0; j <= 1; j++) {
      const y = Y0 + j * YL;
      g.line(-0.9, y, 0, -0.2, y, 0, 'ice', 0.55);
      g.line(-0.55, y, 0, -0.55, y + (1 - 2 * j) * 0.055, 0, 'white', 0.87);
    }
    for (let i = 0; i < N; i++) {
      const len = i % 50 === 0 ? 0.3 : i % 10 === 0 ? 0.2 : 0.1, lit = i < k;
      g.line(TX, yAt(i + 0.5), 0, TX + len, yAt(i + 0.5), 0, 'sky', lit ? 0.55 : 0.1);
    }
    // Open out divisions 265..271 in thirds: 800/3 and 807/3 are seven steps apart.
    const y23 = yAt(N * 2 / 3), yRep = yAt(269), base = yAt(268) - 0.36;
    g.line(0.06, base, 0, 0.06, base + 0.72, 0, 'ice', 0.55);
    for (let j = 0; j <= 18; j++) {
      const y = base + j * 0.04, mark = j === 5 || j === 12;
      g.line(j % 3 === 0 ? -0.03 : 0.025, y, 0, mark ? 0.22 : 0.06, y, 0,
        j === 5 ? 'foam' : j === 12 ? 'pink' : 'ice', mark ? 0.95 : 0.48);
    }
    g.line(0.22, base + 0.2, 0, 0.5, y23, 0, 'foam', 0.8);
    g.line(0.22, base + 0.48, 0, 0.5, yRep, 0, 'pink', 0.85);
    g.line(0.5, y23, 0, 0.95, y23, 0, 'foam', act === 2 ? 0.95 : 0.58);
    g.line(0.5, yRep, 0, 0.95, yRep, 0, 'pink', act === 3 ? 0.95 : 0.68);
    g.line(0.42, yk, 0, TX + 0.32, yk, 0, 'white', 0.9);
    if (k >= 265 && k <= 271) {
      const y = base + (k - 265) * 0.12;
      g.line(-0.12, y, 0, 0.06, y, 0, 'sky', 1);
      g.line(-0.025, y + 0.042, 0, 0.06, y, 0, 'sky', 1);
      g.line(-0.025, y - 0.042, 0, 0.06, y, 0, 'sky', 1);
    }
    for (let i = 0; i < N; i++) {
      const lit = i < k, last = i === 268;
      g.point(TX, yAt(i + 1), 0, last ? 'pink' : lit ? 'sky' : 'ice', lit ? 0.85 : 0.2, last ? 4 : lit ? 3.2 : 2, i === k - 1);
    }
    return {
      formula: k + '/400 = ' + (100 * share).toFixed(2) + '%',
      detail: 'Divisions: vs 269 ' + signed(k - 269) + ', vs 2/3 ' + signed(k - N * 2 / 3),
      value: (100 * share).toFixed(2) + '%',
      metrics: { k, share, reported: 269 / N, twoThirds: 2 / 3, dReported: k - 269, dTwoThirds: k - N * 2 / 3, lit: k }
    };
  };
}, { yaw: [-11, 7], pitch: [9, 5], axis: [0, 133, 267, 400] })); }

// 25 Hadamard Signs: Sylvester H16 with entries (-1)^popcount(i AND j); row 0 against row r and its running sum.
{ P.registerPlate(makeStudy('hadamard_12', function init(g) {
  const H = new Int8Array(256), pc = (v) => { let c = 0; while (v) { c += v & 1; v >>= 1; } return c; };
  for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) H[i * 16 + j] = (pc(i & j) & 1) ? -1 : 1;
  const run = new Int16Array(17), AM = 0.07, BASE = -2.02, STEP = 0.057;
  let rr = 5, lift = 0.1, tilt = 0.1;
  const gx = (j) => ((j + 0.5) / 16 - 0.5) * 2, gy = (i) => (0.5 - (i + 0.5) / 16) * 2;
  const rowz = (i) => (i === 0 || i === rr ? lift : 0);
  const sheet = (s, t, p) => {
    let j = Math.floor(s * 16), i = Math.floor(t * 16);
    if (j > 15) j = 15;
    if (i > 15) i = 15;
    p.x = (s - 0.5) * 2; p.y = (0.5 - t) * 2;
    p.z = AM * H[i * 16 + j] * Math.sin(Math.PI * (s * 16 - j)) * Math.sin(Math.PI * (t * 16 - i)) + tilt * p.y + rowz(i);
  };
  return function update(x, u, act) {
    const r = x | 0;
    rr = r; lift = act >= 2 ? 0.32 : 0.1; tilt = act === 1 ? 0.25 : 0.08;
    let s = 0, plus = 0, peak = 0;
    for (let j = 0; j < 16; j++) {
      const pr = H[j] * H[r * 16 + j];
      s += pr; run[j + 1] = s; if (pr > 0) plus++;
      if (Math.abs(s) > peak) peak = Math.abs(s);
    }
    g.mesh(96, 96, 'glass', 'mint', 0.35, sheet, false, false);
    g.line(-1, BASE, 0.3, 1, BASE, 0.3, 'ice', 0.52);
    // Row zero against itself rises sixteen times. Every other row leaves
    // that reference on its first negative product and ends back at zero.
    if (r !== 0) for (let j = 0; j < 16; j++) {
      g.line(j / 8 - 1, BASE + j * STEP, 0.3, (j + 0.58) / 8 - 1, BASE + (j + 0.58) * STEP, 0.3, 'ice', 0.57);
    }
    g.line(0.935, BASE + 16 * STEP, 0.3, 1.065, BASE + 16 * STEP, 0.3, 'white', 0.85);
    for (let j = 0; j < 16; j++) {
      const pr = H[j] * H[r * 16 + j], col = pr > 0 ? 'mint' : 'pink';
      const x0 = j / 8 - 1, x1 = (j + 1) / 8 - 1, y0 = BASE + run[j] * STEP, y1 = BASE + run[j + 1] * STEP;
      const seat = tilt * gy(r) + lift, tip = seat + AM * pr;
      if (r > 0) g.line(x0, gy(0), AM + tilt * gy(0) + lift, x1, gy(0), AM + tilt * gy(0) + lift, 'white', 0.7);
      g.line(x0, gy(r), seat, gx(j), gy(r), tip, col, 0.85);
      g.line(gx(j), gy(r), tip, x1, gy(r), seat, col, 0.85);
      // Each signed fold drives one step. The first starts at zero, before column zero.
      g.line(gx(j), gy(r), tip, gx(j), (y0 + y1) / 2, 0.3, col, act === 3 ? 0.38 : 0.16);
      g.line(x0, y0, 0.3, x1, y1, 0.3, col, 1);
    }
    g.line(-1, BASE - 0.04, 0.3, -1, BASE + 0.04, 0.3, 'white', 0.75);
    g.line(1, BASE + s * STEP - 0.04, 0.3, 1, BASE + s * STEP + 0.04, 0.3, 'white', 1);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) {
      const h = H[i * 16 + j], on = i === r, z0 = i === 0;
      g.point(gx(j), gy(i), AM * h + tilt * gy(i) + rowz(i), h > 0 ? 'mint' : 'ice', on ? 0.9 : z0 ? 0.75 : 0.42, on ? 4 : z0 ? 3.2 : 2.4, on);
    }
    return {
      formula: '<row 0, row ' + r + '> = ' + s,
      detail: r === 0 ? 'row with itself: 16 of 16 agree' : plus + ' agree, ' + (16 - plus) + ' differ; dashed: self = 16',
      value: 'sum ' + s,
      metrics: { r, dot: s, agree: plus, differ: 16 - plus, peakRunning: peak, orthogonal: r > 0 && s === 0 ? 1 : 0 }
    };
  };
}, { yaw: [-13, 11], pitch: [12, 17], axis: [0, 5, 10, 15] })); }

// 26 Third Intersection: real chord law on y^2 = x^3 - x + 1 through P=(0,1); P+Q is the mirror of the third point R.
{ P.registerPlate(makeStudy('elliptic_rank31', function init(g) {
  const XB = 2.45, KS = 0.4, CX = 0.6, NB = 128;
  const f = (x) => x * x * x - x + 1;
  let x0 = -1.3;
  for (let i = 0; i < 40; i++) x0 -= f(x0) / (3 * x0 * x0 - 1);
  const BX = new Float64Array(NB), BY = new Float64Array(NB);
  for (let i = 0; i < NB; i++) {
    const w = (i + 0.5) / NB;
    BX[i] = x0 + (XB - x0) * w * w; BY[i] = Math.sqrt(Math.max(0, f(BX[i])));
  }
  const X = (x) => (x - CX) * KS, Y = (y) => y * KS;
  // Reported witness counts for ICARM 273 and 302, separate from the chord model.
  const reportedCounts = [30, 31];
  const lip = (s, t, p) => {
    const uu = 2 * s - 1, xx = x0 + (XB - x0) * uu * uu;
    let yy = Math.sqrt(Math.max(0, f(xx)));
    if (uu < 0) yy = -yy;
    const b = Math.PI * 2 * t, rr = 0.02;
    p.x = X(xx); p.y = Y(yy) + rr * Math.cos(b); p.z = rr * Math.sin(b);
  };
  return function update(x, u, act) {
    const m = x, sq = Math.sqrt(m * m * m * m + 4 + 8 * m);
    const qx = (m * m + sq) / 2, rx = (m * m - sq) / 2, qy = m * qx + 1, ry = m * rx + 1;
    const resQ = Math.abs(qy * qy - f(qx)), resR = Math.abs(ry * ry - f(rx));
    const lam = (qy - 1) / qx, x3 = lam * lam - qx, y3 = lam * (0 - x3) - 1;
    const err = Math.hypot(x3 - rx, y3 + ry);
    g.mesh(192, 12, 'tube', 'floss', 0.4, lip, false, true);
    for (let row = 0; row < reportedCounts.length; row++) {
      const count = reportedCounts[row], px = -1.36 + 0.26 * row;
      for (let j = 0; j < count; j++) {
        const y = -1.17 + 0.069 * j + 0.045 * Math.floor(j / 5);
        const extra = j >= reportedCounts[0], col = extra ? 'pink' : row ? 'floss' : 'ice';
        if (j % 5 === 0 && j + 1 < count) g.line(px, y, 0, px, y + 0.069 * Math.min(4, count - 1 - j), 0, col, 0.5);
        g.line(px - 0.075, y, 0, px + 0.075, y, 0, col, extra ? 1 : 0.78);
      }
    }
    g.line(X(x0 - 0.1), 0, 0, X(XB), 0, 0, 'ice', 0.15);
    g.line(X(0), Y(-3.8), 0, X(0), Y(3.8), 0, 'ice', 0.15);
    const left = X(rx), right = X(qx), h = Y(ry), tick = 0.05 / Math.hypot(1, m);
    g.line(X(x0), Y(m * x0 + 1), 0.02, left, h, 0.02, 'white', 0.28);
    g.line(left, h, 0.02, right, Y(qy), 0.02, 'white', act === 1 ? 0.95 : 0.78);
    g.line(right, Y(qy), 0.02, X(XB), Y(m * XB + 1), 0.02, 'white', 0.28);
    for (let i = 0; i < 3; i++) {
      const px = i === 0 ? left : i === 1 ? X(0) : right, py = i === 0 ? h : i === 1 ? Y(1) : Y(qy);
      g.line(px - m * tick, py + tick, 0.02, px + m * tick, py - tick, 0.02, 'white', 0.95);
    }
    // A reflection can go upward too. Shorten the arrow as its two contacts coalesce.
    const head = Math.sign(h) * Math.min(0.06, Math.abs(h) * 0.75);
    g.line(left, h, 0.02, left, 0, 0.02, 'floss', 0.85);
    g.line(left, 0, 0.02, left, -h, 0.02, 'pink', 0.95);
    g.line(left - 0.065, 0, 0.02, left + 0.065, 0, 0.02, 'white', 0.8);
    for (let side = -1; side <= 1; side += 2) {
      g.line(left, -h, 0.02, left + side * head * 0.6, -h + head, 0.02, 'pink', 1);
    }
    g.point(X(0), Y(1), 0.02, 'white', 0.95, 6, true);
    g.point(X(qx), Y(qy), 0.02, 'floss', act === 2 ? 1 : 0.9, 6, true);
    g.point(X(rx), Y(ry), 0.02, 'floss', act === 2 ? 1 : 0.9, 6, true);
    g.point(X(rx), Y(-ry), 0.02, 'pink', act === 3 ? 1 : 0.85, 6, true);
    for (let i = 0; i < NB; i++) g.point(X(BX[i]), Y(BY[i]), 0, 'floss', 0.45, 2, false);
    for (let i = 0; i < NB; i++) g.point(X(BX[i]), Y(-BY[i]), 0, 'floss', 0.45, 2, false);
    return {
      formula: 'Chord model: P+Q = (' + x3.toFixed(3) + ', ' + y3.toFixed(3) + ')',
      detail: '273 r≥30 Reg≈1.07e37 | 302 r≥31 Reg≈5.52e39',
      value: '-R y ' + y3.toFixed(3),
      metrics: { m, qx, qy, rx, ry, residualQ: resQ, residualR: resR, sumX: x3, sumY: y3, addErr: err }
    };
  };
}, { yaw: [-11, 12], pitch: [7, 12], axis: [0, 0.33, 0.67, 1] })); }

// 27 Six Tangent Directions: three 2x2 rotation blocks on R^6; |J^2 + I| vanishes at the quarter turn.
{ P.registerPlate(makeStudy('sphere6_complex', function init(g) {
  const KS = 0.68, RV = 0.8, DEG = Math.PI / 180, HP = Math.PI / 2;
  // Each block gets its own local orthonormal frame in the exploded drawing.
  // The two fibre planes toe inward; the base lift tilts away from the fork.
  const AX = [0.96, 0, 0.28, 0.96, 0, -0.28, 1, 0, 0];
  const BX = [0, 1, 0, 0, 1, 0, 0, 0.96, -0.28];
  const C = new Float64Array(9), J = new Float64Array(36), J2 = new Float64Array(36);
  const vv = new Float64Array([1, 0, 1, 0, 1, 0]), jv = new Float64Array(6), j2v = new Float64Array(6);
  let pk = 0, va = 0;
  const at = (k, a, rad, i) => C[k * 3 + i] + KS * rad * (Math.cos(a) * AX[k * 3 + i] + Math.sin(a) * BX[k * 3 + i]);
  const vane = (s, t, p) => {
    const a = va + (t - 0.5) * 0.87;
    p.x = at(pk, a, s * RV, 0); p.y = at(pk, a, s * RV, 1); p.z = at(pk, a, s * RV, 2);
  };
  return function update(x, u, act) {
    const th = x * DEG, c = Math.cos(th), s = Math.sin(th), e = act === 1 ? 0.73 : 0.65;
    J.fill(0);
    for (let k = 0; k < 3; k++) {
      J[2 * k * 6 + 2 * k] = c; J[2 * k * 6 + 2 * k + 1] = -s;
      J[(2 * k + 1) * 6 + 2 * k] = s; J[(2 * k + 1) * 6 + 2 * k + 1] = c;
    }
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
      let a = 0;
      for (let q = 0; q < 6; q++) a += J[i * 6 + q] * J[q * 6 + j];
      J2[i * 6 + j] = a;
    }
    let fro = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const d = J2[i * 6 + j] + (i === j ? 1 : 0); fro += d * d; }
    fro = Math.sqrt(fro);
    let dv1 = 0, dv2 = 0, nj = 0;
    for (let i = 0; i < 6; i++) {
      let a = 0, b = 0;
      for (let j = 0; j < 6; j++) { a += J[i * 6 + j] * vv[j]; b += J2[i * 6 + j] * vv[j]; }
      jv[i] = a; j2v[i] = b; dv1 += a * vv[i] / 3; dv2 += b * vv[i] / 3; nj += a * a / 3;
    }
    C[0] = -e; C[1] = -0.47;
    C[3] = e; C[4] = -0.47;
    C[7] = 0.68;
    for (let k = 0; k < 3; k++) {
      pk = k;
      for (let w = 0; w < 2; w++) {
        va = th + w * HP;
        g.mesh(10, 8, 'sail', w ? 'ice' : 'sky', 0.4, vane, false, false);
        let px = at(k, va - 0.435, RV, 0), py = at(k, va - 0.435, RV, 1), pz = at(k, va - 0.435, RV, 2);
        for (let j = 1; j <= 8; j++) {
          const a = va + (j / 8 - 0.5) * 0.87;
          const xx = at(k, a, RV, 0), yy = at(k, a, RV, 1), zz = at(k, a, RV, 2);
          g.line(px, py, pz, xx, yy, zz, w ? 'ice' : 'sky', 0.64);
          px = xx; py = yy; pz = zz;
        }
      }
    }
    for (let k = 0; k < 3; k++) {
      // At a regular point the fibre tangent is complex two-dimensional. Fork its
      // two planes from one seat; the remaining complex direction projects to the base.
      if (k === 0) g.line(0, 0, 0, 0, -0.16, -0.12, 'sky', 0.52);
      if (k < 2) g.line(0, -0.16, -0.12, C[k * 3], C[k * 3 + 1], C[k * 3 + 2], 'sky', 0.46);
      else g.line(0, 0, 0, C[6], C[7], C[8], 'white', 0.38);
      for (let w = 0; w < 2; w++) {
        const a0 = w * HP;
        g.line(at(k, a0, 0, 0), at(k, a0, 0, 1), at(k, a0, 0, 2), at(k, a0, RV, 0), at(k, a0, RV, 1), at(k, a0, RV, 2), 'white', 0.25);
        const a1 = th + w * HP;
        g.line(at(k, a1, 0, 0), at(k, a1, 0, 1), at(k, a1, 0, 2), at(k, a1, RV, 0), at(k, a1, RV, 1), at(k, a1, RV, 2), w ? 'ice' : 'white', 0.9);
        for (let i = 0; i < 24; i++) {
          const b0 = th * (w + i / 24), b1 = th * (w + (i + 1) / 24);
          g.line(at(k, b0, 0.45, 0), at(k, b0, 0.45, 1), at(k, b0, 0.45, 2), at(k, b1, 0.45, 0), at(k, b1, 0.45, 1), at(k, b1, 0.45, 2), w ? 'ice' : 'sky', 0.46);
        }
      }
      // Each block: the chord from -e to J²e is the residual (J² + I)e.
      const b = 3 * k, tx = C[b] - KS * RV * AX[b], ty = C[b + 1] - KS * RV * AX[b + 1], tz = C[b + 2] - KS * RV * AX[b + 2];
      const xx = at(k, 2 * th, RV, 0), yy = at(k, 2 * th, RV, 1), zz = at(k, 2 * th, RV, 2);
      g.line(C[b], C[b + 1], C[b + 2], tx, ty, tz, 'ice', 0.34);
      g.line(C[b], C[b + 1], C[b + 2], xx, yy, zz, 'ice', 0.47);
      g.line(tx, ty, tz, xx, yy, zz, 'pink', 1.16);
      // The crossbar sits at -e. Its stem stays outside the fan even when the chord vanishes.
      g.line(tx - 0.075 * BX[b], ty - 0.075 * BX[b + 1], tz - 0.075 * BX[b + 2],
        tx + 0.075 * BX[b], ty + 0.075 * BX[b + 1], tz + 0.075 * BX[b + 2], 'white', 1);
      g.line(tx, ty, tz, tx - 0.09 * AX[b], ty - 0.09 * AX[b + 1], tz - 0.09 * AX[b + 2], 'white', 1);
    }
    g.point(0, 0, 0, 'white', 0.9, 5, false);
    for (let k = 0; k < 3; k++) for (let w = 0; w < 2; w++) {
      const a = th + w * HP;
      for (let j = 0; j < 32; j++) {
        const rad = RV * (j + 1) / 32;
        g.point(at(k, a, rad, 0), at(k, a, rad, 1), at(k, a, rad, 2), w ? 'ice' : 'white', 0.6, j >= 29 ? 4.4 : 2.4, j >= 29);
      }
      g.point(at(k, w * HP, RV, 0), at(k, w * HP, RV, 1), at(k, w * HP, RV, 2), 'foam', 0.5, 4, false);
    }
    return {
      formula: '|J^2 + I|_F = ' + fro.toFixed(3),
      detail: '<v,Jv> = ' + dv1.toFixed(3) + ', <v,J^2 v> = ' + dv2.toFixed(3),
      value: x.toFixed(1) + ' deg',
      metrics: { theta: x, cosTheta: c, jvNorm: Math.sqrt(nj), innerJv: dv1, innerJ2v: dv2, frobJ2PlusI: fro, quarterTurn: fro < 1e-9 ? 1 : 0 }
    };
  };
}, { yaw: [-14, 12], pitch: [9, 14], axis: [0, 60, 120, 180] })); }

// 28 Wide Prime Canyons: fins for 100..140, composites sunk by least prime factor, calipers on the surrounding prime pair.
{ P.registerPlate(makeStudy('erdos_rankin4', function init(g) {
  const N = 41, SC = 0.95 / 20, BY = -0.5;
  const prime = new Uint8Array(N), lpf = new Int8Array(N), hgt = new Float64Array(N), PR = [];
  for (let i = 0; i < N; i++) {
    const n = 100 + i;
    let lp = 0;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) { lp = d; break; }
    prime[i] = lp === 0 ? 1 : 0; lpf[i] = lp;
    hgt[i] = lp === 0 ? 1.1 : 1.1 - (0.2 + 0.7 * Math.log(lp) / Math.log(11));
    if (lp === 0) PR.push(i);
  }
  const X = (i) => (i - 20) * SC;
  const top = (s) => {
    const idx = s * (N - 1);
    let a = Math.round(idx);
    if (a < 0) a = 0;
    if (a > N - 1) a = N - 1;
    const d = idx - a, ad = Math.abs(d);
    let nb = a + (d < 0 ? -1 : 1);
    if (nb < 0) nb = 0;
    if (nb > N - 1) nb = N - 1;
    const q = Math.min(1, Math.max(0, (ad - 0.3) / 0.2)), w = q * q * (3 - 2 * q) * 0.5;
    return hgt[a] * (1 - w) + hgt[nb] * w;
  };
  const fin = (s, t, p) => { p.x = X(s * (N - 1)); p.y = BY + t * top(s); p.z = 0.1 * t; };
  return function update(x, u, act) {
    const xi = x - 100;
    let pI = 0, qI = N - 1;
    for (let i = 0; i < PR.length; i++) { if (PR[i] <= xi) pI = PR[i]; }
    for (let i = PR.length - 1; i >= 0; i--) { if (PR[i] > xi) qI = PR[i]; }
    let mxl = 0;
    for (let i = pI + 1; i < qI; i++) if (lpf[i] > mxl) mxl = lpf[i];
    g.mesh(480, 3, 'sail', 'mint', 0.4, fin, false, false);
    g.line(X(0) - 0.05, BY, 0, X(N - 1) + 0.05, BY, 0, 'mint', 0.3);
    for (let i = 0; i < N; i++) {
      const inside = i > pI && i < qI, y = BY + hgt[i];
      g.line(X(i) - SC * 0.4, y, 0.1, X(i) + SC * 0.4, y, 0.1, prime[i] ? 'white' : 'mint', prime[i] ? 0.7 : 0.5);
      if (!prime[i]) {
        const tickBase = y + 0.064, groups = Math.floor((lpf[i] - 1) / 5);
        const tk = tickBase + 0.034 * lpf[i] + 0.026 * groups;
        g.line(X(i), y, 0.1, X(i), tk, 0.1, 'floss', inside ? (act >= 2 ? 0.9 : 0.6) : 0.15);
        if (inside) {
          // One cut per unit of the least prime factor, including eleven at 121.
          for (let j = 1; j <= lpf[i]; j++) {
            const h = tickBase + 0.034 * j + 0.026 * Math.floor((j - 1) / 5);
            g.line(X(i) - SC * 0.27, h, 0.1, X(i) + SC * 0.27, h, 0.1, 'floss', 0.78);
          }
        }
      }
    }
    const yp = BY + hgt[pI] + 0.1, yq = BY + hgt[qI] + 0.1;
    g.line(X(pI), yp, 0.1, X(qI), yq, 0.1, 'pink', 0.95);
    for (let i = pI; i < qI; i++) {
      const selected = i === xi;
      g.line(X(i), yp, 0.1, X(i), yp + (selected ? 0.065 : 0.022), 0.1, selected ? 'white' : 'pink', selected ? 1 : 0.48);
    }
    g.line(X(pI), BY + hgt[pI], 0.1, X(pI), yp, 0.1, 'pink', 0.9);
    g.line(X(qI), BY + hgt[qI], 0.1, X(qI), yq, 0.1, 'pink', 0.9);
    for (let i = 0; i < N; i++) {
      const bound = i === pI || i === qI, inside = i > pI && i < qI;
      for (let j = 0; j < 5; j++) {
        g.point(X(i), BY + hgt[i] * j / 4, 0.1 * j / 4, bound ? 'pink' : prime[i] ? 'white' : 'mint',
          bound ? 0.95 : inside ? 0.7 : 0.4, bound ? 4 : inside ? 3 : 2.2, bound || (inside && j === 4));
      }
    }
    const gap = qI - pI;
    return {
      formula: 'p = ' + (100 + pI) + ' <= x = ' + x + ' < q = ' + (100 + qI),
      detail: 'gap ' + gap + ', ' + (gap - 1) + ' composites, lpf up to ' + mxl,
      value: 'gap ' + gap,
      metrics: { x, p: 100 + pI, q: 100 + qI, gap, composites: gap - 1, maxLpf: mxl, primesInRange: PR.length }
    };
  };
}, { yaw: [-11, 8], pitch: [9, 14], axis: [101, 113, 127, 138] })); }

// 29 Last Open Bond: seeded thresholds on a 17x17 patch; centre cluster, its largest bridge and the branch it cuts off.
{ P.registerPlate(makeStudy('dying_percolation', function init(g) {
  const W = 17, NS = 289, NB = 544, CEN = 8 * 17 + 8;
  const thr = new Float64Array(NB), ea = new Int16Array(NB), eb = new Int16Array(NB);
  const adjB = new Int16Array(NS * 4), adjN = new Int16Array(NS * 4), deg = new Uint8Array(NS);
  let sd = 20260828;
  const rnd = () => {
    sd = (sd + 0x6D2B79F5) >>> 0;
    let t = sd;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const link = (b, a, c) => {
    ea[b] = a; eb[b] = c;
    adjB[a * 4 + deg[a]] = b; adjN[a * 4 + deg[a]] = c; deg[a]++;
    adjB[c * 4 + deg[c]] = b; adjN[c * 4 + deg[c]] = a; deg[c]++;
    thr[b] = rnd();
  };
  for (let y = 0; y < W; y++) for (let x = 0; x < W - 1; x++) link(y * 16 + x, y * W + x, y * W + x + 1);
  for (let y = 0; y < W - 1; y++) for (let x = 0; x < W; x++) link(272 + y * W + x, y * W + x, (y + 1) * W + x);
  const disc = new Int16Array(NS), low = new Int16Array(NS), parB = new Int16Array(NS), sz = new Int16Array(NS);
  const it = new Uint8Array(NS), stack = new Int16Array(NS), cls = new Int8Array(NS), val = new Float64Array(NS);
  const X = (x) => (x - 8) / 8 * 0.95, Y = (y) => (8 - y) / 8 * 0.95;
  const skin = (s, t, p) => {
    const gx = s * 16, gy = t * 16;
    let x0 = Math.floor(gx), y0 = Math.floor(gy);
    if (x0 > 15) x0 = 15;
    if (y0 > 15) y0 = 15;
    const fx = gx - x0, fy = gy - y0, i = y0 * W + x0;
    p.x = X(gx); p.y = Y(gy);
    p.z = (val[i] * (1 - fx) + val[i + 1] * fx) * (1 - fy) + (val[i + W] * (1 - fx) + val[i + W + 1] * fx) * fy;
    // Let the skin fall away from the retained branch instead of covering every closed site.
    p.alpha = ((cls[i] === 1 ? 1 - fx : 0) + (cls[i + 1] === 1 ? fx : 0)) * (1 - fy)
      + ((cls[i + W] === 1 ? 1 - fx : 0) + (cls[i + W + 1] === 1 ? fx : 0)) * fy;
  };
  return function update(x, u, act) {
    const p = x;
    disc.fill(-1);
    let tt = 0, sp = 0, best = 0, bestV = -1, bestB = -1;
    stack[sp++] = CEN; disc[CEN] = low[CEN] = tt++; parB[CEN] = -1; sz[CEN] = 1; it[CEN] = 0;
    while (sp > 0) {
      const v = stack[sp - 1];
      if (it[v] < deg[v]) {
        const k = it[v]++, b = adjB[v * 4 + k];
        if (!(thr[b] < p) || b === parB[v]) continue;
        const w = adjN[v * 4 + k];
        if (disc[w] < 0) { disc[w] = low[w] = tt++; parB[w] = b; sz[w] = 1; it[w] = 0; stack[sp++] = w; }
        else if (disc[w] < low[v]) low[v] = disc[w];
      } else {
        sp--;
        if (sp > 0) {
          const q = stack[sp - 1];
          sz[q] += sz[v];
          if (low[v] < low[q]) low[q] = low[v];
          if (low[v] > disc[q] && sz[v] > best) { best = sz[v]; bestV = v; bestB = parB[v]; }
        }
      }
    }
    const showCut = act >= 2 && best > 0;
    let detached = 0;
    for (let s = 0; s < NS; s++) {
      let c = 0;
      if (disc[s] >= 0) {
        c = 1;
        if (showCut && disc[s] >= disc[bestV] && disc[s] < disc[bestV] + sz[bestV]) { c = 2; detached++; }
      }
      cls[s] = c;
      const r = Math.hypot(s % W - 8, Math.floor(s / W) - 8);
      val[s] = c === 1 ? 0.06 + 0.3 * Math.max(0, 1 - r / 11) : c === 2 ? -0.08 : 0;
    }
    let open = 0;
    const skeleton = 0.16 + 0.44 * Math.max(0, 1 - tt / 80);
    g.mesh(48, 48, 'sail', 'pink', 0.4, skin, false, false);
    for (let b = 0; b < NB; b++) {
      if (!(thr[b] < p)) continue;
      open++;
      const a = ea[b], c = eb[b], xa = X(a % W), ya = Y(Math.floor(a / W)), za = val[a] + 0.02;
      const xc = X(c % W), yc = Y(Math.floor(c / W)), zc = val[c] + 0.02;
      if (showCut && b === bestB) {
        const mx = (xa + xc) / 2, my = (ya + yc) / 2, mz = (za + zc) / 2, d = 0.04;
        g.line(mx - d, my - d, mz, mx + d, my + d, mz, 'white', 1);
        g.line(mx - d, my + d, mz, mx + d, my - d, mz, 'white', 1);
        continue;
      }
      const col = cls[a] === 1 ? 'pink' : cls[a] === 2 ? 'ice' : 'foam';
      g.line(xa, ya, za, xc, yc, zc, col, cls[a] === 1 ? 0.85 : cls[a] === 2 ? 0.67 : skeleton);
    }
    // The origin is the only ring; the missing bridge keeps its diagonal cut.
    const centreZ = val[CEN] + 0.02;
    for (let j = 0; j < 16; j++) {
      const a = j * Math.PI / 8, b = (j + 1) * Math.PI / 8;
      g.line(0.046 * Math.cos(a), 0.046 * Math.sin(a), centreZ, 0.046 * Math.cos(b), 0.046 * Math.sin(b), centreZ, 'white', 1);
    }
    for (let s = 0; s < NS; s++) {
      const c = cls[s], px = X(s % W), py = Y(Math.floor(s / W)), z = val[s] + 0.02;
      if (c === 2) g.line(px - 0.024, py - 0.024, z, px + 0.024, py + 0.024, z, 'ice', 0.82);
      g.point(px, py, z, s === CEN ? 'white' : c === 1 ? 'pink' : c === 2 ? 'ice' : 'foam',
        c === 1 ? 0.8 : c === 2 ? 0.55 : 0.18, s === CEN ? 5 : c === 1 ? 3 : c === 2 ? 3.2 : 2, c === 2);
    }
    return {
      formula: 'cluster ' + tt + ' sites, cut loses ' + best,
      detail: 'open ' + open + '/544 bonds at p = ' + p.toFixed(3),
      value: (tt - best) + ' left',
      metrics: { p, openBonds: open, cluster: tt, bridgeLoss: best, reachAfterCut: tt - best, detached, openFraction: open / NB }
    };
  };
}, { yaw: [-13, 7], pitch: [10, 6], axis: [0, 0.33, 0.67, 1] })); }

// 30 Short Prime Clusters: window [x, x+6] over the 168 primes below 1000, drawn on a folded ruler with a magnified strip.
{ P.registerPlate(makeStudy('openai_prime_gaps', function init(g) {
  const LIM = 1000, sieve = new Uint8Array(LIM + 1), PL = [];
  for (let i = 2; i <= LIM; i++) {
    if (sieve[i]) continue;
    PL.push(i);
    for (let j = i * i; j <= LIM; j += i) sieve[j] = 1;
  }
  const fx = (n) => {
    const t = n / 100;
    let r = Math.floor(t);
    if (r > 9) r = 9;
    const f = t - r;
    return (((r & 1) ? 1 - f : f) - 0.5) * 1.8;
  };
  const fy = (n) => 0.56 - Math.min(9, Math.floor(n / 100)) * 0.105;
  // Corollary 1.2: stationary offsets, not observed primes or an x-dependent window.
  const H = [0, 2, 6, 12, 20, 26, 30, 32, 36, 42, 48, 50, 56, 60, 68, 72, 78, 86, 90, 92,
    98, 102, 110, 116, 120, 126, 132, 138, 140, 146, 152, 156, 158, 162, 168, 170, 176, 180, 182, 186];
  const diameter = H[H.length - 1] - H[0];
  const residueNotes = [], omitted = [], seen = new Uint8Array(H.length);
  for (let i = 0; PL[i] <= H.length; i++) {
    const p = PL[i];
    seen.fill(0, 0, p);
    for (let j = 0; j < H.length; j++) seen[H[j] % p] = 1;
    const missing = seen.indexOf(0);
    omitted.push(missing);
    residueNotes.push('H mod ' + p + ' misses ' + missing);
  }
  const ruler = (s, t, p) => { const n = LIM * s; p.x = fx(n); p.y = fy(n) + (t - 0.5) * 0.05; p.z = (t - 0.5) * 0.06; };
  const CY = -0.7, CW = 0.26;
  const cx = (c) => (c - 3) * CW;
  const ws = [];
  return function update(x, u, act) {
    ws.length = 0;
    for (let i = 0; i < PL.length; i++) if (PL[i] >= x && PL[i] <= x + 6) ws.push(PL[i]);
    let mg = 0, ma = 0;
    for (let i = 1; i < ws.length; i++) { const d = ws[i] - ws[i - 1]; if (mg === 0 || d < mg) { mg = d; ma = ws[i - 1]; } }
    g.mesh(200, 2, 'sail', 'ice', 0.3, ruler, false, false);
    // Fold once halfway along [0,186]. The separated ends are 0 and 186;
    // the right-hand hinge is not a member of the tuple.
    g.line(-0.9, 0.95, 0, 0.9, 0.95, 0, 'floss', 0.7);
    g.line(0.9, 0.95, 0, 0.9, 0.8, 0, 'floss', 0.46);
    g.line(0.9, 0.8, 0, -0.9, 0.8, 0, 'floss', 0.7);
    for (let i = 0; i < H.length; i++) {
      const h = H[i], upper = 2 * h < diameter, side = upper ? 1 : -1;
      const px = 3.6 * Math.min(h, diameter - h) / diameter - 0.9, py = upper ? 0.95 : 0.8;
      const end = i === 0 || i === H.length - 1;
      g.line(px, py, 0, px, py + side * (end ? 0.103 : 0.066), 0, end ? 'white' : 'floss', 0.92);
    }
    // Inward ticks are precisely the positions of an omitted class. No
    // outward tooth meets one. The choice of modulus is independent of primality at x.
    const slot = Math.min(omitted.length - 1, Math.floor(u * omitted.length));
    for (let h = omitted[slot]; h <= diameter; h += PL[slot]) {
      const px = 3.6 * Math.min(h, diameter - h) / diameter - 0.9, upper = 2 * h < diameter;
      const py = upper ? 0.95 : 0.8;
      g.line(px, py, 0, px, py + (upper ? -0.037 : 0.037), 0, 'sky', 0.64);
    }
    g.line(-0.9, 0.95, 0, -0.963, 0.95, 0, 'white', 0.8);
    g.line(-0.963, 0.95, 0, -0.963, 0.8, 0, 'white', 0.8);
    g.line(-0.963, 0.8, 0, -0.9, 0.8, 0, 'white', 0.8);
    for (let k = 0; k <= 6; k += 6) {
      const n = x + k;
      g.line(fx(n), fy(n) - 0.08, 0.03, fx(n), fy(n) + 0.08, 0.03, 'white', 0.95);
    }
    for (let i = 0; i < 6; i++) g.line(fx(x + i), fy(x + i) + 0.06, 0.03, fx(x + i + 1), fy(x + i + 1) + 0.06, 0.03, 'ice', 0.6);
    g.line(fx(x), fy(x), 0.03, cx(0) - CW / 2, CY + 0.1, 0, 'floss', 0.35);
    g.line(fx(x + 6), fy(x + 6), 0.03, cx(6) + CW / 2, CY + 0.1, 0, 'floss', 0.35);
    for (let c = 0; c < 7; c++) {
      const l = cx(c) - 0.12, r = cx(c) + 0.12;
      g.line(l, CY - 0.1, 0, r, CY - 0.1, 0, 'ice', 0.68); g.line(l, CY + 0.1, 0, r, CY + 0.1, 0, 'ice', 0.68);
      g.line(l, CY - 0.1, 0, l, CY + 0.1, 0, 'ice', 0.68); g.line(r, CY - 0.1, 0, r, CY + 0.1, 0, 'ice', 0.68);
    }
    for (let i = 0; i < ws.length; i++) {
      const px = cx(ws[i] - x), caught = mg > 0 && (ws[i] === ma || ws[i] === ma + mg);
      const top = CY + (caught ? 0.2 : 0.1), col = caught ? 'pink' : 'ice';
      g.line(px, CY - 0.1, 0.02, px, top, 0.02, col, 0.95);
      g.line(px - 0.065, CY, 0.02, px + 0.065, CY, 0.02, col, 0.9);
      if (i > 0) g.line(cx(ws[i - 1] - x), CY + 0.1, 0, px, CY + 0.1, 0, 'pink', act === 2 ? 0.8 : 0.3);
    }
    if (mg > 0) {
      const c1 = ma - x, c2 = ma + mg - x, yb = CY + 0.2;
      g.line(cx(c1), yb, 0.02, cx(c2), yb, 0.02, 'pink', act === 3 ? 0.95 : 0.75);
      for (let j = c1; j <= c2; j++) g.line(cx(j), yb, 0.02, cx(j), yb + 0.03, 0.02, 'pink', 0.72);
    }
    for (let i = 0; i < PL.length; i++) {
      const inW = PL[i] >= x && PL[i] <= x + 6;
      const px = fx(PL[i]), py = fy(PL[i]), h = inW ? 0.06 : 0.022;
      g.line(px, py - h, 0.03, px, py + h, 0.03, inW ? 'white' : 'ice', inW ? 1 : 0.48);
      g.point(px, py, 0.03, inW ? 'white' : 'ice', inW ? 0.95 : 0.5, inW ? 5 : 2.4, inW);
    }
    for (let i = 0; i < ws.length; i++) g.point(cx(ws[i] - x), CY, 0.02, 'pink', 0.95, 6, false);
    const cnt = ws.length;
    const local = cnt >= 2 ? ma + ',' + (ma + mg) + ': gap ' + mg : cnt === 1 ? 'only ' + ws[0] : 'no primes';
    const note = residueNotes[slot];
    return {
      formula: 'Window [' + x + ',' + (x + 6) + ']: ' + local,
      detail: '40 offsets span 186 | ' + note,
      value: cnt + (cnt === 1 ? ' prime' : ' primes'),
      metrics: { x, count: cnt, minGap: mg, firstPrime: cnt ? ws[0] : 0, windowEnd: x + 6, primesBelow1000: PL.length }
    };
  };
}, { yaw: [-9, 9], pitch: [8, 11], axis: [2, 330, 660, 994] })); }
