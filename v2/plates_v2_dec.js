// v2 dec studies. Registration order is independent of the timeline in catalog.json.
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

// Langton’s ant
P.registerPlate(makeLangtonAntStudy('langton_ant'));

// 70 A Second Ruler
P.registerPlate(makeRenormStudy('renorm'));

// 71 The Vanishing Normal
P.registerPlate(makeUntwistStudy('untwist'));

// 72 The Double Fan
P.registerPlate(makeColoursStudy('colours'));

// 73 The Order of Silence
P.registerPlate(makeBsdRankStudy('bsd_rank'));

// Tate–Shafarevich groups over number fields
P.registerPlate(makeShaAvStudy('sha_av'));

// The Riemann hypothesis for elliptic curves
P.registerPlate(makeEllipticRhStudy('elliptic_rh'));

// The Tate conjecture for divisors
P.registerPlate(makeTateDivisorsStudy('tate_divisors'));

// Index all subsets of six sites. A supporting triple leaves every other
// selected site strictly on the same side. Test in integer coordinates.
{ P.registerPlate(makeStudy('mean_faces', function init(g) {
  const X = [0, 10, 0, 0, 10, 1], Y = [0, 0, 10, 0, 10, 2], Z = [0, 0, 0, 10, 10, 3];
  const names = 'OABCDE', populations = [];
  const px = new Float64Array(6), py = new Float64Array(6), pz = new Float64Array(6);
  // Orthogonal coordinates, with the long diagonal of the cube upright.
  for (let i = 0; i < 6; i++) {
    px[i] = (X[i] - Y[i]) / Math.sqrt(200);
    py[i] = (X[i] + Y[i] + Z[i] - 15) / Math.sqrt(300);
    pz[i] = (X[i] + Y[i] - 2 * Z[i]) / Math.sqrt(600);
  }
  const bits = new Uint8Array(64);
  for (let m = 1; m < 64; m++) bits[m] = bits[m >> 1] + (m & 1);
  const planes = [];
  for (let a = 0; a < 4; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 6; c++) {
    const dx = X[b] - X[a], dy = Y[b] - Y[a], dz = Z[b] - Z[a];
    const ex = X[c] - X[a], ey = Y[c] - Y[a], ez = Z[c] - Z[a];
    const nx = dy * ez - dz * ey, ny = dz * ex - dx * ez, nz = dx * ey - dy * ex;
    const mask = (1 << a) | (1 << b) | (1 << c);
    let pos = 0, neg = 0;
    for (let i = 0; i < 6; i++) if (!(mask & (1 << i))) {
      const det = nx * (X[i] - X[a]) + ny * (Y[i] - Y[a]) + nz * (Z[i] - Z[a]);
      if (!det) throw new Error('Four coplanar sites in face study');
      if (det > 0) pos |= 1 << i;
      else neg |= 1 << i;
    }
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
    planes.push({ a, b, c, mask, pos, neg, nx:(nx - ny) / (Math.sqrt(2) * len),
      ny:(nx + ny + nz) / (Math.sqrt(3) * len), nz:(nx + ny - 2 * nz) / (Math.sqrt(6) * len) });
  }
  for (let n = 4; n <= 6; n++) {
    const samples = [];
    let sumV = 0, sumE = 0, sumF = 0;
    for (let mask = 1; mask < 64; mask++) if (bits[mask] === n) {
      const faces = [], links = new Set();
      let hull = 0, label = '';
      for (const f of planes) {
        if ((mask & f.mask) !== f.mask || ((mask & f.pos) && (mask & f.neg))) continue;
        faces.push(f);
        hull |= f.mask;
        links.add(6 * f.a + f.b); links.add(6 * f.a + f.c); links.add(6 * f.b + f.c);
      }
      for (let i = 0; i < 6; i++) if (mask & (1 << i)) label += names[i];
      const v = bits[hull], e = links.size, f = faces.length;
      sumV += v; sumE += e; sumF += f;
      samples.push({ mask, hull, faces, edges: Array.from(links), label, v, e, f });
    }
    const total = samples.length;
    const mean = a => a % total ? a + '/' + total : String(a / total);
    for (const h of samples) {
      h.formula = h.label + ' · V ' + h.v + ' · E ' + h.e + ' · F ' + h.f;
      h.detail = 'Mean V,E,F: ' + mean(sumV) + ', ' + mean(sumE) + ', ' + mean(sumF);
      h.value = 'n = ' + n + ' · ' + total + (total === 1 ? ' set' : ' sets');
      h.metrics = { n, mask:h.mask, vertices:h.v, edges:h.e, facets:h.f, interior:n - h.v,
        total, sumV, sumE, sumF, meanV:sumV / total, meanE:sumE / total, meanF:sumF / total };
    }
    populations.push(samples);
  }

  let face, dx, dy, dz;
  function leaf(s, t, p) {
    const a = face.a, b = face.b, c = face.c, r = (1 - s) * (1 - t), q = (1 - s) * t;
    p.x = px[a] * r + px[b] * q + px[c] * s + dx;
    p.y = py[a] * r + py[b] * q + py[c] * s + dy;
    p.z = pz[a] * r + pz[b] * q + pz[c] * s + dz;
  }
  const pen = {}, tip = {};
  return function update(x, u, act) {
    // Give each cardinality one third of the ruler; masks ascend within it.
    const bin = Math.min(2, Math.floor(x)), list = populations[bin];
    const position = (x - bin) * list.length, index = Math.min(list.length - 1, Math.floor(position));
    const h = list[index], f = position - index;
    const lift = P.REDUCED_MOTION ? .12 : .045 + .35 * Math.sin(Math.PI * f) ** 2;
    for (let i = 0; i < 6; i++) if (h.mask & (1 << i)) {
      const on = !!(h.hull & (1 << i));
      g.point(px[i], py[i], pz[i], on ? 'ice' : 'pink', .89, on ? 4.6 : 6.1, on);
    }
    for (let i = 0; i < h.edges.length; i++) {
      const e = h.edges[i], a = Math.floor(e / 6), b = e % 6;
      g.line(px[a], py[a], pz[a], px[b], py[b], pz[b], 'ice', .59);
    }
    for (let i = 0; i < h.faces.length; i++) {
      face = h.faces[i];
      const distance = h.mask & face.pos ? -lift : lift;
      dx = distance * face.nx; dy = distance * face.ny; dz = distance * face.nz;
      const dye = i % 3 === 1 ? 'mint' : 'sky';
      g.mesh(18, 12, 'sail', dye, .26, leaf, false, false);
      for (let j = 1; j < 24; j++) {
        leaf(0, j / 24, pen); leaf(j / 24, 0, tip);
        g.line(pen.x, pen.y, pen.z, tip.x, tip.y, tip.z, dye, .18);
      }
      leaf(0, 0, pen); leaf(0, 1, tip);
      g.line(pen.x, pen.y, pen.z, tip.x, tip.y, tip.z, dye, .58);
      g.line(pen.x, pen.y, pen.z, px[face.c] + dx, py[face.c] + dy, pz[face.c] + dz, dye, .49);
      g.line(tip.x, tip.y, tip.z, px[face.c] + dx, py[face.c] + dy, pz[face.c] + dz, dye, .49);
      leaf(1 / 3, .5, pen);
      g.line(pen.x - dx, pen.y - dy, pen.z - dz, pen.x, pen.y, pen.z, 'floss', .56);
      g.point(pen.x, pen.y, pen.z, dye, .83, 3.9, true);
    }
    return h;
  };
}, { yaw: [-29, 26], pitch: [12, -18], axis: [0, 1, 2, 3] })); }

// Two cyclic tournaments on five vertices, with an optional single exit.
{ P.registerPlate(makeStudy('directed_paths', function init(g) {
  const arcs = [];
  for (let i = 0; i < 10; i++) {
    const base = i < 5 ? 0 : 5;
    for (let d = 1; d <= 2; d++) arcs.push([i, base + (i + d) % 5]);
  }
  arcs.push([4, 5]);
  function search(n) {
    const out = new Uint16Array(10), degree = new Uint8Array(10);
    for (let i = 0; i < n; i++) {
      const [a, b] = arcs[i];
      out[a] |= 1 << b; degree[a]++;
    }
    const path = new Uint8Array(10), best = new Uint8Array(10);
    let length = -1, longest = 0;
    function visit(v, seen, k) {
      path[k] = v;
      if (k > length) {
        length = k; longest = 0;
        best.set(path);
      }
      if (k === length) longest++;
      for (let next = out[v] & ~seen; next; next &= next - 1) {
        const bit = next & -next;
        visit(31 - Math.clz32(bit), seen | bit, k + 1);
      }
    }
    for (let i = 0; i < 10; i++) visit(i, 1 << i, 0);
    const along = new Int8Array(100).fill(-1);
    for (let i = 0; i < length; i++) along[10 * best[i] + best[i + 1]] = i;
    return { along, best, n, length, metrics: { arcs:n, minOut:Math.min(...degree),
      maxOut:Math.max(...degree), length, longest, vertices:length + 1, bridge:n - 20 } };
  }
  const apart = search(20), linked = search(21);
  const X = new Float64Array(10), Y = new Float64Array(10), Z = new Float64Array(10);
  const p = {}, q = {};
  let a, b, nx, ny, bend, depth, width;
  function plume(t, v, out) {
    const w = 2 * v - 1, arch = 4 * t * (1 - t);
    const offset = arch * (bend + w * width * (1.35 - t));
    out.x = X[a] + (X[b] - X[a]) * t + nx * offset;
    out.y = Y[a] + (Y[b] - Y[a]) * t + ny * offset;
    out.z = Z[a] + (Z[b] - Z[a]) * t + arch * (depth + width * (.4 - w * w) * .53);
  }
  function trace(v, end, dye, gain) {
    plume(0, v, p);
    for (let j = 1; j <= 48; j++) {
      plume(end * j / 48, v, q);
      g.line(p.x, p.y, p.z, q.x, q.y, q.z, dye, gain);
      p.x = q.x; p.y = q.y; p.z = q.z;
    }
  }
  function arrow(dye, gain) {
    // The head is on the curve, not at the vertex shared by several arcs.
    plume(.77, .5, p); plume(.67, .5, q);
    for (let j = -1; j <= 1; j += 2) {
      g.line(q.x + j * .038 * nx, q.y + j * .038 * ny, q.z, p.x, p.y, p.z, dye, gain);
    }
  }
  return function update(x, u, act) {
    const state = x < 5 ? apart : linked;
    const cursor = P.REDUCED_MOTION ? Math.min(state.length, Math.floor(x)) : Math.min(state.length, x);
    const hinge = P.REDUCED_MOTION ? 0 : sm((x - 3.5) / 2);
    for (let i = 0; i < 10; i++) {
      const sign = i < 5 ? -1 : 1, t = i < 5 ? i - 4 : i - 5;
      const angle = -.7 + .31 * hinge, r = .53 + .045 * Math.sin(Math.PI * u);
      const theta = angle + t * TAU / 5;
      X[i] = sign * (.85 * Math.cos(angle) - r * Math.cos(theta));
      Y[i] = sign * (.85 * Math.sin(angle) - r * Math.sin(theta));
      Z[i] = sign * (.19 - .16 * Math.cos(theta - angle)) + .08 * Math.sin(2 * theta);
    }
    for (let i = 0; i < state.n; i++) {
      a = arcs[i][0]; b = arcs[i][1];
      const dx = X[b] - X[a], dy = Y[b] - Y[a], d = Math.hypot(dx, dy);
      nx = dy / d; ny = -dx / d;
      const index = state.along[10 * a + b], on = index >= 0, bridge = i === 20;
      const progress = on ? Math.max(0, Math.min(1, cursor - index)) : 0;
      const rim = !bridge && (b - a + 5) % 5 === 1;
      bend = bridge ? -.09 : rim ? .17 : -.047;
      depth = bridge ? .16 : rim ? .135 : -.15;
      width = bridge ? .104 : on ? .082 : .022;
      const dye = bridge ? 'mint' : on ? 'pink' : 'ice';
      if (on || rim) {
        g.mesh(40, 6, 'sail', dye, on ? .27 : .086, plume, false, false);
        trace(0, 1, dye, on ? .49 : .2);
        trace(1, 1, dye, on ? .55 : .2);
        if (on) {
          trace(.25, 1, dye, .23);
          trace(.75, 1, dye, .23);
        }
      }
      trace(.5, 1, dye, on ? .44 : .25);
      arrow(dye, on ? 1 : .6);
      if (progress > 0) trace(.5, progress, 'floss', .81);
      if (progress > 0 && progress < 1) g.point(p.x, p.y, p.z, 'white', .94, 5.6, true);
    }
    for (let i = 0; i < 10; i++) {
      const v = i <= state.length ? state.best[i] : i;
      const hit = i <= cursor, head = i === Math.floor(cursor);
      g.point(X[v], Y[v], Z[v], head ? 'white' : hit ? 'pink' : 'ice',
        hit ? .9 : .5, head ? 6.4 : hit ? 4.3 : 3.2, hit);
    }
    return {
      formula: 'Min outdegree 2 · longest ' + state.length + ' arcs',
      detail: state === apart ? 'Two regular tournaments · no exit' : '4 → 5 opens a path through all ten sites',
      value: Math.floor(cursor) + ' arcs traced',
      metrics: state.metrics
    };
  };
}, { yaw: [-9, 13], pitch: [15, -10], axis: [0, 4, 5, 9] })); }

// A vertex at station i on rail j is the residue 3i + 5j modulo 15.
{ P.registerPlate(makeStudy('cayley_min', function init(g) {
  const N = 15, all = (1 << N) - 1;
  const count = new Uint8Array(all + 1);
  for (let m = 1; m <= all; m++) count[m] = count[m >> 1] + (m & 1);
  function inspect(cut) {
    const adj = new Uint16Array(N);
    let edges = 0;
    for (let v = 0; v < N; v++) {
      for (const step of [3, 5]) {
        if (step === cut) continue;
        const w = (v + step) % N;
        adj[v] |= 1 << w; adj[w] |= 1 << v; edges++;
      }
    }
    let left = all, components = 0;
    while (left) {
      let front = left & -left;
      components++;
      while (front) {
        const b = front & -front;
        left ^= b;
        front = (front ^ b) | (adj[31 - Math.clz32(b)] & left);
      }
    }
    // Include or omit the lowest vertex. Save an actual maximum witness.
    const best = new Uint16Array(all + 1);
    for (let m = 1; m <= all; m++) {
      const bit = m & -m, rest = m ^ bit;
      const take = bit | best[rest & ~adj[31 - Math.clz32(bit)]];
      const skip = best[rest];
      best[m] = count[take] >= count[skip] ? take : skip;
    }
    const mask = best[all], alpha = count[mask];
    return {
      mask, formula: (cut ? 'Remove ±' + cut : 'Keep ±3 and ±5') + ' · ' + components +
        (components === 1 ? ' component' : ' components'),
      detail: edges + ' edges · independence ratio ' + alpha + '/15',
      value: cut ? 'cut ±' + cut : 'intact',
      metrics: { cut, vertices: N, edges, components, alpha, ratio: alpha / N, mask }
    };
  }
  const full = inspect(0), stations = inspect(3), rails = inspect(5);
  const X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N);
  const dyes = ['sky', 'ice', 'mint'];
  let ax, ay, az, dx, dy, dz, nx, ny, lift, bend, span;
  function band(t, v, p) {
    const a = 4 * t * (1 - t), w = 2 * v - 1;
    const r = a * bend + w * span * (.32 + .68 * a);
    p.x = ax + t * dx + nx * r;
    p.y = ay + t * dy + ny * r;
    p.z = az + t * dz + a * (lift + .032 * (1 - w * w));
  }
  const pen = {}, out = {};
  function filament(v, dye, gain) {
    band(0, v, pen);
    for (let k = 1; k <= 40; k++) {
      band(k / 40, v, out);
      g.line(pen.x, pen.y, pen.z, out.x, out.y, out.z, dye, gain);
      pen.x = out.x; pen.y = out.y; pen.z = out.z;
    }
  }
  function edge(v, step, dye, open) {
    const w = (v + step) % N;
    ax = X[v]; ay = Y[v]; az = Z[v];
    dx = X[w] - ax; dy = Y[w] - ay; dz = Z[w] - az;
    const inv = 1 / Math.max(.001, Math.hypot(dx, dy));
    nx = dy * inv; ny = -dx * inv;
    const rail = step === 3;
    bend = rail ? .07 + .072 * open : .038;
    lift = rail ? .05 : -.052;
    span = (rail ? .04 : .032) + .038 * open;
    g.mesh(28, 4, 'sail', dye, .23, band, false, false);
    filament(0, dye, .42);
    filament(.5, 'ice', .2);
    filament(1, dye, .57);
  }
  return function update(x, u, act) {
    const state = x < -.2 ? stations : x > .2 ? rails : full;
    const open = sm((Math.abs(x) - .2) / .8);
    const split = state === stations ? open : 0, nest = state === rails ? open : 0;
    const twist = P.REDUCED_MOTION ? 0 : .23 * Math.sin(Math.PI * x);
    // Tilt the section of a pentagonal torus out into five flat blades,
    // or separate its three continuous ribs into a stepped crown.
    for (let j = 0; j < 3; j++) {
      const b = TAU * j / 3 + .39, c = Math.cos(b), s = Math.sin(b);
      const radius = .79 + .46 * split + (.354 + .09 * split) * c +
        nest * (.86 + .42 * (1 - j) - .79 - .354 * c);
      const tangent = .39 * s * (.32 + .68 * split) * (1 - nest);
      for (let i = 0; i < 5; i++) {
        const v = (3 * i + 5 * j) % N;
        const a = TAU * i / 5 + Math.PI / 2 + twist + .27 * nest * (j - 1);
        const ca = Math.cos(a), sa = Math.sin(a);
        X[v] = radius * ca - tangent * sa;
        Y[v] = radius * sa + tangent * ca;
        Z[v] = .38 * s * (1 - .87 * split) * (1 - nest) + .32 * nest * (j - 1);
      }
    }
    for (let v = 0; v < N; v++) {
      const j = (2 * v) % 3;
      if (state !== stations) edge(v, 3, dyes[j], nest);
      if (state !== rails) edge(v, 5, 'floss', split);
      const on = !!(state.mask & (1 << v));
      g.point(X[v], Y[v], Z[v], on ? 'white' : 'sky', on ? .91 : .44, on ? 6 : 3, on);
      if (!on) continue;
      // An open diamond still identifies a selected site on white paper.
      const r = .059 + .022 * split;
      for (let e = 0; e < 4; e++) {
        const a = e === 0 ? r : e === 2 ? -r : 0, b = e === 1 ? r : e === 3 ? -r : 0;
        g.line(X[v] + a, Y[v] + b, Z[v], X[v] - b, Y[v] + a, Z[v], 'ice', .84);
      }
    }
    return state;
  };
}, { yaw: [-14, 12], pitch: [21, -9], axis: [-1, -.2, .2, 1] })); }

// Complete the four-point affine plane in the seven nonzero binary triples.
{ P.registerPlate(makeStudy('finite_plane', function init(g) {
  const tips = [4, 1, 2], mids = [3, 6, 5], states = [];
  const sets = new Uint8Array(7);
  for (let i = 0; i < 3; i++) {
    const a = tips[(i + 1) % 3], b = tips[(i + 2) % 3], c = a ^ b;
    sets[i] = (1 << a) | (1 << b) | (1 << c);
    sets[3 + i] = (1 << tips[i]) | (1 << 7) | (1 << c);
  }
  sets[6] = (1 << mids[0]) | (1 << mids[1]) | (1 << mids[2]);
  let points = (1 << 1) | (1 << 2) | (1 << 4) | (1 << 7);
  for (let k = 0; k <= 4; k++) {
    if (k && k <= 3) points |= 1 << mids[k - 1];
    const lines = k === 4 ? 7 : 6;
    let sites = 0, flags = 0, unjoined = 0, disjoint = 0, repeated = 0;
    for (let a = 1; a <= 7; a++) {
      const bit = 1 << a;
      if (!(points & bit)) continue;
      sites++;
      for (let i = 0; i < lines; i++) if (sets[i] & bit) flags++;
      for (let b = 1; b < a; b++) {
        if (!(points & (1 << b))) continue;
        const pair = bit | (1 << b);
        let n = 0;
        for (let i = 0; i < lines; i++) if ((sets[i] & pair) === pair) n++;
        if (!n) unjoined++;
        if (n > 1) repeated++;
      }
    }
    for (let a = 0; a < lines; a++) for (let b = 0; b < a; b++) {
      const meet = points & sets[a] & sets[b];
      if (!meet) disjoint++;
      if (meet & (meet - 1)) repeated++;
    }
    states.push({
      formula: sites + ' points · ' + lines + ' lines · ' + flags + ' incidences',
      detail: disjoint + ' disjoint line pairs · ' + unjoined + ' missing joins',
      value: k === 4 ? 'Fano plane' : k + '/3 new points',
      metrics: { stage: k, sites, lines, flags, unjoined, disjoint, repeated }
    });
  }

  // Each side and its opposite median are separate lines. Their two
  // raised hems meet only at the new point. All medians pass through 7.
  const R = 1.13, H = R / 2, A = R * Math.sqrt(3) / 2;
  const X = [0, -A / R, A / R], Y = [1, -.5, -.5];
  let ex, ey, gap, swell, sweep;
  function side(t, v, p) {
    const w = v * 2 - 1, s = Math.sin(Math.PI * t);
    const along = A * (2 * t - 1), across = -H - s * (.14 * gap + .061 * w);
    p.x = ex * across - ey * along;
    p.y = ey * across + ex * along;
    p.z = s * (.34 * gap + swell * Math.cos(Math.PI * t) + .046 * w);
  }
  function median(t, v, p) {
    const w = v * 2 - 1, s = Math.sin(1.5 * Math.PI * t);
    const along = R * (1 - 1.5 * t) + .17 * gap * Math.max(0, 3 * t - 2);
    const across = .072 * w * (.23 + .77 * s * s);
    p.x = ex * along - ey * across;
    p.y = ey * along + ex * across;
    p.z = s * (.31 * gap + .056 * w + .11 * (1 - t));
  }
  function rim(t, v, p) {
    const angle = sweep * t, w = v * 2 - 1;
    const s = Math.sin(1.5 * angle);
    const r = H + .072 * w * (.24 + .76 * s * s);
    p.x = r * Math.sin(angle); p.y = -r * Math.cos(angle);
    p.z = s * s * (.23 + .07 * w);
  }
  const p = {}, q = {};
  function embroider(fn, samples, dye, strength) {
    g.mesh(samples, 6, 'sail', dye, strength, fn, false, false);
    for (let lane = 0; lane <= 4; lane++) {
      const v = lane / 4, alpha = lane === 2 ? .77 : lane % 2 ? .17 : .4;
      fn(0, v, p);
      for (let i = 1; i <= samples; i++) {
        fn(i / samples, v, q);
        g.line(p.x, p.y, p.z, q.x, q.y, q.z, dye, alpha);
        p.x = q.x; p.y = q.y; p.z = q.z;
      }
    }
  }
  return function update(x, u, act) {
    const k = Math.floor(x);
    const progress = P.REDUCED_MOTION ? k : x;
    swell = .18 - .12 * progress / 4;
    g.point(0, 0, 0, 'white', .92, 5.7, true);
    for (let i = 0; i < 3; i++) {
      ex = X[i]; ey = Y[i];
      gap = 1 - sm(progress - i);
      embroider(side, 64, 'mint', .29);
      embroider(median, 72, 'sky', .21);
      g.point(R * ex, R * ey, 0, 'mint', .84, 5, true);
      if (k > i) {
        g.point(-H * ex, -H * ey, 0, 'floss', .92, 6.3, true);
      } else {
        // Short cross-stitches mark the two waiting hems, not extra points.
        side(.5, .13, p); side(.5, .87, q);
        g.line(p.x, p.y, p.z, q.x, q.y, q.z, 'foam', .87);
        median(1, 0, p); median(1, 1, q);
        g.line(p.x, p.y, p.z, q.x, q.y, q.z, 'ice', .85);
      }
    }
    if (progress > 3) {
      sweep = TAU * (progress - 3);
      embroider(rim, 216, 'floss', .32);
      if (k < 4) {
        rim(1, 0, p); rim(1, 1, q);
        g.line(p.x, p.y, p.z, q.x, q.y, q.z, 'white', 1);
      }
    }
    return states[k];
  };
}, { yaw: [-15, 12], pitch: [14, -11], axis: [0, 1, 3, 4] })); }

