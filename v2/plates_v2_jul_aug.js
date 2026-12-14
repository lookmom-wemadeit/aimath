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
  const cen = new Float64Array(12), shf = new Float64Array(12);
  for (let f = 0; f < 4; f++) {
    let l = 0;
    for (let i = 0; i < 3; i++) {
      let c = 0;
      for (let k = 0; k < 3; k++) c += V[F[f * 3 + k] * 3 + i];
      cen[f * 3 + i] = c / 3; l += (c / 3) * (c / 3);
    }
    l = Math.sqrt(l);
    for (let i = 0; i < 3; i++) shf[f * 3 + i] = -0.05 * cen[f * 3 + i] / l;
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
      out[i] = cen[c + i] + (q - cen[c + i]) * k + shf[c + i];
    }
  };
  const collar = (s, t, p) => {
    face(cf, s, 1 - (o0 + t * (o1 - o0)), t1);
    p.x = t1[0]; p.y = t1[1]; p.z = t1[2];
  };
  return function update(x, u, act) {
    const nf = x | 0, sep = act === 1 ? 0.02 : act === 2 ? 0.05 : 0.16;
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
      }
    }
    for (let fi = 0; fi < 4; fi++) for (let e = 0; e < 3; e++) {
      const a = F[fi * 3 + e] * 3, b = F[fi * 3 + (e + 1) % 3] * 3, c = fi * 3;
      const inFace = fi < nf, m = mult[eid[F[fi * 3 + e] * 4 + F[fi * 3 + (e + 1) % 3]]];
      const k = 1 - (inFace ? sep : 0.02);
      for (let j = 0; j < 16; j++) {
        const w = (j + 0.5) / 16;
        const qx = V[a] + (V[b] - V[a]) * w, qy = V[a + 1] + (V[b + 1] - V[a + 1]) * w, qz = V[a + 2] + (V[b + 2] - V[a + 2]) * w;
        g.point(cen[c] + (qx - cen[c]) * k + shf[c], cen[c + 1] + (qy - cen[c + 1]) * k + shf[c + 1],
          cen[c + 2] + (qz - cen[c + 2]) * k + shf[c + 2], inFace ? cols[fi] : 'ice', inFace ? 0.8 : 0.12,
          inFace ? 3.6 : 2, inFace && m === 2);
      }
    }
    return {
      formula: 'edge tally 0/1/2 = ' + m0 + '/' + m1 + '/' + m2,
      detail: nf + ' faces, ' + inc + ' incidences = 3f',
      value: nf + (nf === 1 ? ' face' : ' faces'),
      metrics: { f: nf, m0, m1, m2, incidences: inc, expected: 3 * nf, doubled: m2 },
      ticks: ['1', '2', '3', '4']
    };
  };
})); }

