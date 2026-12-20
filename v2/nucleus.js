function createMathNucleus() {
  const PI = Math.PI, TAU = 2 * PI, GOLD = 0.6180339887;
  const N = 49, LAST = N - 1, BUNDLES = 4, REAR = .48;
  const phase = [.4, 2.3, 4.1], gain = [1, .92, 1];
  const dyes = ['#FF4FA8', '#2BE8C9', '#45CCFF'];
  const grains = ['#FFA7D4', '#95F4E4', '#A2E6FF'];
  const inks = ['#C7005B', '#018961', '#0A63BF'];
  const deep = ['#861044', '#005844', '#142745'];
  const rgb = ['255,79,168', '43,232,201', '69,204,255'];
  const wash = [null, null, null];
  const centers = new Float64Array(6);
  const taper = new Float64Array(N), harmonic = new Float64Array(N);
  const sinTh = new Float64Array(N), cosTh = new Float64Array(N);
  const weights = [1, .55, .55, .28, .28];
  const fract = x => x - Math.floor(x);
  function smooth(a, b, x) {
    const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return u * u * (3 - 2 * u);
  }
  for (let s = 0; s < N; s++) {
    taper[s] = Math.sin(PI * s / LAST) ** .85;
    harmonic[s] = Math.sin(TAU * s / LAST);
  }
  taper[LAST] = harmonic[LAST] = 0;

  let g, lanes = 0, count = 0, X, Y, Z, fan, primary;
  let displacement, light, touched, frozen = false, poseTime = 0;
  let eventStart = -Infinity, eventTurn = -1, eventStatic = false;
  const matrix = new Float64Array(27);
  let hadRotation = false, cachedR = 0;
  const litIds = new Int16Array(10);
  const best = new Float64Array(4), nearest = new Int16Array(4);
  const contact = new Float64Array(4), order = new Uint8Array(4);
  const hits = Array.from({ length: 6 }, () => ({
    id: -1, at: 0, c: 0, ids: new Int16Array(5),
    crossings: new Float32Array(6), tx: new Float32Array(6), ty: new Float32Array(6)
  }));

  function layout(t) {
    const a = TAU * t / 24, s = Math.sin(a), w = Math.sin(2 * a);
    const d = 45.8 / 120 + .14 * s, mx = .02 * w, my = .22 * s / 3;
    for (let i = 0; i < 3; i++) {
      centers[2 * i] = i === 1 ? 2 * mx : (i - 1) * d - mx;
      centers[2 * i + 1] = i === 1 ? 2 * my : (1 - i) * .1 * w - my;
    }
  }
  layout(0);

  function resize(geo) {
    g = geo;
    frozen = false;
    const n = g.r < 120 ? 8 : 14;
    if (n === lanes) return;
    lanes = n;
    count = BUNDLES * n;
    const size = 3 * count * N;
    X = new Float32Array(size);
    Y = new Float32Array(size);
    Z = new Float32Array(size);
    primary = new Uint8Array(3 * count);
    fan = new Float64Array(n * N);
    touched = new Uint8Array(3 * count);
    displacement = new Float32Array(count * N);
    light = new Float32Array(count * N);
    for (let j = 0; j < n; j++) {
      const v = (j + .5) / n - .5;
      for (let s = 0; s < N; s++) {
        const tap = taper[s];
        fan[j * N + s] = 2 * v * (tap + .04) *
          (1 + .06 * tap * Math.cos(TAU * (3 * v + .65 * s / LAST)));
      }
    }
    for (let id = 0; id < primary.length; id++) {
      const j = id % n;
      primary[id] = j === 0 || j === n - 1 || j % 4 === 2;
    }
    eventStart = -Infinity;
    for (const h of hits) h.id = -1;
  }

  // Turn each bundle's local frame once, before sampling its individual threads.
  function build(i, t, rot) {
    const r = g.r, ox = centers[2 * i] * r, oy = centers[2 * i + 1] * r;
    const spin = i === 1 ? -1 : 1, time = TAU * t, flow = time / 13;
    for (let k = 0; k < BUNDLES; k++) {
      const ph = phase[i] + 1.7 * k + .9 * i;
      const beta = k * PI / 2 + phase[i] * 1.3 + spin * time / (96 + 11 * k);
      const alpha = (k & 1 ? 2.05 : 1) + .22 * Math.sin(time / (31 + 4 * k) + ph);
      const sa = Math.sin(alpha), ca = Math.cos(alpha);
      const sb = Math.sin(beta), cb = Math.cos(beta);
      let ax = sa * cb, ay = ca, az = sa * sb;
      let ux = ca * cb, uy = -sa, uz = ca * sb;
      let wx = -sb, wy = 0, wz = cb;
      if (rot) {
        const m = 9 * i;
        const a = rot[m], b = rot[m+1], c = rot[m+2];
        const d = rot[m+3], e = rot[m+4], f = rot[m+5];
        const h = rot[m+6], j = rot[m+7], l = rot[m+8];
        let x = ax, y = ay, z = az;
        ax = a*x+b*y+c*z; ay = d*x+e*y+f*z; az = h*x+j*y+l*z;
        x = ux; y = uy; z = uz;
        ux = a*x+b*y+c*z; uy = d*x+e*y+f*z; uz = h*x+j*y+l*z;
        x = wx; z = wz;
        wx = a*x+c*z; wy = d*x+f*z; wz = h*x+l*z;
      }
      const breath = time / (17 + 3 * k);
      const half = .62 + .14 * Math.sin(breath + ph);
      const start = .1 * PI + .03 * Math.sin(.7 * breath + ph);
      const end = .9 * PI - .03 * Math.sin(.7 * breath + 1.3 * ph);
      const roll = spin * time / (70 + 9 * k) + 1.9 * k + 2.1 * i;
      for (let s = 0; s < N; s++) {
        const theta = start + (end - start) * s / LAST;
        sinTh[s] = Math.sin(theta);
        cosTh[s] = Math.cos(theta);
      }
      for (let j = 0; j < lanes; j++) {
        const v = (j + .5) / lanes - .5;
        const h = fract(k * GOLD + i * .37 + .11) + .16 * v;
        const amp = .05 + .09 * h;
        const w = TAU * (1 + .5 * h) / LAST, offset = ph + 2.4 * v - flow;
        let q = (i * count + k * lanes + j) * N;
        for (let s = 0; s < N; s++, q++) {
          const psi = roll + half * fan[j * N + s] +
            amp * Math.sin(w * s + offset) * taper[s];
          const cp = Math.cos(psi), sp = Math.sin(psi);
          const st = sinTh[s], ct = cosTh[s];
          const rho = .96 + .04 * Math.sin(TAU * (1.5 * s / LAST + h) + flow);
          X[q] = ox + r * rho * (ax * ct + st * (ux * cp + wx * sp));
          Y[q] = oy - r * rho * (ay * ct + st * (uy * cp + wy * sp));
          Z[q] = rho * (az * ct + st * (uz * cp + wz * sp));
        }
      }
    }
  }

  // Choose a real, front-facing segment. Successive inversions can answer
  // on a different nearby bundle without moving the contact to the far side.
  function select(i, p, h) {
    let x = p.x, y = p.y;
    const dx = x - centers[2*i], dy = y - centers[2*i+1];
    const outside = dx*dx + dy*dy - .85*.85;
    if (outside > 0) {
      const a = x*x + y*y, b = dx*x + dy*y;
      const u = (b - Math.sqrt(Math.max(0, b*b - a*outside))) / a;
      x *= 1 - u; y *= 1 - u;
    }
    x *= g.r; y *= g.r;
    best.fill(Infinity);
    let n = 0;
    for (let pass = 0; pass < 2 && !n; pass++) {
      for (let k = 0; k < 4; k++) {
        const first = i * count + k * lanes;
        for (let id = first; id < first + lanes; id++) {
          let q = id * N + 2;
          for (let s = 2; s < N - 4; s++, q++) {
            if (!pass && Z[q] + Z[q+1] < 0) continue;
            const ex = X[q+1] - X[q], ey = Y[q+1] - Y[q];
            const u = Math.max(0, Math.min(1,
              ((x-X[q])*ex + (y-Y[q])*ey) / (ex*ex + ey*ey || 1)));
            const a = X[q] + ex*u - x, b = Y[q] + ey*u - y;
            const d = a*a + b*b;
            if (d < best[k]) {
              best[k] = d; nearest[k] = id; contact[k] = s + u;
            }
          }
        }
        if (best[k] === Infinity) continue;
        let j = n++;
        while (j && best[order[j-1]] > best[k]) { order[j] = order[j-1]; j--; }
        order[j] = k;
      }
    }
    const d0 = Math.sqrt(best[order[0]]);
    let eligible = 1;
    while (eligible < n && Math.sqrt(best[order[eligible]]) <= d0 + .3*g.r) eligible++;
    if (eligible === 1 && n > 1 && Math.sqrt(best[order[1]]) <= d0 + .7*g.r) eligible++;
    const k = order[p.turn % eligible];
    h.id = h.ids[0] = nearest[k];
    h.c = contact[k];
    const j = h.id % lanes;
    for (let d = 1, m = 1; m < 5; d++) {
      if (j >= d) h.ids[m++] = h.id - d;
      if (m < 5 && j + d < lanes) h.ids[m++] = h.id + d;
    }
  }

  // Two actual projected intersections per dye, computed only on attack.
  function crossings(h) {
    h.crossings.fill(-1);
    const base = h.id * N;
    for (let id = 0; id < 3 * count; id++) {
      if (id === h.id) continue;
      const slot = 2 * Math.floor(id / count);
      for (let q = id*N, end = q + LAST; q < end; q++) {
        if (Z[q] + Z[q+1] < 0) continue;
        const tx = X[q+1] - X[q], ty = Y[q+1] - Y[q], len2 = tx*tx + ty*ty;
        const left = Math.min(X[q], X[q+1]), right = Math.max(X[q], X[q+1]);
        const top = Math.min(Y[q], Y[q+1]), bottom = Math.max(Y[q], Y[q+1]);
        for (let s = 0; s < LAST; s++) {
          const a = base + s;
          if (Z[a] + Z[a+1] < 0 ||
              Math.max(X[a],X[a+1]) < left || Math.min(X[a],X[a+1]) > right ||
              Math.max(Y[a],Y[a+1]) < top || Math.min(Y[a],Y[a+1]) > bottom) continue;
          const rx = X[a+1] - X[a], ry = Y[a+1] - Y[a];
          const den = rx*ty - ry*tx;
          if (den*den <= .0144 * (rx*rx + ry*ry) * len2) continue;
          const wx = X[q] - X[a], wy = Y[q] - Y[a];
          const u = (wx*ty - wy*tx)/den, v = (wx*ry - wy*rx)/den;
          if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
          const pos = s + u, dist = Math.abs(pos - h.c);
          if (dist < 4) continue;
          const j = slot + (pos > h.c ? 1 : 0);
          if (h.crossings[j] >= 0 && Math.abs(h.crossings[j] - h.c) <= dist) continue;
          h.crossings[j] = pos;
          const inv = 1 / Math.sqrt(len2);
          h.tx[j] = tx * inv; h.ty[j] = ty * inv;
        }
      }
    }
  }

  function excite(h, age, strength, stat, n) {
    const swing = Math.min(3.1, 1.25 + .012 * g.r);
    const c = h.c, contactPhase = PI * c / LAST;
    for (let j = 0; j < 5; j++) {
      const a = stat ? 0 : age - ((j + 1) >> 1) * .024;
      if (a < 0) continue;
      const id = h.ids[j], b = (id % count) * N;
      if (!touched[id]) {
        touched[id] = 1; litIds[n++] = id;
        displacement.fill(0, b, b + N);
        light.fill(0, b, b + N);
      }
      const k = strength * weights[j];
      const drive = stat ? 0 : k * (1 - smooth(.57, .85, a));
      const decay = Math.exp(-a / .30), phase = TAU * 4.5 * a;
      const ring = swing * drive * decay * (j ? .72 : 1);
      const kick = 1.5 * drive * Math.exp(-a/.09) * Math.sin(TAU*13*a);
      const bow = ring * (.4 + .6*Math.sin(contactPhase)) * Math.sin(phase);
      const overtone = .34 * ring * decay * Math.sin(2*contactPhase) * Math.sin(2*phase);
      const spread = 4 + 12 * Math.min(a/.35, 1);
      const radius = Math.max(0, Math.min(1, (a-.09)/.76)) * Math.max(c, LAST-c);
      const crest = a < .09 ? 0 : 1 - smooth(.62, .95, a);
      const attack = Math.exp(-Math.max(0, a-.09)/.07);
      const tail = j ? (lanes === 8 ? 16 : 11) : 4;
      for (let s = 0; s < N; s++) {
        const d = Math.abs(s-c), q = b+s;
        if (drive && s && s < LAST) {
          displacement[q] += (kick*Math.exp(-(d*d)/(spread*spread)) + bow)*taper[s]
            + overtone*harmonic[s];
        }
        const behind = radius - d;
        let v = stat ? .55 + .45*Math.exp(-d*d/36) : attack*Math.exp(-d*d/20);
        if (crest) v += crest * (behind >= 0 ? Math.exp(-behind/tail) : Math.exp(-behind*behind/.81));
        if (!stat && j && behind >= 0) v += .3 * (1 - smooth(.55, 1.1, a));
        light[q] = Math.max(light[q], Math.min(1,v)*k*(.35 + .65*taper[s]));
      }
    }
    return n;
  }

  function bend(id) {
    const b = (id % count) * N, limit = 1.3 * Math.min(3.1, 1.25 + .012*g.r);
    let x = X[id*N], y = Y[id*N];
    for (let s = 1, q = id*N+1; s < LAST; s++, q++) {
      const dx = X[q+1]-x, dy = Y[q+1]-y;
      x = X[q]; y = Y[q];
      const d = displacement[b+s];
      if (!d) continue;
      const k = limit * Math.tanh(d/limit) / (Math.sqrt(dx*dx+dy*dy) || 1);
      X[q] -= dy*k; Y[q] += dx*k;
    }
  }

  function threads(ctx, i, day, power) {
    ctx.strokeStyle = day ? inks[i] : dyes[i];
    for (let layer = 0; layer < 4; layer++) {
      const strong = layer >> 1, front = layer & 1;
      ctx.lineWidth = strong ? .8 : .5;
      ctx.globalAlpha = Math.min(1, power * (strong ? (front ? .95 : .9) : .62) *
        (front ? 1 : REAR) * (day ? .88 : 1));
      ctx.beginPath();
      for (let id = i*count; id < (i+1)*count; id++) {
        if (primary[id] !== strong) continue;
        let pen = false;
        for (let q = id*N, end = q+LAST; q < end; q++) {
          if ((Z[q]+Z[q+1] >= 0) !== !!front) { pen = false; continue; }
          if (!pen) { ctx.moveTo(X[q],Y[q]); pen = true; }
          ctx.lineTo(X[q+1],Y[q+1]);
        }
      }
      ctx.stroke();
    }
  }

  function dust(ctx, i, t, day, power, stat) {
    ctx.fillStyle = day ? deep[i] : grains[i];
    const total = lanes === 8 ? 16 : 30;
    for (let j = 0; j < total; j++) {
      const id = i*count + Math.floor(fract(j*GOLD*3.1 + .07*i + .5)*count);
      const head = fract(j*GOLD + i*.29 + t*(.018 + .03*fract(j*.7548776662)));
      for (let w = 0; w < (stat ? 1 : 4); w++) {
        const u = head - w*.016;
        if (u <= 0) break;
        const f = u*LAST, s = Math.floor(f), m = f-s, q = id*N+s;
        const x = X[q]+(X[q+1]-X[q])*m, y = Y[q]+(Y[q+1]-Y[q])*m;
        const z = Z[q]+(Z[q+1]-Z[q])*m;
        const size = w ? 1.1-w*.1 : 1.5;
        ctx.globalAlpha = .9*power*(1-w*.25)*Math.sin(PI*u)*(z >= 0 ? 1 : REAR);
        ctx.fillRect(x-size/2, y-size/2, size, size);
      }
    }
  }

  function crests(ctx, i, n, day) {
    ctx.strokeStyle = day ? deep[i] : grains[i];
    for (let level = 0; level < 7; level++) {
      let open = false;
      for (let j = 0; j < n; j++) {
        const id = litIds[j], b = (id % count)*N;
        let pen = false;
        for (let s = 0, q = id*N; s < LAST; s++, q++) {
          const v = .5*(light[b+s]+light[b+s+1])*(Z[q]+Z[q+1] >= 0 ? 1 : REAR);
          if (v < .035 || Math.min(6, Math.floor(v*7)) !== level) { pen = false; continue; }
          if (!open) { ctx.beginPath(); open = true; }
          if (!pen) { ctx.moveTo(X[q],Y[q]); pen = true; }
          ctx.lineTo(X[q+1],Y[q+1]);
        }
      }
      if (!open) continue;
      const v = (level+.5)/7;
      ctx.lineWidth = .85 + (day ? .8 : 1.35)*v;
      ctx.globalAlpha = v * (day ? .88 : .95);
      ctx.stroke();
      if (!day && level >= 4) {
        ctx.strokeStyle = '#FFF';
        ctx.lineWidth = .8; ctx.globalAlpha = (v-.55)*1.25;
        ctx.stroke(); ctx.strokeStyle = grains[i];
      }
    }
  }

  function accents(ctx, i, h, a, day, stat) {
    const base = h.id*N, c = h.c;
    if (!stat) for (let j = 0; j < 6; j++) {
      const pos = h.crossings[j];
      if (pos < 0) continue;
      const arrival = Math.max(.24, .09 + .76*Math.abs(pos-c)/Math.max(c,LAST-c));
      const u = (a-arrival)/.22;
      if (u < 0 || u >= 1) continue;
      const v = Math.min(1,u*10)*(1-u)*(1-u);
      const s = Math.floor(pos), q = base+s, m = pos-s;
      const x = X[q]+m*(X[q+1]-X[q]), y = Y[q]+m*(Y[q+1]-Y[q]);
      const dx = h.tx[j]*(2+4*v), dy = h.ty[j]*(2+4*v);
      ctx.strokeStyle = day ? deep[j >> 1] : grains[j >> 1];
      ctx.lineWidth = 1; ctx.globalAlpha = .9*v;
      ctx.beginPath(); ctx.moveTo(x-dx,y-dy); ctx.lineTo(x+dx,y+dy); ctx.stroke();
    }
    const v = stat ? 1 : Math.exp(-Math.max(0,a-.09)/.3);
    if (v < .02) return;
    const q = base+Math.round(c), x = X[q], y = Y[q];
    const dx = X[q+1]-X[q-1], dy = Y[q+1]-Y[q-1];
    const inv = 1/(Math.sqrt(dx*dx+dy*dy) || 1), tx = dx*inv, ty = dy*inv;
    ctx.globalAlpha = .95*v*(Z[q] >= 0 ? 1 : REAR);
    ctx.strokeStyle = day ? deep[i] : '#FFF'; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(x-1.6*tx,y-1.6*ty); ctx.lineTo(x+1.6*tx,y+1.6*ty); ctx.stroke();
    ctx.strokeStyle = day ? inks[i] : grains[i]; ctx.lineWidth = .9;
    ctx.beginPath(); ctx.moveTo(x+2.4*ty,y-2.4*tx); ctx.lineTo(x-2.4*ty,y+2.4*tx); ctx.stroke();
  }

  function body(ctx, i, day, power) {
    ctx.save();
    ctx.translate(centers[2*i]*g.r, centers[2*i+1]*g.r);
    ctx.scale(g.r,g.r);
    ctx.beginPath(); ctx.arc(0,0,1,0,TAU);
    if (!day && !wash[i]) {
      const w = ctx.createRadialGradient(0,0,0,0,0,1);
      for (let j = 0; j <= 20; j++) {
        const a = PI*j/40;
        w.addColorStop(Math.sin(a), `rgba(${rgb[i]},${Math.cos(a).toFixed(4)})`);
      }
      wash[i] = w;
    }
    ctx.fillStyle = day ? inks[i] : wash[i];
    ctx.globalAlpha = (day ? .026 : .14)*power;
    ctx.fill();
    ctx.strokeStyle = day ? inks[i] : dyes[i];
    ctx.lineWidth = .7/g.r;
    ctx.globalAlpha = (day ? .49 : .62)*power;
    ctx.stroke();
    ctx.restore();
  }

  function draw(ctx, frame) {
    const stat = frame.motion === false, day = !!frame.light;
    const rot = frame.rotation, p = frame.pluck, now = frame.time;
    if (!stat) poseTime = now;
    let rebuild = !stat || !frozen || cachedR !== g.r || hadRotation !== !!rot;
    if (!rebuild && rot) {
      for (let j = 0; j < 27; j++) if (matrix[j] !== rot[j]) { rebuild = true; break; }
    }
    if (rebuild) {
      layout(poseTime);
      for (let i = 0; i < 3; i++) build(i, poseTime, rot);
      if (stat && rot) matrix.set(rot);
      hadRotation = !!rot; cachedR = g.r; frozen = stat;
    }

    if (!p) {
      eventStart = -Infinity;
    } else if (p.start !== eventStart || p.turn !== eventTurn || stat !== eventStatic) {
      for (let i = 0; i < 3; i++) {
        const old = hits[i];
        hits[i] = hits[i+3]; hits[i+3] = old;
        if (stat || eventStatic || eventStart === -Infinity) old.id = -1;
        hits[i].id = -1;
        hits[i].at = p.start + ((i - p.turn%3 + 3)%3)*p.gap;
      }
      eventStart = p.start; eventTurn = p.turn; eventStatic = stat;
    }
    if (p) for (let i = 0; i < 3; i++) {
      const h = hits[i];
      if (h.id < 0 && (stat || now >= h.at)) {
        select(i,p,h);
        if (!stat) crossings(h);
      }
    }

    ctx.save();
    ctx.translate(g.cx,g.cy);
    ctx.globalCompositeOperation = day ? 'multiply' : 'lighter';
    ctx.lineCap = ctx.lineJoin = 'round';
    const beat = stat ? 0 : Math.min(1, Math.max(0, frame.beat || 0));
    for (let i = 0; i < 3; i++) {
      const h = hits[i], prev = hits[i+3], a = stat ? 0 : now-h.at;
      let n = 0;
      if (p && h.id >= 0 && a >= 0 && a < 1.25)
        n = excite(h,a,1-smooth(.85,1.25,a),stat,n);
      if (p && !stat && prev.id >= 0) {
        const age = now-prev.at, release = (now-p.start)/.12;
        if (age >= 0 && age < 1.25 && release >= 0 && release < 1)
          n = excite(prev,age,(1-release)**2*(1-smooth(.85,1.25,age)),false,n);
      }
      if (!stat) for (let j = 0; j < n; j++) bend(litIds[j]);
      const power = gain[i]*(1+.035*beat);
      body(ctx,i,day,power);
      threads(ctx,i,day,power);
      dust(ctx,i,poseTime,day,power,stat);
      if (n) {
        crests(ctx,i,n,day);
        if (h.id >= 0 && a >= 0 && a < 1.25) accents(ctx,i,h,a,day,stat);
        for (let j = 0; j < n; j++) touched[litIds[j]] = 0;
      }
    }
    ctx.restore();
  }

  return { resize, draw, centers };
}