// One legal history of the degree-three process. Consecutive rim vertices
// sit on a single boundary that runs twice around a half-twisted band.
{ P.registerPlate(makeStudy('cycle_excess', function init(g) {
  const order = [[0,1],[4,5],[1,2],[0,4],[5,6],[2,3],[1,5],[6,7],[3,7],[2,6],[3,4],[0,7]];
  const adj = new Uint8Array(8), degree = new Uint8Array(8), states = [];
  const born = new Uint8Array(4), face = new Uint8Array(4);
  for (let i = 0; i < 4; i++) face[i] = (1 << i) | (1 << (i + 1)) | (1 << (i + 4)) | (1 << ((i + 5) % 8));
  const legal = (i, j) => degree[i] < 3 && degree[j] < 3 && !(adj[i] & (1 << j));
  let cycles = 0;
  for (let k = 0; k <= order.length; k++) {
    let added = 0;
    if (k) {
      const [a, b] = order[k - 1];
      if (!legal(a, b)) throw new Error('Ineligible edge in cycle study');
      // Every new square has exactly one old three-edge path from a to b.
      for (let i = 0; i < 8; i++) if (adj[a] & (1 << i)) {
        for (let j = 0; j < 8; j++) if ((adj[i] & adj[b]) & (1 << j)) {
          const mask = (1 << a) | (1 << b) | (1 << i) | (1 << j);
          born[face.indexOf(mask)] = k;
          added++;
        }
      }
      adj[a] |= 1 << b; adj[b] |= 1 << a;
      degree[a]++; degree[b]++; cycles += added;
    }
    let choices = 0, full = 0;
    for (let i = 0; i < 8; i++) {
      if (degree[i] === 3) full++;
      for (let j = 0; j < i; j++) if (legal(i, j)) choices++;
    }
    states.push({
      degrees: degree.slice(),
      formula: k + ' edges · ' + cycles + ' four-cycles',
      detail: 'New loops: ' + added + ' · legal next edges: ' + choices,
      value: full + '/8 at cap',
      metrics: { edges: k, cap: 3, cycles, added, choices, full, nextChance: choices ? 1 / choices : 0 }
    });
  }

  const p = {}, q = {};
  let width, tilt, quarter;
  function cloth(t, v, out) {
    const a = t * Math.PI / 2, b = .5 * a + tilt;
    const r = .82 + width * v * Math.cos(b);
    out.x = r * Math.cos(a); out.y = r * Math.sin(a);
    out.z = width * v * Math.sin(b) + .09 * Math.sin(2 * a + tilt);
  }
  function panel(t, v, out) { cloth(quarter + t, 1 - 2 * v, out); }
  function seam(t, v, dt, dv, steps, dye, strength) {
    cloth(t, v, p);
    for (let i = 1; i <= steps; i++) {
      cloth(t + dt * i / steps, v + dv * i / steps, q);
      g.line(p.x, p.y, p.z, q.x, q.y, q.z, dye, strength);
      p.x = q.x; p.y = q.y; p.z = q.z;
    }
  }

  // Each ferrule is local to one pin. Turn its comb away from its
  // opposite number on the band, even when the band stands on edge.
  const N = 32, flare = new Float64Array(N + 1), lift = new Float64Array(N + 1);
  for (let j = 0; j <= N; j++) {
    const t = j / N;
    lift[j] = Math.sin(Math.PI * t);
    flare[j] = .035 + .106 * t + .089 * t * lift[j];
  }
  let ox, oy, oz, dx, dy, reach, bend, filled;
  function tooth(j, side, out) {
    const t = j / N;
    const along = .043 + reach * (t - .068 * side * side * t * t);
    const across = reach * (side * flare[j] + bend * t * t);
    out.x = ox + dx * along - dy * across;
    out.y = oy + dy * along + dx * across;
    out.z = oz + reach * (.16 * lift[j] + .115 * side * t);
  }
  function inlay(t, v, out) {
    const j = Math.round(t * N), side = 2 * v - 1;
    tooth(j, side, out);
    out.alpha = filled ? 1 : .09 + .91 * side * side * side * side;
  }
  function tine(side, dye, strength) {
    tooth(0, side, p);
    for (let j = 1; j <= N; j++) {
      tooth(j, side, q);
      g.line(p.x, p.y, p.z, q.x, q.y, q.z, dye, strength);
      p.x = q.x; p.y = q.y; p.z = q.z;
    }
  }
  function ferrule(i, d, hit) {
    cloth(i, 1, p);
    ox = p.x; oy = p.y; oz = p.z;
    g.point(ox, oy, oz, hit ? 'white' : d === 3 ? 'mint' : 'floss',
      hit ? .96 : .82, hit ? 6.4 : 5.2, hit || d < 3);
    const a = i * Math.PI / 2, b = a * .5 + tilt, radial = Math.cos(b);
    const dir = Math.atan2(radial * Math.sin(a) - .53 * Math.sin(b), radial * Math.cos(a));
    for (let h = 0; h < 3; h++) {
      const angle = dir + (h - 1) * .68;
      dx = Math.cos(angle); dy = Math.sin(angle);
      bend = .102 * (h - 1);
      filled = h < d;
      reach = (.255 - .043 * d) * (h === 1 ? 1 : .86);
      // An unused socket has two flared lips and no bridge at the tip.
      // Only an arrival earns a solid mint spine, never the moving shuttle.
      g.mesh(N, 8, 'glass', filled ? 'mint' : 'pink', filled ? .47 : .27, inlay);
      tine(-1, filled ? 'mint' : 'pink', filled ? .58 : .89);
      tine(1, filled ? 'foam' : 'floss', filled ? .65 : 1.04);
      if (filled) tine(0, 'mint', 1.25);
    }
  }
  return function update(x, u, act) {
    const k = Math.floor(x), state = states[k];
    const part = P.REDUCED_MOTION ? 0 : x - k;
    width = .24 + .154 * u;
    // Keep the two upper stations separated through the shallowest pitch.
    tilt = .82 + (P.REDUCED_MOTION ? 0 : .47 * Math.sin(Math.PI * u));
    for (quarter = 0; quarter < 4; quarter++) {
      if (!born[quarter] || born[quarter] > k) continue;
      const fresh = born[quarter] === k;
      const dye = fresh ? 'floss' : quarter % 2 ? 'sky' : 'pink';
      g.mesh(64, 12, 'sail', dye, fresh ? .34 : .19, panel, false, false);
      for (let i = 1; i < 14; i++) {
        seam(quarter, 1 - i / 7, 1, 0, 52, dye, fresh ? .24 : .12);
      }
      // Only the two opposite rails carry a full-length warp.
      for (let i = 1; i < 8; i++) seam(quarter + i / 8, -1, 0, 2, 1, dye, .17);
    }
    for (let i = 0; i < k + (part > 0 ? 1 : 0); i++) {
      const a = order[i][0], b = order[i][1], crossing = b - a === 4;
      const t = a === 0 && b === 7 ? 8 : a;
      const length = i === k ? part : 1;
      const dt = crossing ? 0 : t === 8 ? -length : length;
      const dv = crossing ? -2 * length : 0;
      const dye = i === k ? 'white' : i === k - 1 ? 'floss' : crossing ? 'mint' : 'pink';
      seam(t, 1, dt, dv, crossing ? 1 : 64, dye, i >= k - 1 ? .94 : .68);
      for (let j = -1; j <= 1; j += 2) {
        seam(t + (crossing ? .012 * j : 0), 1 + (crossing ? 0 : .048 * j),
          dt, dv, crossing ? 1 : 64, dye, .25);
      }
      if (i === k) {
        cloth(t + dt, 1 + dv, p);
        g.point(p.x, p.y, p.z, 'white', .93, 5.3, true);
      }
    }
    for (let i = 0; i < 8; i++)
      ferrule(i, state.degrees[i], k > 0 && (order[k - 1][0] === i || order[k - 1][1] === i));
    return state;
  };
}, { yaw: [-16, 12], pitch: [24, 32], axis: [0, 7, 10, 12] })); }

// The Divided Eye
{ P.registerPlate(makeStudy('closed_walks', function init(g) {
  // One vertex. The last bit of each word is the last map applied.
  // Put the 31 words ending in each map along that map's outer hem.
  const words = [];
  let own = 0;
  for (let length = 1; length <= 5; length++) {
    for (let mask = 0; mask < 1 << length; mask++) {
      let a = 1, b = 0;
      for (let j = length - 1; j >= 0; j--) {
        if (mask & (1 << j)) { a *= 2; b *= 2; }
        else { a = 0; b = 10; }
      }
      const fixed = a ? 0 : b;
      if (a * fixed + b === fixed) own++;
      words.push({ a, b, length });
    }
  }
  const N = 192, sine = new Float64Array(N + 1), span = new Float64Array(N + 1);
  for (let k = 0; k <= N; k++) {
    sine[k] = Math.sin(TAU * k / N);
    span[k] = .5 - .5 * Math.cos(TAU * k / N);
  }
  const p = {}, q = {};
  let side, lift, reach;
  function lens(s, t, out) {
    const j = Math.round(N * t), bow = span[j], wave = sine[j], v = 2 * s - 1;
    out.x = side * (.16 * t + bow * (reach + .24 * v));
    out.y = lift * t - (.68 + .18 * v) * wave;
    out.z = .32 * side * wave + bow * (.45 * v + .29 * lift);
  }
  function hem(s, dye, alpha) {
    lens(s, 0, p);
    for (let j = 1; j <= N; j++) {
      lens(s, j / N, q);
      g.line(p.x, p.y, p.z, q.x, q.y, q.z, dye, alpha);
      p.x = q.x; p.y = q.y; p.z = q.z;
    }
  }
  const fmt = y => Number(y.toFixed(2));
  return function update(x, u, act) {
    const reset = 10 - x, twice = x;
    let passing = 0;
    g.line(-.45, 0, 0, .45, 0, 0, 'white', 1.17);
    g.point(0, 0, 0, 'white', .94, 7.5, true);
    for (let i = 0; i < 2; i++) {
      side = i ? 1 : -1;
      const gap = i ? twice : reset, dye = i ? 'floss' : 'sky';
      const tip = gap <= 0 ? 'mint' : dye;
      lift = .072 * gap;
      reach = 1.33 + .34 * side * (2 * u - 1);
      g.mesh(18, N, 'sail', dye, .39, lens);
      hem(0, dye, .61); hem(.5, dye, .24); hem(1, dye, .92);
      for (let j = 0; j < 31; j++) {
        const w = words[2 * j + i], pass = w.a * x + w.b <= x;
        if (pass) passing++;
        const t = (21 + j * 5) / N;
        lens(1, t, p);
        lens(j === (1 << (w.length - 1)) - 1 ? 0 : .88, t, q);
        g.line(p.x, p.y, p.z, q.x, q.y, q.z, pass ? 'mint' : dye, pass ? .97 : .42);
        g.point(p.x, p.y, p.z, pass ? 'mint' : dye, pass ? .92 : .47, pass ? 4 : 2.55, pass);
      }
      // A dotted plumb measures the signed excess over the single input.
      const a = side * .16;
      for (let j = 0; j < 12; j++) {
        g.line(a, lift * j / 12, 0, a, lift * (j + .61) / 12, 0, tip, .85);
      }
      g.line(a - .082, lift, 0, a + .082, lift, 0, tip, 1.25);
      g.point(a, lift, 0, tip, .94, 6.3, true);
    }
    return {
      formula: `R(x)−x = ${fmt(reset)}  ·  D(x)−x = ${fmt(twice)}`,
      detail: `${own} own fixes · ${passing} pass here · no common x`,
      value: `x = ${fmt(x)}`,
      metrics: { x, reset, twice, resetPass: +(reset <= 0), doublePass: +(twice <= 0),
        joint: +(reset <= 0 && twice <= 0), words: words.length, own, passing, worst: Math.max(reset, twice) }
    };
  };
}, { yaw: [-8, 11], pitch: [5, -6], axis: [-5, 0, 10, 20] })); }

// The Fourth Cube
{ P.registerPlate(makeStudy('cubic_growth', function init(g) {
  // One primitive representative per rational point of the Fermat cubic
  // surface. A lookup for the fourth cube keeps the search three-dimensional.
  const B = 16, cube = new Map(), layers = Array.from({ length: B + 1 }, () => []);
  for (let j = -B; j <= B; j++) cube.set(j ** 3, j);
  function gcd(a, b) {
    while (b) { const t = a % b; a = b; b = t; }
    return a;
  }
  for (let a = 0; a <= B; a++) for (let b = a ? -B : 0; b <= B; b++) {
    const ab = a ** 3 + b ** 3;
    for (let c = a || b ? -B : 1; c <= B; c++) {
      const d = cube.get(-ab - c ** 3);
      if (d === undefined) continue;
      if (gcd(gcd(a, Math.abs(b)), gcd(Math.abs(c), Math.abs(d))) !== 1) continue;
      const h = Math.max(a, Math.abs(b), Math.abs(c), Math.abs(d));
      const x = a+b-c-d, y = a-b+c-d, z = a-b-c+d;
      const scale = h / (B * Math.hypot(x, y, z));
      const pairs = +(a === -b) + +(a === -c) + +(a === -d);
      layers[h].push({ x: x*scale, y: y*scale, z: z*scale, pairs });
    }
  }

  // Three cancellation planes intersect in diameters. The same point
  // belongs to two planes on an axis, but still contributes just once.
  const N = 192, C = new Float64Array(N + 1), S = new Float64Array(N + 1);
  for (let j = 0; j <= N; j++) {
    C[j] = Math.cos(TAU * j / N); S[j] = Math.sin(TAU * j / N);
  }
  const p = {}, q = {}, dyes = ['mint', 'foam', 'sky'];
  let plane, radius;
  function hoop(s, t, out) {
    const j = Math.round(s * N), r = radius * (.76 + .24*t);
    const a = r * C[j], b = r * S[j];
    out.x = plane === 0 ? 0 : plane === 1 ? b : a;
    out.y = plane === 1 ? 0 : plane === 2 ? b : a;
    out.z = plane === 2 ? 0 : plane === 0 ? b : a;
  }
  function rim(t, alpha) {
    hoop(0, t, p);
    for (let j = 1; j <= N; j++) {
      hoop(j / N, t, q);
      g.line(p.x, p.y, p.z, q.x, q.y, q.z, dyes[plane], alpha);
      p.x = q.x; p.y = q.y; p.z = q.z;
    }
  }
  return function update(x, u, act) {
    const H = Math.floor(x);
    let count = 0, paired = 0, double = 0, first = 0;
    radius = x / B;
    for (plane = 0; plane < 3; plane++) {
      g.mesh(N, 8, 'sail', dyes[plane], .25, hoop, true, false);
      rim(1, .9); rim(0, .29);
      for (let j = 0; j < N; j += 8) {
        hoop(j / N, 1, p); hoop(j / N, j % 48 ? .82 : 0, q);
        g.line(p.x, p.y, p.z, q.x, q.y, q.z, dyes[plane], .74);
      }
    }
    for (let h = 1; h <= H; h++) {
      const layer = layers[h];
      count += layer.length;
      for (const v of layer) {
        if (v.pairs) paired++;
        if (v.pairs === 2) double++;
        if (h === H && !v.pairs) first++;
        const fresh = h === H;
        const dye = v.pairs ? fresh ? 'white' : 'mint' : 'pink';
        if (!v.pairs && fresh) g.line(-v.x, -v.y, -v.z, v.x, v.y, v.z, 'floss', .27);
        const size = v.pairs ? fresh ? 3.5 : 1.85 : fresh ? 5.5 : 3.6;
        const alpha = fresh ? .89 : v.pairs ? .38 : .69;
        g.point(v.x, v.y, v.z, dye, alpha, size, fresh);
        g.point(-v.x, -v.y, -v.z, dye, alpha, size, fresh);
      }
    }
    return {
      formula: 'a³ + b³ + c³ + d³ = 0  ·  H ≤ ' + H,
      detail: `${paired} paired · ${count - paired} off · +${layers[H].length} at H=${H}`,
      value: `${count} points`,
      metrics: { bound: x, H, count, paired, off: count - paired, onTwoLines: double,
        shell: layers[H].length, offShell: first, pins: 2 * count }
    };
  };
}, { yaw: [-34, 31], pitch: [23, 36] })); }

// A Fan with Memory
{ P.registerPlate(makeStudy('scaling', function init(g) {
  // Rounded data from (4.1)-(4.2). Keep all 45 updates, including the
  // second lap: identifying step 23 with step 1 would impose periodicity.
  const X = [1.10e-34,1.59e-27,1, 2.25e-42,8.23e-10,1,
             1.01e-42,1,1.11e-8, 1,3.08e-6,1.38e-6];
  const r = [.0232, .193, .784, 3.06e-5], c = [2.41e-4, .815, .185];
  const v = [2.46, .0189, 1], uRow = new Float64Array(4);
  const lap = 22, last = 2*lap + 1;
  const residual = new Float64Array(4 * (last + 1)), norm = new Float64Array(last + 1);
  const peak = new Float64Array(4), colError = new Float64Array(last + 1);
  const states = new Float64Array(12 * (last + 1));
  for (const margin of [r, c]) {
    const total = margin.reduce((a, b) => a + b);
    for (let j = 0; j < margin.length; j++) margin[j] /= total;
  }
  for (let k = 1; k <= last; k++) {
    for (let i = 0; i < 4; i++) {
      const a = 3*i;
      uRow[i] = r[i] / (X[a]*v[0] + X[a+1]*v[1] + X[a+2]*v[2]);
    }
    for (let j = 0; j < 3; j++) {
      let mass = 0;
      for (let i = 0; i < 4; i++) mass += uRow[i]*X[3*i+j];
      v[j] = c[j] / mass;
      let sum = 0;
      for (let i = 0; i < 4; i++) {
        const a = 3*i+j;
        X[a] *= uRow[i]*v[j];
        sum += X[a];
      }
      colError[k] += Math.abs(sum - c[j]);
    }
    states.set(X, 12*k);
    for (let i = 0; i < 4; i++) {
      const a = 3*i, e = X[a] + X[a+1] + X[a+2] - r[i];
      residual[4*k+i] = e;
      norm[k] += Math.abs(e);
      peak[i] = Math.max(peak[i], Math.abs(e));
    }
  }
  const dyes = ['floss', 'ice', 'mint', 'sky'];
  const C = new Float64Array(lap + 1), S = new Float64Array(lap + 1);
  const fold = new Float64Array(4 * (lap + 1));
  const p = {}, q = {};
  let band;
  // A straight pleat between consecutive ribs, curved along its radial
  // grain. The trough of each strip is the row target, four hinges apart.
  function fan(s, t, out) {
    const j = Math.round(lap*s), e = fold[4*j+band];
    const radius = .35 + .276*band + .25*t;
    out.x = radius * C[j];
    out.y = radius * S[j] - .23;
    out.z = .09 * (j % 2 ? -1 : 1) + .52 * e * t * (2-t);
  }
  return function update(x, u, act) {
    const k = Math.floor(x), f = x-k;
    const aperture = Math.PI * (.72 + .74*u);
    for (let j = 0; j <= lap; j++) {
      const angle = (j/lap - .5) * aperture;
      C[j] = Math.sin(angle); S[j] = Math.cos(angle);
      for (let i = 0; i < 4; i++) {
        const a = 4*(k+j)+i, from = residual[a];
        const e = f ? from + f*(residual[a+4]-from) : from;
        fold[4*j+i] = e/peak[i];
      }
    }
    for (band = 0; band < 4; band++) {
      const dye = dyes[band];
      g.mesh(lap, 12, 'sail', dye, .37, fan);
      for (let j = 0; j <= lap; j++) {
        const s = j/lap, end = !j || j === lap;
        fan(s, 1, p); fan(s, 0, q);
        g.line(q.x, q.y, q.z, p.x, p.y, p.z, dye, end ? 1.24 : .33);
        if (end) {
          g.line(p.x, p.y, q.z, p.x, p.y, p.z, 'white', 1.17);
          g.point(p.x, p.y, q.z, 'white', .62, 2.6);
        }
        if (j) {
          fan((j-1)/lap, 1, q);
          g.line(q.x, q.y, q.z, p.x, p.y, p.z, dye, .83);
        }
        const e = fold[4*j+band];
        g.point(p.x, p.y, p.z, end ? 'white' : dye, end ? .92 : .32 + .49*Math.abs(e),
          end ? 5.2 : 1.7 + 2*Math.abs(e), end);
      }
    }
    for (let j = 0; j <= lap; j++) {
      const z = j % 2 ? -.09 : .09;
      g.line(0, -.23, 0, .35*C[j], .35*S[j]-.23, z, 'ice', j % lap ? .32 : .99);
    }
    g.point(0, -.23, 0, 'ice', .94, 6.4);
    let distance = 0;
    for (let a = 12*k; a < 12*(k+1); a++) distance += Math.abs(states[a+12*lap] - states[a]);
    return {
      formula: `BDRS · X${k} versus X${k+lap} · rounded 4×3`,
      detail: `row L1 ${norm[k].toFixed(5)} → ${norm[k+lap].toFixed(5)} · k=${k}`,
      value: `gap ${distance.toExponential(2)}`,
      metrics: { k, next: k+lap, fraction: f, rowL1: norm[k], laterL1: norm[k+lap],
        colL1: colError[k], distance, e1: residual[4*k], e2: residual[4*k+1],
        e3: residual[4*k+2], e4: residual[4*k+3], r4: r[3], c1: c[0] }
    };
  };
}, { yaw: [-22, 26], pitch: [26, -17] })); }

// A Hinge for Ten
{ P.registerPlate(makeStudy('macdonald', function init(g) {
  // French diagrams, read across each row from the highest row down.
  const shapes = [[2, 3], [1, 2, 2]];
  const words = [];
  for (let i = 0; i < 4; i++) for (let j = i+1; j < 5; j++) {
    let word = '';
    for (let k = 0; k < 5; k++) word += k === i || k === j ? '1' : '2';
    words.push(word);
  }
  function score(rows, word) {
    let inversions = 0, arms = 0, major = 0, drops = 0, first = 0;
    for (let r = 0; r < rows.length; r++) {
      const end = first + rows[r];
      for (let k = first; k < end; k++) {
        const col = k - first;
        for (let j = k+1; j < end; j++) if (word[k] > word[j]) inversions++;
        if (r+1 === rows.length) continue;
        for (let j = 0; j < col; j++) if (word[k] > word[end+j]) inversions++;
        if (word[k] > word[end+col]) {
          drops |= 1 << k;
          arms += end-k-1;
          major++;
          for (let j = 0; j < r; j++) if (rows[j] > col) major++;
        }
      }
      first = end;
    }
    return { inv: inversions-arms, maj: major, arms, inversions, drops };
  }
  const left = words.map(w => score(shapes[0], w)), right = words.map(w => score(shapes[1], w));
  const pair = new Int8Array(words.length), used = new Uint8Array(words.length);
  for (let i = 0; i < words.length; i++) {
    const j = right.findIndex((b, n) => !used[n] && b.inv === left[i].maj && b.maj === left[i].inv);
    if (j < 0) throw new Error('Unpaired filling ' + words[i]);
    pair[i] = j; used[j] = 1;
  }
  const p = {}, q = {}, N = 80;
  const height = i => .81 - .18*i;
  let side, open, base, level, fold, twist, strand;
  function tile(s, t, out) {
    const d = s-.5;
    out.x = base + .455*d*open;
    out.y = level + .455*(t-.5);
    out.z = fold + twist*d + .035*(1-4*d*d)*Math.sin(Math.PI*t);
  }
  function panel(which, index, stats) {
    side = which ? 1 : -1;
    const rows = shapes[which], word = words[index];
    let k = 0;
    for (let r = 0; r < rows.length; r++) {
      level = .47*((rows.length-1)/2-r);
      for (let j = 0; j < rows[r]; j++, k++) {
        const two = word[k] === '2', falling = stats.drops & (1 << k);
        const dye = two ? 'sky' : 'floss';
        base = side*(.56 + .235*open*rows[rows.length-1]) +
          .47*open*(j - .5*(rows[rows.length-1]-1));
        twist = (j % 2 ? -1 : 1)*side*.455*Math.sqrt(1-open*open);
        fold = .17*side*level;
        g.mesh(12, 10, 'sail', dye, .44, tile);
        for (let h = 0; h <= 1; h++) {
          tile(0,h,p); tile(1,h,q);
          g.line(p.x,p.y,p.z,q.x,q.y,q.z,falling && !h ? 'mint' : dye,falling && !h ? 1.27 : .76);
          tile(h,0,p); tile(h,1,q);
          g.line(p.x,p.y,p.z,q.x,q.y,q.z,dye,.63);
        }
        for (let h = 0; h <= +two; h++) {
          tile(.5,two ? .34+.32*h : .5,p);
          g.point(p.x,p.y,p.z,'white',.91,4.6,true);
        }
        if (falling) {
          tile(.5,.19,p);
          g.line(p.x,p.y,p.z,p.x,p.y-.17,p.z,'mint',1.22);
          g.point(p.x,p.y-.17,p.z,'mint',.92,4.1,true);
        }
      }
    }
  }
  function thread(s, t, out) {
    const arch = 4*t*(1-t);
    out.x = .94*(t-.5);
    out.y = height(strand) + .18*(strand-pair[strand])*t + (s-.5)*(.036+.084*arch);
    out.z = arch*(.22 + .048*strand);
  }
  return function update(x, u, act) {
    const i = Math.round(x)-1, j = pair[i], a = left[i], b = right[j];
    open = .64 + .35*Math.sin(Math.PI*u);
    panel(0, i, a); panel(1, j, b);
    for (strand = 0; strand < words.length; strand++) {
      const hit = i === strand, dye = hit ? 'mint' : 'ice';
      if (hit) g.mesh(6, N, 'sail', dye, .51, thread);
      thread(.5,0,p);
      for (let k = 1; k <= N; k++) {
        thread(.5,k/N,q);
        g.line(p.x,p.y,p.z,q.x,q.y,q.z,dye,hit ? 1.16 : .23);
        p.x = q.x; p.y = q.y; p.z = q.z;
      }
      for (let h = 0; h <= 1; h++) {
        thread(.5,h,p);
        g.point(p.x,p.y,p.z,dye,hit ? .92 : .55,hit ? 5.7 : 2.65,hit);
      }
    }
    g.point(-.47,height(x-1),0,'white',.83,3.8);
    return {
      formula: `inv, maj   (${a.inv}, ${a.maj}) → (${b.inv}, ${b.maj})`,
      detail: `${words[i]} → ${words[j]} · ${a.inversions} attacks − ${a.arms} arm`,
      value: `pair ${i+1} / 10`,
      metrics: { index:i+1, partner:j+1, source:+words[i], image:+words[j], inv:a.inv, maj:a.maj,
        imageInv:b.inv, imageMaj:b.maj, attacks:a.inversions, arms:a.arms, pairs:pair.length }
    };
  };
}, { yaw: [-9, 12], pitch: [9, -8] })); }