// 18 One Demand, Two Routes: toy two-route flow, cheap cap 1/2 at price 0, wide cap 1 at price 2; width encodes load.
{ P.registerPlate(makeStudy('dinitz_garg_goemans', function init(g) {
  const NS = 96, BOW = 0.55, BZ = 0.14, W0 = 0.04, WK = 0.24, WY = 0.35, WZ = 0.94;
  const tmp = new Float64Array(3);
  let sgn = 1, wid = 0.1;
  const route = (sg, s, out) => {
    const b = Math.sin(Math.PI * s);
    out[0] = -1 + 2 * s; out[1] = sg * BOW * b; out[2] = sg * BZ * b;
  };
  const taper = (s) => 0.3 + 0.7 * Math.sin(Math.PI * s);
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
    sgn = 1; wid = W0 + WK * cheap;
    g.mesh(72, 6, 'glass', 'sky', 0.4, ribbon, false, false);
    sgn = -1; wid = W0 + WK * wide;
    g.mesh(72, 6, 'glass', 'ice', 0.4, ribbon, false, false);
    for (let q = 1; q <= 3; q++) {
      const s = q / 4;
      across(1, s, -(W0 + WK * 0.5) * taper(s) * 0.5, (W0 + WK * 0.5) * taper(s) * 0.5, 'white', 0.6);
      across(-1, s, -(W0 + WK) * taper(s) * 0.5, (W0 + WK) * taper(s) * 0.5, 'white', 0.6);
    }
    if (over > 0) {
      for (let q = 0; q < 12; q++) {
        const s = 0.2 + 0.6 * q / 11, tp = taper(s);
        const wc = (W0 + WK * 0.5) * tp * 0.5, wl = (W0 + WK * cheap) * tp * 0.5;
        across(1, s, wc, wl, 'pink', 0.85); across(1, s, -wc, -wl, 'pink', 0.85);
      }
    }
    if (act === 3) {
      edge(-1, (W0 + WK) * 0.5, 'white', 0.4, 1);
      edge(1, (W0 + WK) * 0.5, 'pink', 0.32, 2);
    }
    for (let i = 0; i < NS; i++) {
      const s = (i + 0.5) / NS, q = ((i * 37) % 11) / 10 - 0.5;
      const throat = Math.abs(s - 0.5) < 0.07 && x >= 0.5 - 1e-9;
      route(1, s, tmp);
      let off = q * (W0 + WK * cheap) * taper(s) * 0.8;
      g.point(tmp[0], tmp[1] + WY * off, tmp[2] + WZ * off, throat && over > 0 ? 'pink' : 'sky',
        0.35 + 0.5 * Math.min(1, cheap / 0.5), throat ? 4.4 : 2.6, throat);
      route(-1, s, tmp);
      off = q * (W0 + WK * wide) * taper(s) * 0.8;
      g.point(tmp[0], tmp[1] + WY * off, tmp[2] + WZ * off, 'ice', 0.3 + 0.5 * wide, 2.6, false);
    }
    g.point(-1, 0, 0, 'white', 0.9, 5);
    g.point(1, 0, 0, 'white', 0.9, 5);
    return {
      formula: 'cost = 2(1-x) = ' + cost.toFixed(3),
      detail: feas ? 'feasible: cheap route at ' + Math.round(200 * cheap) + '% of cap' : 'cheap route over cap by ' + over.toFixed(3),
      value: 'cost ' + cost.toFixed(3),
      metrics: { x, cheapFlow: cheap, wideFlow: wide, cost, feasible: feas ? 1 : 0, overflow: over, unsplitCost: 2, saving: 2 - cost },
      ticks: ['0 wide', '1/2', '1 cheap']
    };
  };
})); }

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
    const a = TWO_PI * s, b = TWO_PI * t, rr = 0.014, R = ring;
    const zc = dome(Math.min(1, R / RW)) + 0.025;
    p.x = (R + rr * Math.cos(b)) * Math.cos(a); p.y = (R + rr * Math.cos(b)) * Math.sin(a); p.z = zc + rr * Math.sin(b);
  };
  return function update(x, u, act) {
    const t = x * Math.PI / 180, r = Math.abs(Math.sin(2 * t)) / 2, sinT = Math.sin(t);
    ring = Math.max(r * KS, 0.03);
    const touch = Math.abs(r - 0.5) < 0.005;
    // 48 radial rings resolve the narrow lip bump of the dome; the rim and orbit tubes get a rounder section.
    g.mesh(48, 96, 'glass', 'floss', 0.3, disk, false, true);
    g.mesh(96, 10, 'tube', 'floss', 0.45, rim, true, true);
    g.mesh(96, 10, 'tube', 'white', act === 1 ? 0.3 : 0.55, orb, true, true);
    const zr = dome(Math.min(1, ring / RW)) + 0.025;
    for (let i = 0; i < 96; i++) {
      const a0 = TWO_PI * i / 96, a1 = TWO_PI * (i + 1) / 96;
      g.line(ring * Math.cos(a0), ring * Math.sin(a0), zr, ring * Math.cos(a1), ring * Math.sin(a1), zr, touch ? 'pink' : 'white', act === 2 || act === 3 ? 0.85 : 0.5);
    }
    g.line(0, 0, dome(0) + 0.02, ring * Math.cos(0.5), ring * Math.sin(0.5), zr, 'white', 0.6);
    const nx = RW + 0.5 * KS;
    g.line(nx, -KS / 2, 0, nx, KS / 2, 0, 'floss', act === 1 ? 1 : 0.6);
    g.line(nx - 0.12, -KS / 2, 0, nx - 0.12, -KS / 2 + KS * sinT, 0, 'pink', 0.85);
    g.line(nx - 0.06, -KS / 2, 0, nx + 0.06, -KS / 2, 0, 'floss', 0.6);
    g.line(nx - 0.06, KS / 2, 0, nx + 0.06, KS / 2, 0, 'floss', 0.6);
    g.line(-RW, -KS / 2 - 0.12, 0, RW, -KS / 2 - 0.12, 0, 'white', 0.55);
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
      metrics: { t: x, radius: r, sinT, normA, wA, bound2w: 2 * wA, ratio: normA / (2 * wA), rimFraction: r / wA },
      ticks: ['0', '30', '60', '90']
    };
  };
})); }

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
    nn = n; R = 0.2 + 0.15 * (n - 5) / 19; f = act === 1 ? 0.78 : 1;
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
      const j = i % n, ends = i === 0 || i === n;
      g.line(sx(i), YS, 0, rx(j), ry(j), 0, ends ? 'white' : 'mint', ends && act >= 2 ? 0.85 : 0.22);
    }
    if (act === 1) {
      g.line(sx(0), YS + 0.08, 0, sx(1), YS + 0.08, 0, 'mint', 0.9);
      g.line(sx(1), YS + 0.08, 0, sx(1) - 0.03, YS + 0.11, 0, 'mint', 0.9);
      g.line(sx(1), YS + 0.08, 0, sx(1) - 0.03, YS + 0.05, 0, 'mint', 0.9);
      g.line(sx(1), YS - 0.08, 0, sx(0), YS - 0.08, 0, 'pink', 0.9);
      g.line(sx(0), YS - 0.08, 0, sx(0) + 0.03, YS - 0.05, 0, 'pink', 0.9);
      g.line(sx(0), YS - 0.08, 0, sx(0) + 0.03, YS - 0.11, 0, 'pink', 0.9);
    }
    if (act === 3) {
      for (let i = 0; i < n; i++) {
        g.line(sx(i), YS + 0.05, 0, sx(i + 1), YS + 0.05, 0, 'white', 0.95);
        g.line(rx(i), ry(i), 0.06, rx(i + 1), ry(i + 1), 0.06, 'white', 0.95);
      }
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
      detail: bz === 0 && bc === 0 ? 'back steps return both walks to 0' : 'inverse walk fails to return',
      value: 'n = ' + n,
      metrics: { n, endZ, endC, backZ: bz, backC: bc, residueLinks: n + 1, gap: endZ - endC },
      ticks: ['5', '12', '18', '24']
    };
  };
})); }

