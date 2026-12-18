// v2 dec batch: quantum_lattices, cohenlenstra3, resolution_singularities, vaught_disproof,
// three_body, beal, flexible_atom, dynamic_dictionaries, renorm, untwist, colours.
// Joined inside the shell IIFE after the study factories.

// 55 Reciprocal Grids: B has columns (2,0),(k,2); its dual B^-T is found by the 2x2 adjugate and the four pairings b_i . d_j are summed.
{ P.registerPlate(makeStudy('quantum_lattices', function init(g) {
  const H = 5, SP = 0.075, SD = 0.3, ZP = 0.42, ZLO = -0.85, ZHI = -0.42, AXQ = 0.85;
  const fmt = (v) => String(Math.round(v * 1000) / 1000);
  let k = 1, zD = ZHI;
  let d1x = 0.5, d1y = -0.25, d2x = 0, d2y = 0.5;
  // primal mesh: vertex (i,j) of the 11x11 grid sits at i*b1 + j*b2, drawn at x1 magnification
  const primal = (s, t, p) => {
    const a = (s - 0.5) * 2 * H, b = (t - 0.5) * 2 * H;
    p.x = SP * (2 * a + k * b); p.y = SP * 2 * b; p.z = ZP;
  };
  // dual mesh: vertex (i,j) sits at i*d1 + j*d2, drawn at x4 magnification
  const dual = (s, t, p) => {
    const a = (s - 0.5) * 2 * H, b = (t - 0.5) * 2 * H;
    p.x = SD * (a * d1x + b * d2x); p.y = SD * (a * d1y + b * d2y); p.z = zD;
  };
  const cell = (sc, z, ax, ay, bx, by, col, al) => {
    g.line(0, 0, z, sc * ax, sc * ay, z, col, al);
    g.line(0, 0, z, sc * bx, sc * by, z, col, al);
    g.line(sc * ax, sc * ay, z, sc * (ax + bx), sc * (ay + by), z, col, al);
    g.line(sc * bx, sc * by, z, sc * (ax + bx), sc * (ay + by), z, col, al);
  };
  return function update(x, u, act) {
    k = x;
    const c1x = 2, c1y = 0, c2x = k, c2y = 2;
    const det = c1x * c2y - c2x * c1y;
    d1x = c2y / det; d1y = -c2x / det; d2x = -c1y / det; d2y = c1x / det;
    zD = act === 1 ? ZLO : ZHI;
    const p11 = c1x * d1x + c1y * d1y, p12 = c1x * d2x + c1y * d2y;
    const p21 = c2x * d1x + c2y * d1y, p22 = c2x * d2x + c2y * d2y;
    const dev = Math.max(Math.abs(p11 - 1), Math.abs(p12), Math.abs(p21), Math.abs(p22 - 1));
    g.mesh(10, 10, 'sail', 'mint', 0.27, primal, false, false);
    g.mesh(10, 10, 'sail', 'ice', act === 1 ? 0.12 : 0.27, dual, false, false);
    // Rule through the actual sites. The outside selvages follow the shear,
    // unlike the two fixed registration axes below.
    const ux = SP * c2x, uy = SP * c2y, vx = SD * d1x, vy = SD * d1y;
    for (let j = -H; j <= H; j++) {
      const a = Math.abs(j) === H ? 0.58 : j === 0 ? 0.32 : 0.16;
      const b = act === 1 ? a * 0.42 : a;
      g.line(j * ux - H * uy, j * uy, ZP, j * ux + H * uy, j * uy, ZP, 'mint', a);
      g.line(j * uy - H * ux, -H * uy, ZP, j * uy + H * ux, H * uy, ZP, 'mint', a);
      g.line(j * vx, j * vy - H * vx, zD, j * vx, j * vy + H * vx, zD, 'ice', b);
      g.line(-H * vx, j * vx - H * vy, zD, H * vx, j * vx + H * vy, zD, 'ice', b);
    }
    // fixed axes, unit cells, the needle, and the four pairings
    const AXP = AXQ + H * Math.abs(ux);
    const axA = act === 3 ? 0.26 : 0.13, cellA = act === 1 ? 0.5 : 0.42;
    g.line(-AXP, 0, ZP, AXP, 0, ZP, 'mint', axA); g.line(0, -AXQ, ZP, 0, AXQ, ZP, 'mint', axA);
    g.line(-AXQ, 0, zD, AXQ, 0, zD, 'ice', axA); g.line(0, -AXP, zD, 0, AXP, zD, 'ice', axA);
    cell(SP, ZP, c1x, c1y, c2x, c2y, 'mint', cellA);
    cell(SD, zD, d1x, d1y, d2x, d2y, 'ice', act === 1 ? 0.25 : cellA);
    g.line(0, 0, ZP, 0, 0, zD, 'white', 0.5);
    // At this magnification 4d1 is a quarter-turn of b2. Bring three
    // dual steps up the needle onto the primal plane to expose b2·d1 = 0.
    // Place the square beyond the unit cell, between the first and second
    // multiples. Cross cuts register corresponding steps on the two arms.
    const corner = 1.48, strength = act === 1 ? 0.68 : 1.22;
    g.line(3 * vx, 3 * vy, zD, 3 * vx, 3 * vy, ZP, 'ice', 0.42 * strength);
    g.line(0, 0, ZP, 3 * vx, 3 * vy, ZP, 'ice', strength);
    g.line(0, 0, ZP, 3 * ux, 3 * uy, ZP, 'mint', 1.2);
    for (let t = 1; t <= 3; t++) {
      const f = t === 3 ? 0.24 : 0.13;
      g.line(t * vx - f * ux, t * vy - f * uy, ZP, t * vx + f * ux, t * vy + f * uy, ZP, 'ice', strength);
      g.line(t * ux - f * vx, t * uy - f * vy, ZP, t * ux + f * vx, t * uy + f * vy, ZP, 'mint', strength);
    }
    const cx = corner * (ux + vx), cy = corner * (uy + vy);
    g.line(corner * ux, corner * uy, ZP, cx, cy, ZP, 'white', strength);
    g.line(corner * vx, corner * vy, ZP, cx, cy, ZP, 'white', strength);
    const mul = act === 3 ? 1 : act === 2 ? 0.6 : 0.25;
    for (let i = 0; i < 2; i++) {
      const bx = SP * (i === 0 ? c1x : c2x), by = SP * (i === 0 ? c1y : c2y);
      for (let j = 0; j < 2; j++) {
        const pv = i === 0 ? (j === 0 ? p11 : p12) : (j === 0 ? p21 : p22);
        const one = Math.abs(pv - 1) < 1e-9, pin = i === 1;
        g.line(bx, by, ZP, SD * (j === 0 ? d1x : d2x), SD * (j === 0 ? d1y : d2y), zD,
          one ? 'white' : 'sky', (one ? (pin ? 0.85 : 0.5) : (pin ? 0.35 : 0.12)) * mul);
      }
    }
    // 121 intersections on each layer; the lattice points on both basis axes are the strike sites
    for (let i = -H; i <= H; i++) for (let j = -H; j <= H; j++) {
      const tg = i === 0 || j === 0;
      g.point(SP * (2 * i + k * j), SP * 2 * j, ZP, 'mint', tg ? 0.85 : 0.5, tg ? 3.2 : 2.2, tg);
    }
    const da = act === 1 ? 0.25 : 1;
    for (let i = -H; i <= H; i++) for (let j = -H; j <= H; j++) {
      const tg = i === 0 || j === 0;
      g.point(SD * (i * d1x + j * d2x), SD * (i * d1y + j * d2y), zD, 'ice', (tg ? 0.85 : 0.5) * da, tg ? 3.2 : 2.2, tg);
    }
    const ang = Math.atan2(c2y, c2x) * 180 / Math.PI;
    return {
      formula: 'B^T B^-T = I, b2.d1=' + fmt(p21),
      detail: 'b1.d1=' + fmt(p11) + ' b2.d2=' + fmt(p22) + ' det B=' + det,
      value: 'det ' + det,
      metrics: { k, det, dualCellArea: 1 / det, p11, p12, p21, p22, maxDeviation: dev, angleBasisDeg: ang, d1x, d1y, d2x, d2y }
    };
  };
}, { yaw: [-32, 0], pitch: [14, 0] })); }