// The Unbroken Spoke
{ P.registerPlate(makeStudy('jacobson', function init(g) {
  // w = 4z. Removing m terms and a fraction f of the next one gives
  // (w-1) Bor(tail) = w^(m+1) (1-f+fw). Evaluate this polynomial even
  // at w = 1, where the unmodified Borel transform has its pole.
  const N = 352, M = 24;
  const C = new Float64Array(N + 1), S = new Float64Array(N + 1);
  const re = new Float64Array(N + 1), im = new Float64Array(N + 1);
  const power = new Float64Array(M + 1);
  const p = {}, q = {};
  for (let j = 0; j <= N; j++) {
    C[j] = Math.cos(TAU*j/N); S[j] = Math.sin(TAU*j/N);
  }
  let m = -1, f;
  function nacre(s, t, out) {
    const j = Math.round(s*N), k = Math.round(t*M);
    const a = (1-f)*power[k], b = f*power[k]*(.72 + .28*t);
    const x = a*re[j] + b*(re[j]*C[j] - im[j]*S[j]);
    const y = a*im[j] + b*(re[j]*S[j] + im[j]*C[j]);
    const radius = .52 + .67*t + .285*x;
    out.x = C[j]*radius; out.y = S[j]*radius;
    out.z = .48*y + .36*(t-1);
  }
  function hem(t, color, alpha) {
    nacre(0, t, p);
    for (let j = 1; j <= N; j++) {
      nacre(j/N, t, q);
      g.line(p.x, p.y, p.z, q.x, q.y, q.z, color, alpha);
      p.x = q.x; p.y = q.y; p.z = q.z;
    }
  }
  function removedPole(j) {
    const a = Math.sqrt(j)/4;
    return a*Math.exp(a);
  }
  return function update(x, u, act) {
    const whole = Math.floor(x);
    if (m !== whole) {
      m = whole;
      for (let j = 0; j <= N; j++) {
        const angle = (m+1)*TAU*j/N;
        re[j] = Math.cos(angle); im[j] = Math.sin(angle);
      }
      for (let k = 0; k <= M; k++) power[k] = (.72 + .28*k/M) ** (m+1);
    }
    f = x-m;
    const order = m+2;
    g.mesh(N, M, 'sail', 'pink', .4, nacre, true, false);
    hem(0, 'floss', .68); hem(.5, 'pink', .34); hem(1, 'floss', 1.04);
    // Radial spokes sample the same shell; the fixed white spoke is
    // the positive real radius ending at the cancelled pole.
    for (let j = 0; j < N; j += 8) {
      const s = j/N;
      nacre(s, 0, p);
      for (let k = 1; k <= M; k++) {
        nacre(s, k/M, q);
        g.line(p.x, p.y, p.z, q.x, q.y, q.z, j ? 'floss' : 'white', j ? .22 : 1.17);
        p.x = q.x; p.y = q.y; p.z = q.z;
      }
      const crest = (1-f)*re[j] + f*(re[j]*C[j] - im[j]*S[j]);
      g.point(p.x, p.y, p.z, j ? 'pink' : 'white', .62 + .26*crest,
        j ? 3.3 + 1.45*crest : 7.4, crest > .56);
    }
    // A separate finite comparison: degrees 0..7 in C[t]/(t^8).
    // Count available monomials of J^order, not terms in the tensor.
    let dimension = 0;
    for (let j = 0; j < 8; j++) {
      const i = j*N/8, live = j >= order;
      if (live) dimension++;
      const dye = live ? 'mint' : 'ice', r = live ? .32 : .225;
      g.line(.13*C[i], .13*S[i], -.33, r*C[i], r*S[i], -.33, dye, live ? .98 : .28);
      g.point(r*C[i], r*S[i], -.33, dye, live ? .87 : .31, live ? 4.8 : 2, live);
    }
    const sample = -(1 - .5*f) * 2 ** (-m);
    return {
      formula: '(w−1) Bor(tail) → 1 as w → 1',
      detail: `tail starts at t^${order} · mod t⁸: dim J^${order} = ${dimension}`,
      value: `cut ${Number(x.toFixed(2))}`,
      metrics: { cut: x, removed: m, fraction: f, order, dimension, limit: re[0]*(1-f+f*C[0]),
        borelAtEighth: sample, delta1: removedPole(1), delta2: removedPole(2), delta3: removedPole(3) }
    };
  };
}, { yaw: [-19, 18], pitch: [18, -13] })); }

// Five Broken Combs
{ P.registerPlate(makeStudy('approx_groups', function init(g) {
  const A = [], shifts = [-8,-2,0,2,8];
  for (let i = -8; i <= 8; i++) if (Math.abs(i) !== 1) A.push(i);
  function sum(S,T) {
    const result = new Set();
    for (const a of S) for (const b of T) result.add(a+b);
    return result;
  }
  const two = sum(A,A), three = sum(two,A), four = sum(two,two), cover = sum(shifts,A);
  const reps = new Uint8Array(33), hits = new Uint8Array(33);
  for (const a of A) {
    for (const b of A) reps[16+a+b]++;
    for (const h of shifts) hits[16+a+h]++;
  }
  let covered = 0, inThree = 0;
  for (const i of two) if (cover.has(i)) covered++;
  for (const h of shifts) if (three.has(h)) inThree++;
  const dyes = ['mint','sky','ice','sky','mint'], p = {}, q = {}, base = {};
  let turn, span, lift, shift, layer, tooth, focus, active;
  // All translates use the same angular scale. Only radius and depth
  // distinguish rows; missing teeth leave intact, empty sockets.
  function polar(n, r, out) {
    const angle = turn + n*span;
    const bend = Math.cos(angle*1.8 - turn*3);
    out.x = r*Math.sin(angle);
    out.y = r*Math.cos(angle) - .34;
    out.z = lift*(r-.48)*Math.sin(angle-turn*2) + .09*bend;
  }
  function back(s,t,out) {
    polar(shift + (s-.5)*16.8, layer + .043*(t-.5), out);
    out.z += .023*Math.sin(t*Math.PI);
  }
  function fin(s,t,out) {
    const half = (.37-.32*s*s)*(1+.11*Math.sin(Math.PI*s));
    const r = layer+.02+s*(.138 + (active ? .047 : 0));
    polar(tooth + (2*t-1)*half, r, out);
    out.z += .053*Math.sin(s*Math.PI)*(1-.45*t) + .036*s;
  }
  return function update(x,u,act) {
    focus = Math.round(x);
    span = .089 + .049*Math.sin(Math.PI*u);
    turn = .61*(.5-u);
    lift = .46*Math.cos(Math.PI*u);
    polar(-16,.42,p);
    for (let j = 1; j <= 288; j++) {
      polar(-16+j/9,.42,q);
      g.line(p.x,p.y,p.z,q.x,q.y,q.z,'ice',.65);
      p.x=q.x; p.y=q.y; p.z=q.z;
    }
    for (let i = -16; i <= 16; i++) {
      polar(i,.42,p);
      g.point(p.x,p.y,p.z,i === focus ? 'white' : 'ice',i === focus ? 1 : .67,i === focus ? 6 : 2.4,i === focus);
    }
    polar(focus,.42,base);
    for (let h = 0; h < shifts.length; h++) {
      shift = shifts[h];
      layer = .52+.232*h;
      g.mesh(112,5,'sail',dyes[h],.43,back);
      back(0,0,p);
      for (let j = 1; j <= 128; j++) {
        back(j/128,0,q);
        g.line(p.x,p.y,p.z,q.x,q.y,q.z,dyes[h],.72);
        p.x=q.x; p.y=q.y; p.z=q.z;
      }
      for (let i = -8; i <= 8; i++) {
        tooth = shift+i;
        active = tooth === focus;
        if (Math.abs(i) === 1) {
          polar(tooth,layer-.02,p); polar(tooth,layer+.025,q);
          g.line(p.x,p.y,p.z,q.x,q.y,q.z,'pink',.94);
          continue;
        }
        const dye = active ? 'floss' : dyes[h];
        g.mesh(12,5,'petal',dye,active ? .79 : .39,fin);
        for (let edge = 0; edge <= 1; edge++) {
          fin(0,edge,p);
          for (let j = 1; j <= 10; j++) {
            fin(j/10,edge,q);
            g.line(p.x,p.y,p.z,q.x,q.y,q.z,dye,active ? .94 : .43);
            p.x=q.x; p.y=q.y; p.z=q.z;
          }
        }
        fin(1,.5,p);
        g.point(p.x,p.y,p.z,active ? 'white' : dye,active ? 1 : .54,active ? 6.3 : 2.5,active);
        if (active) {
          g.line(base.x,base.y,base.z,p.x,p.y,p.z,'floss',1.04);
          base.x=p.x; base.y=p.y; base.z=p.z;
        }
      }
    }
    // A floating needle follows the continuous ruler, not an extra sum.
    polar(x,.29,p); polar(x,.39,q);
    g.line(p.x,p.y,p.z,q.x,q.y,q.z,'white',1);
    const index = 16+focus;
    return {
      formula: `2A ⊆ X+A · |2A|=${two.size} · |4A|=${four.size}`,
      detail: `${hits[index]} of 5 combs · ${reps[index]} ordered sums`,
      value: `sum = ${focus}`,
      metrics: { target:focus, hits:hits[index], reps:reps[index], size:A.length, K:shifts.length,
        two:two.size, three:three.size, four:four.size, union:cover.size, covered, inThree }
    };
  };
}, { yaw: [-12, 13], pitch: [14, -11] })); }

// A single explicit mixing step on eight periodic sites, followed by
// independent signs with amplitudes frozen at the INPUT. One closed
// ribbon per equally likely outcome, not a simulated continuum path.
{ P.registerPlate(makeStudy('heat_law', function init(g) {
  const sites = 8, words = 16, eps = 1/32, average = 5/64;
  const initial = [0, 1/4, 0, 1/16, 0, 1/4, 0, 1/16];
  const mean = new Float64Array(sites), sigma = new Float64Array(sites);
  const values = new Float64Array(words * sites);
  const small = P.isNarrow(), arc = small ? 20 : 32, steps = sites * arc;
  const cx = new Float64Array(steps+1), cz = new Float64Array(steps+1);
  const blend = new Float64Array(arc), height = new Float64Array(steps+1);
  const metrics = {}, result = { formula: '', detail: '', value: '', metrics };
  const fmt = v => String(+v.toPrecision(4));
  let radius;
  for (let i = 0; i < sites; i++) {
    mean[i] = (initial[(i+7)%8] + 2*initial[i] + initial[(i+1)%8]) / 4;
  }
  for (let j = 0; j <= steps; j++) {
    const a = TAU * (j % steps) / steps - PI/4;
    cx[j] = Math.cos(a); cz[j] = -Math.sin(a);
  }
  for (let j = 0; j < arc; j++) blend[j] = .5 - .5 * Math.cos(PI*j/arc);

  // Heights are in the same linear units on every strand. Half-cosine
  // interpolation joins samples without overshooting or adding extrema.
  function band(u, v, p) {
    const j = Math.round(steps*u), r = radius + .031*(v-.5);
    p.x = r*cx[j]; p.y = height[j]; p.z = r*cz[j];
  }
  function thread(offset, color, intensity) {
    const r = radius + offset;
    let x = r*cx[0], y = height[0], z = r*cz[0];
    for (let j = 1; j <= steps; j++) {
      const nx = r*cx[j], ny = height[j], nz = r*cz[j];
      g.line(x,y,z, nx,ny,nz, color, intensity);
      x = nx; y = ny; z = nz;
    }
  }
  function weave(word, emphasis) {
    const start = word*sites;
    radius = .79 + .041*word;
    for (let i = 0; i < sites; i++) {
      const a = values[start+i], b = values[start+(i+1)%sites];
      for (let j = 0; j < arc; j++) height[i*arc+j] = 10*(mix(a,b,blend[j]) - average);
    }
    height[steps] = height[0];
    const outside = !word || word === words-1;
    const color = word & 1 ? 'sky' : 'mint';
    g.mesh(steps, 2, 'sail', color, outside ? .35 : .18, band, true, false);
    thread(-.0155, color, outside ? .57 : .23);
    thread(.0155, outside ? 'ice' : color, outside ? .73 : .34);
    if (!small) thread(0, color, .16);
    for (let i = 1; i < sites; i += 2) {
      const j = i*arc, upper = values[start+i] > mean[i];
      g.point(radius*cx[j], height[j], radius*cz[j], upper ? 'sky' : 'mint',
        emphasis * (outside ? .86 : .45), outside ? 3.1 : 1.9, outside);
    }
  }
  return function update(x, u, act) {
    let predicted = 0;
    for (let i = 0; i < sites; i++) {
      // At gamma = 0 the positive sites have unit noise, never the zeros.
      const r = initial[i];
      sigma[i] = r === 0 ? 0 : r ** x;
      predicted += sigma[i] * sigma[i];
    }
    let total = 0, variance = 0, minimum = Infinity;
    for (let word = 0; word < words; word++) {
      let mass = 0;
      for (let i = 0; i < sites; i++) {
        const sign = word & (1 << (i >> 1)) ? 1 : -1;
        const value = mean[i] + sign*eps*sigma[i];
        values[word*sites+i] = value;
        mass += value;
        if (value < minimum) minimum = value;
      }
      total += mass;
      const delta = (mass - sites*average)/eps;
      variance += delta*delta;
    }
    variance /= words;
    // One radial seam per deterministic site. Mark the mean at every
    // active site between the two possible heights on the outside rim.
    const rim = .79 + .041*(words-1);
    for (let i = 0; i < sites; i++) {
      const j = i*arc, y = 10*(mean[i] - average), dx = cx[j], dz = cz[j];
      const x1 = rim*dx, z1 = rim*dz;
      if (sigma[i] === 0) {
        g.line(.79*dx, y, .79*dz, x1, y, z1, 'ice', 1.09);
        g.point(x1, y, z1, 'white', .91, 4.1, true);
      } else {
        const gap = 10*eps*sigma[i];
        g.line(x1, y-gap, z1, x1, y+gap, z1, 'pink', .91);
        g.point(x1, y, z1, 'pink', .84, 3.4, true);
        g.point(x1, y-gap, z1, 'mint', .83, 3.1, true);
      }
    }
    const emphasis = P.REDUCED_MOTION || act === 2 ? 1 : .83;
    for (let word = 0; word < words; word++) weave(word, emphasis);
    metrics.gamma = x; metrics.outcomes = words;
    metrics.zeroSites = 4; metrics.zeroSiteMean = mean[0];
    metrics.highSigma = sigma[1]; metrics.lowSigma = sigma[3];
    metrics.meanMass = total/words; metrics.minValue = minimum;
    metrics.normalizedVariance = variance;
    metrics.massVariance = variance*eps*eps;
    metrics.varianceError = Math.abs(variance - predicted);
    result.formula = x === 0 ? 'A(0) = 0 · A(r) = 1 for r > 0'
      : 'A(0) = 0 · A(r) = r^(2γ) for r > 0';
    result.detail = '16 outcomes · Var(32ΣU′) = ' + fmt(variance);
    result.value = 'σ(1/16) ' + fmt(sigma[3]);
    return result;
  };
}, { yaw: [-16, 18], pitch: [38, 55], axis: [0, .25, .5] })); }

// Three Zero Spines
{ P.registerPlate(makeStudy('skolem', function init(g) {
  // One integer recurrence, evaluated only at indices 0 through 36.
  const terms = [0,-4,9,0,-3,8], zeros = [], counts = [0,0,0];
  for (let i = 6; i <= 36; i++) terms.push(2*terms[i-3]-terms[i-6]);
  for (let i = 0; i <= 36; i++) {
    if (terms[i] === 0) counts[i%3]++;
    zeros.push(counts.slice());
  }
  const p = {}, q = {}, tip = {}, colors = ['pink','floss','ice'];
  const unit = .058, pitch = 1.215/12;
  let arm, twist, spin, index, length, reach, end;
  let bx, by, bz, ux, uy, delta, selected;

  // A local measuring frame at each term. Only the comb teeth use the
  // signed unit scale; the silk running along a branch is its binding.
  function frame(j, side, depth, out) {
    const h = j/12, r = .265 + 1.215*h;
    const a = spin + arm*TAU/3 + twist*(h-.4);
    const c = Math.cos(a), s = Math.sin(a);
    out.x = r*c-side*s; out.y = r*s+side*c;
    out.z = .195*Math.sin(4.7*h+arm*TAU/3+spin) + depth;
  }
  function stitch(a,b,dye,gain) {
    g.line(a.x,a.y,a.z,b.x,b.y,b.z,dye,gain);
  }
  function carry(dye,gain) {
    stitch(p,q,dye,gain);
    p.x=q.x; p.y=q.y; p.z=q.z;
  }

  // The outriggers meet at the ends and draw in at the two third marks.
  // Ahead of the clasp there are only guides, never predicted values.
  function binding(s,t,out) {
    const j = -.42+(end+.84)*s;
    const belly = Math.sin(Math.PI*s);
    const rib = Math.sin(3*Math.PI*s);
    const full = .009 + belly*(.071+.059*rib*rib);
    const w = 2*t-1;
    const inset = sm(reach-j+.48);
    // Ease the binding across each change of sign, not the measured tip.
    const room = arm === 0 ? 1 : 1-.81*inset*sm(Math.sign(w)*(terms[arm]+delta*j));
    const side = w*full*room;
    frame(j,side,-.014-.057*w*w*belly+.018*w*rib,out);
    out.alpha = (.31+.69*inset)*(.38+.62*w*w);
  }
  function rails(dye) {
    g.mesh(144,10,'sail',dye,.25,binding);
    for (let lane = -3; lane <= 3; lane++) {
      const t = .5+lane/6, outer = Math.abs(lane) === 3;
      const gain = lane === 0 ? .94 : outer ? .58 : .205;
      const ink = lane === 0 ? dye : outer && arm === 0 ? 'floss' : dye;
      binding(0,t,p);
      for (let k = 1; k <= 144; k++) {
        const s = k/144;
        binding(s,t,q);
        const passed = s*(end+.84) <= reach+.42;
        carry(ink,gain*(passed ? 1 : lane === 0 ? .64 : .53));
      }
    }
    // Two continuous shuttle threads exchange sides at each graduation.
    // Between the eyes on the all-zero branch they make a chain of lenses.
    for (let side = -1; side <= 1; side += 2) {
      binding(.42/(end+.84),.5,p);
      for (let k = 1; k <= end*16; k++) {
        const j = k/16, s = (j+.42)/(end+.84);
        const wave = side*Math.sin(Math.PI*j);
        binding(s,.5+.48*wave,q);
        q.z += .018*wave;
        carry(dye,j > reach ? .18 : arm === 0 ? .52 : .32);
      }
    }
  }

  // Work in one rigid frame per tooth. The centre thread runs from the
  // spine to exactly unit*a[i]; the selvages taper around that thread.
  function local(along,side,depth,out) {
    out.x = bx+ux*along-uy*side;
    out.y = by+uy*along+ux*side;
    out.z = bz+depth;
  }
  function vane(s,t,out) {
    const w = 2*t-1, bow = Math.sin(Math.PI*s);
    const width = pitch*(.305*(1-s)+.211*bow+.028);
    local(w*width,length*s,.08*bow*(1+.32*w-.29*w*w),out);
  }
  function tooth(i) {
    const silk = length < 0 ? 'sky' : 'pink';
    const size = Math.abs(terms[i]);
    const lanes = size < 3 ? 2 : 4;
    g.mesh(28,6,'petal',silk,selected ? .57 : .37,vane);
    for (let lane = 0; lane <= lanes; lane++) {
      const t = lane/lanes, edge = lane === 0 || lane === lanes;
      const dye = !edge && lane*2 === lanes ? (length < 0 ? 'ice' : 'floss') : silk;
      const gain = edge ? .61 : lane*2 === lanes ? .45 : .19;
      vane(0,t,p);
      for (let k = 1; k <= 24; k++) {
        vane(k/24,t,q);
        carry(dye,selected ? gain*1.35 : gain);
      }
    }
    // The short weft cuts divide actual units. A longer fifth cut lets a
    // reader find the 5+4 in the longest tooth without counting from zero.
    for (let k = 1; k < size; k++) {
      const s = k/size, fifth = k === 5;
      vane(s,fifth ? 0 : .21,p); vane(s,fifth ? 1 : .79,q);
      stitch(p,q,fifth ? 'white' : silk,fifth ? .78 : .44);
    }
    vane(1,.5,tip);
    g.point(tip.x,tip.y,tip.z,silk,.83,selected ? 5 : 3.2,false);
  }

  // A fine continuous hem guides the eye from one already read tip to
  // the next. Stop at a zero instead of bridging a change of sign.
  function hem(i) {
    if (index === 0 || terms[i]*terms[i-3] <= 0) return;
    const old = unit*terms[i-3], dye = length < 0 ? 'sky' : 'pink';
    frame(index-1,old,0,p);
    for (let j = 1; j <= 12; j++) {
      const t = j/12;
      frame(index-1+t,old+(length-old)*t,.025*4*t*(1-t),q);
      carry(dye,selected ? .79 : .49);
    }
  }
  function eye(s,t,out) {
    const a = s*TAU, r = .028+.015*t;
    local(r*Math.cos(a),r*Math.sin(a),.03+.011*Math.sin(t*Math.PI),out);
  }
  function zero() {
    g.mesh(40,4,'tube','pink',.62,eye,true,false);
    eye(0,1,p);
    for (let k = 1; k <= 40; k++) {
      eye(k/40,1,q);
      carry('floss',.93);
    }
    // The satin loops straddle the empty tooth, leaving the scored
    // centre and the two moving clasp tips in different depth planes.
    for (let side = -1; side <= 1; side += 2) {
      local(-.031,.03*side,.03,p);
      for (let k = 1; k <= 24; k++) {
        const t = k/24, b = Math.sin(Math.PI*t);
        local(.031*(2*t-1),side*(.03+.087*b),.03-.051*b,q);
        carry('pink',selected ? .82 : .42);
      }
    }
    local(0,0,.055,tip);
    g.point(tip.x,tip.y,tip.z,'white',.98,selected ? 7.6 : 5.3,true);
  }
  return function update(x,u,act) {
    const n = Math.floor(x), hits = zeros[n];
    spin = .36 + 1.05*u;
    twist = 1.23*Math.cos(Math.PI*u);
    for (arm = 0; arm < 3; arm++) {
      const dye = colors[arm];
      end = Math.floor((36-arm)/3);
      reach = Math.min(end,(x-arm)/3);
      delta = terms[arm+3]-terms[arm];
      rails(dye);
      for (index = 0; index <= end; index++) {
        const i = 3*index+arm;
        if (i > n) {
          frame(index,-.033,0,p); frame(index,.033,0,q);
          stitch(p,q,dye,.49);
          continue;
        }
        selected = i === n;
        length = unit*terms[i];
        const angle = spin+arm*TAU/3+twist*(index/12-.4);
        ux = Math.cos(angle); uy = Math.sin(angle);
        frame(index,0,0,p);
        bx = p.x; by = p.y; bz = p.z;
        if (!length) zero();
        else {
          hem(i);
          tooth(i);
        }
      }
      // Each sliding clasp tracks the same bound, staggered by residue.
      for (let side = -1; side <= 1; side += 2) {
        frame(reach,.056*side,.064,p);
        frame(reach,.09*side,.064,q);
        stitch(p,q,'white',1);
        g.point(p.x,p.y,p.z,arm === n%3 ? 'white' : dye,.8,3,false);
      }
    }
    const total = hits[0]+hits[1]+hits[2];
    return {
      formula: 'a[n+6] = 2a[n+3] − a[n]',
      detail: `Zeros in 0…${n}: ${hits[0]} + ${hits[1]} + ${hits[2]} = ${total}`,
      value: `a[${n}] = ${terms[n]}`,
      metrics: { n, term:terms[n], terms:n+1, zeros:total, class0:hits[0], class1:hits[1], class2:hits[2] }
    };
  };
}, { yaw: [-10, 14], pitch: [12, -15] })); }