// 21 One Interior Point: lattice triangle (-1,-1),(2,-1),(-1,2) under the unimodular shear (x,y)->(x+ky,y); Pick's formula.
{ P.registerPlate(makeStudy('ehrhart_volume', function init(g) {
  const KS = 0.38;
  const V = new Float64Array(6), LX = new Float64Array(16), LY = new Float64Array(16), LZ = new Float64Array(16);
  const OX = new Int8Array(16), OY = new Int8Array(16), LB = new Int8Array(16);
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
    hh = act === 1 ? 0.22 : act === 2 ? 0.14 : 0.02; tl = act === 2 ? 0.08 : 0;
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
      OX[nl] = xx - k * y; OY[nl] = y;
      nl++;
    }
    const area = det / 2, pick = inter + bound / 2 - 1;
    g.mesh(24, 24, 'sail', 'pink', 0.4, sail, false, false);
    for (let e = 0; e < 3; e++) {
      const a = 2 * e, b = 2 * ((e + 1) % 3);
      g.line(V[a] * KS, V[a + 1] * KS, 0, V[b] * KS, V[b + 1] * KS, 0, 'pink', 0.85);
      // Median from the opposite vertex to this edge's midpoint.
      const o = 2 * ((e + 2) % 3);
      g.line(V[o] * KS, V[o + 1] * KS, 0.02, (V[a] + V[b]) * KS / 2, (V[a + 1] + V[b + 1]) * KS / 2, 0.02, 'white', act === 2 ? 0.8 : 0.4);
    }
    for (let a = 0; a < nl; a++) for (let b = a + 1; b < nl; b++) {
      if (Math.abs(OX[a] - OX[b]) + Math.abs(OY[a] - OY[b]) === 1) g.line(LX[a], LY[a], LZ[a], LX[b], LY[b], LZ[b], 'white', 0.28);
    }
    for (let e = 0; e < 3; e++) {
      const a = 2 * e, b = 2 * ((e + 1) % 3);
      for (let j = 0; j < 48; j++) {
        const w = (j + 0.5) / 48;
        g.point((V[a] + (V[b] - V[a]) * w) * KS, (V[a + 1] + (V[b + 1] - V[a + 1]) * w) * KS, 0, 'pink', 0.5, 2.2, false);
      }
    }
    for (let i = 0; i < nl; i++) g.point(LX[i], LY[i], LZ[i], LB[i] ? 'white' : 'pink', 0.95, LB[i] ? 5 : 6.5, true);
    return {
      formula: 'A = i + b/2 - 1 = ' + inter + ' + ' + bound + '/2 - 1',
      detail: 'shear k = ' + k + ', det 1, area by shoelace ' + area,
      value: 'A = ' + (Math.abs(area - 4.5) < 1e-9 ? '9/2' : String(area)),
      metrics: { k, area, interior: inter, boundary: bound, pickArea: pick, det: det / 3 / 3 },
      ticks: ['-2', '-1', '0', '1', '2'].slice(0, 4)
    };
  };
})); }

