function createConstellation(studies) {
  const TAU = Math.PI * 2, STEPS = 24, COUNT = studies.length;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fract = v => v - Math.floor(v);
  const inks = {
    sky: ['#45cbff', '#00759c'], mint: ['#2be8c9', '#007967'],
    pink: ['#ff4fa8', '#bd2469'], ice: ['#b5e6ff', '#426d86'],
    floss: ['#ff91c9', '#ac3977'], foam: ['#a8f3de', '#08715c']
  };
  // The hand-drawn originals store their material at plate registration.
  const originalInk = {
    alphatensor: 'sky', funsearch: 'sky', alphaevolve: 'sky', cycles: 'pink',
    jacobian: 'pink', kakeya: 'pink', isp: 'pink', cohenlenstra: 'sky',
    exotic4: 'ice', riemann: 'sky', abc: 'mint', schanuel: 'sky', tensors: 'mint'
  };
  const groups = new Map(), edges = [];
  let g, hx, hy, bx, by, pitch, dust, scale = 1, lastFocus = -1;

  function seed(id) {
    let h = 2166136261;
    for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }

  // Each drawing is a small impression of its study, in local thread coordinates.
  function signature(s, h) {
    const p = new Path2D();

    function line(x, y, u, v) {
      p.moveTo(x, y);
      p.lineTo(u, v);
    }

    function oval(x, y, rx, ry = rx, tilt = 0) {
      p.moveTo(x + rx * Math.cos(tilt), y + rx * Math.sin(tilt));
      p.ellipse(x, y, rx, ry, tilt, 0, TAU);
    }

    switch (s.id) {
      case 'bsd_rank': {
        for (let j = 0; j < 3; j++) oval(.315 + .12*j, 0, .043, .095 + .032*j);
        line(.646, 0, .646, -.21);
        for (let j = -1; j <= 1; j++) {
          p.moveTo(.646, 0);
          p.bezierCurveTo(.746, .32*j, .895, .29*j, .99, .18*j);
        }
        return p;
      }

      case 'langton_ant': {
        // A widening square hem with two loose stitches near its middle.
        p.moveTo(.50, -.07);
        for (const [x, y] of [
          [.50, .07], [.66, .07], [.66, -.11], [.46, -.11], [.46, .12], [.72, .12],
          [.72, -.16], [.41, -.16], [.41, .17], [.78, .17], [.78, -.21]
        ]) p.lineTo(x, y);
        oval(.55, 0, .016);
        oval(.61, .02, .016);
        oval(.78, -.21, .02);
        return p;
      }

      case 'sha_av': {
        // Strings on one rail, a quarter turn apart.
        line(.33, -.21, .97, -.21);
        for (let j = 0; j < 9; j++) {
          const x = .35 + .075 * j, q = TAU * j / 4;
          line(x, -.21, x + .055 * Math.sin(q), .15 - .05 * (1 - Math.cos(q)));
        }
        return p;
      }

      case 'elliptic_rh': {
        // Equal rings from a mirrored pair meet on one straight line.
        for (const r of [.07, .14, .21]) {
          oval(.57, 0, r, .48 * r);
          oval(.71, 0, r, .48 * r);
        }
        line(.64, -.2, .64, .2);
        return p;
      }

      case 'tate_divisors': {
        // Two opposite rulings between the same pair of end rings.
        oval(.36, 0, .035, .19);
        oval(.92, 0, .035, .19);
        for (let j = 0; j < 6; j++) {
          const a = TAU * j / 6 + .2, b = a + 2.1;
          line(.36, .19 * Math.sin(a), .92, .19 * Math.sin(b));
          line(.36, .19 * Math.sin(b), .92, .19 * Math.sin(a));
        }
        return p;
      }

      case 'alphatensor': {
        // Two ruled factors and their tensor product.
        for (const x of [.28, .78]) {
          p.moveTo(x, .14);
          p.lineTo(x + .035, -.14);
          p.lineTo(x + .215, -.14);
          p.lineTo(x + .18, .14);
          p.closePath();
          line(x + .018, 0, x + .198, 0);
          line(x + .09, .14, x + .125, -.14);
        }
        oval(.6375, 0, .095);
        line(.571, -.067, .704, .067);
        line(.571, .067, .704, -.067);
        return p;
      }

      case 'funsearch': {
        // Four selected sites in a ternary plane; no three on a line.
        for (let j = -1; j <= 1; j++) {
          for (let k = -1; k <= 1; k++) {
            const x = .635 + .235 * j + .035 * k, y = .205 * k;
            if (Math.abs(j) + Math.abs(k) === 1) oval(x, y, .057);
            else line(x - .017, y, x + .017, y);
          }
        }
        return p;
      }

      case 'alphaevolve': {
        // A central sphere and a close-packed crown of contacts.
        const r = .105;
        oval(.635, 0, r);
        for (let j = 0; j < 6; j++) {
          const a = TAU * j / 6;
          oval(.635 + 2 * r * Math.cos(a), 2 * r * Math.sin(a), r);
        }
        return p;
      }

      case 'cycles': {
        // Three closed journeys around the same torus.
        oval(.635, 0, .351, .124, -.13);
        oval(.846, -.028, .092, .212, -.13);
        p.moveTo(.294, .044);
        p.bezierCurveTo(.35, -.224, .566, -.294, .776, -.137);
        p.bezierCurveTo(.974, .011, .978, .199, .795, .219);
        p.bezierCurveTo(.575, .243, .39, .168, .294, .044);
        p.closePath();
        return p;
      }

      case 'jacobian': {
        // Three curled sheets collapse onto a single image point.
        for (let j = -1; j <= 1; j++) {
          const y = .215 * j;
          p.moveTo(.342, y - .057);
          p.bezierCurveTo(.49, y - .095, .755, .48 * y - .04, .958, 0);
          p.bezierCurveTo(.747, .48 * y + .04, .49, y + .095, .342, y + .057);
          p.bezierCurveTo(.265, y + .037, .265, y - .037, .342, y - .057);
        }
        oval(.958, 0, .036);
        return p;
      }

      case 'kakeya': {
        // A pencil of directions cut by an elliptical aperture.
        oval(.897, 0, .09, .274, .12);
        for (let j = -2; j <= 2; j++) {
          const a = j * Math.PI / 4;
          const u = .09 * Math.cos(a), v = .274 * Math.sin(a);
          line(.267, .042, .897 + .993 * u - .12 * v, .12 * u + .993 * v);
        }
        return p;
      }

      case 'isp': {
        // An orbit stays within the tilted plane.
        p.moveTo(.266, .081);
        p.lineTo(.479, -.221);
        p.lineTo(.997, -.081);
        p.lineTo(.784, .221);
        p.closePath();
        oval(.632, 0, .226, .105, .254);
        line(.424, -.054, .84, .054);
        oval(.785, .116, .026);
        return p;
      }

      case 'cohenlenstra': {
        // Five torsion petals, each pinched at the same seed.
        const cx = .635, cy = 0;
        for (let j = 0; j < 5; j++) {
          const a = TAU * j / 5 - Math.PI / 2;
          const u = Math.cos(a), v = Math.sin(a);
          p.moveTo(cx + .043 * u, cy + .043 * v);
          p.bezierCurveTo(
            cx + .16 * u - .154 * v, cy + .16 * v + .154 * u,
            cx + .306 * u - .102 * v, cy + .306 * v + .102 * u,
            cx + .31 * u, cy + .31 * v
          );
          p.bezierCurveTo(
            cx + .306 * u + .102 * v, cy + .306 * v - .102 * u,
            cx + .16 * u + .154 * v, cy + .16 * v - .154 * u,
            cx + .043 * u, cy + .043 * v
          );
        }
        oval(cx, cy, .042);
        return p;
      }

      case 'exotic4': {
        // A torus with a clear throat and two returning seams.
        oval(.635, 0, .352, .218, -.19);
        oval(.635, 0, .174, .067, -.19);
        p.moveTo(.297, .077);
        p.bezierCurveTo(.312, .19, .427, .17, .467, .033);
        p.moveTo(.803, -.033);
        p.bezierCurveTo(.83, -.169, .94, -.193, .973, -.077);
        p.moveTo(.342, .145);
        p.bezierCurveTo(.454, .246, .807, .182, .94, .02);
        return p;
      }

      case 'riemann': {
        // A paired register of zeroes, hollow above and cut below.
        line(.276, -.111, .995, -.111);
        line(.276, .111, .995, .111);
        for (const x of [.354, .524, .648, .851, .937]) {
          oval(x, -.111, .037);
          line(x - .021, .055, x + .021, .167);
        }
        line(.292, -.179, .292, .179);
        return p;
      }

      case 'abc': {
        // Three marked quantities, held by a single bowed rule.
        p.moveTo(.289, .052);
        p.quadraticCurveTo(.637, -.12, .985, .052);
        line(.342, -.071, .342, .138);
        line(.607, -.201, .607, .128);
        line(.929, -.112, .929, .173);
        oval(.342, -.106, .035);
        oval(.607, -.239, .038);
        oval(.929, -.151, .039);
        return p;
      }

      case 'schanuel': {
        // Five turns of an expanding exponential winding.
        const step = .134;
        let r = .072;
        p.moveTo(.286, -r);
        for (let j = 0; j < 5; j++) {
          const x = .286 + step * j;
          const next = r * 1.299, mid = Math.sqrt(r * next);
          const bow = .047 + .165 * mid;
          p.bezierCurveTo(
            x + step / 6 + bow, -r,
            x + step / 3 + bow, mid,
            x + step / 2, mid
          );
          p.bezierCurveTo(
            x + 2 * step / 3 - bow, mid,
            x + 5 * step / 6 - bow, -next,
            x + step, -next
          );
          r = next;
        }
        return p;
      }

      case 'tensors': {
        // Three differently opened planes share a single diagonal.
        const ax = .282, ay = .163, bx = .988, by = -.163;
        for (let j = 0; j < 3; j++) {
          const x = .397 + .09 * j, y = -.068 - .093 * j;
          p.moveTo(ax, ay);
          p.lineTo(x, y);
          p.lineTo(bx, by);
          p.lineTo(ax + bx - x, ay + by - y);
          p.closePath();
        }
        line(ax, ay, bx, by);
        return p;
      }
    }

    const family = s.family;
    const count = 4 + Math.abs(s.ints?.[0] ?? Math.floor(h * 13)) % 4;
    const width = .18 + .12 * fract(h * 31);
    for (let j = 0; j < count; j++) {
      const t = j / (count - 1), v = 2 * t - 1;
      const x = .32 + .68 * t, y = width * v;
      switch (family) {
        case 'fold':
        case 'fan':
          p.moveTo(.27, .035 * v);
          p.quadraticCurveTo(.62, -.35 * y, 1 - .16 * v * v, y);
          if (family === 'fold') p.lineTo(.82, y * .65);
          break;
        case 'braid':
        case 'weave':
          p.moveTo(.26, y * .48);
          p.bezierCurveTo(.48, -1.65 * y, .76, 1.65 * y, 1, -.48 * y);
          break;
        case 'comb':
        case 'ledger':
          line(x, -.05, x + .075, -.05 + width * (j % 2 ? -.62 : 1) * (1 - .55 * t));
          if (!j) line(.26, -.05, 1, -.05);
          break;
        case 'tree':
          p.moveTo(x * .88, 0);
          p.quadraticCurveTo(x, .04 * v, x + .08, width * (j % 2 ? -1 : 1) * (1 - .6 * t));
          if (!j) line(.26, 0, 1, 0);
          break;
        case 'cage':
        case 'frame':
        case 'joint':
          p.moveTo(.3, .3 * y);
          p.lineTo(.58 + .16 * v, -y);
          p.lineTo(.99, .25 * y);
          break;
        case 'cloud':
          oval(x, y * Math.sin(j * 2.4), .027);
          break;
        case 'channel':
        case 'relief':
          p.moveTo(.27, .3 * y);
          p.bezierCurveTo(.48, y - .18, .75, y + .17, 1, .35 * y);
          break;
        default:
          p.moveTo(.26, 0);
          p.bezierCurveTo(.4, -y, .76, -y * (family === 'shell' ? 1.7 : 1), 1, 0);
      }
    }
    return p;
  }

  const nodes = studies.map((s, i) => {
    const h = seed(s.id);
    if (!groups.has(s.group)) groups.set(s.group, []);
    const chain = groups.get(s.group);
    const lead = chain.length % 3 === 0;
    chain.push(i);
    for (const j of s.links) {
      if (j > i) edges.push({ a: i, b: j, xy: new Float32Array(2 * (STEPS + 1)) });
    }
    return {
      x: 0, y: 0, u: 0, v: 0, tx: 0, ty: 0, hit: 0, reach: 0,
      h, lead, angle: 0, motif: signature(s, h),
      dye: inks[s.accent || originalInk[s.id]], flower: s.id === 'cohenlenstra',
      raw: 0, hot: 0, reply: 0, attack: -10, force: 0, travel: 2
    };
  });
  const chains = Array.from(groups.values()).sort((a, b) => b.length - a.length);

  // The footprint is the interaction rectangle, not just the visible silk.
  function clearCore(p, gap) {
    const x = p.x - g.cx, y = p.y - g.cy;
    const dx = Math.abs(x) - hx, dy = Math.abs(y) - hy;
    if (dx >= gap || dy >= gap) return;
    if (dx > 0 && dy > 0) {
      const d = Math.hypot(dx, dy);
      if (d >= gap) return;
      p.x += Math.sign(x) * dx * (gap / d - 1);
      p.y += Math.sign(y) * dy * (gap / d - 1);
    } else if (dx > dy) p.x = g.cx + (x < 0 ? -1 : 1) * (hx + gap);
    else p.y = g.cy + (y < 0 ? -1 : 1) * (hy + gap);
  }

  function layout() {
    const room = Math.min(bx - hx, by - hy);
    const layers = Math.max(1, Math.min(chains.length, Math.round(Math.sqrt(COUNT / 8)),
      Math.floor(1 + 1.35 * room / pitch)));
    const tracks = [];
    let total = 0;
    for (let k = 0; k < layers; k++) {
      const t = (k + .64) / (layers + .16);
      const rx = hx + (bx - hx) * t, ry = hy + (by - hy) * t;
      const points = new Float32Array(193 * 3);
      let length = 0;
      for (let j = 0; j <= 192; j++) {
        const a = TAU * j / 192, c = Math.cos(a), s = Math.sin(a);
        const r = Math.pow(Math.pow(Math.abs(c), 3.1) + Math.pow(Math.abs(s), 3.1), -1 / 3.1);
        const wave = pitch * (.21 * Math.sin(3 * a + k * 2.3) + .12 * Math.sin(7 * a - k * 1.7));
        const x = g.cx + rx * r * c + wave * c + .22 * pitch * s;
        const y = g.cy + ry * r * s + wave * s - .29 * pitch * c;
        const o = j * 3;
        if (j) length += Math.hypot(x - points[o - 3], y - points[o - 2]);
        points[o] = x; points[o + 1] = y; points[o + 2] = length;
      }
      total += length;
      tracks.push({ points, length, chains: [], weight: 0 });
    }

    // Keep whole domain strands intact; the invisible tracks are only a loom.
    const weight = COUNT + .8 * chains.length;
    for (const chain of chains) {
      let best = tracks[0], roomLeft = -Infinity;
      for (const track of tracks) {
        const remaining = weight * track.length / total - track.weight;
        if (remaining > roomLeft) { roomLeft = remaining; best = track; }
      }
      best.chains.push(chain);
      best.weight += chain.length + .8;
    }
    for (let k = 0; k < tracks.length; k++) {
      const track = tracks[k], p = track.points;
      let slot = 0;
      for (const chain of track.chains) {
        for (const i of chain) {
          const n = nodes[i];
          const f = (slot++ + .22 * (n.h - .5)) / track.weight;
          const d = fract(.113 + .381966 * k + (k % 2 ? -f : f)) * track.length;
          let lo = 0, hi = 192;
          while (hi - lo > 1) {
            const m = (lo + hi) >> 1;
            if (p[3 * m + 2] < d) lo = m;
            else hi = m;
          }
          const a = lo * 3, b = hi * 3;
          const t = (d - p[a + 2]) / (p[b + 2] - p[a + 2]);
          n.x = p[a] + (p[b] - p[a]) * t;
          n.y = p[a + 1] + (p[b + 1] - p[a + 1]) * t;
        }
        slot += .8;
      }
    }

    // Relax only crowded pairs. Leave open arcs, uneven rests and hanging ends.
    const sep = .86 * pitch, moat = Math.min(.58 * pitch, .74 * room);
    for (let pass = 0; pass < 36; pass++) {
      let worst = 0;
      for (let i = 0; i < COUNT; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < COUNT; j++) {
          const b = nodes[j], dx = b.x - a.x, dy = b.y - a.y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= sep * sep) continue;
          const d = Math.sqrt(d2);
          const shift = .51 * (sep - d);
          const sx = d ? dx * shift / d : shift, sy = d ? dy * shift / d : 0;
          a.x -= sx; a.y -= sy; b.x += sx; b.y += sy;
          worst = Math.max(worst, shift);
        }
      }
      for (const n of nodes) {
        n.x = clamp(n.x, g.cx - bx, g.cx + bx);
        n.y = clamp(n.y, g.cy - by, g.cy + by);
        clearCore(n, moat);
      }
      if (pass > 2 && worst < .05) break;
    }
    for (let i = 0; i < COUNT; i++) {
      const n = nodes[i], links = studies[i].links;
      let nearest = Infinity;
      for (const b of nodes) {
        if (b !== n) nearest = Math.min(nearest, Math.hypot(n.x - b.x, n.y - b.y));
      }
      const dx = n.x - g.cx, dy = n.y - g.cy;
      const gap = Math.hypot(Math.max(0, Math.abs(dx) - hx), Math.max(0, Math.abs(dy) - hy));
      n.hit = Math.min(clamp(.39 * pitch, 22, 32), .495 * nearest, gap * .92);
      n.reach = Math.min(48, nearest * .47, gap * .85);
      n.angle = Math.atan2(-dy, -dx) + .8 * (n.h - .5);
      n.u = n.x; n.v = n.y;
      const prev = links[0] < i ? nodes[links[0]] : n;
      const next = links[links.length - 1] > i ? nodes[links[links.length - 1]] : n;
      n.tx = next.x - prev.x; n.ty = next.y - prev.y;
    }
  }

  // One sampled bowed thread serves both the drawing and the rake.
  function thread(e) {
    const a = nodes[e.a], b = nodes[e.b], xy = e.xy;
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const slope = n => clamp((ux * n.ty - uy * n.tx) /
      Math.max(.01, ux * n.tx + uy * n.ty), -.85, .85);
    const s0 = slope(a), s1 = slope(b), bow = .24 * Math.sin(31 * a.h + 17 * b.h);
    const p = { x: 0, y: 0 };
    e.path = new Path2D();
    for (let k = 0; k <= STEPS; k++) {
      const t = k / STEPS, u = 1 - t, along = t * len;
      let offset = len * t * u * (u * s0 - t * s1 + 4 * t * u * bow);
      if (k && k < STEPS) {
        for (const n of nodes) {
          if (n === a || n === b) continue;
          const x = n.x - a.x, y = n.y - a.y;
          const r = Math.min(n.hit + 2, .36 * pitch);
          const d = (x * ux + y * uy - along) / (1.45 * r);
          if (Math.abs(d) >= 1) continue;
          const across = y * ux - x * uy, clearance = r * (1 - d * d);
          if (across >= 0) offset = Math.min(offset, across - clearance);
          else offset = Math.max(offset, across + clearance);
        }
      }
      p.x = a.x + along * ux - offset * uy;
      p.y = a.y + along * uy + offset * ux;
      if (k && k < STEPS) clearCore(p, Math.min(.22 * pitch, a.hit * .65, b.hit * .65));
      xy[2 * k] = p.x; xy[2 * k + 1] = p.y;
      if (k) e.path.lineTo(p.x, p.y);
      else e.path.moveTo(p.x, p.y);
    }
  }

  function makeDust() {
    let state = 7313;
    const random = () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
    dust = [new Path2D(), new Path2D(), new Path2D()];
    const count = Math.min(520, Math.round(60 + g.width * g.height / 3400));
    for (let i = 0; i < count; i++) {
      let x, y, layer;
      if (i % 3 && edges.length) {
        const e = edges[Math.floor(random() * edges.length)];
        const k = 2 * (1 + Math.floor(random() * (STEPS - 1)));
        x = e.xy[k] + (random() + random() - 1) * pitch * .58;
        y = e.xy[k + 1] + (random() + random() - 1) * pitch * .58;
        layer = random() < .75 ? 0 : 2;
      } else {
        x = random() * g.width; y = random() * g.height;
        layer = random() < .7 ? 0 : 1;
      }
      if (Math.abs(x - g.cx) < hx && Math.abs(y - g.cy) < hy) continue;
      const r = .32 + .34 * random();
      dust[layer].moveTo(x + r, y);
      dust[layer].arc(x, y, r, 0, TAU);
    }
  }

  // Leave the drawing open. A label must fit between the strands as well
  // as clear the other stars. The caption always has the complete formula.
  const labels = [], resting = [], claimed = [];
  let labelFont;
  function labelPositions(ctx) {
    labelFont = '11px ' + getComputedStyle(document.body).fontFamily;
    ctx.font = labelFont;
    resting.length = labels.length = 0;
    for (let i = 0; i < COUNT; i++) {
      const n = nodes[i], w = Math.ceil(ctx.measureText(studies[i].formula).width);
      const placements = [];
      for (const ySign of [-1, 1]) {
        const y = n.v + ySign * 23, top = y - 9, bottom = y + 9;
        if (top < 4 || bottom > g.height - 4) continue;
        for (const f of [.5, .08, .92]) {
          if (w + 26 > g.width) continue;
          const x = Math.min(g.width - w - 13, Math.max(13, n.u - f * w));
          const left = x - 5, right = x + w + 5;
          if (right > g.cx - hx && left < g.cx + hx && bottom > g.cy - hy && top < g.cy + hy) continue;
          if (nodes.some(b => b !== n && b.u > left - 10 && b.u < right + 10 && b.v > top - 10 && b.v < bottom + 10)) continue;
          let crossings = 0;
          for (const {xy} of edges) {
            for (let k = 0; k < xy.length; k += 2) {
              if (xy[k] > left && xy[k] < right && xy[k+1] > top && xy[k+1] < bottom) crossings++;
            }
          }
          placements.push({ i, x, y, left, right, top, bottom, crossings });
        }
      }
      labels.push(placements.sort((a,b) => a.crossings - b.crossings));
    }
    if (g.width >= 700 && g.height >= 360) {
      for (const chain of chains) {
        let best;
        for (const i of chain) {
          const p = labels[i][0];
          if (p && !p.crossings && (!best || studies[i].formula.length < studies[best.i].formula.length)) best = p;
        }
        if (best) resting.push(best.i);
      }
    }
  }
  function overlaps(a) {
    for (const b of claimed) {
      if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) return true;
    }
    return false;
  }
  function label(ctx, i, alpha, active) {
    for (const p of labels[i]) {
      if (p.crossings > (active ? 1 : 0)) break;
      if (overlaps(p)) continue;
      claimed.push(p);
      ctx.globalAlpha = alpha;
      ctx.fillText(studies[i].formula, p.x, p.y);
      return;
    }
  }
  function letter(ctx, frame, ink) {
    const current = frame.focus < 0 ? frame.active : frame.focus;
    ctx.font = labelFont;
    ctx.fillStyle = ink;
    ctx.textBaseline = 'middle';
    claimed.length = 0;
    label(ctx, current, .92, true);
    // A neighbour's formula alone would read as the legend for the centre.
    // On small screens reserve all available lettering for the soloist.
    if (frame.spotlight < 0 || (g.width >= 700 && claimed.length)) {
      for (const i of studies[current].links) label(ctx, i, .68, true);
      for (const i of resting) label(ctx, i, frame.focus < 0 ? .58 : .35, false);
    }
    if (frame.keyboard) {
      const n = nodes[current];
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 1;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(n.u, n.v, Math.min(17, n.hit), 0, TAU); ctx.stroke();
    }
  }

  function resize(geo, ctx) {
    g = geo;
    g.cx = g.width / 2; g.cy = g.height / 2;
    g.r = Math.min(.424 * g.width, .46 * g.height) / 3.2;
    hx = 1.6 * g.r; hy = 1.18 * g.r;
    const gutter = Math.min(g.width >= 1000 ? 36 : 22, .09 * Math.min(g.width, g.height));
    bx = g.cx - gutter; by = g.cy - gutter;
    pitch = Math.sqrt(4 * (bx * by - hx * hy) / Math.max(1, COUNT));
    scale = 1;
    layout();
    for (const e of edges) thread(e);
    makeDust();
    labelPositions(ctx);
  }

  function pick(x, y, held = -1) {
    if (Math.abs(x - g.cx) <= hx && Math.abs(y - g.cy) <= hy) return -1;
    for (let i = 0; i < COUNT; i++) {
      const n = nodes[i], dx = x - n.x, dy = y - n.y;
      const r = n.hit * scale;
      if (dx * dx + dy * dy <= r * r) return i;
    }
    if (held >= 0) {
      const n = nodes[held], dx = x - n.x, dy = y - n.y;
      const r = n.hit * scale + 5;
      if (dx * dx + dy * dy <= r * r) return held;
    }
    return -1;
  }

  const touched = new Uint8Array(COUNT);
  const times = new Float64Array(COUNT + edges.length * STEPS);
  const codes = new Int32Array(times.length);
  let events = 0;
  function record(t, code) {
    let i = events++;
    while (i && times[i - 1] > t) {
      times[i] = times[i - 1]; codes[i] = codes[i - 1]; i--;
    }
    times[i] = t; codes[i] = code;
  }

  function cross(x0, y0, x1, y1, onNode, onEdge) {
    const dx = (x1 - x0) / scale, dy = (y1 - y0) / scale;
    const len2 = dx * dx + dy * dy;
    if (!len2) return;
    x0 = g.cx + (x0 - g.cx) / scale;
    y0 = g.cy + (y0 - g.cy) / scale;
    events = 0; touched.fill(0);
    for (let i = 0; i < COUNT; i++) {
      const n = nodes[i], x = n.u - x0, y = n.v - y0;
      const c = x * x + y * y - n.hit * n.hit;
      if (c <= 0) { touched[i] = 1; continue; }
      const b = x * dx + y * dy, disc = b * b - len2 * c;
      if (b <= 0 || disc < 0) continue;
      const t = (b - Math.sqrt(disc)) / len2;
      if (t > 0 && t <= 1) { touched[i] = 1; record(t, i); }
    }
    for (let i = 0; i < edges.length; i++) {
      const e = edges[i], p = e.xy;
      if (touched[e.a] || touched[e.b]) continue;
      for (let k = 0; k < 2 * STEPS; k += 2) {
        const ex = p[k + 2] - p[k], ey = p[k + 3] - p[k + 1];
        const det = dx * ey - dy * ex;
        if (!det) continue;
        const x = p[k] - x0, y = p[k + 1] - y0;
        const t = (x * ey - y * ex) / det, u = (x * dy - y * dx) / det;
        if (t > 0 && t <= 1 && u >= 0 && u < 1) record(t, ~i);
      }
    }
    for (let k = 0; k < events; k++) {
      const code = codes[k];
      if (code >= 0) onNode(code);
      else { const e = edges[~code]; onEdge(e.a, e.b); }
    }
  }

  const star = new Path2D('M-1 0 L-.09 -.043 L0 -.54 L.09 -.043 L1 0 L.09 .043 L0 .54 L-.09 .043 Z');
  const crescent = new Path2D();
  crescent.arc(0, 0, .34, 1.96, 4.36);
  crescent.moveTo(-.12, -.318);
  crescent.quadraticCurveTo(-.5, -.02, -.13, .314);
  for (let i = 0; i < 5; i++) {
    const a = 2.25 + .38 * i, x = Math.cos(a), y = Math.sin(a);
    crescent.moveTo(.39 * x, .39 * y);
    crescent.lineTo((i === 2 ? .49 : .435) * x, (i === 2 ? .49 : .435) * y);
  }

  function crest(ctx, e, source, reverse, day) {
    const t = source.travel;
    if (t < 0 || t >= 1 || !source.force) return;
    const p = e.xy, f = (reverse ? 1 - t : t) * STEPS;
    const k = Math.min(STEPS - 1, Math.floor(f)), u = f - k;
    const x = p[2 * k] + u * (p[2 * k + 2] - p[2 * k]);
    const y = p[2 * k + 1] + u * (p[2 * k + 3] - p[2 * k + 1]);
    ctx.strokeStyle = ctx.fillStyle = source.dye[day];
    ctx.globalAlpha = source.force * (.52 + .48 * Math.sin(Math.PI * t));
    ctx.lineWidth = 1.05;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let j = 0; j < 4; j++) {
      const i = reverse ? k + j + 1 : k - j;
      if (i >= 0 && i <= STEPS) ctx.lineTo(p[2 * i], p[2 * i + 1]);
    }
    ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 1.38, 0, TAU); ctx.fill();
  }

  function draw(ctx, frame) {
    const day = frame.light ? 1 : 0, ink = day ? '#101112' : '#F3EFE6';
    const time = frame.time, motion = frame.motion;
    scale = motion ? 1 + Math.min(.004, 1.8 / Math.max(bx, by)) * Math.sin(TAU * time / 19) : 1;
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = day ? '#F3EFE6' : '#101112';
    ctx.fillRect(0, 0, g.width, g.height);
    ctx.translate(g.cx, g.cy); ctx.scale(scale, scale); ctx.translate(-g.cx, -g.cy);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.fillStyle = ink;
    ctx.globalAlpha = .22; ctx.fill(dust[0]);
    ctx.globalAlpha = .42; ctx.fill(dust[1]);
    ctx.globalAlpha = .32; ctx.fill(dust[2]);

    for (let i = 0; i < COUNT; i++) {
      const n = nodes[i], held = frame.focus === i;
      n.x = g.cx + (n.u - g.cx) * scale;
      n.y = g.cy + (n.v - g.cy) * scale;
      const raw = Math.max(frame.energy[i], held ? 1 : i === frame.active ? .38 + .62 * frame.beat : 0);
      if (motion && ((held && i !== lastFocus) || (raw > .12 && n.raw <= .12) || raw > n.raw + .28)) {
        n.attack = time; n.force = raw;
      }
      if (!motion) n.force = 0;
      n.raw = raw;
      n.travel = motion ? (time - n.attack) / .48 : 2;
      n.hot = Math.max(raw, n.force * Math.max(0, 1 - n.travel * .7) ** 2);
      n.reply = 0;
    }
    lastFocus = frame.focus;

    ctx.strokeStyle = ink; ctx.lineWidth = .72;
    ctx.globalAlpha = day ? .39 : .34;
    for (const e of edges) ctx.stroke(e.path);
    for (const e of edges) {
      const a = nodes[e.a], b = nodes[e.b], source = a.hot >= b.hot ? a : b;
      if (source.hot > .002) {
        ctx.strokeStyle = source.dye[day];
        ctx.lineWidth = .86; ctx.globalAlpha = .78 * source.hot;
        ctx.stroke(e.path);
      }
      a.reply = Math.max(a.reply, .28 * b.hot, b.force * .72 * Math.max(0, 1 - Math.abs(b.travel - 1) * 3));
      b.reply = Math.max(b.reply, .28 * a.hot, a.force * .72 * Math.max(0, 1 - Math.abs(a.travel - 1) * 3));
      if (motion) { crest(ctx, e, a, false, day); crest(ctx, e, b, true, day); }
    }

    for (const n of nodes) {
      const energy = Math.max(n.hot, n.reply), h = n.h;
      const size = 6.4 + 3.2 * h + 4.2 * energy;
      const sway = motion ? Math.sin(time * 2.3 + TAU * h) * energy : 0;
      ctx.save();
      ctx.translate(n.u, n.v);
      if (n.lead || energy > .015) {
        const reach = n.reach * (.72 + .28 * energy);
        ctx.save();
        ctx.rotate(n.angle + .085 * sway);
        ctx.scale(reach, reach);
        ctx.strokeStyle = ink;
        ctx.lineWidth = .63 / reach;
        ctx.globalAlpha = (n.lead ? .4 : 0) + .56 * energy;
        ctx.stroke(crescent);
        ctx.scale(1, .72 + .28 * energy + .09 * sway);
        ctx.strokeStyle = n.dye[day];
        ctx.globalAlpha = (n.lead ? .31 : 0) + .68 * energy;
        ctx.lineWidth = (.56 + .26 * energy) / reach;
        if (n.flower && motion) {
          ctx.translate(.635, 0); ctx.rotate(time * .29); ctx.translate(-.635, 0);
        }
        ctx.stroke(n.motif);
        ctx.restore();
      }
      ctx.rotate(-Math.PI / 15);
      ctx.fillStyle = ink;
      ctx.globalAlpha = .48 + .23 * h + .27 * energy;
      ctx.scale(size, size);
      ctx.fill(star);
      ctx.globalAlpha = .76 + .24 * energy;
      ctx.beginPath(); ctx.arc(0, 0, (.17 + .035 * h), 0, TAU); ctx.fill();
      if (energy > .015) {
        ctx.fillStyle = n.dye[day]; ctx.globalAlpha = energy;
        ctx.beginPath(); ctx.arc(0, 0, .128, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    letter(ctx, frame, ink);
    ctx.restore();
  }

  return { resize, draw, pick, cross, nodes };
}