// The leaf at a crossing is a translated copy of the actual convex quadrilateral.
{ P.registerPlate(makeStudy('convex_k', function init(g) {
  const X = [-2, -1, 0, 1, 2, .5], Y = [4, 1, 0, 1, 4, 2];
  const quads = [];
  for (let a = 0; a < 3; a++) for (let b = a + 1; b < 4; b++)
    for (let c = b + 1; c < 5; c++) for (let d = c + 1; d < 6; d++)
      quads.push([a, b, c, d]);
  const pigments = ['floss', 'sky', 'pink'];
  // Each chord through two fixed sites has height (i+j)/2 - ij at x=1/2.
  // Compare heights directly, including the exact half-integer ties.
  const chord = new Float64Array(25);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++)
    chord[5 * i + j] = (X[i] + X[j]) * .5 - X[i] * X[j];
  function turn(a, b, c) {
    if (c === 5) return (X[b] - X[a]) * (Y[5] - chord[5 * a + b]);
    if (b === 5) return (X[a] - X[c]) * (Y[5] - chord[5 * a + c]);
    if (a === 5) return (X[c] - X[b]) * (Y[5] - chord[5 * b + c]);
    return (X[b] - X[a]) * (X[c] - X[a]) * (X[c] - X[b]);
  }
  function crosses(a, b, c, d) {
    return turn(a, b, c) * turn(a, b, d) < 0 && turn(c, d, a) * turn(c, d, b) < 0;
  }

  const px = new Float64Array(6), py = new Float64Array(6);
  for (let i = 0; i < 6; i++) {
    px[i] = .44 * X[i]; py[i] = .38 * (Y[i] - 2);
  }
  let A, B, C, D, sx, sy, z;
  function pane(s, t, p) {
    const l = (1 - s) * (1 - t), r = s * (1 - t), f = s * t, b = (1 - s) * t;
    p.x = sx + l * px[A] + r * px[C] + f * px[B] + b * px[D];
    p.y = sy + l * py[A] + r * py[C] + f * py[B] + b * py[D];
    p.z = z;
  }
  function thread(a, b, color, alpha) {
    g.line(px[a] + sx, py[a] + sy, z, px[b] + sx, py[b] + sy, z, color, alpha);
  }
  const p = {}, q = {};
  function rule(s, t, endS, endT, dye, strength) {
    pane(s, t, p); pane(endS, endT, q);
    g.line(p.x, p.y, z, q.x, q.y, z, dye, strength);
  }
  function pin(i) {
    const x = px[i] + sx, y = py[i] + sy;
    const r = i === 5 ? .068 : .048, ink = i === 5 ? 'pink' : 'ice';
    g.line(x - r, y, z, x, y + r, z, ink, 1.09);
    g.line(x, y + r, z, x + r, y, z, ink, 1.09);
    g.line(x + r, y, z, x, y - r, z, ink, 1.09);
    g.line(x, y - r, z, x - r, y, z, ink, 1.09);
  }
  // Store the opposing vertex for each proper crossing. Prefer a
  // slider leaf with a generous smallest corner triangle: near a tie
  // a sliver still counts, but it need not be the plate on display.
  const opposite = new Int8Array(quads.length);
  return function update(x, u, act) {
    Y[5] = x; py[5] = .38 * (x - 2);
    let ties = 0, convex = 0, degenerate = 0, moving = 0;
    for (let a = 0; a < 5; a++) for (let b = 0; b < a; b++) {
      if (x === chord[5 * a + b]) ties++;
    }
    let selected = -1, best = -1;
    for (let i = 0; i < quads.length; i++) {
      const quad = quads[i], a = quad[0], b = quad[1], c = quad[2], d = quad[3];
      opposite[i] = 0;
      if (ties && d === 5 && (!turn(a,b,d) || !turn(a,c,d) || !turn(b,c,d))) {
        degenerate++;
        continue;
      }
      if (crosses(a, b, c, d)) opposite[i] = 1;
      else if (crosses(a, c, b, d)) opposite[i] = 2;
      else if (crosses(a, d, b, c)) opposite[i] = 3;
      else continue;
      convex++;
      if (d === 5) moving++;
      const score = d === 5 ? Math.min(Math.abs(turn(a,b,c)), Math.abs(turn(a,b,d)),
        Math.abs(turn(a,c,d)), Math.abs(turn(b,c,d))) : 0;
      if (score > best) { best = score; selected = i; }
    }

    sx = sy = z = 0;
    g.point(px[5], py[5], 0, 'pink', .93, 6, true);
    g.line(px[5], -.76, 0, px[5], 1.14, 0, 'pink', .16);
    for (let i = 0; i < 6; i++) {
      if (i < 5) g.point(px[i], py[i], 0, 'ice', .8, 3.8, false);
      for (let j = 0; j < i; j++) thread(i, j, i === 5 ? 'pink' : 'ice', i === 5 ? .34 : .19);
    }

    // Keep the fifteen depth slots. Slide just one leaf sideways on
    // its own plane, leaving the gap in the stack and its plumb intact.
    const spread = P.REDUCED_MOTION ? 1 : .72 + .46 * u;
    const lean = P.REDUCED_MOTION ? 0 : .17 * Math.sin(TAU * u);
    for (let i = 0; i < quads.length; i++) {
      const slot = opposite[i];
      if (!slot) continue;
      const quad = quads[i], focus = i === selected, mobile = quad[3] === 5;
      A = quad[0]; B = quad[slot]; C = quad[slot === 1 ? 2 : 1]; D = quad[slot === 3 ? 2 : 3];
      const t = (i + 1) / 15;
      const dye = mobile ? pigments[i % 3] : 'ice';
      const h0 = turn(C, D, A), h1 = turn(C, D, B), ratio = h0 / (h0 - h1);
      const cx = px[A] + ratio * (px[B] - px[A]);
      const cy = py[A] + ratio * (py[B] - py[A]);
      if (focus) {
        sx = sy = z = 0;
        thread(A, B, 'ice', .74); thread(C, D, 'pink', .84);
      }
      sx = focus ? 2.32 : -.18 * t + lean * Math.sin(Math.PI * t);
      sy = .14 * t;
      z = -1.89 * spread * t;
      g.line(cx, cy, 0, cx + sx, cy + sy, z, focus ? 'floss' : dye, focus ? .44 : .054);
      g.point(cx + sx, cy + sy, z, focus ? 'white' : dye, focus ? 1 : .67,
        focus ? 7.8 : mobile ? 3.9 : 3.2, true);
      if (focus) {
        g.mesh(24, 24, 'glass', 'sky', .43, pane, false, false);
        thread(A, C, 'sky', 1.13); thread(C, B, 'ice', 1.13);
        thread(B, D, 'sky', 1.13); thread(D, A, 'ice', 1.13);
        for (let j = 1; j < 16; j++) rule(j / 16, 0, j / 16, 1, 'ice', .1);
        rule(.035, .035, .965, .035, 'ice', .49);
        rule(.965, .035, .965, .965, 'ice', .49);
        rule(.965, .965, .035, .965, 'ice', .49);
        rule(.035, .965, .035, .035, 'ice', .49);
        thread(A, B, 'white', 1.29); thread(C, D, 'pink', 1.32);
        pin(A); pin(B); pin(C); pin(D);
      } else {
        g.mesh(8, 8, 'sail', dye, mobile ? .038 : .022, pane, false, false);
        const line = mobile ? .235 : .165;
        thread(A, C, dye, line); thread(C, B, dye, line);
        thread(B, D, dye, line); thread(D, A, dye, line);
        thread(A, B, 'floss', .115); thread(C, D, 'floss', .115);
      }
    }
    return {
      formula: convex + ' convex sets · ' + convex + ' crossing pairs',
      detail: ties ? degenerate + ' sets have a collinear triple' :
        '5 fixed + ' + moving + ' with the slider · 15 tested',
      value: convex + ' of 15',
      metrics: { height: x, tested: quads.length, convex, moving, ties, degenerate,
        interior: quads.length - convex - degenerate, generalPosition: !ties }
    };
  };
}, { yaw: [-11, 12], pitch: [42, 50], axis: [0, 1.5, 4, 5] })); }

// Two alternating limits on one face of the open probability triangle.
// In the drawing barycentric height is vertical. Depth lifts the joins
// out of the way; only integer stations are iterates of the map.
{ P.registerPlate(makeStudy('denjoy', function init(g) {
  const count = 8, small = P.isNarrow(), lanes = small ? 9 : 15;
  const steps = small ? 36 : 64, base = -.86, rise = 1.86, width = 1.19;
  const px = new Float64Array(count + 1), py = new Float64Array(count + 1);
  const arch = new Float64Array(steps + 1);
  for (let j = 1; j < steps; j++) arch[j] = Math.sin(PI * j / steps);
  for (let n = 0; n <= count; n++) {
    const weight = 2 ** n, sum = 8 + weight;
    px[n] = width * (n % 2 ? -weight : weight) / sum;
    py[n] = base + rise * 8 / sum;
  }
  const metrics = {}, result = { formula: 'F(x,y,z) ∝ (2y, 2x, z)', detail: '', value: '', metrics };
  const fmt = v => String(+v.toPrecision(4));
  let x0, x1, y0, y1, bow, side;
  function silk(t, v, p) {
    const k = side * (.25 + .5 * v);
    p.x = k * mix(x0, x1, t);
    p.y = mix(y0, y1, t);
    p.z = k * bow * Math.sin(PI * t);
    p.alpha = .48 + .52 * v;
  }
  function panel(n, time, gain) {
    x0 = px[n]; x1 = px[n+1]; y0 = py[n]; y1 = py[n+1];
    const front = n % 2 ? -1 : 1;
    bow = front * (.46 + .76 * Math.sqrt((y0 - base) / rise));
    const local = time - n, active = bank(local, .5, .95);
    const dye = side > 0 ? 'mint' : 'sky';
    g.mesh(steps, 4, 'sail', dye, gain * (.11 + .24 * active), silk, false, false);
    for (let j = 0; j < lanes; j++) {
      const k = side * (.25 + .5 * j / (lanes - 1)), middle = j === (lanes - 1) / 2;
      const wt = gain * (middle ? .86 : !j || j === lanes - 1 ? .46 : .16);
      let x = k * x0, y = y0, z = 0;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps, nx = k * mix(x0, x1, t), ny = mix(y0, y1, t), nz = k * bow * arch[i];
        const wake = P.REDUCED_MOTION ? 0 : bank(local, t + .065, .19);
        g.line(x, y, z, nx, ny, nz, middle ? 'ice' : dye, wt * (.52 + .48 * active + .88 * wake));
        x = nx; y = ny; z = nz;
      }
    }
    if (local >= 0 && (local < 1 || n === count - 1)) {
      const cx = mix(x0, x1, local), cy = mix(y0, y1, local);
      const cz = bow * Math.sin(PI * local);
      g.line(side*.25*cx, cy, side*.25*cz, side*.75*cx, cy, side*.75*cz, 'white', .95);
      g.point(side*.5*cx, cy, side*.5*cz, 'white', 1, 4.9, true);
    }
  }
  return function update(x, u, act) {
    const n = Math.floor(x), z = 8 / (8 + 2 ** n), r = n % 2 ? .25 : .75;
    const gain = act === 2 ? 1 : .91;
    // A single unbroken edge holds both subsequences of every orbit.
    g.line(-width, base, 0, width, base, 0, 'mint', 1.19);
    for (side = 1; side >= -1; side -= 2) {
      g.line(0, base + rise, 0, side * width, base, 0, 'ice', .38);
      for (let i = 0; i < count; i++) panel(i, x, gain);
      for (let j = 0; j <= count; j++) {
        const k = .5 * side, hot = j === n;
        const color = side > 0 ? 'mint' : 'sky';
        g.point(k*px[j], py[j], 0, color, hot ? .95 : .37, hot ? 4.4 : 2.3, true);
      }
      const end = side * width * .5;
      g.line(end, base - .042, 0, end, base + .042, 0, 'pink', .93);
      g.point(end, base, 0, 'pink', .92, 3.6, true);
    }
    // The difference of extreme log ratios is the Hilbert distance
    // convention used here. Common projective normalisation drops out.
    const ratio = r / (1 - r);
    metrics.n = n; metrics.height = z;
    metrics.x = r * (1-z); metrics.y = (1-r) * (1-z);
    metrics.hilbert = Math.abs(2 * Math.log(ratio));
    metrics.evenShare = .75; metrics.oddShare = .25;
    metrics.faceGap = rise * z;
    result.detail = 'n = ' + n + ' · x/(x+y) = ' + r + ' · z = ' + fmt(z);
    result.value = 'z = 8/' + (8 + 2 ** n);
    return result;
  };
}, { yaw: [-24, 21], pitch: [19, 31], axis: [0, 2, 4, 8] })); }

// A local linear return model. The drawing cuts the reference orbit open
// so the same transverse frame can be read before and after one circuit.
{ P.registerPlate(makeStudy('energy_surface', function init(g) {
  const small = P.isNarrow(), steps = small ? 96 : 160, lanes = small ? 20 : 36;
  const samples = small ? 72 : 128, scale = .39, radius = 1.42;
  const start = .87, sweep = TAU - 2*start;
  const cx = new Float64Array(steps + 1), cz = new Float64Array(steps + 1);
  const m00 = new Float64Array(steps + 1), m01 = new Float64Array(steps + 1);
  const m10 = new Float64Array(steps + 1), m11 = new Float64Array(steps + 1);
  const metrics = {}, result = { formula: 'det M = 1 · tr M = −5s/2', detail: '', value: '', metrics };
  const fmt = v => String(+v.toPrecision(4));
  const half = steps / 2;
  for (let i = 0; i <= steps; i++) {
    const a = start + sweep * i / steps;
    cx[i] = Math.cos(a); cz[i] = Math.sin(a);
    if (i < half) {
      const phase = PI * i / steps;
      m00[i] = m11[i] = Math.cos(phase);
      m01[i] = Math.sin(phase); m10[i] = -m01[i];
    }
  }
  // First oscillator: (q,p) -> (p,-q). In the second oscillator q''=-4q.
  // At phase theta its first row is (cos theta, sin theta/2) before
  // composition. Supply the requested end sine directly at the last ring.
  function transport(s) {
    const angle = Math.asin(s);
    for (let i = half; i <= steps; i++) {
      const t = angle * (i - half) / half;
      const b = i === steps ? s : Math.sin(t);
      const c = i === steps ? Math.sqrt(1 - s*s) : Math.cos(t);
      m00[i] = -.5*b; m01[i] = c; m10[i] = -c; m11[i] = -2*b;
    }
  }
  function coat(u, v, p) {
    const i = Math.round(u*steps), q = Math.cos(TAU*v), h = Math.sin(TAU*v);
    const r = radius + scale * (m00[i]*q + m01[i]*h);
    p.x = r*cx[i]; p.y = scale*(m10[i]*q + m11[i]*h); p.z = r*cz[i];
    p.alpha = .34 + .46 * Math.abs(q);
  }
  function strand(q, p, dye, weight, light) {
    let x, y, z;
    for (let i = 0; i <= steps; i++) {
      const r = radius + scale*(m00[i]*q + m01[i]*p);
      const nx = r*cx[i], ny = scale*(m10[i]*q + m11[i]*p), nz = r*cz[i];
      if (i) g.line(x,y,z, nx,ny,nz, dye, weight * (1 + light * i/steps));
      if (weight > .7 && i % (steps/4) === 0) {
        const end = i === 0 || i === steps;
        g.point(nx,ny,nz, dye, end ? .95 : .47, end ? 4.2 : 2.3, end);
      }
      x = nx; y = ny; z = nz;
    }
  }
  function hoop(i, ref, dye, weight) {
    let x, y, z;
    for (let j = 0; j <= samples; j++) {
      const a = TAU*j/samples, q = Math.cos(a), p = Math.sin(a);
      const r = radius + scale*(ref ? q : m00[i]*q + m01[i]*p);
      const nx = r*cx[i], ny = scale*(ref ? p : m10[i]*q + m11[i]*p), nz = r*cz[i];
      if (j && (!ref || j%4 < 2)) g.line(x,y,z, nx,ny,nz, dye, weight);
      x = nx; y = ny; z = nz;
    }
  }
  // A real eigenline is drawn at the exit only. Its white cross-tick
  // marks the unit radius; the coloured tip is the image of +v under M.
  function eigen(q, p, lambda, dye) {
    const inv = scale/Math.hypot(q,p), dx = q*inv*cx[steps], dy = p*inv, dz = q*inv*cz[steps];
    const x = radius*cx[steps], z = radius*cz[steps];
    const tx = -.073*dy*cx[steps], ty = .073*q*inv, tz = -.073*dy*cz[steps];
    const ex = x + lambda*dx, ey = lambda*dy, ez = z + lambda*dz;
    g.line(x+dx,dy,z+dz, ex,ey,ez, dye, 1.12);
    g.line(x+dx-tx,dy-ty,z+dz-tz, x+dx+tx,dy+ty,z+dz+tz, 'white', 1.21);
    g.point(ex,ey,ez, dye, .97, 4.7, true);
  }
  return function update(x, u, act) {
    transport(x);
    const a = m00[steps], b = m01[steps], c = m10[steps], d = m11[steps];
    const det = a*d - b*c, trace = a+d;
    const disc = trace*trace - 4; // determinant exactly one before rounding
    const root = Math.sqrt(Math.abs(disc)) / 2;
    const large = trace/2 - (disc > 0 ? root : 0);
    const smallRoot = trace/2 + (disc > 0 ? root : 0);
    const strength = P.REDUCED_MOTION ? .93 : act === 1 ? 1 : .83;
    g.point(radius*cx[steps],0,radius*cz[steps], 'white', .96, 4, true);
    g.mesh(steps, 32, 'sail', 'floss', .22, coat, false, true);
    strand(0, 0, 'ice', .36, 0);
    for (let i = 0; i < lanes; i++) {
      const angle = TAU*i/lanes, q = Math.cos(angle), p = Math.sin(angle);
      const principal = (4*i) % lanes === 0;
      const color = Math.abs(q) > .7 ? 'sky' : 'pink';
      strand(q, p, color, principal ? .81 : .21*strength, .32*x);
    }
    for (let j = 0; j <= 8; j++) {
      const border = !j || j === 8;
      hoop(j*steps/8, false, border ? 'ice' : 'floss', border ? .96 : j === 4 ? .59 : .24);
    }
    if (x > 0) hoop(steps, true, 'ice', .38);
    if (disc >= 0) eigen(b, large-a, large, 'pink');
    if (disc > 0) eigen(smallRoot-d, c, smallRoot, 'sky');
    metrics.s = x; metrics.angleRad = Math.asin(x);
    metrics.m00 = a; metrics.m01 = b; metrics.m10 = c; metrics.m11 = d;
    metrics.det = det; metrics.trace = trace; metrics.discriminant = disc;
    metrics.real1 = large; metrics.real2 = smallRoot;
    metrics.imagAbs = disc < 0 ? root : 0;
    metrics.spectralRadius = disc > 0 ? -large : 1;
    metrics.eigenlines = disc > 0 ? 2 : disc === 0 ? 1 : 0;
    result.value = disc > 0 ? 'hyperbolic' : disc < 0 ? 'elliptic' : 'parabolic';
    result.detail = disc > 0 ? 'λ ≈ ' + fmt(large) + ', ' + fmt(smallRoot) + ' · two lines'
      : disc < 0 ? 'tr ≈ ' + fmt(trace) + ' · |λ| = 1 · no real line' : 'λ = −1 twice · one real line';
    return result;
  };
}, { yaw: [-9, 9], pitch: [44, 57], axis: [0, .4, .8, 1] })); }

// Root is a singleton group. Each of three further groups offers a left
// or a right terminal. Charge the path union, not three separate walks.
{ P.registerPlate(makeStudy('steiner', function init(g) {
  const costs = [1, 3, 6, 5, 2, 1], dyes = ['sky', 'floss', 'mint'];
  const base = new Uint8Array(8), alone = new Float64Array(6);
  for (let m = 0; m < 8; m++) {
    for (let j = 0; j < 3; j++) base[m] += costs[j + ((m >> j) & 1) * 3];
  }
  const p = {}, q = {};
  let ax, ay, az, bx, by, bz, nx, ny, depth, curve, gauge;
  function aimStem(x0, y0, z0, x1, y1, z1, bow, dz, w) {
    ax = x0; ay = y0; az = z0; bx = x1; by = y1; bz = z1;
    const inv = 1 / Math.hypot(bx - ax, by - ay);
    nx = (ay - by) * inv; ny = (bx - ax) * inv;
    curve = bow; depth = dz; gauge = w;
  }
  function silk(t, v, out) {
    const f = Math.sin(Math.PI * t), w = 2 * v - 1;
    const r = f * (curve + gauge * w * (.43 + t));
    out.x = ax + t * (bx - ax) + nx * r;
    out.y = ay + t * (by - ay) + ny * r;
    out.z = az + t * (bz - az) + f * (depth + gauge * (1 - w * w) * .68);
  }
  function draw(dye, selected, blade) {
    const gain = selected ? 1 : .28;
    g.mesh(48, 8, 'sail', dye, gain * (blade ? .34 : .23), silk, false, false);
    const lanes = blade ? 12 : 4;
    for (let j = 0; j <= lanes; j++) {
      const v = j / lanes;
      silk(0, v, p);
      const alpha = gain * (j === 0 || j === lanes ? .61 : v === .5 ? .7 : .16);
      for (let i = 1; i <= 48; i++) {
        silk(i / 48, v, q);
        g.line(p.x, p.y, p.z, q.x, q.y, q.z, dye, alpha);
        p.x = q.x; p.y = q.y; p.z = q.z;
      }
    }
  }
  function slash(t, half, dye, alpha) {
    silk(t, .5, p);
    g.line(p.x - nx * half, p.y - ny * half, p.z, p.x + nx * half, p.y + ny * half, p.z, dye, alpha);
  }
  const fmt = x => String(+x.toFixed(3));
  return function update(x, u, act) {
    const right = 8 - x;
    let tree = 0, best = Infinity, ties = 0;
    for (let m = 0; m < 8; m++) {
      const price = base[m] + (m === 0 ? x : m === 7 ? right : 8);
      if (price < best) { tree = m; best = price; ties = 1; }
      else if (price === best) ties++;
    }
    // Compare the union made by picking the cheapest root path in each group.
    let greedy = 0;
    for (let j = 0; j < 3; j++) {
      alone[j] = x + costs[j]; alone[j + 3] = right + costs[j + 3];
      if (alone[j + 3] < alone[j]) greedy |= 1 << j;
    }
    const separate = base[greedy] + (greedy === 0 ? x : greedy === 7 ? right : 8);
    const flex = P.REDUCED_MOTION ? 0 : 2 * u - 1;
    g.point(0, -1.04, 0, 'white', .91, 5.6, true);
    for (let side = 0; side < 2; side++) {
      const sign = 2 * side - 1, fee = side ? right : x;
      const used = side ? tree !== 0 : tree !== 7;
      const hx = sign * .53, hy = -.27 + .185 * sign * flex, hz = sign * .13;
      aimStem(0, -1.04, 0, hx, hy, hz, sign * .14, .13, .049);
      draw('mint', used, false);
      // A price sleeve advances over eight equally spaced cuts on each stem.
      for (let j = 1; j <= 8; j++) slash(j / 9, .066, j <= fee ? 'mint' : 'ice', j <= fee ? .74 : .19);
      silk((fee + .5) / 9, .5, p);
      g.point(p.x, p.y, p.z, 'floss', used ? .83 : .41, 3.4, used);
      g.point(hx, hy, hz, 'mint', used ? .85 : .32, used ? 4.7 : 3, used);
      for (let j = 0; j < 3; j++) {
        const on = ((tree >> j) & 1) === side, dye = dyes[j];
        const phi = -.32 + .64 * j + .085 * sign * flex;
        const vx = sign * Math.sin(phi), vy = Math.cos(phi);
        const length = .55 + .08 * vy, h = .43 + .13 * vy;
        const tx = hx + vx * length, ty = hy + vy * length, tz = hz + .14 * (j - 1);
        aimStem(hx, hy, hz, tx, ty, tz, sign * (.085 - .027 * j), -.09, .024);
        draw(dye, on, false);
        const price = costs[3 * side + j];
        for (let k = 1; k <= price; k++) slash(.14 + .72 * k / (price + 1), .038, dye, on ? .79 : .36);
        const ex = tx + h * vx, ey = ty + h * vy, ez = tz + .21 * sign * flex;
        aimStem(tx, ty, tz, ex, ey, ez, -.052 * sign, .058, on ? .143 : .082);
        draw(dye, on, true);
        // One, two or three marks identify a group without relying on hue.
        for (let k = 0; k <= j; k++) slash(.58 + .09 * (k - j / 2), .052, 'ice', on ? .85 : .42);
        g.point(tx, ty, tz, dye, on ? .89 : .34, on ? 5.4 : 2.6, on);
      }
    }
    return {
      formula: 'Tree ' + fmt(best) + ' · separate picks ' + fmt(separate),
      detail: 'Stems ' + fmt(x) + ' + ' + fmt(right) + ' · ' + ties + (ties === 1 ? ' optimum' : ' optima'),
      value: 'cost ' + fmt(best),
      metrics: { left:x, right, mask:tree, cost:best, ties, twigs:base[tree], greedy, separate,
        saving:separate - best, groups:4, choices:8 }
    };
  };
}, { yaw: [-13, 13], pitch: [9, -8], axis: [0, 2, 5, 8] })); }