// 58 Three-Torsion Second Moment: class numbers h(D) of D = -3,-4,-23,-31 counted from reduced forms; the mean of |Cl[3]|^2 over the first m fields.
{ P.registerPlate(makeStudy('cohenlenstra3', function init(g) {
  const DISC = [-3, -4, -23, -31], NF = 4, CELL = 0.32, Y0 = -0.72, GU = 0.072, GW = 0.18, GX = 1.03;
  const fmt = (v) => String(Math.round(v * 1000) / 1000);
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const r = a % b; a = b; b = r; } return a; };
  // primitive reduced positive definite forms (a,b,c) with b^2 - 4ac = D: -a < b <= a <= c, b >= 0 if a = c
  const classNumber = (D) => {
    let h = 0;
    const amax = Math.floor(Math.sqrt(-D / 3));
    for (let a = 1; a <= amax; a++) {
      for (let b = -a + 1; b <= a; b++) {
        if (Math.abs((b - D) % 2) !== 0) continue;
        const num = b * b - D;
        if (num % (4 * a) !== 0) continue;
        const c = num / (4 * a);
        if (c < a || (c === a && b < 0)) continue;
        if (gcd(gcd(a, b), c) !== 1) continue;
        h++;
      }
    }
    return h;
  };
  const HF = DISC.map(classNumber);
  // orders 1 and 3: a group of order 1 or 3 equals its own 3-torsion subgroup, so |Cl[3]| = h here
  const TF = HF.map((h) => (h === 1 || h === 3 ? h : NaN));
  // Read the prefix left to right, top to bottom. All twenty cells use
  // the same pitch; each singleton sits over the middle of a larger tray.
  const TW = TF.map(t => t * CELL), TH = new Float64Array(NF);
  const X0 = TW.map((w, f) => (f & 1 ? 0.36 : -0.76) - w / 2);
  const baseY = [0.4, 0.4, Y0, Y0];
  const PF = [0.18, 0.18, 0.5, 0.12, 0.82, 0.18, 0.88, 0.5, 0.82, 0.82, 0.5, 0.88, 0.18, 0.82, 0.12, 0.5];
  const tray = [];
  for (let f = 0; f < NF; f++) tray.push((s, t, p) => {
    p.x = X0[f] + s * TW[f]; p.y = baseY[f] + t * TH[f];
    p.z = 0.05 * (1 - Math.sin(Math.PI * s) * Math.sin(Math.PI * t));
  });
  // Centre each factor at the identity. In the order-three trays the
  // eight nonzero pairs are four opposite pairs (a,b),(-a,-b), the
  // four rank-at-most-one families in (1.2), sharing only (0,0).
  const pairLines = (x, y, t) => {
    const col = 'white', a = 0.98;
    const r = CELL * 0.19;
    g.line(x - r, y, 0.04, x, y + r, 0.04, col, a);
    g.line(x, y + r, 0.04, x + r, y, 0.04, col, a);
    g.line(x + r, y, 0.04, x, y - r, 0.04, col, a);
    g.line(x, y - r, 0.04, x - r, y, 0.04, col, a);
    if (t === 1) return;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      if (!i && !j) continue;
      const dx = i * CELL, dy = j * CELL;
      const start = i && j ? 0.095 : 0.19;
      g.line(x + start * dx, y + start * dy, 0.04, x + dx, y + dy, 0.04, col, a);
      g.line(x + dx - dy * 0.12, y + dy + dx * 0.12, 0.04,
        x + dx + dy * 0.12, y + dy - dx * 0.12, 0.04, col, a);
    }
  };
  return function update(x, u, act) {
    const m = x | 0;
    let S = 0, tsum = 0;
    for (let f = 0; f < m; f++) { S += TF[f] * TF[f]; tsum += TF[f]; }
    const mean = S / m;
    for (let f = 0; f < NF; f++) TH[f] = CELL * (act === 1 ? 1 : TF[f]);
    for (let f = 0; f < NF; f++) g.mesh(8, 8, 'glass', f < m ? 'floss' : 'ice', f < m ? 0.5 : 0.16, tray[f], false, false);
    for (let f = 0; f < NF; f++) {
      const t = TF[f], inc = f < m, col = inc ? 'floss' : 'ice', al = inc ? 0.81 : 0.28;
      const xa = X0[f], xb = xa + TW[f], ya = baseY[f], yb = ya + TH[f];
      g.line(xa, ya, 0.05, xb, ya, 0.05, col, al); g.line(xa, yb, 0.05, xb, yb, 0.05, col, al);
      g.line(xa, ya, 0.05, xa, yb, 0.05, col, al); g.line(xb, ya, 0.05, xb, yb, 0.05, col, al);
      for (let a = 1; a < t; a++) g.line(xa + a * CELL, ya, 0.02, xa + a * CELL, yb, 0.02, col, al * 0.68);
      if (act >= 2) {
        for (let b = 1; b < t; b++) g.line(xa, ya + b * CELL, 0.02, xb, ya + b * CELL, 0.02, col, al * 0.68);
        // Only the counted trays contribute opposite pairs to the tally.
        if (inc) pairLines((xa + xb) / 2, (ya + yb) / 2, t);
      } else {
        for (let a = 0; a < t; a++) {
          const xc = xa + (a + 0.5) * CELL;
          g.line(xc, ya + 0.3 * CELL, 0.04, xc, ya + 0.7 * CELL, 0.04, col, al);
        }
      }
    }
    // accumulated area gauge: one block of t^2 unit squares per included field, then the same height cut into m equal parts
    const gt = Y0 + S * GU;
    g.line(GX, Y0, 0, GX, Y0 + 20 * GU, 0, 'ice', 0.1); g.line(GX + GW, Y0, 0, GX + GW, Y0 + 20 * GU, 0, 'ice', 0.1);
    g.line(GX, Y0, 0, GX, gt, 0, 'floss', 0.6); g.line(GX + GW, Y0, 0, GX + GW, gt, 0, 'floss', 0.6);
    let cum = 0;
    g.line(GX, Y0, 0, GX + GW, Y0, 0, 'floss', 0.6);
    g.point(GX + GW / 2, Y0, 0, 'floss', 0.8, 3);
    for (let f = 0; f < m; f++) {
      const area = TF[f] * TF[f];
      for (let j = 0; j < area; j++) {
        const y = Y0 + (cum + j + 0.5) * GU;
        g.line(GX, y, 0, GX + GW * (j === 0 ? 0.87 : 0.56), y, 0,
          j === 0 ? 'white' : 'floss', f === m - 1 ? 1 : 0.74);
      }
      cum += area;
      const yy = Y0 + cum * GU;
      g.line(GX, yy, 0, GX + GW, yy, 0, 'floss', 0.6);
      g.point(GX + GW / 2, yy, 0, 'floss', 0.8, 3);
    }
    if (act === 3) {
      for (let q = 2; q < m; q++) {
        const y = Y0 + q * mean * GU;
        g.line(GX, y, 0, GX + GW + 0.12, y, 0, 'white', 0.74);
      }
      g.line(GX - 0.12, Y0 + mean * GU, 0, GX + GW + 0.2, Y0 + mean * GU, 0, 'white', 0.95);
      g.point(GX + GW + 0.2, Y0 + mean * GU, 0, 'white', 0.95, 4.5);
    }
    // 20 cells x 8 edge pins; the newest included tray is struck
    for (let f = 0; f < NF; f++) {
      const t = TF[f], inc = f < m, tg = f === m - 1;
      const rh = act === 1 ? CELL / t : CELL;
      for (let b = 0; b < t; b++) for (let a = 0; a < t; a++) {
        const cx = X0[f] + a * CELL, cy = baseY[f] + b * rh;
        for (let q = 0; q < 16; q += 2)
          g.point(cx + PF[q] * CELL, cy + PF[q + 1] * rh, 0.03, inc ? 'floss' : 'ice', inc ? 0.7 : 0.22, inc ? 2.4 : 1.8, tg);
      }
    }
    const terms = [];
    for (let f = 0; f < m; f++) terms.push(TF[f] * TF[f]);
    return {
      formula: '(' + terms.join('+') + ')/' + m + '=' + fmt(mean),
      detail: 'D ' + DISC.slice(0, m).join(',') + '; h ' + HF.slice(0, m).join(','),
      value: 'mean ' + fmt(mean),
      metrics: { m, sumSquares: S, sampleSecondMoment: mean, sampleFirstMoment: tsum / m, cells: S, hLast: HF[m - 1], discriminantLast: DISC[m - 1] }
    };
  };
}, { yaw: [0, -12], pitch: [2, 10] })); }

