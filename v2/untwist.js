// Figure 1, reconstructed from its two projections. Work on the arc from
// an inner equator to the next outer equator, in the inner point's radial
// frame. Half-turns about those two radii recover the rest of the curve.
const UNTWIST_TURN = 12, UNTWIST_ARC = 48;
const untwistModels = [];
function untwistModel(held) {
  const p = held ? 1 : 2, q = held ? 2 : 5, h = held ? .45 : .25;
  const n = UNTWIST_ARC, end = 6 + 3 * n, size = end + 9;
  const angle = PI * p / q, C = Math.cos(2 * angle), S = Math.sin(2 * angle);
  const initial = new Float64Array(size);
  for (let j = 0, i = 6; j <= n; j++, i += 3) {
    const a = PI * j / n, radius = 1 - .25 * Math.cos(a);
    initial[i] = radius * Math.cos(angle * j / n);
    initial[i+1] = radius * Math.sin(angle * j / n);
    initial[i+2] = h * Math.sin(a);
  }
  initial[end+2] = 0;

  // Fourth-order centred derivatives. Ghost nodes are the two neighbouring
  // arcs, not clamped endpoints. The parameter step cancels in X''/|X'|².
  // Its tangential part redistributes samples; its normal part is dT/ds.
  const K = new Float64Array(size), curvature = new Float64Array(n + 1);
  let length, peak;
  function field(x, out) {
    for (let j = 3; j <= 6; j += 3) {
      x[6-j] = x[6+j]; x[7-j] = -x[7+j]; x[8-j] = -x[8+j];
      x[end+j] = C * x[end-j] + S * x[end-j+1];
      x[end+j+1] = S * x[end-j] - C * x[end-j+1];
      x[end+j+2] = -x[end-j+2];
    }
    const measure = out === K;
    if (measure) length = peak = 0;
    for (let i = 6, j = 0; i <= end; i += 3, j++) {
      const u = (8*(x[i+3]-x[i-3]) - (x[i+6]-x[i-6])) / 12;
      const v = (8*(x[i+4]-x[i-2]) - (x[i+7]-x[i-5])) / 12;
      const w = (8*(x[i+5]-x[i-1]) - (x[i+8]-x[i-4])) / 12;
      const g = u*u + v*v + w*w;
      for (let k = i; k < i+3; k++)
        out[k] = (16*(x[k+3]+x[k-3]) - (x[k+6]+x[k-6]) - 30*x[k]) / (12*g);
      if (measure) {
        const a = (u*out[i] + v*out[i+1] + w*out[i+2]) / g;
        out[i] -= a*u; out[i+1] -= a*v; out[i+2] -= a*w;
        curvature[j] = Math.sqrt(out[i]**2 + out[i+1]**2 + out[i+2]**2);
        peak = Math.max(peak, curvature[j]);
        length += (j === 0 || j === n ? q : 2*q) * Math.sqrt(g);
      }
    }
  }

  // Explicit midpoint, dt below 0.26 times the least squared mesh spacing
  // on these arcs. Keep one eighth of the steps for random access; a seek
  // finishes with an actual fractional step, including during audio export.
  const dt = held ? 1/4000 : 1/6400;
  const mid = new Float64Array(size), rate = new Float64Array(size);
  function advance(x, step, y) {
    field(x, rate);
    for (let i = 6; i < end+3; i++) mid[i] = x[i] + .5*step*rate[i];
    field(mid, rate);
    for (let i = 6; i < end+3; i++) y[i] = x[i] + step*rate[i];
  }
  // By symmetry X' is transverse and X'' radial here. Detect a reversal
  // of the radial component, which |K| by itself could never bracket.
  const radial = x => 16*(x[9]-x[6]) - (x[12]-x[6]);
  const checkpoints = [initial], X = new Float64Array(size);
  field(initial, K);
  const initialLength = length, initialBend = K[6];
  let first = 0, previous = initial, next = new Float64Array(size);
  for (let i = 1; !first || i*dt <= 1.25*first; i++) {
    advance(previous, dt, next);
    if (!first && radial(next) <= 0) {
      let low = 0, high = dt;
      for (let k = 0; k < 32; k++) {
        const t = (low + high) / 2;
        advance(previous, t, X);
        if (radial(X) > 0) low = t; else high = t;
      }
      first = (i-1)*dt + (low + high)/2;
    }
    if (i % 8 === 0) checkpoints.push(next);
    const old = previous;
    previous = next;
    next = (i-1) % 8 === 0 ? new Float64Array(size) : old;
  }
  let current;
  const model = { p, q, first, initialLength, initialBend, X, K, curvature, at };
  function at(t) {
    if (current === t) return model;
    const steps = Math.floor(t / dt), block = Math.floor(steps / 8);
    let x = checkpoints[block];
    for (let i = 8*block; i < steps; i++) {
      advance(x, dt, X);
      x = X;
    }
    const rest = t - steps*dt;
    if (rest > 0) advance(x, rest, X);
    else if (x !== X) X.set(x);
    field(X, K);
    model.peak = peak;
    model.length = length;
    current = t;
    return model;
  }
  return model;
}