// Frostwheel
{ P.registerPlate(makeStudy('hyperfiniteness', function init(g) {
  // Opposite pins project to the same vertex of K5. The two sheets are
  // even and odd; joining opposite parities except antipodes lifts every
  // base edge by the transposition. Steps +1 and +3 list each edge once.
  const N = 64, turn = Math.PI / 5;
  const edges = [];
  for (let i = 0; i < 10; i++) {
    for (let d = 1; d <= 3; d += 2) {
      const j = (i + d) % 10;
      edges.push({ i, j, long: d === 3, enters: Math.max(i, j) + 1 });
    }
  }
  // One new vertex closes every incident edge to earlier pins.
  const inside = new Uint8Array(11), pass = new Uint8Array(11);
  for (const edge of edges) inside[edge.enters]++;
  pass[0] = 1;
  for (let k = 1; k <= 10; k++) {
    inside[k] += inside[k - 1];
    pass[k] = pass[k - 1] && 5 * inside[k] <= 6 * k;
  }

  // Two radial profiles reused ten times. A raised inner hem passes over
  // the next pleat. Both edges of each strip meet exactly at its pins.
  const span = N + 1, profile = new Float64Array(2 * span * 6);
  const wave = new Float64Array(span), bias = new Float64Array(span);
  const sin = new Float64Array(2 * span), cos = new Float64Array(2 * span);
  for (let j = 0; j <= N; j++) {
    const t = j / N;
    wave[j] = j === N ? 0 : Math.sin(Math.PI * t);
    bias[j] = wave[j] * (1 - 2 * t);
    for (let b = 0; b < 2; b++) {
      const phi = (1 + 2 * b) * turn * t, l = b * span + j;
      sin[l] = Math.sin(phi); cos[l] = Math.cos(phi);
    }
  }
  const sx = new Float64Array(10), sy = new Float64Array(10), depth = new Float64Array(10);
  let offset, dx, dy, side;
  function ribbon(s, t, p) {
    const h = offset + 6 * Math.round(s * N), v = 2 * t - 1;
    const a = profile[h] + v * profile[h + 3], b = profile[h + 1] + v * profile[h + 4];
    p.x = dx * a + dy * b;
    p.y = dy * a - dx * b;
    p.z = side * (profile[h + 2] + v * profile[h + 5]);
  }
  const center = {}, hem = {};
  return function update(x, u, act) {
    const k = Math.floor(x), n = inside[k], ok = pass[k];
    const twist = .78 * (u - .5), fold = .09 + .22 * u;
    for (let i = 0; i < 10; i++) {
      const theta = i * turn + twist;
      sx[i] = Math.sin(theta); sy[i] = Math.cos(theta);
      depth[i] = (i & 1 ? -1 : 1) * fold;
    }
    for (let b = 0; b < 2; b++) {
      const bow = b ? -.28 - .48 * u : .32 - .25 * u;
      const width = b ? .076 + .055 * u : .079;
      for (let j = 0; j <= N; j++) {
        const index = b * span + j, h = 6 * index;
        const c = cos[index], s = sin[index], w = wave[j];
        const radius = 1 + bow * w + (b ? .32 : .11) * bias[j];
        profile[h] = radius * c;
        profile[h + 1] = radius * s;
        profile[h + 2] = fold * (1 - 2 * j / N) + (b ? .35 : -.18) * bias[j];
        profile[h + 3] = width * w * c;
        profile[h + 4] = width * w * s;
        profile[h + 5] = (b ? .16 : -.095) * w;
      }
    }
    for (let i = k - 1; i >= 0; i--) {
      g.point(sx[i], sy[i], depth[i], 'white', 1, i === k - 1 ? 7 : 5.4, false);
    }
    for (let i = k; i < 10; i++) g.point(sx[i], sy[i], depth[i], 'sky', .78, 3.5, false);
    for (const edge of edges) {
      const live = edge.enters <= k, long = edge.long;
      const dye = live ? 'ice' : 'sky';
      // The rim carries the silhouette even with just one internal edge.
      // Keep the more crowded inner crossings a step below it.
      const arriving = edge.enters === k + 1 ? x - k : 0;
      const spine = live ? 1.16 : (long ? .47 : .59) + .23 * arriving;
      const selvage = live ? .72 : (long ? .27 : .44) + .13 * arriving;
      offset = long ? span * 6 : 0;
      dx = sx[edge.i]; dy = sy[edge.i]; side = edge.i & 1 ? -1 : 1;
      g.mesh(N, 5, 'glass', dye, live ? .47 : long ? .23 : .29, ribbon, false, false);
      let a = dx, b = dy, c = depth[edge.i], f = a, h = b, l = c;
      for (let j = 1; j <= N; j++) {
        const t = j / N;
        ribbon(t, .5, center);
        ribbon(t, 1, hem);
        // The two wires converge at each pin. Ease the lip there and
        // leave the middle of a live spine to the colored counting bead.
        const lip = Math.min(1, 4 * wave[j], 4 * wave[j - 1]);
        const socket = live && Math.abs(2 * j - 1 - N) < 6;
        g.line(a, b, c, center.x, center.y, center.z, dye, socket ? .38 : spine);
        g.line(f, h, l, hem.x, hem.y, hem.z, dye, selvage * (.15 + .85 * lip));
        a = center.x; b = center.y; c = center.z;
        f = hem.x; h = hem.y; l = hem.z;
        if (live && j === N / 2) g.point(a, b, c, ok ? 'mint' : 'floss', 1, 6.2, true);
        if (live && Math.abs(j - N / 2) === (long ? 4 : 7)) {
          g.line(a, b, c, f, h, l, 'ice', .77);
        }
      }
    }
    return {
      formula: 'max |E[A]| for |A| = ' + k + ' is ' + n,
      detail: '5|E[A]| ≤ 6|A| for all sizes ≤ ' + k + ': ' + (ok ? 'yes' : 'no'),
      value: n + (n === 1 ? ' inner edge' : ' inner edges'),
      metrics: { size: k, internal: n, bound: 6 * k / 5, marginTimesFive: 6 * k - 5 * n,
        passesThroughSize: ok, delta: k / 10, epsilon: .2, edgeDensity: n / k, totalEdges: edges.length }
    };
  };
}, { yaw: [-8, 13], pitch: [16, 7] })); }

// The Doubting Fern
{ P.registerPlate(makeStudy('bayes_modes', function init(g) {
  // Stop after six source symbols. From a nonempty coded prefix c(t)
  // factor out its cylinder weight and the penalty for its existing 00s.
  // Future escape mass in those units: p for an immediate 11, plus the
  // continuation after 10 (same penalty) or 0 (one more overlapping 00).
  const pairs = 6, bits = pairs * 2, rows = [];
  let later = 0, q = 2 ** (-pairs * (pairs + 1) / 2);
  for (let m = pairs; m > 0; m--) {
    const p = 2 ** -m;
    for (let j = 0; j < 2; j++) {
      const n = 2 * m - j, escape = j + later;
      const posterior = 1 / (1 + escape);
      const prefix = '10'.repeat(m).slice(0, n);
      rows[n] = {
        m, q, later, posterior, escape: q * escape,
        formula: 'P(no 11 | ' + prefix + ') = ' + posterior.toFixed(5),
        detail: 'Escape / clean: ' + j + ' now + ' + (+later.toPrecision(4)) + ' later',
        value: (100 * posterior).toFixed(2) + '% clean'
      };
    }
    later = p + .5 * (1 + p) * later;
    q /= p;
  }

  const N = 64, shape = new Float64Array((N + 1) * 6);
  const bow = new Float64Array(N + 1), curl = new Float64Array(N + 1);
  for (let j = 1; j < N; j++) {
    bow[j] = Math.sin(Math.PI * j / N);
    curl[j] = bow[j] * (1 - 2 * j / N);
  }
  const rootX = new Float64Array(bits + 1), rootY = new Float64Array(bits + 1);
  const rootZ = new Float64Array(bits + 1);
  let left, width;
  function sheet(s, t, p) {
    const h = Math.round(s * N) * 6, w = 2 * (left + width * t) - 1;
    p.x = shape[h] + w * shape[h + 3];
    p.y = shape[h + 1] + w * shape[h + 4];
    p.z = shape[h + 2] + w * shape[h + 5];
  }
  function thread(v, color, strength) {
    let a = shape[0], b = shape[1], c = shape[2];
    for (let j = 1; j <= N; j++) {
      const h = j * 6;
      const x = shape[h] + v * shape[h + 3], y = shape[h + 1] + v * shape[h + 4];
      const z = shape[h + 2] + v * shape[h + 5];
      g.line(a, b, c, x, y, z, color, strength);
      a = x; b = y; c = z;
    }
  }
  return function update(x, u, act) {
    const n = Math.floor(x), row = rows[n];
    for (let i = 1; i <= bits; i++) {
      const a = (i - 6.5) * .275;
      rootX[i] = a;
      rootY[i] = .18 * Math.sin(1.9 * a - 3 * u) + .07 * a;
      rootZ[i] = .16 * Math.cos(1.9 * a - 3 * u);
      if (i > 1) g.line(rootX[i - 1], rootY[i - 1], rootZ[i - 1],
        a, rootY[i], rootZ[i], i <= n ? 'white' : 'floss', i <= n ? .98 : .47);
    }
    g.point(rootX[n], rootY[n], rootZ[n], 'white', 1, 6, true);
    for (let i = 1; i <= bits; i++) {
      const sign = i & 1 ? 1 : -1, d = i - x;
      const focus = 1 / (1 + .32 * d * d), lift = .62 + .68 * focus;
      const lean = .31 * (i - 6.5) / 5.5 + .23 * Math.sin(.52 * d);
      const roll = .24 + .47 * Math.cos(.65 * d), p = rows[i].posterior;
      const a = rootX[i], b = rootY[i], c = rootZ[i], active = i === n;
      for (let j = 0; j <= N; j++) {
        const t = j / N, h = j * 6, w = bow[j], f = curl[j];
        const breadth = (.172 + .081 * focus) * w * (.76 + .48 * t);
        shape[h] = a + lean * t * t + .16 * sign * w;
        shape[h + 1] = b + sign * lift * t;
        shape[h + 2] = c + sign * (roll * w - .22 * t) + .29 * f;
        shape[h + 3] = breadth;
        shape[h + 4] = -sign * lean * breadth * t;
        shape[h + 5] = .12 * f + sign * .09 * w;
      }
      const power = .29 + .25 * focus;
      left = 0; width = p;
      g.mesh(N, 6, 'glass', 'floss', power, sheet, false, false);
      if (p < 1) {
        left = p; width = 1 - p;
        g.mesh(N, 6, 'glass', 'sky', power, sheet, false, false);
        thread(1, 'sky', .32 + .39 * focus);
      }
      thread(-1, 'floss', .32 + .39 * focus);
      thread(2 * p - 1, 'white', active ? 1.12 : .38);
      const h = 3 * N, cx = shape[h], cy = shape[h + 1], cz = shape[h + 2];
      const vx = shape[h + 3], vy = shape[h + 4], vz = shape[h + 5];
      const mx = cx + (2 * p - 1) * vx, my = cy + (2 * p - 1) * vy, mz = cz + (2 * p - 1) * vz;
      g.line(cx - vx, cy - vy, cz - vz, mx, my, mz, 'floss', active ? 1.2 : .52);
      if (p < 1) g.line(mx, my, mz, cx + vx, cy + vy, cz + vz, 'sky', active ? 1.2 : .52);
      g.point(mx, my, mz, active ? 'white' : 'floss', .5 + .4 * focus, active ? 6 : 3.2, true);
      if (!active) g.point(a, b, c, 'floss', .54, 2.6, false);
    }
    return {
      formula: row.formula, detail: row.detail, value: row.value,
      metrics: { bitsRead: n, sourceIndex: row.m, horizon: pairs, cleanWeight: row.q,
        escapeWeight: row.escape, immediateRatio: n % 2, laterRatio: row.later,
        posterior: row.posterior, error: 1 - row.posterior }
    };
  };
}, { yaw: [-8, 9], pitch: [10, -7] })); }

// 70 The Split Pinwheel
{ P.registerPlate(makeStudy('longest_paths', function init(g) {
  // The five ranks run from root to tip. Consecutive blades in feed
  // order are two fifths of a turn apart, so the two long arms open out.
  const N = 26, ALL = (1 << N) - 1, adj = new Int32Array(N);
  const pin = (b, j) => 1 + 5 * b + j;
  for (let i = 1; i < N; i++) {
    adj[0] |= 1 << i;
    adj[i] = 1;
    if ((i - 1) % 5) {
      adj[i] |= 1 << (i - 1);
      adj[i - 1] |= 1 << i;
    }
  }
  const stack = new Uint8Array(N), best = new Uint8Array(N);
  const pathEdges = new Int32Array(N), degree = new Uint8Array(N);
  let longest = 0;
  function visit(i, free, depth) {
    stack[depth++] = i;
    if (depth > longest) {
      longest = depth;
      for (let j = 0; j < depth; j++) best[j] = stack[j];
    }
    for (let m = adj[i] & free; m; m &= m - 1) {
      const bit = m & -m;
      visit(31 - Math.clz32(bit), free ^ bit, depth);
    }
  }
  function trace(mask, reverse) {
    longest = 0;
    for (let b = 0; b < 5; b++) for (let j = 4; j >= 0; j--) {
      const i = pin(reverse ? 4 - b : b, j);
      if (mask & (1 << i)) visit(i, mask ^ (1 << i), 0);
    }
    if (mask & 1) visit(0, mask ^ 1, 0);
    for (let k = 0; k < longest; k++) {
      const i = best[k];
      degree[i] = k === 0 || k === longest - 1 ? 1 : 2;
      if (k) {
        const h = best[k - 1];
        pathEdges[h] |= 1 << i;
        pathEdges[i] |= 1 << h;
      }
    }
    return longest;
  }
  const q = trace(ALL, false), cap = Math.ceil(q / 2);
  let cut = -1, A = 0, readout;
  function split(k) {
    cut = k;
    A = 1;
    for (let h = 0; h < k; h++) A |= 1 << pin(h % 5, Math.floor(h / 5));
    pathEdges.fill(0); degree.fill(0);
    const a = trace(A, false), b = trace(ALL ^ A, true), pass = Math.max(a, b) <= cap;
    readout = {
      formula: 'q = ' + q + '   ⌈q/2⌉ = ' + cap + '   ' + (pass ? 'both fit' : 'over limit'),
      detail: 'Longest in vertices: mint ' + a + ' · pink ' + b,
      value: a + ' | ' + b,
      metrics: { q, cap, k, sizeA: k + 1, sizeB: N - 1 - k, pathA: a, pathB: b, pass: +pass }
    };
  }

  // One cut of silk per rim interval. Both the mesh and its stitched
  // boundary use the same sampled sail, including the raised radial fold.
  const S = 24, M = 4 * S, R = 24;
  const X = new Float64Array(M + 1), Y = new Float64Array(M + 1), Z = new Float64Array(M + 1);
  const F = new Float64Array(M + 1), bow = new Float64Array(M + 1);
  const scallop = new Float64Array(M + 1), wave = new Float64Array(M + 1);
  for (let h = 0; h <= M; h++) {
    bow[h] = Math.sin(PI * h / M);
    scallop[h] = Math.sin(PI * (h % S) / S);
    wave[h] = Math.sin(TAU * h / M);
  }
  let first, dx, dy, turn;
  function sail(t, v, p) {
    const h = first + Math.round(t * S);
    p.x = v * X[h]; p.y = v * Y[h];
    p.z = v * (Z[h] + (1 - v) * F[h]);
    p.alpha = v * (.42 + .58 * v);
  }
  function selvedge(t, v, p) {
    const d = (v - .5) * .073;
    if (turn) {
      const h = first + Math.round(t * S);
      p.x = X[h] * (1 + d); p.y = Y[h] * (1 + d);
      p.z = Z[h] + d * F[h];
    } else {
      sail(0, t, p);
      p.x += d * dx; p.y += d * dy;
      p.alpha = 1;
    }
  }
  function stitch(i, j, rim) {
    const cross = ((A >> i) ^ (A >> j)) & 1, lit = pathEdges[i] & (1 << j);
    const dye = cross ? 'ice' : (A & (1 << j)) ? 'mint' : 'pink';
    if (rim) g.mesh(S, 14, 'sail', dye, cross ? .10 : .32, sail);
    if (lit) {
      turn = rim;
      if (!rim) {
        const scale = 1 / Math.hypot(X[first], Y[first]);
        dx = -Y[first] * scale; dy = X[first] * scale;
      }
      g.mesh(S, 6, 'petal', dye, .55, selvedge);
    }
    let x = rim ? X[first] : 0, y = rim ? Y[first] : 0, z = rim ? Z[first] : 0;
    const steps = rim ? S : R;
    for (let s = 1; s <= steps; s++) {
      const h = rim ? first + s : first, v = rim ? 1 : s / steps;
      const xx = v * X[h], yy = v * Y[h], zz = v * (Z[h] + (1 - v) * F[h]);
      if (!cross || s % 4 < 2) g.line(x, y, z, xx, yy, zz, lit ? 'white' : dye,
        lit ? 1.14 : cross ? .26 : rim ? .72 : .43);
      x = xx; y = yy; z = zz;
    }
  }
  const ringX = new Float64Array(33), ringY = new Float64Array(33);
  for (let i = 0; i <= 32; i++) {
    ringX[i] = .071 * Math.cos(TAU * i / 32); ringY[i] = .071 * Math.sin(TAU * i / 32);
  }
  function bead(i, x, y, z) {
    const dye = A & (1 << i) ? 'mint' : 'pink', d = degree[i];
    g.point(x, y, z, d ? 'white' : dye, d ? .96 : .67, !i ? 9 : d ? 6.7 : 4.3, d !== 0);
    if (d === 1) for (let s = 0; s < 32; s++)
      g.line(x + ringX[s], y + ringY[s], z, x + ringX[s + 1], y + ringY[s + 1], z, dye, 1.08);
  }
  return function update(x, u, act) {
    const k = Math.round(x);
    if (k !== cut) split(k);
    bead(0, 0, 0, 0);
    const spin = P.REDUCED_MOTION ? 0 : .83 * (u - .44);
    for (let b = 0; b < 5; b++) {
      const angle = PI / 2 + 2 * TAU * b / 5 + spin;
      for (let h = 0; h <= M; h++) {
        const t = h / M, a = angle + (t - .5) * (1.11 - .43 * u);
        const r = .54 + (.62 + .93 * u) * t + (.70 - .56 * u) * bow[h] + .046 * scallop[h];
        X[h] = r * Math.cos(a); Y[h] = r * Math.sin(a);
        Z[h] = .24 * wave[h] + (.52 - u) * (t - .5);
        F[h] = .72 * scallop[h] - .48 * wave[h];
      }
      for (let j = 0; j < 5; j++) {
        first = j * S;
        const i = pin(b, j);
        stitch(0, i, false);
        if (j < 4) stitch(i, i + 1, true);
        bead(i, X[first], Y[first], Z[first]);
      }
    }
    return readout;
  };
}, { yaw: [-8, 12], pitch: [9, -8], axis: [0, 11, 25] })); }

// Two Steps Home
{ P.registerPlate(makeStudy('modal_paths', function init(g) {
  // A row is a set of destination worlds, not a walk count.
  const R = new Uint8Array(8), two = new Uint8Array(8), four = new Uint8Array(8);
  const bit = i => 1 << (i & 7);
  function square(src, dst) {
    for (let i = 0; i < 8; i++) {
      let row = 0;
      for (let m = src[i]; m; m &= m - 1) row |= src[31 - Math.clz32(m & -m)];
      dst[i] = row;
    }
  }
  function count(mask) {
    let n = 0;
    for (; mask; mask &= mask - 1) n++;
    return n;
  }
  let current = -1, result;
  function frame(k) {
    current = k;
    for (let i = 0; i < 8; i++) R[i] = bit(i + 1) | bit(i + 3);
    for (let j = 0; j < k; j++) R[2 * j] |= bit(2 * j + 5);
    square(R, two); square(two, four);
    let pairs2 = 0, pairs4 = 0, missing = 0, witness = -1;
    for (let i = 0; i < 8; i++) {
      const gap = four[i] & ~two[i];
      pairs2 += count(two[i]); pairs4 += count(four[i]); missing += count(gap);
      if (gap && witness < 0) witness = i;
    }
    result = {
      formula: '□²p → □⁴p   ·   ' + (missing ? 'fails at ' + witness : 'valid on frame'),
      detail: missing + ' of ' + pairs4 + ' pairs lack a two-step route',
      value: k + ' new edges',
      metrics: { k, edges: 16 + k, pairs2, pairs4, missing, witness, valid: +(missing === 0) }
    };
  }

  // A lancet is an unrolled return: left and right feet denote the
  // same world, with one station per edge along the outer rib.
  const N = 112, H = N / 2, Q = N / 4;
  const xArc = new Float64Array(N + 1), yArc = new Float64Array(N + 1);
  const fold = new Float64Array(N + 1), crest = new Float64Array(N + 1);
  for (let i = 0; i <= N; i++) {
    const t = PI * i / N;
    xArc[i] = -Math.cos(t);
    yArc[i] = i === N ? 0 : Math.sin(t);
    fold[i] = Math.sin(2 * t);
    crest[i] = Math.sin(PI * (i % Q) / Q);
  }
  let cx, base, cz, radius, rise, relief, first, span, outer;
  function rib(i, v, p) {
    const x = xArc[i], y = yArc[i], side = v - .5;
    // Near the feet the two routes share a pin; the inner return
    // narrows as it rises, exposing both legs under the tall arch.
    const neck = outer ? 1 : 1 - .6 * y;
    const w = side * (outer ? .51 : .34) * (.36 * y + .64 * crest[i]);
    p.x = cx + radius * x * (neck + w);
    p.y = base + rise * y + radius * y * (w + (outer ? 0 : -.56 * x * x));
    p.z = cz + relief * fold[i] + y * (.32 * side + (outer ? -.08 : .15))
      + .072 * crest[i] * (1 - 4 * side * side);
  }
  function silk(t, v, p) {
    rib(first + Math.round(t * span), v, p);
  }
  const a = {}, b = {};
  function seam(v, ink, strength) {
    rib(first, v, a);
    for (let i = first + 1; i <= first + span; i++) {
      rib(i, v, b);
      g.line(a.x, a.y, a.z, b.x, b.y, b.z, ink, strength);
      a.x = b.x; a.y = b.y; a.z = b.z;
    }
  }
  function station(i, ink, r, target) {
    rib(i, .5, a);
    g.point(a.x, a.y, a.z, ink, target ? .94 : .7, r, target);
  }
  function lancet(pair, right, u, lift) {
    // For i=2j the new +5 comes first; for i+5 it comes last.
    const i = (2 * pair + (right ? 5 : 0)) & 7;
    const closed = (two[i] & bit(i)) !== 0;
    const pitch = .415 + .20 * u, axis = 2.15 * (pair - 1.5) + (right ? .5 : -.5);
    const offset = axis / 3.725;
    cx = pitch * axis;
    base = -.96 + .18 * offset * offset + .08 * lift;
    cz = .39 * offset * offset - .16;
    radius = .40 * pitch;
    relief = (right ? 1 : -1) * (.13 + .12 * lift);
    const roof = 1.68 + .84 * (1 - u) + (.4 - .8 * u) * (1 - offset * offset);
    outer = true; first = 0; span = N; rise = roof + .22 * lift;
    g.mesh(N, 10, 'sail', 'pink', .44, silk);
    seam(0, 'pink', .59); seam(1, 'floss', .68);
    station(0, 'white', 4.9, true);
    station(Q, 'floss', 4.2, false);
    station(H, closed ? 'floss' : 'white', closed ? 5.6 : 7.1, !closed);
    station(3 * Q, 'floss', 4.2, false);
    station(N, 'white', 4.9, true);

    outer = false;
    rise = roof * (.34 + .38 * lift);
    first = closed || right ? 0 : H;
    span = closed ? N : H;
    const ink = closed ? 'mint' : 'ice';
    g.mesh(span, 8, 'glass', ink, closed ? .61 : .29, silk);
    seam(.5, ink, closed ? 1.09 : .66);
    seam(1, ink, closed ? .59 : .31);
    station(H, ink, closed ? 6.7 : 4.3, closed);
    // The missing leg has a fork at its free end, never a phantom edge.
    if (!closed) {
      const dir = right ? 1 : -1;
      for (let j = -1; j <= 1; j += 2)
        g.line(a.x, a.y, a.z, a.x + dir * .056, a.y + .043 * j, a.z, 'ice', .81);
    }
  }
  return function update(x, u, act) {
    const k = Math.round(x);
    if (k !== current) frame(k);
    for (let j = 0; j < 4; j++) {
      const lift = P.REDUCED_MOTION ? +(j < k) : sm(x - j);
      lancet(j, false, u, lift);
      lancet(j, true, u, lift);
    }
    return result;
  };
}, { yaw: [-6, 8], pitch: [5, -5], axis: [0, 2, 4] })); }