// 60 Blowing Up the Pinch: y^2 = x^2 (1+x) is parametrized by x = t^2 - 1, y = t (t^2 - 1); the blow-up slope s = y/x = t lifts the node.
{
const liftView = { yaw: [0, 48], pitch: [0, 10], byParam: true };
P.registerPlate(makeStudy('resolution_singularities', function init(g) {
  const SC = 0.5, TM = 1.6, NS = 120, STEP = 75, HEM = 0.07, AXZ = 0.9;
  const fmt = (v) => String(Math.round(v * 1000) / 1000);
  // sample t = i/75 so that t = 1 is hit exactly at i = 75 and t = 1.6 at i = 120
  const TX = new Float64Array(NS + 1), TY = new Float64Array(NS + 1);
  let resid = 0;
  for (let i = 0; i <= NS; i++) {
    const t = i / STEP;
    TX[i] = t * t - 1; TY[i] = t * (t * t - 1);
    resid = Math.max(resid, Math.abs(TY[i] * TY[i] - TX[i] * TX[i] * (1 + TX[i])));
  }
  let h = 0.85, opening = 0;
  // Open the fabric along the two landing sightlines in the inspection
  // pose. The folded part of the loop can lie behind the opposite pin.
  // This cut travels with the cloth during manual orbit, not the screen.
  const face = G.buildRotMat(liftView.yaw[1] * DEG, liftView.pitch[1] * DEG, 0, false);
  const clearLanding = p => {
    if (!opening) return;
    const x = face[0] * p.x + face[6] * p.z;
    const y = face[1] * p.x + face[4] * p.y + face[7] * p.z;
    const pin = (x * face[6] + y * face[7] < 0 ? -SC : SC) * h;
    const dx = x - face[6] * pin, dy = y - face[7] * pin;
    p.alpha = 1 - opening * sm((0.18 ** 2 - dx * dx - dy * dy) / (0.18 ** 2 - 0.12 ** 2));
  };
  const wall = (s, v, p) => {
    const t = TM * (2 * s - 1), xx = t * t - 1;
    p.x = SC * xx; p.y = SC * t * xx; p.z = SC * h * t * v;
    clearLanding(p);
  };
  const strip = (s, v, p) => {
    const t = TM * (2 * s - 1), xx = t * t - 1;
    const tx = 2 * t, ty = 3 * t * t - 1, len = Math.sqrt(tx * tx + ty * ty);
    const off = (v - 0.5) * HEM;
    p.x = SC * xx - off * ty / len; p.y = SC * t * xx + off * tx / len; p.z = 0;
    clearLanding(p);
  };
  return function update(x, u, act) {
    h = x;
    opening = sm((h - 0.6) / 0.3);
    // Register both hems on the very samples used for the two landings.
    g.mesh(2 * NS, 2, 'sail', 'pink', 0.36, wall, false, false);
    g.mesh(2 * NS, 2, 'glass', 'ice', 0.34, strip, false, false);
    const planA = 0.76 - 0.28 * h, liftA = 0.35 + 0.62 * h;
    for (let sg = -1; sg <= 1; sg += 2) {
      const lc = sg > 0 ? 'white' : 'pink';
      for (let i = 0; i < NS; i++) {
        const y0 = SC * sg * TY[i], y1 = SC * sg * TY[i + 1];
        g.line(SC * TX[i], y0, 0, SC * TX[i + 1], y1, 0, 'ice', planA);
        g.line(SC * TX[i], y0, SC * h * sg * i / STEP, SC * TX[i + 1], y1, SC * h * sg * (i + 1) / STEP, lc, liftA);
      }
    }
    // Two secants y = ±t x approach the node along actual samples. Their
    // lifts are horizontal in this chart and meet the direction axis at ht.
    // Take the limits from inside the loop, always on opposite sides of
    // its axis. Each transverse foot is on a sampled point of the cubic.
    const zh = SC * h, i = STEP - Math.round(32 * (1 - h));
    const sx = SC * TX[i], sy = SC * TY[i], sz = zh * i / STEP;
    for (let sg = -1; sg <= 1; sg += 2) {
      const col = sg > 0 ? 'pink' : 'ice', z = sg * zh;
      g.line(0, 0, sg * AXZ, 0, 0, z, 'mint', 0.56);
      g.line(-0.45, -sg * 0.45, 0, 0.45, sg * 0.45, 0, 'floss', h ? 0.22 : 0.55);
      if (h) g.line(-0.32, -sg * 0.32, z, 0.32, sg * 0.32, z, col, 0.56);
      if (i < STEP) {
        const r = Math.min(0.043, -0.35 * sy), tilt = sg * i / STEP;
        g.line(sx - tilt * r, sg * sy + r, 0, sx + tilt * r, sg * sy - r, 0, 'white', 1);
        g.line(0, 0, 0, sx, sg * sy, 0, col, 0.98);
        if (h) {
          g.line(sx, sg * sy, 0, sx, sg * sy, sg * sz, col, 0.88);
          g.line(sx, sg * sy, sg * sz, 0, 0, sg * sz, 'white', 0.88);
        }
      }
      // Leave air between the pins; at h=0 the two marks coincide.
      if (sg < 0 && !h) continue;
      const r = 0.085;
      g.line(-r, 0, z, 0, r, z, 'white', 0.98); g.line(0, r, z, r, 0, z, 'white', 0.98);
      g.line(r, 0, z, 0, -r, z, 'white', 0.98); g.line(0, -r, z, -r, 0, z, 'white', 0.98);
    }
    // two branches x 121 samples; the samples at t = +-1 are the two source pins over the node
    for (let sg = 1; sg >= -1; sg -= 2) {
      for (let i = 0; i <= NS; i++) {
        const nd = i === STEP;
        g.point(SC * TX[i], SC * sg * TY[i], SC * h * sg * i / STEP, sg > 0 ? 'pink' : 'ice',
          nd ? 0.95 : 0.55, nd ? 5.2 : 2.2, nd);
      }
    }
    const s1 = (3 - 1) / 2, slopeMinus = (3 - 1) / (-2);
    return {
      formula: 'y^2=x^2(1+x); s=y/x, s^2=1+x',
      detail: 'node lifts to s=-1 and s=+1, z=+-' + fmt(h),
      value: 'gap ' + fmt(2 * h),
      metrics: { h, landingHeight: h, separation: 2 * h, slopePlus: s1, slopeMinus, curveResidual: resid, nodeX: TX[STEP] }
    };
  };
}, liftView));
}