// 22 Closest Vector: probe (x,0.35) over a 13x13 patch of the lattice (1,0),(1/2,1); Voronoi cell of the nearest peg.
{ P.registerPlate(makeStudy('gap_cvp', function init(g) {
  const KS = 0.15, NP = 169, NU = 144, TWO_PI = Math.PI * 2, QY = 0.35;
  const PX = new Float64Array(NP), PY = new Float64Array(NP), PI = new Int8Array(NP), PJ = new Int8Array(NP);
  for (let j = -6; j <= 6; j++) for (let ii = -6; ii <= 6; ii++) {
    const idx = (j + 6) * 13 + ii + 6, i = ii - Math.trunc(j / 2);
    PX[idx] = i + j / 2; PY[idx] = j; PI[idx] = i; PJ[idx] = j;
  }
  const nbx = new Float64Array(40), nby = new Float64Array(40), rho = new Float64Array(NU + 1);
  let ax = 0, ay = 0;
  const roof = (s, t, p) => {
    const k = s * NU;
    let k0 = Math.floor(k);
    if (k0 > NU - 1) k0 = NU - 1;
    const fr = k - k0, rr = rho[k0] * (1 - fr) + rho[k0 + 1] * fr, a = TWO_PI * s;
    p.x = (ax + t * rr * Math.cos(a)) * KS; p.y = (ay + t * rr * Math.sin(a)) * KS; p.z = 0.02 + 0.1 * (1 - t * t);
  };
  return function update(x, u, act) {
    let d1 = Infinity, d2 = Infinity, a = -1, b = -1;
    for (let i = 0; i < NP; i++) {
      const dx = PX[i] - x, dy = PY[i] - QY, d = dx * dx + dy * dy;
      if (d < d1) { d2 = d1; b = a; d1 = d; a = i; } else if (d < d2) { d2 = d; b = i; }
    }
    ax = PX[a]; ay = PY[a];
    let nn = 0;
    for (let i = 0; i < NP; i++) {
      if (i === a) continue;
      const dx = PX[i] - ax, dy = PY[i] - ay;
      if (dx * dx + dy * dy < 5.76 && nn < 40) { nbx[nn] = dx; nby[nn] = dy; nn++; }
    }
    for (let k = 0; k <= NU; k++) {
      const ux = Math.cos(TWO_PI * k / NU), uy = Math.sin(TWO_PI * k / NU);
      let m = Infinity;
      for (let q = 0; q < nn; q++) {
        const dd = nbx[q] * ux + nby[q] * uy;
        if (dd > 1e-9) { const r = (nbx[q] * nbx[q] + nby[q] * nby[q]) / (2 * dd); if (r < m) m = r; }
      }
      rho[k] = m;
    }
    const dist1 = Math.sqrt(d1), dist2 = Math.sqrt(d2), tie = Math.abs(dist2 - dist1) < 1e-9;
    const bx = PX[b], by = PY[b];
    let cross = NaN;
    if (Math.abs(bx - ax) > 1e-9) cross = (bx * bx - ax * ax + (QY - by) * (QY - by) - (QY - ay) * (QY - ay)) / (2 * (bx - ax));
    g.mesh(NU, 4, 'glass', 'ice', 0.3, roof, true, false);
    g.line(-3 * KS, QY * KS, 0, 3 * KS, QY * KS, 0, 'ice', 0.25);
    for (let k = 0; k < NU; k++) {
      const a0 = TWO_PI * k / NU, a1 = TWO_PI * (k + 1) / NU;
      g.line((ax + rho[k] * Math.cos(a0)) * KS, (ay + rho[k] * Math.sin(a0)) * KS, 0.02,
        (ax + rho[k + 1] * Math.cos(a1)) * KS, (ay + rho[k + 1] * Math.sin(a1)) * KS, 0.02, 'ice', 0.55);
    }
    const mx = (ax + bx) / 2, my = (ay + by) / 2, ln = Math.hypot(bx - ax, by - ay), px = -(by - ay) / ln, py = (bx - ax) / ln;
    g.line((mx - 0.9 * px) * KS, (my - 0.9 * py) * KS, 0.02, (mx + 0.9 * px) * KS, (my + 0.9 * py) * KS, 0.02, 'foam', act >= 2 ? 0.8 : 0.35);
    g.line(x * KS, QY * KS, 0.16, ax * KS, ay * KS, 0.03, 'white', act === 1 ? 0.6 : 0.9);
    g.line(x * KS, QY * KS, 0.16, bx * KS, by * KS, 0.03, 'pink', tie ? 0.9 : act === 3 ? 0.7 : 0.3);
    g.point(x * KS, QY * KS, 0.16, 'white', 0.95, 4.5, false);
    for (let i = 0; i < NP; i++) {
      const isA = i === a, isB = i === b;
      g.point(PX[i] * KS, PY[i] * KS, 0.01, isA ? 'white' : isB ? 'pink' : 'ice', isA ? 0.95 : isB ? 0.8 : 0.5, isA ? 5 : isB ? 4 : 2.2, isA);
    }
    if (cross === cross && Math.abs(cross) <= 9) g.point(cross * KS, QY * KS, 0.02, 'pink', 0.9, 4.2, true);
    return {
      formula: 'd1 = ' + dist1.toFixed(4) + '  d2 = ' + dist2.toFixed(4),
      detail: tie ? 'tie: probe lies on the bisector' : 'nearest peg (' + PI[a] + ',' + PJ[a] + '), gap ' + (dist2 - dist1).toFixed(4),
      value: 'd1 ' + dist1.toFixed(3),
      metrics: { x, d1: dist1, d2: dist2, gap: dist2 - dist1, tie: tie ? 1 : 0, nearestI: PI[a], nearestJ: PJ[a], crossingX: cross === cross ? cross : 0, neighbours: nn },
      ticks: ['-3', '-1', '1', '3']
    };
  };
})); }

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
      g.line(KS * c, KS * s, 0, KS * r * c, KS * s * r, 0, on ? 'white' : 'pink', on ? 0.95 : 0.55);
      g.line(0, 0, 0, KS * r * c, KS * r * s, 0, 'floss', 0.18);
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
    g.point(0, 0, 0.03, 'floss', 0.9, 5, false);
    return {
      formula: 'r = n^(-1/(n-1)) = ' + r.toFixed(4),
      detail: 'outer zero to critical point: ' + (1 - r).toFixed(4),
      value: 'max ' + worst.toFixed(3),
      metrics: { n, radius: r, gap: 1 - r, maxNearest: worst, residual: res, zeros: n, critical: m, inspected: sel },
      ticks: ['4', '6', '8', '11']
    };
  };
})); }