function untwistAt(seconds, held = false) {
  const time = Math.max(0, seconds), turn = Math.floor(time / UNTWIST_TURN);
  const t = time - UNTWIST_TURN * turn, phase = t / UNTWIST_TURN;
  const model = untwistModels[+held] || (untwistModels[+held] = untwistModel(held));
  const contact = t >= 9 && t <= 10.5;
  const ratio = t < 9 ? t / 9 : contact ? 1 : 1 + (t - 10.5) / 6;
  const flow = ratio * model.first;
  model.at(flow);
  const azimuth = P.REDUCED_MOTION ? .34 : .34 + .154*time + .13*Math.sin(TAU*phase) + .18*Math.sin(.27*time);
  return { time, turn, phase, held, solo: held, step: Math.round(4*t), count: model.q,
    flow, first: model.first, ratio, length: model.length, initialLength: model.initialLength,
    kappa: model.curvature[0], peak: model.peak, bend: model.K[6] / model.initialBend,
    contact, azimuth };
}

function makeUntwistStudy(id) {
  const pl = bindTimedStudy(id, untwistAt, untwistScore), { sample } = pl.instrument;
  const rec = V2_BY_ID.get(id), { duration, accent, label } = rec;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());

  const view = { center: [0,0,0], rotMat: new Float32Array([1,0,0, 0,1,0, 0,0,1]),
    scale: 1, cxNdc: 0, cyNdc: 0, lineWidth: 1 };
  const camera = { view, roll: 0, pitch: 0, lens: 0, register: 0,
    get energy() { return 1 - Math.abs(sample().bend); }
  };
  const film = makeFilm(camera, duration, 3, 9, titles, [], 0, 0, .16, 3.5,
    [[.75, 2], [3, 3], [6, 3], [9, 2], [10.5, 2]],
    t => { camera.register = sm((t-7.5)/1.5) * sm((12-t)/1.5); });

  // In the silent trace the signed inner bend sets the height of one
  // oscillation per marked point. The whole trace passes through silence.
  const spec = { accent, c: new Float64Array(11), s: new Float64Array(11),
    voices: [{ name: 'κ', hz: 0, pan: 0, c: 0, s: 0 }] };
  function getSpectrum() {
    const s = sample();
    spec.voices[0].hz = F0 * s.count / 2;
    spec.voices[0].s = .72 * s.bend;
    return spec;
  }

  const arc = UNTWIST_ARC, tangents = new LineBuf(10);
  const anchor = { cssX: 0, cssY: 0 };
  let points, loom, lines, stride, segments, span, height, full, outer, inner;
  let reachX, reachY, gain, seal;
  function include(x, y) {
    reachX = Math.max(reachX, Math.abs(x));
    reachY = Math.max(reachY, Math.abs(y));
  }

  // The tangent at an inner equator is transverse to its radius. Seen
  // down the axis, the next tangent intersects it at r tan(π/q) on either
  // side. The pair for q=2 is parallel; give those a finite drafting length.
  // Only the projection closes. Every ruling touches the actual space curve.
  function aperture(s, radius, t) {
    const b = points, focus = camera.register, q = s.count;
    const half = s.held ? 1.05 : radius * Math.tan(PI/q);
    const beat = t % 3;
    seal = sm((t-8.44)/.56) * sm((11.06-t)/.56);
    const open = P.REDUCED_MOTION ? 0 : bank(t, 9.75, .75);
    const sweep = 1 - seal * (1-open);
    const wing = Math.floor(.76*arc*stride);
    tangents.clear();
    for (let j = 0; j < q; j++) {
      const age = beat - (.185 + 1.875*j/q);
      const hit = t < 9 && age >= 0 ? Math.exp(-6*age) : 0;
      const light = Math.max(focus, hit);
      if (light < .01) continue;
      const i = 6*(2*j+1)*arc*stride;
      const x = b[i], y = b[i+1];
      let x0, y0, x1, y1;
      if (s.contact && !s.held) {
        // The knot visits every second radius. Three steps along it give
        // the next radius in angular order. Bisect each neighbouring pair
        // to get precisely the same vertex on both incident tangents.
        const prev = 6*(2*((j+2)%q)+1)*arc*stride;
        const next = 6*(2*((j+3)%q)+1)*arc*stride;
        const scale = 1/(1+Math.cos(TAU/q));
        x0 = (x+b[prev])*scale; y0 = (y+b[prev+1])*scale;
        x1 = (x+b[next])*scale; y1 = (y+b[next+1])*scale;
      } else {
        const dx = b[i+6]-b[i-6], dy = b[i+7]-b[i-5], dz = b[i+8]-b[i-4];
        const length = half * (.48*hit + focus);
        const r = length / Math.sqrt(dx*dx + dy*dy + (1-focus)*dz*dz);
        x0 = x-r*dx; y0 = y-r*dy; x1 = x+r*dx; y1 = y+r*dy;
      }
      include(x0, y0); include(x1, y1);
      tangents.seg(x0,y0,0, x1,y1,0, P.COLORS.mint, gain*light*(1.42+1.08*seal));

      // Peel neighbouring tangents away in opposite directions. As they
      // gather, take ink out of the nearly coincident rays at the crease.
      if (focus < .01 || sweep < .01) continue;
      for (let k = 1; k <= wing; k++) {
        const f = k/wing;
        const edge = sm((sweep-f)/.18);
        if (!edge) break;
        const dose = gain * focus * edge * f * (.68 + .8*bank(f, .8*sweep, .12));
        for (let side = -1; side <= 1; side += 2) {
          const a = i + 6*side*k;
          const du = b[a+6]-b[a-6], dv = b[a+7]-b[a-5], dw = b[a+8]-b[a-4];
          // Run outwards from the inner bend, preserving the empty centre.
          const d = side * focus * mix(half, .42, f) / Math.sqrt(du*du + dv*dv + dw*dw);
          const ex = b[a]+d*du, ey = b[a+1]+d*dv;
          include(ex, ey);
          lines.seg(b[a],b[a+1],0, ex,ey,0, side > 0 ? P.COLORS.sky : P.COLORS.pink, dose);
        }
      }
    }
  }

  function compose(s) {
    const w = G.cssW, h = G.cssH, small = w <= 640;
    full = isFullscreen();
    const left = small ? 21 : Math.max(78, .074*w);
    const right = small ? 21 : Math.max(108, .086*w);
    // Reserve the mark radius and the persistence fringe inside the gate.
    const top = full ? 86 : 44;
    const bottom = P.WALL_Y*h - Math.min(51, .105*h) - (full ? 14 : 5);
    span = w - left - right;
    height = bottom - top;
    const { X, K, p, q } = untwistModels[+s.held].at(s.flow);
    // Double the spatial resolution on wide stages; midpoint samples are
    // cubic on the already evolved spatial curve, never a blend of scenes.
    stride = small && !s.held ? 1 : 2;
    segments = 2*arc*q*stride;
    outer = Math.max(12, Math.min(42, Math.round(span/33)));
    inner = Math.round(.8*outer);
    if (!points || points.length < (segments+1)*6) {
      points = new Float64Array((segments+1)*6);
      loom = new Float64Array((segments+1)*4);
    }
    const capacity = 2*segments*(outer+inner+4);
    if (!lines || lines.a.length < 7*capacity) lines = new LineBuf(capacity);
    lines.clear();
    gain = (G.light ? .63 : 1) * (small ? .92 : 1);

    const t = s.phase*duration;
    const tilt = P.REDUCED_MOTION ? 0 : .32*Math.cos(TAU*(t+.5)/4.5) + .08*Math.sin(.7*s.time);
    const pitch = mix(.54 + .3*sm(height/span-.49) + tilt, PI/2, camera.register);
    const sn = Math.sin(pitch), cs = Math.cos(pitch);
    camera.yaw = s.azimuth;
    camera.pitch = pitch;
    const b = points;
    let at = 0;
    for (let j = 0; j < q; j++) {
      const phi = (2*j+1)*PI*p/q + s.azimuth;
      const c = Math.cos(phi), a = Math.sin(phi);
      for (let k = -arc; k < arc; k++, at += 6*stride) {
        const i = 6 + 3*Math.abs(k), sign = k < 0 ? -1 : 1;
        const x = X[i], y = sign*X[i+1], z = sign*X[i+2];
        const u = K[i], v = sign*K[i+1], r = sign*K[i+2];
        const along = a*x + c*y, normal = a*u + c*v;
        b[at] = c*x - a*y;
        b[at+1] = sn*along + cs*z;
        b[at+2] = -cs*along + sn*z;
        b[at+3] = c*u - a*v;
        b[at+4] = sn*normal + cs*r;
        b[at+5] = -cs*normal + sn*r;
      }
    }
    for (let k = 0; k < 6; k++) b[at+k] = b[k];
    if (stride === 2) {
      for (let i = 0; i < at; i += 12) {
        const before = i ? i-12 : at-12, after = i+24 > at ? 12 : i+24;
        for (let k = 0; k < 6; k++)
          b[i+6+k] = (9*(b[i+k]+b[i+12+k]) - b[before+k] - b[after+k])/16;
      }
    }
    // Two currents travel opposite ways along the knot. Their bright
    // folds meet at the scored marks in order, then slip a whole turn
    // ahead together in the rest at the end of each bar.
    const beat = t % 3;
    const travel = P.REDUCED_MOTION ? 0 : TAU*((beat-.185)/1.875 + .4*sm((beat-2.06)/.94));
    const opening = .16 + .84*Math.sqrt(Math.min(1, Math.abs(s.bend)*(s.ratio > 1 ? 9 : 1.55)));
    // After contact the inward bend is much smaller than the initial
    // outward one. Ease in a stronger lens without normalizing away its zero.
    const floor = (s.held ? .035 : .22) * (1 - .94 * sm((t - 10.5) / .72));
    reachX = 1.62 - .34*camera.register;
    reachY = .78;
    for (let j = 0, i = 0, l = 0; j < segments; j++, i += 6, l += 4) {
      const angle = TAU*(j/segments - .5/q);
      const rose = Math.cos(p*(angle-travel)), blue = Math.cos((q-p)*angle + p*travel);
      // Soft magnification at low curvature, never K/|K|. Both sides
      // must pass through the spine, and only where dT/ds actually vanishes.
      const u = b[i+3], v = b[i+4], z = b[i+5];
      const zoom = opening / Math.sqrt(floor + u*u + v*v + z*z);
      const back = -.54 * zoom * (.75 + .25*rose);
      const front = .43 * zoom * (.75 + .25*blue);
      loom[l] = back; loom[l+1] = front;
      loom[l+2] = rose; loom[l+3] = blue;
      include(b[i]+back*u, b[i+1]+back*v);
      include(b[i]+front*u, b[i+1]+front*v);
    }
    for (let k = 0; k < 4; k++) loom[4*segments+k] = loom[k];
    aperture(s, X[6], t);
    // Keep the landscape opening until the last approach. As the five
    // sides lock, both axes take the same unit, including on portrait glass.
    const wide = span/(2*reachX), tall = height/(2*reachY);
    const lock = s.held ? 0 : seal;
    const sx = mix(wide, Math.min(wide, tall), lock);
    const sy = Math.min(mix(1.1, 1, lock)*sx, tall);
    view.scale = 2*sx/Math.min(w,h);
    view.cxNdc = (left-right)/w;
    view.cyNdc = 1 - (top+bottom)/h;
    view.rotMat[4] = sy/sx;
    view.lineWidth = small ? .92 : Math.min(1.14, .92 + .00011*w);
  }

  // A distant arc can cross a returning point in projection. Register the
  // shoulders of all the arrowheads in CSS units, in the same view as the silk.
  const tips = Array.from({ length: 5 }, () => ({ x: 0, y: 0, weight: 0 }));
  function renderGL(PP) {
    const s = sample();
    compose(s);
    const b = points, dyes = P.COLORS;
    const sx = view.scale * Math.min(G.cssW, G.cssH)/2, sy = sx*view.rotMat[4];
    const returning = s.ratio > 1 ? sm((s.ratio - 1) * 12) : 0;
    if (returning) {
      for (let k = 0; k < s.count; k++) {
        const j = (2*k+1)*arc*stride, i = 6*j, a = loom[4*j+1];
        const vx = sx*a*b[i+3], vy = sy*a*b[i+4], len = Math.sqrt(vx*vx + vy*vy);
        const f = 1 - Math.min(.27, 3 / Math.max(1, len));
        const tip = tips[k];
        tip.x = sx*b[i] + f*vx; tip.y = sy*b[i+1] + f*vy;
        tip.weight = returning * sm((len - 4) / 4);
      }
    }
    for (let j = 0, i = 0, l = 0; j < segments; j++, i += 6, l += 4) {
      const x = b[i], y = b[i+1], u = b[i+3], v = b[i+4];
      const X = b[i+6], Y = b[i+7], U = b[i+9], V = b[i+10];
      const dx = (X-x)*sx, dy = (Y-y)*sy;
      const depth = sm(.5 + .49*b[i+2]);
      const cross = Math.abs(dx*v*sy - dy*u*sx) / Math.sqrt(.01 + dx*dx + dy*dy);
      let spine = 1;
      if (returning) {
        for (let k = 0; k < s.count; k++) {
          const tip = tips[k], ex = sx*x - tip.x, ey = sy*y - tip.y;
          spine = Math.min(spine, 1 - .66 * tip.weight * sm(1 - (ex*ex + ey*ey) / 121));
        }
      }
      lines.seg(x,y,0, X,Y,0, dyes.mint, gain*(1.32 + 1.11*depth)*(1 - .38*seal)*spine);
      for (let side = 0; side < 2; side++) {
        const n = side ? inner : outer, dye = side ? dyes.sky : dyes.pink;
        const a = loom[l+side], A = loom[l+4+side];
        const wave = loom[l+2+side], next = loom[l+6+side];
        const spacing = cross*Math.abs(a)/n;
        const crest = .54 + .37*wave;
        // Grade the front and back of the actual folded hem independently
        // of the spine. The two can be moving in opposite depth directions.
        const hem = sm(.5 + .49*(b[i+2] + a*b[i+5]));
        const glow = gain * (.89 + .5*sm(wave)) * (1 - .38*camera.register);
        // Find the closest head to this whole ruling once, then ease only
        // those fibres that actually pass behind it, on either coloured hem.
        let clear = 0, tx = 0, ty = 0;
        if (returning) {
          const wx = sx*a*u, wy = sy*a*v, inv = 1 / Math.max(.001, wx*wx + wy*wy);
          let nearest = 225;
          for (let h = 0; h < s.count; h++) {
            const tip = tips[h], rx = sx*x - tip.x, ry = sy*y - tip.y;
            const f = Math.max(0, Math.min(1, -(rx*wx + ry*wy)*inv));
            const ex = rx + f*wx, ey = ry + f*wy, dist = ex*ex + ey*ey;
            if (dist < nearest && tip.weight) {
              nearest = dist; clear = .97 * tip.weight; tx = rx; ty = ry;
            }
          }
        }
        for (let k = 1; k <= n; k++) {
          // A travelling fold compresses the spacing at alternating hems.
          // Its map is monotone, so fitting the two outer edges fits all cuts.
          const f = k/n, bow = .58*f*(1-f);
          const r = a*(f + wave*bow), R = A*(f + next*bow);
          const crowd = Math.min(1, spacing*(1 + .58*wave*(1-2*f)));
          const glint = bank(f, crest, .135);
          const light = .43 + 1.06*mix(depth, hem, f + wave*bow);
          const density = k === n ? 1.06 : (.018 + .982*crowd) * (.58 + 1.16*glint + .44*f*f);
          const core = f < .12;
          let power = light * (core ? gain*(.048 + .91*crowd) : glow*density);
          if (clear) {
            const dx = tx + sx*r*u, dy = ty + sy*r*v;
            power *= 1 - clear * sm((225 - dx*dx - dy*dy) / 200);
          }
          lines.seg(x+r*u,y+r*v,0, X+R*U,Y+R*V,0, core ? dyes.mint : dye, power);
        }
        if (!(j % (4*stride))) {
          const pole = j % (2*arc*stride) === arc*stride;
          lines.seg(x,y,0, x+a*u,y+a*v,0, dye, gain*(pole ? 1.86 : .15 + .16*hem));
          // A single pointed end distinguishes +∂ₛT from its reflection.
          // Fold the two barbs into the spoke as it shortens, leaving the
          // tangent construction completely alone at the zero.
          if (pole && side && !s.contact) {
            const vx = sx*a*u, vy = sy*a*v, len = Math.sqrt(vx*vx + vy*vy);
            if (len > 4) {
              const f = Math.min(7, (.46 + .39*returning) * (len - 4)) / len;
              const ax = x + (1-f)*a*u, ay = y + (1-f)*a*v;
              const barb = (.44 + .12*returning)*f;
              const wx = barb*vy/sx, wy = barb*vx/sy;
              lines.seg(ax-wx,ay+wy,0, x+a*u,y+a*v,0, dye, gain*2.1);
              lines.seg(ax+wx,ay-wy,0, x+a*u,y+a*v,0, dye, gain*2.1);
            }
          }
        }
      }
    }
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
    if (tangents.n) {
      const width = view.lineWidth;
      view.lineWidth = width * (1 + .8*camera.register + 1.08*seal);
      PP.gfx.drawLines(tangents.a, tangents.n, 'LINES', view);
      view.lineWidth = width;
    }
  }

  // One transverse profile, repeated by the very same symmetry as the
  // drawing. Horizontal distance from the hairline is curvature, not time.
  function profile(d, s) {
    const { curvature } = untwistModels[+s.held].at(s.flow);
    const x = d.right-68, y = d.top+9, h = d.bottom-y-7, dx = 31;
    d.label('κ', x, y-17, ink);
    d.label('2', x+2*dx, y-17, muted, .85, true);
    d.line(x, y, x, y+h, muted, .56);
    const n = 2*arc*s.count;
    const c = d.ctx;
    c.strokeStyle = d.paint(mint);
    c.globalAlpha = d.opacity;
    c.beginPath();
    c.moveTo(x+curvature[arc]*dx, y);
    for (let j = 1; j <= n; j++) {
      const i = Math.abs(j % (2*arc) - arc);
      const u = x + curvature[i]*dx, v = y + h*j/n;
      c.lineTo(u,v);
    }
    c.stroke();
    const u = x + curvature[0]*dx;
    for (let j = 0; j < s.count; j++) {
      const v = y + h*(j+.5)/s.count;
      d.line(x-4,v,u,v,ink,.74);
      d.line(u,v-2.5,u,v+2.5,ink,1);
    }
  }

  // Follow the same bend for the entire turn. The two tips encode opposite
  // multiples of ∂ₛT. At zero label the surviving tangent, not a unit normal.
  function leaders(d, s, cx, cy, sx, sy) {
    const i = arc*stride*6, l = arc*stride*4;
    const x = cx + sx*points[i], y = cy - sy*points[i+1];
    anchor.cssX = x; anchor.cssY = y;
    d.row(y, 'γ', mint, anchor, .95);
    if (s.contact) {
      anchor.cssX = cx + sx*tangents.a[7];
      anchor.cssY = cy - sy*tangents.a[8];
      d.row(anchor.cssY, 'T', mint, anchor, .95);
    } else {
      const dx = sx*points[i+3], dy = -sy*points[i+4];
      anchor.cssX = x + dx*loom[l]; anchor.cssY = y + dy*loom[l];
      d.row(anchor.cssY, '−∂ₛT', pink, anchor, .89);
      anchor.cssX = x + dx*loom[l+1]; anchor.cssY = y + dy*loom[l+1];
      d.row(anchor.cssY, '∂ₛT', sky, anchor, .89);
    }
    d.flush(d.left+36, Math.max(d.step, .059*height));
  }

  function drawOverlayExtra(d) {
    const s = sample(), text = legend(s);
    if (full) d.caption(text.head, text.prod, ink);
    else {
      d.label(text.name, d.left, 26, ink);
      d.label(text.detail, d.right, 26, ink, 1, true);
    }
    if (!d.small) profile(d, s);
    const sx = Math.min(G.cssW, G.cssH)*view.scale/2, sy = sx*view.rotMat[4];
    const cx = (1+view.cxNdc)*G.cssW/2, cy = (1-view.cyNdc)*G.cssH/2;
    if (!d.small) leaders(d, s, cx, cy, sx, sy);
    for (let j = 0; j < s.count; j++) {
      const i = (2*j+1)*arc*stride*6;
      d.mark(cx + sx*points[i], cy - sy*points[i+1]);
    }
  }

  let shown, readout;
  function legend(s) {
    if (shown === s) return readout;
    shown = s;
    const name = s.held ? '1(b) · unknot' : '1(a) · knot';
    const value = s.contact ? '≈ 0' : s.kappa < .0001 ? '< 0.0001' : '≈ ' + s.kappa.toFixed(4);
    const detail = s.count + ' points · κ ' + value;
    const head = name + ' · ∂ₜγ = ∂ₛ²γ';
    const prod = detail + ' · L ' + s.length.toFixed(3);
    const tapeCur = s.flow.toFixed(5);
    const tapePost = s.contact ? ' · inflection' : s.ratio < 1 ? ' · shortening' : ' · past zero';
    readout = { name, detail, head, prod, tapePre: 't ≈ ', tapeCur, tapePost,
      coordName: s.held ? 'Release for knot' : 'Hold for unknot',
      ariaLabel: rec.title + '. ' + name + '. Step ' + s.step + '. ' + prod + '. Flow time ' + tapeCur + tapePost + '.' };
    return readout;
  }

  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return Object.assign(pl, {
    film, step: film.step, renderGL, drawOverlayExtra, getSpectrum,
    init() { compose(sample()); },
    getReadout() { return legend(sample()); },
    getNotesHTML() {
      return '<h3>What this page computes</h3><p>' + escape(rec.witness) + '</p>' +
        '<h3>Reading the drawing</h3><p>' + escape(rec.illustration) + '</p>' +
        '<h3>What you hear</h3><p>Two bowed tones come into tune as the marked bends flatten. ' +
        'Glass notes follow their positions in stereo. At step 36 they sound together and the beat ' +
        'falls away for two counts. With sound off, each marked point gets one wave on the lower ' +
        'trace. Its height follows the signed bend through zero.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = legend(s);
      return { id, family: rec.family, accent, label, param: s.step, u: s.phase,
        formula: text.head, detail: text.prod, value: text.detail, lines: (lines.n+tangents.n)/2,
        metrics: { ...s, span, height, stations: 2*arc*s.count, threads: outer+inner+1 }, ...film.metrics() };
    }
  });
}