// Ninefold Lock
{ P.registerPlate(makeStudy('gilbert_howie', function init(g) {
  // Affine permutations of 37 residues. Words act on the rightmost
  // input first. Closure of the image is a lower bound on the source order.
  const A = x => (26*x + 1) % 37, B = x => 34*x % 37;
  const aInv = x => 10*(x+36) % 37, bInv = x => 12*x % 37;
  const word = [bInv, aInv, B, B, B, A, B, A];
  const orbit = [1], seen = new Uint8Array(37), rings = [];
  let closed = 0, cubes = 0;
  for (const op of word) orbit.push(op(orbit[orbit.length-1]));
  for (let k = 0; k < 37; k++) {
    let y = k;
    for (const op of word) y = op(y);
    if (y === k) closed++;
    if (A(A(A(k))) === k) cubes++;
    if (!k || seen[k]) continue;
    const cycle = [];
    do { seen[y] = 1; cycle.push(y); y = B(y); } while (y !== k);
    rings.push(cycle);
  }
  // Pack z -> mz+c as 37m+c. Append a or b on the left.
  const image = new Set([37]);
  for (const code of image) {
    const m = Math.floor(code/37), c = code%37;
    image.add(37*(26*m%37)+A(c));
    image.add(37*(34*m%37)+B(c));
  }

  const X = new Float64Array(37), Y = new Float64Array(37), Z = new Float64Array(37);
  const N = 180, p = {}, q = {}, dyes = ['mint','sky','foam','mint'];
  let tier, angle, radius, z, start, end, bow;
  function rim(s, t, out) {
    const a = TAU*s + angle, scallop = .5 - .5*Math.cos(9*TAU*s);
    const r = radius - (1-t)*(.046 + .13*scallop);
    out.x = r*Math.cos(a); out.y = r*Math.sin(a);
    out.z = z + .16*scallop*(tier%2 ? -1 : 1) + .07*(1-t);
  }
  function path(t, out) {
    const lobe = 4*t*(1-t);
    out.x = X[start] + t*(X[end]-X[start]) + (start === end ? .19*Math.sin(TAU*t) : 0);
    out.y = Y[start] + t*(Y[end]-Y[start]) + (start === end ? .38*lobe : 0);
    out.z = Z[start] + t*(Z[end]-Z[start]) + bow*lobe;
  }
  return function update(x, u, act) {
    const step = Math.floor(x), current = orbit[step];
    for (tier = 0; tier < rings.length; tier++) {
      const ring = rings[tier], dye = dyes[tier];
      angle = Math.PI/2 + (tier-1.5)*(.16 + .8*u);
      radius = .52 + .26*tier;
      z = (tier-1.5)*(.18 + .47*Math.sin(Math.PI*u));
      g.mesh(N, 7, 'crown', dye, .43, rim, true, false);
      rim(0,1,p);
      for (let k = 1; k <= N; k++) {
        rim(k/N,1,q);
        g.line(p.x,p.y,p.z,q.x,q.y,q.z,dye,.72);
        p.x=q.x; p.y=q.y; p.z=q.z;
      }
      for (let k = 0; k < ring.length; k++) {
        const id = ring[k];
        rim(k/ring.length,1,p);
        X[id]=p.x; Y[id]=p.y; Z[id]=p.z;
        rim((k+.82)/ring.length,1,p);
        rim((k+.7)/ring.length,0,q);
        g.line(p.x,p.y,p.z,q.x,q.y,q.z,dye,.91);
      }
    }
    // Each nontrivial a-orbit is a triangle. The fixed point is ringed.
    for (let i = 0; i < 37; i++) {
      const j = A(i), lit = i === current || i === A(current) || j === current;
      if (i !== j) g.line(X[i],Y[i],Z[i],X[j],Y[j],Z[j],lit ? 'floss' : 'sky',lit ? .84 : .14);
      else for (let k = 0; k < 32; k++) {
        const t = TAU*k/32, h = TAU*(k+1)/32;
        g.line(X[i]+.06*Math.cos(t),Y[i]+.06*Math.sin(t),Z[i],
          X[i]+.06*Math.cos(h),Y[i]+.06*Math.sin(h),Z[i],'floss',.78);
      }
      g.point(X[i],Y[i],Z[i],lit ? 'floss' : 'mint',lit ? .91 : .62,lit ? 5.1 : 3.2,lit);
    }
    for (let k = 0; k < word.length; k++) {
      start = orbit[k]; end = orbit[k+1]; bow = .13 + .04*k;
      path(0,p);
      for (let j = 1; j <= 48; j++) {
        path(j/48,q);
        const passed = k+(j-.5)/48 <= x;
        g.line(p.x,p.y,p.z,q.x,q.y,q.z,passed ? 'white' : 'ice',passed ? 1.24 : .25);
        p.x=q.x; p.y=q.y; p.z=q.z;
      }
      if (k === Math.min(step,7)) {
        path(x-k,p);
        g.point(p.x,p.y,p.z,'white',.91,8.1,true);
      }
    }
    return {
      formula: 'a(z)=26z+1 · b(z)=34z  mod 37',
      detail: `a³ fixes ${cubes} · word fixes ${closed} · image ${image.size}`,
      value: `${step}/8 · z=${current}`,
      metrics: { step, current, cubes, closed, image:image.size, rings:rings.length,
        period:rings[0].length, origin:orbit[0], returned:orbit[8] }
    };
  };
}, { yaw: [-17, 22], pitch: [23, -19] })); }

// The Clearing Gate
{ P.registerPlate(makeStudy('thin_flows', function init(g) {
  // Cross-section at the middle of each vault: one unit of spending
  // takes up .24 units of height. Both banks taper into the same ports.
  const N = 144, half = N / 2, unit = .24;
  const sin = new Float64Array(N + 1), cos = new Float64Array(N + 1);
  const pleat = new Float64Array(N + 1), xx = new Float64Array(N + 1);
  for (let i = 0; i <= N; i++) {
    const a = PI * i / N;
    sin[i] = i === N ? 0 : Math.sin(a);
    cos[i] = Math.cos(a);
    pleat[i] = Math.sin(6 * a) * sin[i];
  }
  let mid, bank, height, roll, bend;
  function position(i, v, p) {
    const f = sin[i], w = bank + height * v;
    p.x = xx[i];
    p.y = f * (mid + w) + bend * pleat[i];
    p.z = f * (roll * cos[i] + w * (.86 * cos[i] + bend * 5) + .16 * (1 - 4 * w * w));
  }
  function cloth(t, v, p) {
    position(Math.round(t * N), v, p);
  }
  const a = {}, b = {};
  function strand(v, ink, weight) {
    position(0, v, a);
    for (let i = 1; i <= N; i++) {
      position(i, v, b);
      g.line(a.x, a.y, a.z, b.x, b.y, b.z, ink, weight);
      a.x = b.x; a.y = b.y; a.z = b.z;
    }
  }
  function band(start, amount, dye, energy) {
    bank = start; height = unit * amount;
    g.mesh(N, 14, 'glass', dye, energy, cloth);
    strand(0, dye, .74);
    strand(1, dye, .74);
    // Each integer interval is one unit, with the final crystal
    // centred in the remaining fraction rather than on the next mark.
    for (let j = 0; j < amount; j++) {
      const part = Math.min(1, amount - j), v = (j + .5 * part) / amount;
      for (let i = half - 4; i <= half + 4; i += 4) {
        position(i, v, a);
        g.point(a.x, a.y, a.z, i === half ? 'white' : dye, (.37 + .54 * part) * (i === half ? 1 : .66),
          i === half ? 3.2 + 2.6 * part : 2.3, i === half);
      }
      if (j) strand(j / amount, dye, .35);
    }
    for (let i = 12; i < N; i += 6) {
      position(i, 0, a); position(i, 1, b);
      g.line(a.x, a.y, a.z, b.x, b.y, b.z, dye, i === half ? .96 : .19);
    }
  }
  function arrow(i, dir, ink) {
    position(i, .5, a);
    position(i - 4 * dir, .5, b);
    const dx = a.x - b.x, dy = a.y - b.y, w = .047 / Math.hypot(dx, dy);
    for (let j = -1; j <= 1; j += 2)
      g.line(a.x, a.y, a.z, b.x - j * w * dy, b.y + j * w * dx, b.z, ink, 1.2);
  }
  const fmt = v => String(+v.toFixed(3));
  return function update(x, u, act) {
    // Clear the two-good market at source price 1. At a tie the
    // ordinary trader spends only the balance required by the source.
    const price = x < 2 ? x / 2 : x <= 5 ? 1 : x / 5;
    const reset = 2 * price, ordinary = x <= 2 ? 0 : x < 5 ? x - 2 : 3 * price;
    const retained = x >= 5 ? 0 : 3 * price - ordinary;
    const spread = 2.07 - .49 * u;
    for (let i = 0; i <= N; i++) xx[i] = -spread * cos[i];
    g.point(-spread, 0, 0, 'white', 1, 9, true);
    g.point(spread, 0, 0, 'ice', 1, 7 + price, true);

    mid = .27 + .49 * price; roll = .54; bend = .048;
    band(-unit * price, reset, 'ice', .53);
    arrow(46, 1, 'white'); arrow(102, 1, 'white');

    mid = -.21 - .28 * price; roll = -.51; bend = -.045;
    const bottom = -1.5 * unit * price;
    if (ordinary > 0) {
      band(bottom, ordinary, 'sky', .54);
      arrow(46, 1, 'white'); arrow(102, 1, 'white');
    }
    if (retained > 0) band(bottom + unit * ordinary, retained, 'floss', .32);

    // The third line is a market return, not another traffic lane.
    mid = -.52 - .72 * price; roll = .28; bend = 0;
    height = .025 + .006 * x; bank = -.5 * height;
    g.mesh(N, 5, 'petal', 'mint', .39, cloth);
    strand(.5, 'mint', .91);
    arrow(116, -1, 'foam'); arrow(28, -1, 'foam');
    for (let j = 0; j < x; j++) {
      const part = Math.min(x - j, 1);
      const i = N - Math.round(N * (j + .5 * part) / x);
      position(i, .5, a);
      g.point(a.x, a.y, a.z, 'mint', .42 + .45 * part, 2.6 + 2.7 * part, true);
    }
    return {
      formula: 'Reset ' + fmt(reset) + ' · ordinary ' + fmt(ordinary),
      detail: 'Sink price ' + fmt(price) + ' · kept at sink ' + fmt(retained),
      value: 'p = ' + fmt(price),
      metrics: { inflow: x, price, reset, ordinary, retained, sinkSupply: 5 * price,
        sinkSpending: x + retained, sourceSpending: reset + ordinary }
    };
  };
}, { yaw: [-11, 12], pitch: [12, -8], axis: [1, 2, 5, 8] })); }

// Four great 2-spheres of the unit round S³. In the plane of azimuth φ,
// the stereographic image has (ρ - b)² + z² = 1 + b², b = c·e(φ).
// Draw only the half with ρ >= 0. Every longitude ends at the same poles.
{ P.registerPlate(makeStudy('four_spheres', function init(g) {
  const small = P.isNarrow(), n = small ? 64 : 112, cuts = small ? 28 : 48;
  const dye = ['sky', 'mint', 'pink', 'ice'];
  const ex = [1, 0, -1, 0], ey = [0, 1, 0, -1];
  const metrics = {}, result = { formula: 'S³ ∩ {w = c·(x,y)} · |c| = d', detail: '', value: '', metrics };
  const fmt = v => String(+v.toPrecision(4));
  let d, index;
  // Strips of actual sphere rather than filled balls. Keep only the forward
  // collar in silk so the six pairwise circles can be read through the gaps.
  function collar(u, v, p) {
    const phi = (v - .5) * 1.44, a = Math.cos(phi), b = Math.sin(phi);
    const h = d * a, r = Math.sqrt(1 + h*h);
    const t = (2*u - 1) * (PI/2 + Math.atan(h));
    const rho = h + r * Math.cos(t);
    p.x = rho * (ex[index]*a - ey[index]*b);
    p.y = rho * (ey[index]*a + ex[index]*b);
    p.z = r * Math.sin(t);
    p.alpha = .22 + .78 * Math.sin(PI*u);
  }
  // A fixed angular step along one circular arc. Close analytically at
  // the poles; no repeated trigonometry or accumulated error at the seam.
  function arc(dx, dy, h, color, power, target) {
    const theta = PI/2 + Math.atan(h), step = 2*theta/n;
    const c = Math.cos(step), s = Math.sin(step);
    let a = -h, z = -1, x = 0, y = 0;
    for (let j = 1; j <= n; j++) {
      const b = j === n ? -h : a*c - z*s, nz = j === n ? 1 : a*s + z*c;
      const nx = (h+b)*dx, ny = (h+b)*dy;
      const exposure = Math.min(1, (h+b)*2.8);
      g.line(x, y, z, nx, ny, nz, color, power * (.14 + .86*exposure));
      if (target && j === n/2) g.point(nx, ny, nz, color, .84, target, true);
      if (target === 5 && j % (n/8) === 0 && j !== n/2 && j < n)
        g.point(nx, ny, nz, color, .49, 2, false);
      a = b; z = nz; x = nx; y = ny;
    }
  }
  return function update(x, u, act) {
    d = x;
    const r = Math.sqrt(1 + d*d), outer = r + d;
    const emphasis = P.REDUCED_MOTION ? 1 : act === 2 ? 1.15 : .94;
    g.point(0, 0, 1, 'white', .98, 5.6, true);
    g.point(0, 0, -1, 'white', .92, 4.6, true);
    for (index = 0; index < 4; index++) {
      const color = dye[index];
      g.mesh(n, 12, 'sail', color, .22, collar, false, false);
      for (let j = 0; j < cuts; j++) {
        // At ±45°, ±90° and ±135° the seam belongs to two shells.
        // Those longitudes are drawn exactly once in the pair pass below.
        if (j && (8*j) % cuts === 0 && j !== cuts/2) continue;
        const angle = TAU*j/cuts, a = Math.cos(angle), b = Math.sin(angle);
        const dx = ex[index]*a - ey[index]*b, dy = ey[index]*a + ex[index]*b;
        const alpha = !j ? .91 : .11 + .16*Math.max(0, a)**2;
        arc(dx, dy, d*a, color, alpha, !j ? 5 : 0);
      }
    }
    // Subtracting two sphere equations leaves a plane perpendicular to
    // c_i - c_j. Its two horizontal directions give one complete circle.
    let pairs = 0, error = 0;
    for (let i = 0; i < 4; i++) for (let j = i+1; j < 4; j++) {
      const ax = ex[i] - ex[j], ay = ey[i] - ey[j];
      const len = Math.sqrt(ax*ax + ay*ay), dx = -ay/len, dy = ax/len;
      const h = d * (ex[i]*dx + ey[i]*dy);
      const other = d * (ex[j]*dx + ey[j]*dy);
      error = Math.max(error, Math.abs(h - other));
      const ink = j-i === 2 ? 'mint' : 'ice';
      arc(dx, dy, h, ink, .69*emphasis, 3);
      arc(-dx, -dy, -h, ink, .69*emphasis, 3);
      pairs++;
    }
    metrics.d = d; metrics.spheres = 4; metrics.pairs = pairs;
    metrics.commonPoles = 2; metrics.imageRadius = r;
    metrics.outerTip = outer; metrics.innerReach = 1/outer;
    metrics.pairPlaneError = error;
    metrics.roundArea = 4*PI;
    result.detail = '4 equators · ' + pairs + ' shared circles · 2 poles';
    result.value = 'radius ' + fmt(r);
    return result;
  };
}, { yaw: [-23, 14], pitch: [16, 33], axis: [.25, .75, 1.5, 2] })); }

// 73 One Tile Left: four a by (a+1) vanes around a single unit square.
{ P.registerPlate(makeStudy('brocard', function init(g) {
  const cases = [];
  let factorial = 6;
  for (let n = 4; n <= 8; n++) {
    factorial *= n;
    const q = factorial / 4, a = Math.floor(Math.sqrt(q)), b = a + 1;
    const m = a + b, missing = a * b - q, gap = 4 * missing;
    cases.push({
      a, b, m, missing, unit: 2 / m,
      formula: n + '! + 1 = ' + (factorial + 1) + ' = ' + m + '²' + (gap ? ' − ' + gap : ''),
      detail: 'Each vane: ' + q + ' of ' + a * b + ' cells' + (gap ? ' · ' + missing + ' short' : ''),
      value: 'n = ' + n + ' · ' + (gap ? 'gap ' + gap : 'fits'),
      metrics: { n, factorial, quarter: q, a, b, m, square: m * m, missing, gap, exact: +(gap === 0) }
    });
  }

  const dyes = ['pink', 'floss', 'pink', 'floss'];
  const pen = {}, tip = {};
  let cs, sn, unit, width, height, lift, crown, row, extent;

  // A unit is measured on the flat pattern. The short outer row has its
  // own patch, so a missing tile is an actual hole, not a coloured face.
  function cloth(s, t, p) {
    const angle = lift * (.42 + .58 * t);
    const x = width * s * Math.cos(angle) - unit / 2, y = unit / 2 + height * t;
    p.x = cs * x - sn * y;
    p.y = sn * x + cs * y;
    p.z = width * s * Math.sin(angle) + crown * Math.sin(Math.PI * s) * Math.sin(Math.PI * t);
  }
  function body(s, t, p) { cloth(s, t * row, p); }
  function hem(s, t, p) { cloth(s * extent, row + (1 - row) * t, p); }
  function stitch(s, t, ds, dt, steps, dye, alpha) {
    cloth(s, t, pen);
    for (let i = 1; i <= steps; i++) {
      cloth(s + ds * i / steps, t + dt * i / steps, tip);
      g.line(pen.x, pen.y, pen.z, tip.x, tip.y, tip.z, dye, alpha);
      pen.x = tip.x; pen.y = tip.y; pen.z = tip.z;
    }
  }
  function pin(s, t, dye, alpha, size, target) {
    cloth(s, t, pen);
    g.point(pen.x, pen.y, pen.z, dye, alpha, size, target);
  }

  // Keep the foot of every tooth on its own vacant cell. Where the
  // pitch is small, fan only the free ends out beyond the cut edge.
  function teeth(b, missing) {
    const spread = Math.max(0, .028 - unit * Math.cos(lift));
    const free = .022 + 3.3 * spread;
    for (let k = 0; k < missing; k++) {
      const s = (b - k - .5) / b, fifth = (k + 1) % 5 === 0;
      const across = ((missing - 1) / 2 - k) * spread;
      const beyond = free + (fifth ? .028 : 0);
      cloth(s, row + .17 * (1 - row), pen);
      cloth(s, 1, tip);
      tip.x += cs * across - sn * beyond;
      tip.y += sn * across + cs * beyond;
      g.line(pen.x, pen.y, pen.z, tip.x, tip.y, tip.z, 'sky', fifth ? 1.27 : .94);
      g.point(tip.x, tip.y, tip.z, 'sky', .92, missing <= 5 ? 4.5 : fifth ? 3.9 : 2.2, true);
    }
  }

  return function update(x, u, act) {
    const n = Math.round(x), pattern = cases[n - 4];
    const { a, b, missing } = pattern;
    unit = pattern.unit;
    width = b * unit; height = a * unit;
    row = missing ? (a - 1) / a : 1;
    extent = (b - missing) / b;
    // The ruler turns a shutter between integer patterns, never a fractional factorial.
    const open = P.REDUCED_MOTION ? 0 : Math.sin(Math.PI * (x - n)) ** 2;
    lift = (missing ? .58 : 0) * (1 - open) + 1.19 * open;
    crown = .105 + .12 * open;
    const turn = .16 + (P.REDUCED_MOTION ? 0 : .34 * Math.sin(2 * Math.PI * u));
    cs = Math.cos(turn); sn = Math.sin(turn);
    const half = unit / 2, weight = 1 - .78 * open;
    // Limit the combined light of neighbouring filaments as pitch
    // shrinks. The five-cell ruling remains distinct from the weave.
    const fine = Math.min(.36, 2.35 * unit) * weight;
    const rule = Math.min(.69, 1.17 * Math.sqrt(unit)) * (1 - .54 * open);
    const field = .14 + Math.min(.12, 3 * unit);
    const samples = a > 40 ? 12 : a > 12 ? 20 : 32;

    g.point(0, 0, 0, 'white', .9, missing ? 3.4 : 5.8, true);
    for (let side = 0; side < 4; side++) {
      const dye = dyes[side];
      g.mesh(36, 32, 'sail', dye, field, body, false, false);
      if (missing) g.mesh(24, 2, 'sail', dye, field, hem, false, false);

      for (let i = 1; i < b; i++) {
        const end = i < b - missing ? 1 : row;
        stitch(i / b, 0, 0, end, samples, dye, i % 5 ? fine : rule);
      }
      for (let j = 1; j < a; j++) {
        // The sky lip replaces the last part of this thread.
        const end = j === a - 1 ? extent : 1;
        stitch(0, j / a, end, 0, samples, dye, j % 5 ? fine : rule);
      }
      stitch(0, 0, 1, 0, 1, 'ice', .56);
      stitch(1, 0, 0, row, 48, dye, .91);
      stitch(0, 1, extent, 0, 1, dye, .98);
      stitch(0, 0, 0, 1, 1, 'pink', .53);
      pin(1, 0, 'ice', .65, 3.1, true);
      pin(extent, 1, dye, .9, 4.2, true);

      if (missing) {
        stitch(extent, row, 1 - extent, 0, 8, 'sky', .85);
        stitch(extent, row, 0, 1 - row, 1, 'sky', 1.16);
        teeth(b, missing);
      }
      // The centre tile stays on the bench. These four lines are its edges.
      const left = -(cs + sn) * half, top = (cs - sn) * half;
      g.line(left, top, 0, top, -left, 0, 'white', .81);
      const c = cs; cs = -sn; sn = c;
    }
    return pattern;
  };
}, { yaw: [-11, 14], pitch: [12, -10], axis: [4, 5, 7, 8] })); }

// 75 The Fifth Landing. In S³ the angular speeds of (z,w) are (1,2/5).
// Project from (-1,0). The disk z real and nonnegative has a circular
// binding; the other half of the real slice projects OUTSIDE that circle.
{ P.registerPlate(makeStudy('birkhoff', function init(g) {
  const laps = 5, perLap = 160, steps = laps * perLap;
  const small = P.isNarrow(), lanes = small ? 8 : 14;
  const co = new Float64Array(steps + 1), si = new Float64Array(steps + 1);
  const cw = new Float64Array(steps + 1), sw = new Float64Array(steps + 1);
  const half = new Float64Array(steps + 1), ink = new Float64Array(steps + 1);
  const focus = new Float64Array(steps + 1);
  for (let j = 0; j <= steps; j++) {
    const a = TAU * (j % perLap) / perLap, b = TAU * (2 * j % steps) / steps;
    co[j] = Math.cos(a); si[j] = Math.sin(a);
    cw[j] = Math.cos(b); sw[j] = Math.sin(b);
  }
  // The square-to-disk map keeps the centre of the silk free of a pole.
  function page(u, v, p) {
    const x = 2 * u - 1, y = 2 * v - 1;
    p.x = x * Math.sqrt(1 - .5 * y * y);
    p.y = 0;
    p.z = -y * Math.sqrt(1 - .5 * x * x);
  }
  function ring(r, color, weight) {
    let x = r, z = 0;
    for (let j = 1; j <= perLap; j++) {
      const nx = r * co[j], nz = -r * si[j];
      g.line(x, 0, z, nx, 0, nz, color, weight);
      x = nx; z = nz;
    }
  }
  // Only the central seam is the tracked orbit. Its two selvages show
  // nearby radii, with a changing width to separate the fold in projection.
  function silk(u, v, p) {
    const j = Math.round(u * steps), w = .8 + (2 * v - 1) * half[j];
    const z = Math.sqrt(1 - w * w), inv = 1 / (1 + z * co[j]);
    p.x = w * cw[j] * inv;
    p.y = z * si[j] * inv;
    p.z = -w * sw[j] * inv;
    p.alpha = ink[j];
  }
  function thread(k) {
    const v = 2 * k / lanes - 1, seam = k === lanes / 2, edge = !k || k === lanes;
    const color = seam ? 'ice' : k < lanes / 2 ? 'sky' : 'mint';
    const gain = seam ? .98 : edge ? .59 : small ? .31 : .23;
    let x, y, z;
    for (let j = 0; j <= steps; j++) {
      const w = .8 + v * half[j], a = Math.sqrt(1 - w * w);
      const inv = 1 / (1 + a * co[j]);
      const nx = w * cw[j] * inv, ny = a * si[j] * inv, nz = -w * sw[j] * inv;
      if (j) g.line(x, y, z, nx, ny, nz, color, gain * ink[j]);
      if (seam && j < steps && j % 8 === 4) {
        g.point(nx, ny, nz, 'sky', .12 + .54 * focus[j], 1.4 + 1.2 * focus[j], false);
      }
      x = nx; y = ny; z = nz;
    }
  }
  const metrics = {};
  const result = { formula: 'P(w) = e^(4πi/5) w · T = 2π', detail: '', value: '', metrics };
  return function update(x, u, act) {
    const hits = Math.floor(x), angle = 144 * hits % 360;
    const a = TAU * (x - hits), b = TAU * ((2 * x) % laps) / laps;
    const base = .6 * Math.cos(a), out = .6 * Math.sin(a);
    const wx = .8 * Math.cos(b), wy = .8 * Math.sin(b), inv = 1 / (1 + base);
    const px = wx * inv, py = out * inv, pz = -wy * inv;
    // The first crystal is the exact continuous position, not the nearest vertex.
    g.point(px, py, pz, 'white', 1, 6.2, true);
    const reduced = P.REDUCED_MOTION;
    for (let j = 0; j <= steps; j++) {
      const d = x - j / perLap;
      const distance = Math.min(Math.abs(d), laps - Math.abs(d));
      const crest = bank(distance, 0, .28);
      const wake = d >= 0 && !reduced ? bank(d, 0, .78) : 0;
      const passed = sm(.5 + 9 * d);
      half[j] = (.044 + .026 * crest + .012 * wake) * (.78 - .22 * co[j]);
      ink[j] = .32 + .43 * passed + .59 * crest + .28 * wake;
      focus[j] = crest;
    }
    g.mesh(40, 40, 'sail', 'sky', act === 2 ? .32 : .23, page, false, false);
    ring(1, 'sky', .91);
    ring(.5, 'ice', .32);
    // The binding is itself a periodic orbit. The five radial ticks inside
    // it belong to the section, in visit order rather than angle order.
    for (let k = 0; k < laps; k++) {
      const j = k * perLap, cx = cw[j], cz = -sw[j];
      const recent = bank(x, k, .22) + (k === 0 ? bank(x, laps, .22) : 0);
      const seen = k <= hits, color = seen ? 'pink' : 'ice';
      g.line(.415*cx, 0, .415*cz, .585*cx, 0, .585*cz, color, seen ? .86 : .32);
      g.line(.5*cx, -.073, .5*cz, .5*cx, .073, .5*cz, color, .36 + .6*recent);
      if (!recent || reduced || x !== Math.round(x)) {
        const weight = seen ? .82 : .32;
        g.point(.5*cx, 0, .5*cz, color, weight, seen ? 4.3 : 2.6, true);
      }
      if (recent && !reduced) {
        g.line(.59*cx, 0, .59*cz, (.59+.4*recent)*cx, 0, (.59+.4*recent)*cz, 'pink', .84*recent);
      }
    }
    g.mesh(steps, 6, 'sail', 'sky', .36, silk, true, false);
    for (let k = 0; k <= lanes; k++) thread(k);
    metrics.turns = x;
    metrics.time = TAU * x;
    metrics.returnTime = TAU;
    metrics.returns = hits;
    metrics.lastAngleDeg = angle;
    metrics.stepDeg = 144;
    metrics.period = TAU * laps;
    metrics.sectionRate = .6;
    metrics.reZ = base; metrics.imZ = out;
    metrics.reW = wx; metrics.imW = wy;
    metrics.projectedRadius = .8 * inv;
    metrics.homeDistance = Math.hypot(base - .6, out, wx - .8, wy);
    result.detail = hits === laps ? 'Fifth return · back at the start'
      : hits ? 'Last landing ' + angle + '° · step 144°' : 'Start 0° · first landing 144°';
    result.value = hits + (hits === 1 ? ' return' : ' returns');
    return result;
  };
}, { yaw: [-17, 16], pitch: [32, 55], axis: [0, 1, 3, 5] })); }