// 24 On the Critical Line: share k/400 on a fixed 400-division scale; 2/3 and 269/400 are fixed marks, no zeros are sampled.
{ P.registerPlate(makeStudy('zeta_6725', function init(g) {
  const N = 400, Y0 = -0.95, YL = 1.9, TX = 0.55;
  const yAt = (i) => Y0 + YL * i / N;
  let yk = Y0;
  const fill = (s, t, p) => { p.x = 0.5 + 0.1 * t; p.y = Y0 + s * (yk - Y0); p.z = 0; };
  const rest = (s, t, p) => { p.x = 0.5 + 0.1 * t; p.y = yk + s * (Y0 + YL - yk); p.z = 0; };
  const strip = (s, t, p) => { p.x = -0.9 + 0.7 * s; p.y = Y0 + YL * t; p.z = 0; };
  const fil = (s, t, p) => { p.x = -0.556 + 0.012 * s; p.y = Y0 + YL * t; p.z = 0.012; };
  return function update(x, u, act) {
    const k = x | 0, share = k / N;
    yk = Y0 + YL * Math.min(398, Math.max(2, k)) / N;
    g.mesh(4, 16, 'glass', 'ice', 0.14, strip, false, false);
    g.mesh(2, 24, 'sail', 'white', act === 1 ? 0.6 : 0.35, fil, false, false);
    g.mesh(8, 2, 'sail', 'sky', 0.5, fill, false, false);
    g.mesh(8, 2, 'sail', 'ice', 0.12, rest, false, false);
    g.line(-0.55, Y0 - 0.03, 0, -0.55, Y0 + YL + 0.03, 0, 'white', act === 1 ? 0.95 : 0.65);
    g.line(-0.9, Y0, 0, -0.9, Y0 + YL, 0, 'ice', 0.25);
    g.line(-0.2, Y0, 0, -0.2, Y0 + YL, 0, 'ice', 0.25);
    for (let i = 0; i < N; i++) {
      const len = i % 50 === 0 ? 0.3 : i % 10 === 0 ? 0.2 : 0.1, lit = i < k;
      g.line(TX, yAt(i), 0, TX + len, yAt(i), 0, 'sky', lit ? 0.55 : 0.1);
    }
    const y23 = yAt(N * 2 / 3), yRep = yAt(269);
    g.line(-0.9, y23, 0, 0.95, y23, 0, 'foam', act === 2 ? 0.9 : 0.4);
    g.line(-0.9, yRep, 0, 0.95, yRep, 0, 'pink', act === 3 ? 0.95 : 0.45);
    for (let i = 0; i < N; i++) {
      const lit = i < k, last = i === 268;
      g.point(TX, yAt(i), 0, last ? 'pink' : lit ? 'sky' : 'ice', lit ? 0.85 : 0.2, last ? 4 : lit ? 3.2 : 2, i === k - 1);
    }
    return {
      formula: k + '/400 = ' + (100 * share).toFixed(2) + '%',
      detail: 'reported 269/400, two thirds = 266.67',
      value: (100 * share).toFixed(2) + '%',
      metrics: { k, share, reported: 269 / N, twoThirds: 2 / 3, dReported: k - 269, dTwoThirds: k - N * 2 / 3, lit: k },
      ticks: ['0', '133', '267', '400']
    };
  };
})); }