// 65 Same Structure, New Labels: 64 labelled graphs on four vertices, grouped by the minimum edge mask over all 24 relabellings.
{ P.registerPlate(makeStudy('vaught_disproof', function init(g) {
  const NE = 6, NM = 64, NC_MAX = 16, HY = -1.12, TUBE = 0.017, LS = 24;
  const TREE = 1.43, GRAPH = 0.66, SIDE = TREE + 0.2;
  const EA = [0, 0, 0, 1, 1, 2], EB = [1, 2, 3, 2, 3, 3];
  const eid = [[-1, 0, 1, 2], [0, -1, 3, 4], [1, 3, -1, 5], [2, 4, 5, -1]];
  const perms = [];
  (function rec(a, used) {
    if (a.length === 4) { perms.push(a.slice()); return; }
    for (let v = 0; v < 4; v++) if (!(used & (1 << v))) { a.push(v); rec(a, used | (1 << v)); a.pop(); }
  })([], 0);
  const NP = perms.length;
  const canon = new Uint8Array(NM), orbit = new Uint8Array(NM), classOf = new Int8Array(NM).fill(-1);
  const toCanonical = new Uint8Array(NM);
  const seen = new Uint8Array(NM), cidx = new Int8Array(NM).fill(-1), rank = new Uint8Array(NM), edgesOf = new Uint8Array(NM);
  for (let mk = 0; mk < NM; mk++) {
    seen.fill(0);
    let best = 255, cnt = 0, ec = 0;
    for (let e = 0; e < NE; e++) ec += (mk >> e) & 1;
    edgesOf[mk] = ec;
    for (let q = 0; q < NP; q++) {
      const pm = perms[q];
      let o = 0;
      for (let e = 0; e < NE; e++) if ((mk >> e) & 1) o |= 1 << eid[pm[EA[e]]][pm[EB[e]]];
      if (!seen[o]) { seen[o] = 1; cnt++; }
      if (o < best) { best = o; toCanonical[mk] = q; }
    }
    canon[mk] = best; orbit[mk] = cnt;
  }
  const classCanon = [], members = [];
  for (let mk = 0; mk < NM; mk++) {
    const c = canon[mk];
    if (cidx[c] < 0) { cidx[c] = classCanon.length; classCanon.push(c); members.push([]); }
    classOf[mk] = cidx[c]; rank[mk] = members[cidx[c]].length; members[cidx[c]].push(mk);
  }
  const NC = classCanon.length;
  // binary tree over the six edges in order: node id = 2^d - 1 + j, children 2id+1 (edge absent) and 2id+2 (present)
  const NX = new Float64Array(127), NY = new Float64Array(127);
  for (let d = 0; d <= 6; d++) for (let j = 0; j < (1 << d); j++) {
    const id = (1 << d) - 1 + j;
    NX[id] = TREE * (2 * (j + 0.5) / (1 << d) - 1); NY[id] = 1.16 - d * 0.25;
  }
  const Lidx = new Uint8Array(NM), maskOfLeaf = new Uint8Array(NM);
  for (let mk = 0; mk < NM; mk++) {
    let L = 0;
    for (let d = 0; d < 6; d++) if ((mk >> d) & 1) L |= 1 << (5 - d);
    Lidx[mk] = L; maskOfLeaf[L] = mk;
  }
  const HX = new Float64Array(NC_MAX), HR = new Float64Array(NC_MAX);
  for (let c = 0; c < NC; c++) { HX[c] = (c - (NC - 1) / 2) * 0.26; HR[c] = 0.057 + 0.005 * members[c].length; }
  const GDX = new Float64Array(NM), GDY = new Float64Array(NM);
  for (let mk = 0; mk < NM; mk++) {
    const c = classOf[mk], a = TAU * rank[mk] / members[c].length;
    GDX[mk] = HR[c] * Math.cos(a); GDY[mk] = HR[c] * Math.sin(a);
  }
  const LX = new Float64Array(NM), LY = new Float64Array(NM), LZ = new Float64Array(NM);
  const HEM = NY[63] - 0.13;
  const fl = new Uint8Array(127);
  const CO = new Float64Array(LS + 1), SI = new Float64Array(LS + 1);
  for (let i = 0; i <= LS; i++) { CO[i] = Math.cos(TAU * i / LS); SI[i] = Math.sin(TAU * i / LS); }
  const VX = [0, 1, 1, 0], VY = [1, 1, 0, 0];
  let selC = 0, phi = 0, hem = HY;
  const curtain = (s, v, p) => {
    const L = Math.round(s * 63), mk = maskOfLeaf[L], tx = NX[63 + L], ty = NY[63 + L];
    // Keep the silk in leaf order. Only the individual warp ends cross
    // below its hem; a triangle between unrelated clasps hides both.
    p.x = tx; p.y = ty + (hem - ty) * v; p.z = 0;
    p.alpha = classOf[mk] === selC ? 1 : 0.24;
  };
  const ring = (s, v, p) => {
    const th = TAU * s, al = TAU * v, rr = HR[selC] + TUBE * Math.cos(al), dx = rr * Math.cos(th), zz = TUBE * Math.sin(al);
    const cp = Math.cos(phi), sp = Math.sin(phi);
    p.x = HX[selC] + dx * cp - zz * sp; p.y = HY + rr * Math.sin(th); p.z = dx * sp + zz * cp;
  };
  // Keep the same thread on both sides of the permutation. Pick the
  // first edge whose unordered endpoints actually change, if any.
  const graphPair = (mk, pm) => {
    let traced = false;
    for (let e = 0; e < NE; e++) if ((mk >> e) & 1) {
      const a = EA[e], b = EB[e], i = pm[a], j = pm[b];
      const trace = !traced && eid[i][j] !== e;
      if (trace) traced = true;
      const dye = trace ? 'white' : 'pink', ink = trace ? 1.3 : 0.88;
      g.line(-SIDE - GRAPH + GRAPH * VX[a], GRAPH * (VY[a] - 0.5), 0,
        -SIDE - GRAPH + GRAPH * VX[b], GRAPH * (VY[b] - 0.5), 0, dye, ink);
      g.line(SIDE + GRAPH * VX[i], GRAPH * (VY[i] - 0.5), 0,
        SIDE + GRAPH * VX[j], GRAPH * (VY[j] - 0.5), 0, dye, ink);
    }
  };
  // Carry the one-to-four registration cuts with the original vertex,
  // including isolated pins. The second square uses the minimizing map.
  const miniPins = (x0, y0, sz, col, pm) => {
    for (let v = 0; v < 4; v++) {
      const j = pm[v], x = x0 + sz * VX[j], y = y0 + sz * VY[j], dir = 2 * VY[j] - 1;
      g.point(x, y, 0, col, 0.85, 3);
      for (let q = 0; q <= v; q++) {
        const a = x + (q - v / 2) * 0.067;
        g.line(a, y + dir * 0.052, 0, a, y + dir * 0.18, 0, col, 1.08);
      }
    }
  };
  return function update(x, u, act) {
    const m = x | 0;
    selC = classOf[m]; phi = act === 3 ? Math.PI / 2 : 0;
    hem = act === 1 ? HY : HEM;
    const cph = Math.cos(phi), sph = Math.sin(phi), mem = members[selC];
    for (let mk = 0; mk < NM; mk++) {
      const L = Lidx[mk];
      if (act === 1) {
        LX[mk] = NX[63 + L]; LY[mk] = NY[63 + L]; LZ[mk] = 0;
      } else {
        const c = classOf[mk], dx = GDX[mk];
        if (act === 3 && c === selC) { LX[mk] = HX[c] + dx * cph; LZ[mk] = dx * sph; }
        else { LX[mk] = HX[c] + dx; LZ[mk] = 0; }
        LY[mk] = HY + GDY[mk];
      }
    }
    // selected path and the paths of its orbit
    fl.fill(0);
    for (let q = 0; q < mem.length; q++) {
      let id = 0;
      for (let d = 0; d < 6; d++) { id = 2 * id + 1 + ((mem[q] >> d) & 1); if (fl[id] < 1) fl[id] = 1; }
    }
    { let id = 0; for (let d = 0; d < 6; d++) { id = 2 * id + 1 + ((m >> d) & 1); fl[id] = 2; } }
    g.mesh(63, 4, 'sail', 'pink', 0.34, curtain, false, false);
    if (act >= 2) g.mesh(36, 6, 'tube', 'pink', 0.5, ring, true, true);
    for (let id = 0; id < 63; id++) {
      const px = NX[id], py = NY[id];
      for (let b = 0; b < 2; b++) {
        const ch = 2 * id + 1 + b, f = fl[ch];
        const col = f === 2 ? 'white' : f === 1 ? 'pink' : 'ice';
        const a = f === 2 ? 1.28 : f === 1 ? 0.48 : 0.17;
        g.line(px, py, 0, NX[ch], NY[ch], 0, col, a);
        if (ch < 63) continue;
        const mk = maskOfLeaf[ch - 63];
        g.line(NX[ch], NY[ch], 0, NX[ch], hem, 0, col, f ? a : 0.09);
        if (act >= 2) g.line(NX[ch], hem, 0, LX[mk], LY[mk], LZ[mk], col, f ? a : 0.048);
        if (f) {
          const r = f === 2 ? 0.021 : 0.012;
          g.line(NX[ch] - r, NY[ch], 0, NX[ch] + r, NY[ch], 0, col, f === 2 ? 1.25 : 0.86);
        }
      }
    }
    // handle loops, one per class; the chosen class is the tube above (act 1 shows only faint outlines)
    const loopA = act === 1 ? 0.17 : 0.51;
    for (let c = 0; c < NC; c++) {
      if (c === selC && act >= 2) continue;
      const a = c === selC ? 0.42 : loopA;
      for (let i = 0; i < LS; i++)
        g.line(HX[c] + HR[c] * CO[i], HY + HR[c] * SI[i], 0, HX[c] + HR[c] * CO[i + 1], HY + HR[c] * SI[i + 1], 0, c === selC ? 'white' : 'ice', a);
    }
    if (act === 3) g.line(HX[selC], HY - 0.16, 0, HX[selC], HY + 0.16, 0, 'white', 0.8);
    // Fix both squares on the same plane and baseline, clear of every
    // orbit. Only the selected clasp turns, never its vertex key.
    graphPair(m, perms[toCanonical[m]]);
    // crystals: 63 inner nodes, 64 leaves (orbit leaves struck), 11 clasps, 8 graph pins
    for (let id = 0; id < 63; id++) g.point(NX[id], NY[id], 0, fl[id] === 2 ? 'white' : 'sky', fl[id] === 2 ? 0.9 : 0.42, fl[id] === 2 ? 3 : 2.2);
    for (let mk = 0; mk < NM; mk++) {
      const o = classOf[mk] === selC;
      g.point(LX[mk], LY[mk], LZ[mk], o ? 'white' : 'pink', o ? 0.95 : 0.5, o ? 4 : 2.6, o);
    }
    for (let c = 0; c < NC; c++) g.point(HX[c], HY, 0, 'white', c === selC ? 0.95 : 0.55, c === selC ? 5 : 3.4);
    miniPins(-SIDE - GRAPH, -GRAPH / 2, GRAPH, 'white', perms[0]);
    miniPins(SIDE, -GRAPH / 2, GRAPH, 'pink', perms[toCanonical[m]]);
    const cm = classCanon[selC];
    return {
      formula: 'canon(' + m + ')=' + cm,
      detail: orbit[m] + ' of 64 labellings; class ' + (selC + 1) + ' of ' + NC,
      value: 'canon ' + cm,
      metrics: { m, canon: cm, edges: edgesOf[m], labellings: orbit[m], classes: NC, classIndex: selC + 1, labelled: NM }
    };
  };
}, { yaw: [-7, 7], pitch: [2, 6] })); }

// 66 The Last Quantifier
P.registerPlate(makeThreeBodyStudy('three_body'));

// 67 A Common Prime
P.registerPlate(makeBealStudy('beal'));

// 68 Seven Against Seven
P.registerPlate(makeFlexibleAtomStudy('flexible_atom'));

// 69 The Caustic
P.registerPlate(makeCausticStudy('dynamic_dictionaries'));

// 70 A Second Ruler
P.registerPlate(makeRenormStudy('renorm'));

// 71 The Vanishing Normal
P.registerPlate(makeUntwistStudy('untwist'));

// 72 The Double Fan
P.registerPlate(makeColoursStudy('colours'));