// 76 A Fare for Two
{ P.registerPlate(makeStudy('anarchy', function init(g) {
  const leaves = 8, n = leaves + 1, missing = leaves * (leaves - 1) / 2;
  // In a star each spoke contributes two ordered one-hop trips.
  // Every unordered pair of leaves contributes two two-hop trips.
  const hops = 2 * leaves + 4 * missing;
  const unit = .63, S = 96, H = 48;
  const cs = new Float64Array(S + 1), sn = new Float64Array(S + 1);
  const archX = new Float64Array(S + 1), archY = new Float64Array(S + 1);
  const archZ = new Float64Array(S + 1), pleat = new Float64Array(S + 1);
  const fan = new Float64Array(H + 1), pinch = new Float64Array(H + 1);
  for (let i = 0; i <= S; i++) {
    const a = PI * i / S;
    cs[i] = Math.cos(a); sn[i] = Math.sin(a);
    pleat[i] = sn[i] * (.25 + .75 * Math.abs(Math.sin(2 * a)));
  }
  for (let i = 0; i <= H; i++) {
    const t = i / H;
    fan[i] = t * (1.55 - .55 * t);
    pinch[i] = fan[i] * (.17 + .83 * sn[2 * i]) * (1 - t * t);
  }

  let height, gap, leafX, curl, twist, width;
  function channel(t, v, p) {
    const i = Math.round(t * H), f = fan[i], d = 2 * v - 1;
    p.x = leafX * f + d * .46 * gap * pinch[i];
    p.y = -height * (1 - t);
    p.z = sn[i * 2] * (curl + .13 * (1 - d * d) + twist * d * (2 * t - 1));
    p.alpha = .46 + .54 * sn[2 * i];
  }
  function arch(t, v, p) {
    const i = Math.round(t * S), d = (2 * v - 1) * width * pleat[i];
    p.x = archX[i] - d * cs[i]; p.y = archY[i] + d * sn[i];
    p.z = archZ[i] + d * (2 * cs[i] + 1 - 2 * v);
  }
  const sample = {};
  function seam(v, dye, alpha) {
    channel(0, v, sample);
    for (let i = 1; i <= H; i++) {
      const x = sample.x, y = sample.y, z = sample.z;
      channel(i / H, v, sample);
      g.line(x, y, z, sample.x, sample.y, sample.z, dye, alpha);
    }
  }
  const cost = c => String(+c.toFixed(2));
  return function update(x, u, act) {
    const star = leaves * x + hops;
    // Each extra link can lower the diameter-two distance bill by two.
    // A clique takes every discount; a star pays for the minimum tree.
    const clique = (leaves + missing) * x + n * leaves;
    const optimum = Math.min(star, clique), ratio = star / optimum;
    const strict = x > 1, tie = x === 1;
    const margin = (x - 1) * (x < 1 ? leaves - 1 : 1);
    const status = strict ? 'strict Nash' : tie ? 'Nash with ties' : 'not Nash';
    const winner = x < 2 ? 'clique' : x > 2 ? 'star' : 'star & clique';
    height = x * unit;
    gap = (.63 - .22 * u);
    const half = gap * (leaves - 1) / 2;
    const turn = P.REDUCED_MOTION ? 0 : .32 * (2 * u - 1);
    const discount = sm((2.15 - x) / .30);
    const colour = x < 2 ? 'pink' : 'ice';

    // The lower fan is the purchased graph. One seam down either
    // outside sleeve traces the two-hop journey between the end leaves.
    g.point(0, -height, 0, 'mint', 1, 9.7, true);
    for (let j = 0; j < leaves; j++) {
      const outer = j === 0 || j === leaves - 1;
      leafX = gap * j - half;
      curl = .26 * (1 - 2 * (j % 2)) + turn * leafX;
      twist = .23 * leafX / half;
      g.mesh(H, 12, 'sail', 'mint', outer ? .61 : .38, channel);
      seam(.5, outer ? 'white' : 'mint', outer ? 1.22 : .87);
      seam(0, 'foam', outer ? .58 : .28);
      seam(1, 'mint', outer ? .64 : .34);
      g.point(leafX, 0, 0, outer ? 'white' : 'foam', outer ? 1 : .73, outer ? 7.3 : 5.6, true);
    }

    // Each unbought pair has one broken arch. Split the broadest
    // ribbon into two flutes: one saved hop in each direction.
    for (let span = 1; span < leaves; span++) {
      const outer = span === leaves - 1, reach = span / (leaves - 1);
      const rx = gap * span / 2, ry = 2 * unit * reach;
      width = outer ? .134 : .033 * reach;
      for (let j = 0; j < leaves - span; j++) {
        const mid = j * gap - half + rx;
        const bend = .27 * mid / half + turn * reach;
        const stride = span < 3 ? 3 : span < 5 ? 2 : 1;
        for (let i = 0; i <= S; i += stride) {
          archX[i] = mid - rx * cs[i];
          archY[i] = ry * sn[i];
          archZ[i] = sn[i] * (bend + .29 * reach * cs[i]);
          if (i && (i / stride) % 4 !== 0) {
            const k = i - stride;
            g.line(archX[k], archY[k], archZ[k], archX[i], archY[i], archZ[i],
              outer ? 'floss' : colour, outer ? 1.15 : .21 + .21 * discount);
          }
        }
        if (span >= 5) g.mesh(S, 8, 'glass', colour, outer ? .56 : .18 + .13 * discount, arch);
        if (outer) for (let i = S / 4; i < S; i += S / 2)
          g.point(archX[i], archY[i], archZ[i], 'floss', .63 + .27 * discount, 6.4, true);
      }
    }
    return {
      formula: 'Star 8α + ' + hops + ' = ' + cost(star),
      detail: status + ' · best ' + cost(optimum) + ' (' + winner + ')',
      value: ratio.toFixed(3) + '× best',
      metrics: { alpha: x, n, paid: leaves, missing, hops, star, clique, optimum, ratio,
        leafDelta: margin, nash: +(x >= 1), strict: +strict }
    };
  };
}, { yaw: [-9, 9], pitch: [7, -6], axis: [.5, 1, 2, 2.5] })); }

// Three equally frequent prefixes from section 2.3, with a cyclic fourth
// place added for the second fan. Units: twelfths, then average three ballots.
{ P.registerPlate(makeStudy('four_ranks', function init(g) {
  const names = 'ABCDE', reports = ['ADEB', 'BDEC', 'CDEA'];
  function makeFan(s) {
    const matrix = new Uint8Array(25);
    for (const report of reports) {
      const order = report.slice(0, s);
      for (let a = 0; a < 5; a++) {
        const ra = order.indexOf(names[a]);
        for (let b = 0; b < 5; b++) if (a !== b) {
          const rb = order.indexOf(names[b]);
          if (ra < 0) {
            if (rb < 0) matrix[5 * a + b] += 12 / (s + 1);
          } else if (rb < 0 || rb > ra) matrix[5 * a + b] += 12 / (ra + 1);
        }
      }
    }
    return { matrix, rows:new Float64Array(5), peak:0, leaders:0 };
  }
  const three = makeFan(3), four = makeFan(4);
  function measure(fan, chips) {
    // Probabilities (35-x,35-x,35-x,3x,0)/105. Keep integer ties exact.
    let top = -1, leaders = 0;
    for (let a = 0; a < 5; a++) {
      const i = 5 * a, m = fan.matrix;
      const loss = (m[i] + m[i + 1] + m[i + 2]) * (35 - chips) + m[i + 3] * 3 * chips;
      fan.rows[a] = loss / 3780;
      if (loss > top) { top = loss; leaders = 0; }
      if (loss === top) leaders |= 1 << a;
    }
    fan.peak = top / 3780;
    fan.leaders = leaders;
  }

  const pen = {}, tip = {};
  let sign, theta, length, fanWidth, flare;
  function leaf(t, v, p) {
    const w = 2 * v - 1, bulge = Math.sin(Math.PI * t);
    const a = theta + w * fanWidth * (.5 + .5 * bulge) + .062 * bulge;
    const r = length * t;
    p.x = r * Math.sin(a);
    p.y = sign * (.103 + r * Math.cos(a));
    p.z = sign * (.12 * r * Math.sin(2 * theta) + flare * bulge * (1 - w * w));
  }
  function vein(v, dye, alpha) {
    leaf(0, v, pen);
    for (let j = 1; j <= 48; j++) {
      leaf(j / 48, v, tip);
      g.line(pen.x, pen.y, pen.z, tip.x, tip.y, tip.z, dye, alpha);
      pen.x = tip.x; pen.y = tip.y; pen.z = tip.z;
    }
  }
  function hem(t, dye, alpha) {
    leaf(t, 0, pen);
    for (let i = 1; i <= 12; i++) {
      leaf(t, i / 12, tip);
      g.line(pen.x, pen.y, pen.z, tip.x, tip.y, tip.z, dye, alpha);
      pen.x = tip.x; pen.y = tip.y; pen.z = tip.z;
    }
  }
  function draw(fan, side, opening) {
    sign = side;
    const dye = sign > 0 ? 'floss' : 'mint';
    const radius = 3.5 * fan.peak;
    // The arc reads the largest row payoff on the same radial scale as every blade.
    let x0 = -radius * Math.sin(opening), y0 = sign * (.103 + radius * Math.cos(opening));
    for (let j = 1; j <= 144; j++) {
      const angle = opening * (j / 72 - 1);
      const x1 = radius * Math.sin(angle), y1 = sign * (.103 + radius * Math.cos(angle));
      g.line(x0, y0, 0, x1, y1, 0, dye, .45);
      x0 = x1; y0 = y1;
    }
    for (let a = 0; a < 5; a++) {
      const binds = !!(fan.leaders & (1 << a));
      theta = (a - 2) * opening * .446;
      fanWidth = .195 * opening;
      length = 3.5 * fan.rows[a];
      flare = binds ? .158 : .071;
      g.mesh(48, 10, 'sail', dye, binds ? .32 : .14, leaf, false, false);
      for (let j = 0; j <= 10; j++) {
        const strand = !j || j === 10 || j === 5;
        vein(j / 10, strand && binds ? 'ice' : dye, strand ? .51 : .16);
      }
      hem(1, dye, .79);
      // One to five inlaid bars encode A through E, including the zero-probability rival.
      for (let j = 0; j <= a; j++) hem(.926 - .041 * j, 'ice', .44);
      leaf(1, .5, pen);
      g.line(pen.x, pen.y, pen.z, pen.x, pen.y, 0, dye, .54);
      g.point(pen.x, pen.y, 0, binds ? 'white' : dye, binds ? .94 : .51, binds ? 5.6 : 3, binds);
    }
  }
  return function update(x, u, act) {
    measure(three, x); measure(four, x);
    const spread = P.REDUCED_MOTION ? 1.13 : .85 + .49 * u;
    g.line(0, -.103, 0, 0, .103, 0, 'ice', .73);
    g.point(0, .103, 0, 'floss', .78, 3.8, false);
    g.point(0, -.103, 0, 'mint', .78, 3.8, false);
    draw(three, 1, spread); draw(four, -1, spread);
    return {
      formula: '3 ranks ' + three.peak.toFixed(5) + ' · 4 ranks ' + four.peak.toFixed(5),
      detail: 'D ' + (x / 35).toFixed(4) + ' · A,B,C each ' + ((35 - x) / 105).toFixed(4) + ' · E 0',
      value: 'D ' + (100 * x / 35).toFixed(2) + '%',
      metrics: { chips:x, probabilityD:x / 35, probabilityA:(35 - x) / 105,
        loss3:three.peak, loss4:four.peak, a3:three.rows[0], a4:four.rows[0],
        d3:three.rows[3], d4:four.rows[3], e3:three.rows[4], e4:four.rows[4],
        binding3:three.leaders, binding4:four.leaders }
    };
  };
}, { yaw: [-8, 8], pitch: [9, -6], axis: [0, 5, 7, 14] })); }

// A Quartic Kiss
{ P.registerPlate(makeStudy('cheng_yau', function init(g) {
  // Real section of Re w + |z|^4 + |v|^2 = 0. Display (z, -Re w, v),
  // compressing height only. A translated supporting plane cuts out the lens.
  const Y = .74, N = 96, M = 48;
  const levels = [1 / 256, 1 / 64, 1 / 16, 1 / 8, 1 / 4, 1 / 2, 3 / 4, 1];
  const cs = new Float64Array(N + 1), sn = new Float64Array(N + 1);
  const xs = new Float64Array(N + 1), vs = new Float64Array(N + 1);
  for (let i = 0; i <= N; i++) {
    cs[i] = -Math.cos(Math.PI * i / N);
    sn[i] = i === N ? 0 : Math.sin(Math.PI * i / N);
  }
  let a = 0, a2 = 0, slope = 0, intercept = 0;
  const plane = z => Y * (slope * z + intercept);
  const skin = (s, t, p) => {
    const i = Math.round(s * N), z = xs[i], v = vs[i] * (2 * t - 1);
    p.x = z; p.y = Y * (z * z * z * z + v * v); p.z = v;
  };
  const lid = (s, t, p) => {
    const i = Math.round(s * N);
    p.x = xs[i]; p.y = plane(p.x) + Y; p.z = vs[i] * (2 * t - 1);
  };
  // In either direction from a the separation increases strictly. At distance
  // 2 it is at least 16/3, so every cut here has exactly one root on each side.
  function end(h, sign) {
    let l = 0, r = 2;
    for (let i = 0; i < 34; i++) {
      const d = (l + r) * .5, b = 2 * a + sign * d;
      if (d * d * (b * b + 2 * a2) < h) l = d;
      else r = d;
    }
    return a + sign * (l + r) * .5;
  }
  return function update(x, u, act) {
    a = x; a2 = a * a; slope = 4 * a2 * a; intercept = -3 * a2 * a2;
    const weak = a === 0, leviZ = 4 * a2, rank = weak ? 1 : 2, type = weak ? 4 : 2;
    const base = Y * a2 * a2;
    g.point(a, base, 0, 'white', 1, 7, true);
    g.line(a, base, 0, a, base + Y, 0, 'ice', .48);
    let span = 0, innerSpan = 0;
    for (let k = 0; k < levels.length; k++) {
      const h = levels[k], lift = Y * h, b = Math.sqrt(h);
      const lo = end(h, -1), hi = end(h, 1), mid = .5 * (lo + hi), half = .5 * (hi - lo);
      const rim = h === 1, inner = h === 1 / 16, marked = rim || inner;
      const dye = rim ? 'floss' : inner ? 'ice' : 'pink';
      const ink = rim ? .94 : inner ? .81 : .23;
      if (inner) innerSpan = hi - lo;
      if (rim) span = hi - lo;
      // Factor h - (z^4 - 4a^3 z + 3a^4) at both ends. A half cosine
      // parameter gives a smooth turn through each tip, even at a = 0.
      const c = lo * lo + lo * hi + hi * hi;
      let pz = lo, py = plane(lo) + lift, pv = 0;
      for (let i = 0; i <= N; i++) {
        const z = mid + half * cs[i], y = plane(z) + lift;
        const v = half * sn[i] * Math.sqrt(z * (z + 2 * mid) + c);
        if (i) {
          g.line(pz, py, pv, z, y, v, dye, ink);
          g.line(pz, py, -pv, z, y, -v, dye, ink);
        }
        if (rim) { xs[i] = z; vs[i] = v; }
        pz = z; py = y; pv = v;
      }
      const size = marked ? 4.4 : 2.1, light = marked ? .96 : .57;
      g.point(lo, plane(lo) + lift, 0, dye, light, size, marked);
      g.point(hi, plane(hi) + lift, 0, dye, light, size, marked);
      g.point(a, base + lift, b, dye, light, size, marked);
      g.point(a, base + lift, -b, dye, light, size, marked);
      if (marked) {
        g.line(lo, plane(lo) + lift, 0, hi, plane(hi) + lift, 0, dye, .39);
        g.line(a, base + lift, -b, a, base + lift, b, dye, .39);
      }
    }
    g.mesh(N, M, 'glass', 'floss', .39, skin, false, false);
    g.mesh(N, 8, 'sail', 'ice', .095, lid, false, false);
    // Two crossing meridians on the boundary, not on its supporting plane.
    for (let i = 0; i < N; i++) {
      const z = xs[i], q = xs[i + 1], v = 2 * i / N - 1, w = 2 * (i + 1) / N - 1;
      g.line(z, Y * z ** 4, 0, q, Y * q ** 4, 0, 'floss', .9);
      g.line(a, base + Y * v * v, v, a, base + Y * w * w, w, 'ice', .74);
    }
    const frame = weak ? '0' : String(+leviZ.toPrecision(4));
    return {
      formula: 'Levi frame: diag(' + frame + ', 1)',
      detail: 'Rank ' + rank + ' · corank ' + (2 - rank) + ' · regular type ' + type,
      value: weak ? 'weak · type 4' : 'strong · type 2',
      metrics: { a, leviZ, leviV: 1, rank, corank: 2 - rank, type, slope,
        zWidth: span, zWidthAtSixteenth: innerSpan, vWidth: 2, vWidthAtSixteenth: .5 }
    };
  };
}, { yaw: [-14, 12], pitch: [31, 39] })); }

// 78 The Split Midpoint. Draw (x, f(x,y), -y), with height in the
// vertical coordinate. The two straight chords are NOT surface rulings.
{ P.registerPlate(makeStudy('bernstein', function init(g) {
  const small = P.isNarrow(), cuts = small ? 18 : 32, steps = small ? 64 : 112;
  const offset = .25, slope = .5;
  const metrics = {};
  const result = { formula: 'f(x,y) = ¼ + x/2 + axy', detail: '', value: '', metrics };
  let a;
  function f(x, y) { return offset + x * (slope + a * y); }
  function sheet(u, v, p) {
    p.x = 2 * u - 1;
    p.z = 1 - 2 * v;
    p.y = f(p.x, -p.z);
    // Keep the centre open for the two chord midpoints.
    p.alpha = .42 + .58 * Math.max(Math.abs(p.x), Math.abs(p.z));
  }

  // Parallel cuts y = sign*x + b through the graph. Near the centre the
  // two principal seams land on the SAME surface point for every a.
  function cut(sign, b, dye, alpha, principal) {
    const lo = Math.max(-1, -1 - sign * b), hi = Math.min(1, 1 - sign * b);
    const n = principal ? steps : 2 * Math.ceil(steps * .25 * (hi - lo));
    let x = lo, y = sign * lo + b, z = f(x, y);
    for (let j = 1; j <= n; j++) {
      const nx = lo + (hi - lo) * j / n, ny = sign * nx + b, nz = f(nx, ny);
      const weight = principal ? 1 : .36 + .64 * Math.max(Math.abs(nx), Math.abs(ny));
      g.line(x, z, -y, nx, nz, -ny, dye, alpha * weight);
      x = nx; y = ny; z = nz;
    }
  }

  function diagonal(sign, dye, strength) {
    // Flank each principal cut with three fine selvedges. All six are
    // on the graph, including while the two chords pass above and below it.
    for (let j = -cuts + 1; j < cuts; j++) {
      if (!j) continue;
      const d = Math.abs(j) / cuts, b = 2 * j / cuts;
      cut(sign, b, dye, (.11 + .15 * d * d) * strength, false);
    }
    for (let j = 1; j <= 3; j++) {
      const b = .014 * j, alpha = (.35 - .055 * j) * strength;
      cut(sign, b, dye, alpha, false);
      cut(sign, -b, dye, alpha, false);
    }
    cut(sign, 0, dye, .84, true);
    const low = f(-1, -sign), high = f(1, sign), middle = (low + high) / 2;
    g.point(-1, low, sign, dye, .83, 3.5, true);
    g.point(1, high, -sign, dye, .83, 3.5, true);
    if (a === 0) return;
    // The endpoints agree exactly with the cut; the gap to the strand
    // at coordinate x is sign*a*(1-x²). Thin it near coincidence.
    const separation = sm(a / .075);
    g.line(-1, low, sign, 1, high, -sign, dye, .94 * separation);
    for (let j = -7; j <= 7; j++) {
      if (!j) continue;
      const x = j / 8, y = sign * x, z = f(x, y);
      const top = middle + slope * x;
      g.line(x, z, -y, x, top, -y, dye, (.09 + .13 * x * x) * separation);
      g.point(x, top, -y, dye, .43 * separation, 1.8, false);
    }
    g.point(0, middle, 0, dye, .93, 4.8, true);
  }

  // On y=0, grad f=(1/2, ax). Normalise before drawing so that a change
  // of direction cannot be mistaken for a change of needle length.
  function needles(strength) {
    for (let j = -3; j <= 3; j++) {
      const x = j / 3, z = f(x, 0), gy = a * x;
      const len = .32 / Math.sqrt(1 + slope * slope + gy * gy);
      const tx = x - slope * len, ty = z + len, tz = gy * len;
      g.line(x, z, 0, tx, ty, tz, 'mint', strength);
      g.point(tx, ty, tz, 'mint', .76 * strength, 2.5, true);
      if (j === 3) g.point(x, z, 0, 'white', .92, 4, true);
    }
  }

  const fmt = v => String(+v.toPrecision(4));
  return function update(x, u, act) {
    a = x;
    const plane = a === 0;
    const upper = .5 * (f(-1,-1) + f(1,1));
    const lower = .5 * (f(-1,1) + f(1,-1));
    // Evaluate the minimal surface numerator at the marked site (1,0).
    // Both pure second derivatives vanish; the mixed one is a.
    const fx = slope, fy = a, numerator = -2 * fx * fy * a;
    const area2 = 1 + fx * fx + fy * fy;
    const residual = numerator / (area2 * Math.sqrt(area2));
    const strength = P.REDUCED_MOTION ? 1 : act === 2 ? 1.08 : .91;
    g.point(0, offset, 0, 'white', .95, plane ? 6 : 4.2, true);
    g.mesh(48, 48, 'sail', 'pink', .24, sheet, false, false);
    diagonal(1, 'pink', strength);
    diagonal(-1, 'sky', strength);
    for (let side = -1; side <= 1; side += 2) {
      g.line(side, f(side, -1), 1, side, f(side, 1), -1, 'floss', .68);
      g.line(-1, f(-1, side), -side, 1, f(1, side), -side, 'ice', .68);
    }
    if (!plane) g.line(0, lower, 0, 0, upper, 0, 'white', 1.03);
    needles(P.REDUCED_MOTION || act === 3 ? .99 : .67);
    metrics.a = a;
    metrics.affine = +plane;
    metrics.upperMidpoint = upper;
    metrics.lowerMidpoint = lower;
    metrics.centerHeight = offset;
    metrics.gap = 2 * a;
    metrics.gradientSpan = 2 * a;
    metrics.mixedDerivative = a;
    metrics.numerator = numerator;
    metrics.divergence = residual;
    result.detail = plane ? 'M(1,0) = 0 · affine · minimal'
      : 'M(1,0) = ' + fmt(numerator) + ' · not minimal';
    result.value = 'gap ' + fmt(2 * a);
    return result;
  };
}, { yaw: [-19, 9], pitch: [22, 33], axis: [0, .5, 1] })); }