// 25 Hadamard Signs: Sylvester H16 with entries (-1)^popcount(i AND j); row 0 against row r and its running sum.
{ P.registerPlate(makeStudy('hadamard_12', function init(g) {
  const H = new Int8Array(256), pc = (v) => { let c = 0; while (v) { c += v & 1; v >>= 1; } return c; };
  for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) H[i * 16 + j] = (pc(i & j) & 1) ? -1 : 1;
  const run = new Int16Array(16), AM = 0.07, BASE = -1.35;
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
      s += pr; run[j] = s; if (pr > 0) plus++;
      if (Math.abs(s) > peak) peak = Math.abs(s);
    }
    g.mesh(96, 96, 'glass', 'mint', 0.35, sheet, false, false);
    for (let j = 0; j < 15; j++) {
      g.line(gx(j), gy(0), AM + tilt * gy(0) + lift, gx(j + 1), gy(0), AM + tilt * gy(0) + lift, 'white', 0.8);
      if (r > 0) g.line(gx(j), gy(r), AM + tilt * gy(r) + lift, gx(j + 1), gy(r), AM + tilt * gy(r) + lift, 'pink', 0.8);
      const y0 = BASE + run[j] * 0.045, y1 = BASE + run[j + 1] * 0.045;
      g.line(gx(j), y0, 0.3, gx(j + 1), y1, 0.3, 'white', act === 3 ? 0.95 : 0.6);
    }
    g.line(-1, BASE, 0.3, 1, BASE, 0.3, 'ice', 0.3);
    for (let j = 0; j < 16; j++) {
      const pr = H[j] * H[r * 16 + j];
      g.line(gx(j), gy(r), AM * H[r * 16 + j] + tilt * gy(r) + lift, gx(j), BASE + run[j] * 0.045, 0.3, pr > 0 ? 'mint' : 'pink', act === 3 ? 0.4 : 0.18);
    }
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) {
      const h = H[i * 16 + j], on = i === r, z0 = i === 0;
      g.point(gx(j), gy(i), AM * h + tilt * gy(i) + rowz(i), h > 0 ? 'mint' : 'ice', on ? 0.9 : z0 ? 0.75 : 0.42, on ? 4 : z0 ? 3.2 : 2.4, on);
    }
    return {
      formula: '<row 0, row ' + r + '> = ' + s,
      detail: r === 0 ? 'row with itself: 16 of 16 agree' : plus + ' agree, ' + (16 - plus) + ' differ: orthogonal',
      value: 'sum ' + s,
      metrics: { r, dot: s, agree: plus, differ: 16 - plus, peakRunning: peak, orthogonal: r > 0 && s === 0 ? 1 : 0 },
      ticks: ['0', '5', '10', '15']
    };
  };
})); }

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
    g.line(X(x0 - 0.1), 0, 0, X(XB), 0, 0, 'ice', 0.15);
    g.line(X(0), Y(-3.8), 0, X(0), Y(3.8), 0, 'ice', 0.15);
    g.line(X(x0), Y(m * x0 + 1), 0, X(XB), Y(m * XB + 1), 0, 'white', act === 1 ? 0.95 : 0.7);
    g.line(X(rx), Y(ry), 0, X(rx), Y(-ry), 0, 'pink', act === 3 ? 0.95 : 0.5);
    g.point(X(0), Y(1), 0.02, 'white', 0.95, 6, true);
    g.point(X(qx), Y(qy), 0.02, 'floss', act === 2 ? 1 : 0.9, 6, true);
    g.point(X(rx), Y(ry), 0.02, 'floss', act === 2 ? 1 : 0.9, 6, true);
    g.point(X(rx), Y(-ry), 0.02, 'pink', act === 3 ? 1 : 0.85, 6, true);
    for (let i = 0; i < NB; i++) g.point(X(BX[i]), Y(BY[i]), 0, 'floss', 0.45, 2, false);
    for (let i = 0; i < NB; i++) g.point(X(BX[i]), Y(-BY[i]), 0, 'floss', 0.45, 2, false);
    return {
      formula: 'P+Q = (' + x3.toFixed(3) + ', ' + y3.toFixed(3) + ')',
      detail: 'Q (' + qx.toFixed(2) + ',' + qy.toFixed(2) + ') R (' + rx.toFixed(2) + ',' + ry.toFixed(2) + ')',
      value: '-R y ' + y3.toFixed(3),
      metrics: { m, qx, qy, rx, ry, residualQ: resQ, residualR: resR, sumX: x3, sumY: y3, addErr: err },
      ticks: ['0', '0.33', '0.67', '1']
    };
  };
})); }

// 27 Six Tangent Directions: three 2x2 rotation blocks on R^6; |J^2 + I| vanishes at the quarter turn.
{ P.registerPlate(makeStudy('sphere6_complex', function init(g) {
  const KS = 0.8, RV = 0.8, DEG = Math.PI / 180, HP = Math.PI / 2;
  const AX = new Float64Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
  const BX = new Float64Array([0, 1, 0, 0, 0, 1, 1, 0, 0]);
  const NX = new Float64Array([0, 0, 1, 1, 0, 0, 0, 1, 0]);
  const C = new Float64Array(9), J = new Float64Array(36), J2 = new Float64Array(36);
  const vv = new Float64Array([1, 0, 1, 0, 1, 0]), jv = new Float64Array(6), j2v = new Float64Array(6);
  const SQ3 = Math.sqrt(3);
  let pk = 0, va = 0;
  const at = (k, a, rad, i) => C[k * 3 + i] + KS * rad * (Math.cos(a) * AX[k * 3 + i] + Math.sin(a) * BX[k * 3 + i]);
  const vane = (s, t, p) => {
    const a = va + (t - 0.5) * 0.87;
    p.x = at(pk, a, s * RV, 0); p.y = at(pk, a, s * RV, 1); p.z = at(pk, a, s * RV, 2);
  };
  return function update(x, u, act) {
    const th = x * DEG, c = Math.cos(th), s = Math.sin(th), e = act === 1 ? 0.6 : 0.35;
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
    for (let k = 0; k < 9; k++) C[k] = e * NX[k];
    for (let k = 0; k < 3; k++) {
      pk = k;
      for (let w = 0; w < 2; w++) {
        va = th + w * HP;
        g.mesh(10, 8, 'sail', w ? 'ice' : 'sky', 0.4, vane, false, false);
      }
    }
    for (let k = 0; k < 3; k++) {
      g.line(0, 0, 0, C[k * 3], C[k * 3 + 1], C[k * 3 + 2], 'white', 0.3);
      for (let w = 0; w < 2; w++) {
        const a0 = w * HP;
        g.line(at(k, a0, 0, 0), at(k, a0, 0, 1), at(k, a0, 0, 2), at(k, a0, RV, 0), at(k, a0, RV, 1), at(k, a0, RV, 2), 'white', 0.25);
        const a1 = th + w * HP;
        g.line(at(k, a1, 0, 0), at(k, a1, 0, 1), at(k, a1, 0, 2), at(k, a1, RV, 0), at(k, a1, RV, 1), at(k, a1, RV, 2), w ? 'ice' : 'white', 0.9);
        for (let i = 0; i < 24; i++) {
          const b0 = a0 + th * i / 24, b1 = a0 + th * (i + 1) / 24;
          g.line(at(k, b0, 0.45, 0), at(k, b0, 0.45, 1), at(k, b0, 0.45, 2), at(k, b1, 0.45, 0), at(k, b1, 0.45, 1), at(k, b1, 0.45, 2), 'pink', act >= 2 ? 0.7 : 0.4);
        }
      }
      const a2 = 2 * th;
      g.line(at(k, a2, 0, 0), at(k, a2, 0, 1), at(k, a2, 0, 2), at(k, a2, 0.6 * RV, 0), at(k, a2, 0.6 * RV, 1), at(k, a2, 0.6 * RV, 2), 'pink', act === 3 ? 0.95 : 0.55);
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
      metrics: { theta: x, cosTheta: c, jvNorm: Math.sqrt(nj), innerJv: dv1, innerJ2v: dv2, frobJ2PlusI: fro, quarterTurn: fro < 1e-9 ? 1 : 0 },
      ticks: ['0', '60', '120', '180']
    };
  };
})); }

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
        const tk = 0.05 + 0.25 * lpf[i] / 11;
        g.line(X(i), y, 0.1, X(i), y + tk, 0.1, 'floss', inside ? (act >= 2 ? 0.9 : 0.6) : 0.15);
      }
    }
    const yp = BY + hgt[pI] + 0.1, yq = BY + hgt[qI] + 0.1;
    g.line(X(pI), yp, 0.1, X(qI), yq, 0.1, 'pink', 0.95);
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
      metrics: { x, p: 100 + pI, q: 100 + qI, gap, composites: gap - 1, maxLpf: mxl, primesInRange: PR.length },
      ticks: ['101', '113', '127', '138']
    };
  };
})); }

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
      val[s] = c === 1 ? 0.06 + 0.3 * Math.max(0, 1 - r / 11) : c === 2 ? 0.015 : 0;
    }
    let open = 0;
    g.mesh(48, 48, 'sail', 'pink', 0.4, skin, false, false);
    for (let b = 0; b < NB; b++) {
      if (!(thr[b] < p)) continue;
      open++;
      const a = ea[b], c = eb[b], z = (val[a] + val[c]) / 2 + 0.01;
      if (showCut && b === bestB) continue;
      const col = cls[a] === 1 && cls[c] === 1 ? 'pink' : cls[a] === 2 || cls[c] === 2 ? 'ice' : 'foam';
      g.line(X(a % W), Y(Math.floor(a / W)), z, X(c % W), Y(Math.floor(c / W)), z, col, col === 'pink' ? 0.6 : col === 'ice' ? 0.4 : 0.1);
    }
    if (showCut) {
      const a = ea[bestB], c = eb[bestB], mx = (X(a % W) + X(c % W)) / 2, my = (Y(Math.floor(a / W)) + Y(Math.floor(c / W))) / 2, d = 0.05;
      g.line(mx - d, my - d, 0.1, mx + d, my + d, 0.1, 'white', 0.95);
      g.line(mx - d, my + d, 0.1, mx + d, my - d, 0.1, 'white', 0.95);
    }
    for (let s = 0; s < NS; s++) {
      const c = cls[s];
      g.point(X(s % W), Y(Math.floor(s / W)), val[s] + 0.02, s === CEN ? 'white' : c === 1 ? 'pink' : c === 2 ? 'ice' : 'foam',
        c === 1 ? 0.8 : c === 2 ? 0.55 : 0.18, s === CEN ? 5 : c === 1 ? 3 : c === 2 ? 3.2 : 2, c === 2);
    }
    return {
      formula: 'cluster ' + tt + ' sites, cut loses ' + best,
      detail: 'open ' + open + '/544 bonds at p = ' + p.toFixed(3),
      value: 'reach ' + (tt - best),
      metrics: { p, openBonds: open, cluster: tt, bridgeLoss: best, reachAfterCut: tt - best, detached, openFraction: open / NB },
      ticks: ['0', '0.33', '0.67', '1']
    };
  };
})); }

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
  const fy = (n) => 0.8 - Math.min(9, Math.floor(n / 100)) * 0.13;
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
    for (let k = 0; k <= 6; k += 6) {
      const n = x + k;
      g.line(fx(n), fy(n) - 0.08, 0.03, fx(n), fy(n) + 0.08, 0.03, 'white', 0.95);
    }
    for (let i = 0; i < 6; i++) g.line(fx(x + i), fy(x + i) + 0.06, 0.03, fx(x + i + 1), fy(x + i + 1) + 0.06, 0.03, 'ice', 0.6);
    g.line(fx(x), fy(x), 0.03, cx(0) - CW / 2, CY + 0.1, 0, 'floss', 0.35);
    g.line(fx(x + 6), fy(x + 6), 0.03, cx(6) + CW / 2, CY + 0.1, 0, 'floss', 0.35);
    for (let c = 0; c < 7; c++) {
      const l = cx(c) - 0.12, r = cx(c) + 0.12;
      g.line(l, CY - 0.1, 0, r, CY - 0.1, 0, 'ice', 0.45); g.line(l, CY + 0.1, 0, r, CY + 0.1, 0, 'ice', 0.45);
      g.line(l, CY - 0.1, 0, l, CY + 0.1, 0, 'ice', 0.45); g.line(r, CY - 0.1, 0, r, CY + 0.1, 0, 'ice', 0.45);
    }
    for (let i = 1; i < ws.length; i++) g.line(cx(ws[i - 1] - x), CY + 0.1, 0, cx(ws[i] - x), CY + 0.1, 0, 'pink', act === 2 ? 0.8 : 0.3);
    if (mg > 0) {
      const c1 = ma - x, c2 = ma + mg - x, yb = CY + 0.2;
      g.line(cx(c1), yb, 0, cx(c2), yb, 0, 'pink', act === 3 ? 0.95 : 0.55);
      g.line(cx(c1), yb, 0, cx(c1), yb - 0.06, 0, 'pink', 0.8);
      g.line(cx(c2), yb, 0, cx(c2), yb - 0.06, 0, 'pink', 0.8);
    }
    for (let i = 0; i < PL.length; i++) {
      const inW = PL[i] >= x && PL[i] <= x + 6;
      g.point(fx(PL[i]), fy(PL[i]), 0.03, inW ? 'white' : 'ice', inW ? 0.95 : 0.5, inW ? 5 : 2.4, inW);
    }
    for (let i = 0; i < ws.length; i++) g.point(cx(ws[i] - x), CY, 0.02, 'pink', 0.95, 6, false);
    const cnt = ws.length;
    return {
      formula: '[' + x + ', ' + (x + 6) + '] holds ' + cnt + (cnt === 1 ? ' prime' : ' primes'),
      detail: cnt >= 2 ? 'closest pair ' + ma + ', ' + (ma + mg) + ': gap ' + mg : cnt === 1 ? 'only ' + ws[0] + ' in the span' : 'no prime in the span',
      value: cnt + (cnt === 1 ? ' prime' : ' primes'),
      metrics: { x, count: cnt, minGap: mg, firstPrime: cnt ? ws[0] : 0, windowEnd: x + 6, primesBelow1000: PL.length },
      ticks: ['2', '330', '660', '994']
    };
  };
})); }