// The Forked Fan
{ P.registerPlate(makeStudy('automaton', function init(g) {
  const word = '110111010110', names = 'SABCDF', F = 5;
  // Outgoing state indices by bit, then by source. Each edge consumes one bit.
  const delta = [
    [[0], [2], [4], [4], [], []],
    [[0, 1], [2, 3], [4], [], [5], []]
  ];
  const radii = [.255, .49, .71, .89, 1.115, 1.405];
  const layers = [];
  for (let i = 0; i <= word.length; i++) {
    const count = new Uint8Array(names.length), edges = [], ends = new Uint16Array(names.length);
    if (!i) count[0] = 1;
    else {
      const before = layers[i - 1].count, rules = delta[word[i - 1]];
      for (let q = 0; q < names.length; q++) if (before[q]) {
        for (const r of rules[q]) {
          count[r] += before[q];
          edges.push({ q, r });
        }
      }
    }
    let states = '', runs = 0, mask = 0;
    for (let q = 0; q < names.length; q++) if (count[q]) {
      states += names[q]; runs += count[q]; mask |= 1 << q;
    }
    ends[F] = 1 << i;
    layers.push({ edges, count, ends, runs, mask, states,
      formula: word.slice(0, i) + ' → {' + states.split('').join(',') + '}',
      detail: states.length + ' states · ' + runs + ' runs · ' + count[F] + ' reach F',
      value: count[F] ? 'accept ×' + count[F] : 'reject' });
  }
  // Bit k means the vertex can finish in F at layer k. Trace the entire
  // accepting subgraph, including both arms of a fork that later rejoins.
  for (let i = word.length; i > 0; i--) {
    const row = layers[i], prev = layers[i - 1];
    for (const e of row.edges) prev.ends[e.q] |= row.ends[e.r];
  }

  const N = 32, arc = new Float64Array((N + 1) * 6);
  const blade = new Float64Array((N + 1) * 6);
  const silk = (s, t, p) => {
    const j = Math.round(s * N) * 6, d = 2 * t - 1;
    p.x = blade[j] + d * blade[j + 3];
    p.y = blade[j + 1] + d * blade[j + 4];
    p.z = blade[j + 2] + d * blade[j + 5];
  };
  // One angular interval per bit. All transitions in the interval share
  // the same fold and angle samples; the two hems meet at state vertices.
  function sector(start, step, part) {
    for (let j = 0; j <= N; j++) {
      const k = j * 6, t = j * part / N, angle = start + step * t;
      const s = Math.sin(angle), c = Math.cos(angle), bow = Math.sin(Math.PI * t);
      arc[k] = s; arc[k + 1] = c; arc[k + 2] = .23 * (c * c - s * s);
      arc[k + 3] = t + .27 * t * (1 - t); arc[k + 4] = bow; arc[k + 5] = bow * (1 - 2 * t);
    }
  }
  function feather(q, r, dye, power) {
    const root = radii[q], rise = radii[r] - root;
    const width = r === 0 ? .027 : r === F ? .088 : .056;
    for (let j = 0; j <= N; j++) {
      const k = j * 6, s = arc[k], c = arc[k + 1], bow = arc[k + 4];
      const radius = root + rise * arc[k + 3], w = width * bow;
      const x = radius * s, y = radius * c;
      const z = radius * arc[k + 2] + bow * (r === 3 || q === 3 ? -.091 : .078);
      blade[k] = x; blade[k + 1] = y; blade[k + 2] = z;
      blade[k + 3] = w * s; blade[k + 4] = w * c; blade[k + 5] = width * arc[k + 5];
      if (j) {
        g.line(blade[k - 6], blade[k - 5], blade[k - 4], x, y, z, dye, power);
        if (r) g.line(blade[k - 6] + blade[k - 3], blade[k - 5] + blade[k - 2],
          blade[k - 4] + blade[k - 1], x + w * s, y + w * c, z + blade[k + 5], dye, .42 * power);
      }
    }
    g.mesh(N, 4, 'glass', dye, .49 * power, silk, false, false);
  }
  const ringX = new Float64Array(65), ringY = new Float64Array(65);
  for (let j = 0; j <= 64; j++) {
    ringX[j] = Math.cos(Math.PI * j / 32);
    ringY[j] = Math.sin(Math.PI * j / 32);
  }
  function gate(x, y, z, radius, dye, ink) {
    for (let j = 1; j <= 64; j++) {
      g.line(x + radius * ringX[j - 1], y + radius * ringY[j - 1], z,
        x + radius * ringX[j], y + radius * ringY[j], z, dye, ink);
    }
  }
  return function update(x, u, act) {
    const k = Math.floor(x), part = x - k, now = layers[k], accepted = now.count[F];
    const step = (18 + 68 / x) * Math.PI / 180, origin = -.5 * x * step;
    const bit = 1 << k, angle = origin + k * step, si = Math.sin(angle), co = Math.cos(angle);
    const depth = .23 * (co * co - si * si), outer = radii[F], inner = radii[0];
    const dye = accepted ? 'mint' : 'ice';
    g.line(inner * si, inner * co, inner * depth, outer * si, outer * co, outer * depth, 'ice', .29);
    gate(outer * si, outer * co, outer * depth, .079, dye, accepted ? 1.13 : .56);
    gate(outer * si, outer * co, outer * depth, .105, dye, accepted ? .83 : .32);
    // Emit the selected frontier first: a run at F anchors the tether when
    // possible. A merged pair straddles its vertex on the same spoke.
    for (let q = F; q >= 0; q--) {
      const d = radii[q], n = now.count[q];
      const cx = d * si, cy = d * co, cz = d * depth;
      if (q !== F) g.line(cx - .034 * co, cy + .034 * si, cz, cx + .034 * co, cy - .034 * si, cz, 'ice', n ? .85 : .37);
      if (n > 1) g.line(cx - .033 * si, cy - .033 * co, cz, cx + .033 * si, cy + .033 * co, cz, 'white', .96);
      for (let j = 0; j < n; j++) {
        const dr = .033 * (2 * j + 1 - n);
        g.point(cx + dr * si, cy + dr * co, cz, q === F ? 'mint' : 'white', 1, q === F ? 5.4 : 4.1, true);
      }
    }
    g.point(inner * Math.sin(origin), inner * Math.cos(origin), inner * .23 * Math.cos(2 * origin), 'sky', .9, 4, false);
    for (let i = 1; i <= k + (part > 0 ? 1 : 0); i++) {
      const row = layers[i], preview = i > k;
      sector(origin + (i - 1) * step, step, preview ? part : 1);
      for (let e = 0; e < row.edges.length; e++) {
        const edge = row.edges[e], win = (row.ends[edge.r] & bit) !== 0;
        const color = win ? (edge.r === F ? 'mint' : 'ice') : 'sky';
        const power = preview ? .42 * part : win ? 1.08 : i === k ? .79 : .44;
        feather(edge.q, edge.r, color, power);
      }
      if (i >= k) continue;
      const base = N * 6;
      for (let q = 0; q <= F; q++) if (row.count[q]) {
        const d = radii[q], win = (row.ends[q] & bit) !== 0;
        g.point(d * arc[base], d * arc[base + 1], d * arc[base + 2],
          win ? 'ice' : 'sky', win ? .85 : .46, win ? 3.1 : 2.2, false);
      }
    }
    return {
      formula: now.formula, detail: now.detail, value: now.value,
      metrics: { prefix: k, states: now.states.length, stateMask: now.mask, runs: now.runs,
        acceptingRuns: accepted, accepted: +!!accepted, runsAtD: now.count[4], preview: part }
    };
  };
}, { yaw: [-9, 11], pitch: [14, 5] })); }

// 80 Nine Landings: the two wings differ by the fourth selected column.
{ P.registerPlate(makeStudy('additive_basis', function init(g) {
  // Each row is one ordered basis over F_3. Take the first vector of each.
  const bases = [[1, 0, 1, 2], [0, 1, 2, 1], [1, 1, 0, 2], [2, 0, 2, 2]];
  let independent = 0;
  for (const [a, b, c, d] of bases) if ((a * d - b * c) % 3) independent++;
  const site = new Uint8Array(16), counts = new Uint8Array(9);
  const X = new Float64Array(9), Y = new Float64Array(9), Z = new Float64Array(9);
  for (let j = 0; j < 9; j++) {
    const x = j % 3 - 1, y = Math.floor(j / 3) - 1;
    X[j] = .51 * x + .105 * y; Y[j] = -.694 + .294 * y; Z[j] = -.22 * y;
  }
  const stops = [];
  let covered = 0;
  for (let mask = 0; mask < 16; mask++) {
    let a = 0, b = 0;
    for (let bit = 0; bit < 4; bit++) {
      if (mask & (1 << bit)) { a += bases[bit][0]; b += bases[bit][1]; }
    }
    a %= 3; b %= 3;
    const j = site[mask] = a + 3 * b;
    if (!counts[j]++) covered++;
    if (mask < 7) continue;
    const k = mask - 7;
    stops.push({
      formula: '8 + ' + k + ' subsets → ' + covered + ' / 9 sites',
      detail: mask.toString(2).padStart(4, '0') + ' → (' + a + ',' + b + ') · ' +
        (counts[j] === 1 ? 'first landing' : 'landing ' + counts[j]),
      value: 'shifted ' + k + '/8',
      metrics: { independent, shifted: k, subsets: mask + 1, covered, holes: 9 - covered,
        lastMask: mask, lastX: a, lastY: b, multiplicity: counts[j] },
      loads: counts.slice()
    });
  }

  // One warp per subset. Sample the centre and both selvages just once for
  // the surface, the drawn threads and the four binary cuts in its neck.
  const N = 72, BIB = 20;
  const px = new Float64Array(N + 1), py = new Float64Array(N + 1);
  const pz = new Float64Array(N + 1), half = new Float64Array(N + 1);
  const phase = new Float64Array(N + 1), arc = new Float64Array(N + 1);
  const twist = new Float64Array(N + 1);
  for (let i = BIB; i <= N; i++) {
    const t = (i - BIB) / (N - BIB);
    phase[i] = t * t * (3 - 2 * t);
    arc[i] = Math.sin(Math.PI * t);
    twist[i] = Math.sin(2 * Math.PI * t);
  }
  function ribbon(s, t, p) {
    const i = Math.round(s * N), v = t * 2 - 1;
    p.x = px[i] + v * half[i];
    p.y = py[i];
    p.z = pz[i] + (1 - v * v) * half[i] * .78;
  }
  function rim(sign, dye, strength) {
    for (let i = 1; i <= N; i++) {
      g.line(px[i - 1] + sign * half[i - 1], py[i - 1], pz[i - 1],
        px[i] + sign * half[i], py[i], pz[i], dye, strength);
    }
  }
  const ringX = new Float64Array(49), ringY = new Float64Array(49);
  for (let i = 0; i <= 48; i++) {
    ringX[i] = Math.cos(i * Math.PI / 24);
    ringY[i] = Math.sin(i * Math.PI / 24);
  }
  function eye(j, load, fresh) {
    const x = X[j], y = Y[j], z = Z[j], r = fresh ? .094 : .073;
    const dye = load ? 'mint' : 'ice';
    for (let i = 1; i <= 48; i++) {
      g.line(x + r * ringX[i - 1], y + r * ringY[i - 1], z,
        x + r * ringX[i], y + r * ringY[i], z, dye, fresh ? .88 : load ? .37 : .25);
    }
    if (!load) return;
    for (let i = 0; i < load; i++) {
      const a = 36 + 4 * i - 2 * (load - 1);
      g.line(x + r * ringX[a], y + r * ringY[a], z,
        x + (r + .041) * ringX[a], y + (r + .041) * ringY[a], z, 'foam', .8);
    }
    g.point(x, y, z, fresh ? 'white' : 'mint', fresh ? .9 : .62, fresh ? 6.1 : 3.7, true);
  }

  return function update(x, u, act) {
    const k = Math.floor(x), stop = stops[k], last = site[k + 7];
    eye(last, stop.loads[last], true);
    for (let j = 0; j < 9; j++) {
      if (j !== last) eye(j, stop.loads[j], false);
      if (j % 3 < 2) g.line(X[j] + .112, Y[j], Z[j], X[j + 1] - .112, Y[j + 1], Z[j + 1], 'mint', .13);
      if (j < 6) g.line(X[j] + .037, Y[j] + .104, Z[j] - .078,
        X[j + 3] - .037, Y[j + 3] - .104, Z[j + 3] + .078, 'mint', .13);
    }

    const spread = P.REDUCED_MOTION ? 1 : .64 + .36 * u;
    const bow = P.REDUCED_MOTION ? .09 : .14 * Math.sin(Math.PI * u);
    let ax = 0, ay = 0, az = 0;
    for (let mask = 0; mask < 16; mask++) {
      const right = mask >= 8, sign = right ? 1 : -1, lane = mask & 7;
      const f = lane / 7, j = site[mask], landed = mask < 8 + k;
      const progress = landed ? 1 : Math.max(0, x - lane);
      const reach = progress * progress * (3 - 2 * progress);
      const live = progress > 0 && !landed, lead = mask === k + 7;
      const dye = right ? 'mint' : 'sky';
      const a = f * 1.38;
      const x0 = sign * (.146 + f * (right ? .97 * spread : .97));
      const y0 = .61 + .49 * Math.sin(a) - (right ? .28 * (1 - spread) : 0);
      const z0 = sign * (.26 * Math.cos(a) - .116);
      if (lane) {
        g.line(ax, ay, az, x0, y0, z0, dye, .63);
        g.line(ax, ay + .032, az, x0, y0 + .032, z0, dye, .22);
      }
      ax = x0; ay = y0; az = z0;

      // The first four cuts read from the low bit down. Park unsent
      // ribbons at their own necks, well above all nine receiving eyes.
      const neck = .38 + .06 * f;
      const dx = X[j] - x0, dy = Y[j] - y0 + neck, dz = Z[j] - z0;
      const over = (lane & 1 ? .092 : -.092) + sign * (.19 + bow);
      for (let i = 0; i <= N; i++) {
        if (i <= BIB) {
          const t = i / BIB;
          px[i] = x0; py[i] = y0 - neck * t; pz[i] = z0;
          half[i] = .023 + .011 * t;
        } else {
          const t = (i - BIB) / (N - BIB), v = phase[i], w = arc[i];
          const drape = .12 * (1 - reach);
          px[i] = x0 + reach * (dx * v + sign * (.11 + .1 * f) * twist[i]);
          py[i] = y0 - neck + reach * dy * t - drape * t;
          pz[i] = z0 + reach * (dz * v + over * w) + drape * w;
          half[i] = .034 * (1 - .96 * t) + .014 * w * reach;
        }
      }
      const strength = live || lead ? .48 : landed ? .23 : .061;
      g.mesh(N, 4, 'sail', dye, strength, ribbon, false, false);
      rim(-1, dye, strength * 1.28);
      rim(1, live || lead ? 'foam' : dye, strength * .79);
      for (let bit = 0; bit < 4; bit++) {
        const i = 3 + 4 * bit, on = mask & (1 << bit);
        const c = bit === 3 ? 'pink' : dye;
        g.line(x0 - .034, py[i], z0, x0 + .034, py[i], z0, c, on ? .57 : .14);
        if (on) g.point(x0, py[i], z0 + .019, c, landed || live ? .65 : .21, 2.7, landed || live);
      }
      if (live) g.point(px[N], py[N], pz[N], 'white', .91, 5.3, true);
    }
    return stop;
  };
}, { yaw: [-7, 10], pitch: [11, 6], axis: [0, 1, 7, 8] })); }

// 81 A Margin of Ice. Compare the two corrections to 3/4 in the
// five-vertex exclusion construction. Never round the excess into 3/4.
{ P.registerPlate(makeStudy('turan', function init(g) {
  const N = 128, H = 1.64, bottom = -.88, radius = 1.04;
  const X = new Float64Array(3), Z = new Float64Array(3);
  const runs = [];
  for (let i = 0; i < 3; i++) {
    const a = i * TAU / 3;
    X[i] = radius * Math.sin(a); Z[i] = radius * Math.cos(a);
    for (let dir = -1; dir <= 1; dir += 2) {
      // The three heights name the three slots in an ordered triple.
      // A run visits i, i+dir, i+2dir modulo three.
      const sine = new Float64Array(N + 1), cosine = new Float64Array(N + 1);
      for (let j = 0; j <= N; j++) {
        const angle = a + dir * (2 * TAU / 3) * j / N;
        sine[j] = Math.sin(angle); cosine[j] = Math.cos(angle);
      }
      runs.push({ dir, sine, cosine });
    }
  }
  const bulge = new Float64Array(N + 1), leaf = new Float64Array(N + 1);
  for (let j = 0; j <= N; j++) {
    bulge[j] = Math.sin(TAU * j / N);
    leaf[j] = bulge[j] * bulge[j];
  }
  const a = {}, b = {}, c = {};
  let run, flare, reading, edge;
  function lace(s, t, p) {
    const j = Math.round(N * t), v = 2 * s - 1;
    const width = .013 + .098 * leaf[j];
    const r = radius + flare * bulge[j] + .058 * run.dir * leaf[j] + width * v;
    p.x = r * run.sine[j];
    p.y = bottom + H * t + .64 * v * width * bulge[j];
    p.z = r * run.cosine[j];
  }
  // Each side of the travelling collar is cut on the bias. Only its
  // three corner pins read the scale, all at the same loss / gain ratio.
  function collar(s, t, p) {
    const next = (edge + 1) % 3;
    const fold = 4 * s * (1 - s), spread = 1 + fold * (.42 + .28 * t);
    p.x = spread * (X[edge] + s * (X[next] - X[edge]));
    p.y = reading - (1 - t) * (.025 + .22 * fold);
    p.z = spread * (Z[edge] + s * (Z[next] - Z[edge]));
  }
  function stroke(fn, s, t, ds, dt, n, dye, alpha) {
    fn(s, t, a);
    for (let k = 1; k <= n; k++) {
      fn(s + ds * k / n, t + dt * k / n, b);
      g.line(a.x, a.y, a.z, b.x, b.y, b.z, dye, alpha);
      a.x = b.x; a.y = b.y; a.z = b.z;
    }
  }

  return function update(x, u, act) {
    const epsilon = x * 1e-9, wX = 3 * epsilon, wQ = 152 * epsilon;
    const wS = .5 - 316 * epsilon, eta = 389 * epsilon / (2 * wS);
    const gain = runs.length * wX ** 3, loss = 3 * wS * (eta * wQ) ** 2;
    const delta = gain - loss, ratio = loss / gain;
    reading = bottom + H * ratio;
    flare = .43 - .84 * u;
    for (let k = 0; k < runs.length; k++) {
      run = runs[k];
      const dye = run.dir > 0 ? 'ice' : 'sky';
      g.mesh(8, N, 'sail', dye, .28, lace);
      stroke(lace, 0, 0, 0, 1, N, dye, .37);
      stroke(lace, 1, 0, 0, 1, N, dye, .66);
      // One travelling glint per order. Its chevron points to slot two.
      const j = Math.round(14 + 12 * u);
      lace(.5, j / N, c);
      lace(0, (j - 3) / N, a); lace(1, (j - 3) / N, b);
      g.line(a.x, a.y, a.z, c.x, c.y, c.z, dye, 1);
      g.line(b.x, b.y, b.z, c.x, c.y, c.z, dye, 1);
      g.point(c.x, c.y, c.z, dye, .9, 4.6, true);
    }
    const top = bottom + H;
    for (edge = 0; edge < 3; edge++) {
      const i = edge, j = (i + 1) % 3, x0 = X[i], z0 = Z[i];
      g.line(x0, bottom, z0, x0, top, z0, 'ice', .26);
      for (let level = 0; level <= 2; level++) {
        const y = bottom + .5 * H * level;
        g.line(x0, y, z0, X[j], y, Z[j], 'ice', level === 2 ? .87 : .22);
        g.point(x0, y, z0, 'ice', .84, level === 2 ? 5.6 : 3.8);
      }
      // One, two and three cuts identify X1, X2 and X3 on all three rails.
      for (let k = 0; k <= i; k++) {
        const dx = .047 * (k - i / 2);
        g.line(x0 + dx, top + .044, z0, x0 + dx, top + .115, z0, 'ice', .94);
      }
      g.mesh(48, 6, 'crown', 'pink', .52, collar);
      stroke(collar, 0, 1, 1, 0, 48, 'pink', 1.17);
      stroke(collar, 0, 0, 1, 0, 48, 'floss', .51);
      g.line(x0, reading, z0, x0, top, z0, delta > 0 ? 'mint' : 'pink', 1.26);
      g.point(x0, reading, z0, 'pink', .9, 6.7, true);
    }
    return {
      formula: 'π(Kₖ³) > 1 − 4/(k−1)²  ·  k ≥ 5',
      detail: `k=5 · gain ${(gain * 1e21).toFixed(3)} − loss ${(loss * 1e21).toFixed(3)}  ×10⁻²¹`,
      value: 'δ ' + (delta * 1e21).toPrecision(4) + ' ×10⁻²¹',
      metrics: { k: 5, orders: runs.length, epsilon, wX, wQ, wS, eta, redQS: .5 - eta,
        baseline: .75, gain, loss, delta, ratio, excess21: delta * 1e21, improves: +(delta > 0) }
    };
  };
}, { yaw: [-9, 13], pitch: [12, 19] })); }

// 82 Counterplume. Each change of tooth replaces just one of three columns.
{ P.registerPlate(makeStudy('permanent', function init(g) {
  const A = [[1, 1, 1, 0, 0], [1, -1, 0, 1, 0], [0, 1, 1, -1, 1]];
  const teeth = ['345', '145', '135', '134', '234', '123', '235', '125', '124', '245'];
  const order = [[0,1,2], [0,2,1], [1,0,2], [1,2,0], [2,0,1], [2,1,0]];
  const columns = teeth.map(t => Array.from(t, c => Number(c) - 1));
  const reach = new Uint8Array(4), products = new Float64Array(6);
  const sums = new Float64Array(teeth.length);
  const unit = .345, lip = .114, N = 48;
  const P0 = {}, P1 = {};
  let rootX, rootY, rootZ, rake, curl, side, height;

  // Two opposing quills share the same engraved socket. The outboard
  // ribs twist into depth; vertical distance from either lip stays linear.
  function quill(s, t, p) {
    const h = t * height, arch = 4 * t * (1 - t);
    const width = (.027 + .114 * arch + .022 * (1 - t)) * (2 * s - 1);
    const angle = curl + side * (t - .45) * 1.65;
    p.x = rootX + rake * h + width * Math.cos(angle);
    p.y = rootY + side * (lip + h);
    p.z = rootZ + side * .24 * arch + h * curl * .28 + width * Math.sin(angle);
  }
  function trace(s, stop, color, alpha) {
    quill(s, 0, P0);
    for (let k = 1; k <= N; k++) {
      quill(s, stop * k / N, P1);
      g.line(P0.x, P0.y, P0.z, P1.x, P1.y, P1.z, color, alpha);
      P0.x = P1.x; P0.y = P1.y; P0.z = P1.z;
    }
  }
  function vane(sign, total, net) {
    if (!total) return;
    side = sign; height = unit * total;
    const dye = side > 0 ? 'pink' : 'mint';
    g.mesh(10, N, 'sail', dye, .39, quill);
    trace(0, 1, dye, .57);
    trace(1, 1, dye, .83);
    let amount = 0;
    for (let j = 0; j < 6; j++) {
      const w = products[j] * sign;
      if (w <= 0) continue;
      amount += w;
      const t = amount / total;
      quill(0, t, P0); quill(1, t, P1);
      g.line(P0.x, P0.y, P0.z, P1.x, P1.y, P1.z, dye, 1.16);
      g.point(P1.x, P1.y, P1.z, dye, .79, 3.1);
    }
    if (sign * net > 0) {
      trace(.5, sign * net / total, 'ice', 1.23);
      g.point(P1.x, P1.y, P1.z, 'white', .91, 6.1, true);
    }
  }

  return function update(x, u, act) {
    A[1][2] = x;
    reach.fill(5);
    for (let mask = 1; mask < 8; mask++) {
      let k = 0, support = 0;
      for (let r = 0; r < 3; r++) if (mask & (1 << r)) {
        k++;
        for (let c = 0; c < 5; c++) if (A[r][c]) support |= 1 << c;
      }
      let n = 0;
      for (; support; support &= support - 1) n++;
      reach[k] = Math.min(reach[k], n);
    }

    let nonzero = 0, terms = 0, lastX, lastY, lastZ;
    for (let i = 0; i < teeth.length; i++) {
      const cols = columns[i], q = (i - 4.5) / 4.5;
      rootX = 1.59 * q;
      rootY = .23 * q * q + .14 * q * (2 * u - 1);
      rootZ = .39 * (1 - q * q);
      rake = .44 * q;
      curl = .87 * q + 1.12 * (u - .5);
      if (i) {
        g.line(lastX, lastY - lip, lastZ, rootX, rootY - lip, rootZ, 'floss', .56);
        g.line(lastX, lastY + lip, lastZ, rootX, rootY + lip, rootZ, 'floss', .56);
      }
      lastX = rootX; lastY = rootY; lastZ = rootZ;
      for (let c = 0; c < 5; c++) {
        const selected = cols.includes(c);
        g.point(rootX + .058 * (c - 2), rootY, rootZ, selected ? 'pink' : 'ice',
          selected ? .79 : .22, selected ? 2.8 : 1.55);
      }

      // Only one factor can be x. Sum its coefficient separately so
      // opposite unit products cancel exactly before the substitution.
      let intercept = 0, slope = 0, positive = 0, negative = 0;
      for (let j = 0; j < 6; j++) {
        const p = order[j], b = cols[p[1]];
        const outer = A[0][cols[p[0]]] * A[2][cols[p[2]]];
        const w = products[j] = outer * A[1][b];
        if (b === 2) slope += outer; else intercept += w;
        if (w > 0) positive += w;
        if (w < 0) negative -= w;
        if (w) terms++;
      }
      const net = sums[i] = intercept + slope * x;
      if (net) nonzero++;
      else {
        g.line(rootX, rootY - lip, rootZ, rootX, rootY + lip, rootZ, 'ice', .96);
        g.point(rootX, rootY, rootZ, 'ice', .92, 4.7);
      }
      vane(1, positive, net);
      vane(-1, negative, net);
    }
    return {
      formula: 'per(135) = x + 1 = ' + Number(sums[2].toPrecision(4)),
      detail: `125 cancels · 145 stays 1 · reach ${reach[1]},${reach[2]},${reach[3]}`,
      value: `${nonzero} / 10 nonzero`,
      metrics: { x, nonzero, terms, min1: reach[1], min2: reach[2], min3: reach[3],
        per345: sums[0], per145: sums[1], per135: sums[2], per134: sums[3], per234: sums[4],
        per123: sums[5], per235: sums[6], per125: sums[7], per124: sums[8], per245: sums[9] }
    };
  };
}, { yaw: [-13, 12], pitch: [10, -8] })); }
