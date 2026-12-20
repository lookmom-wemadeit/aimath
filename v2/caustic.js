// A scan lasts two bars at 100 BPM. Only a recorded performance supplies
// slopes; each live release draws independently, including the matching rule.
function makeCausticFlow(drawSlope) {
  const P = 127;

  const HALF = (P - 1) / 2;
  const SCAN_MS = 4800;
  const FADE_MS = 650;

  function mod(n) {
    return ((n % P) + P) % P;
  }

  function makeTable(a, c, b) {
    a = mod(a);
    c = mod(c);
    const keys = new Array(P);
    for (let i = 0; i < P; i++) {
      const t = i - HALF;
      const y = mod(2 * t + 1);
      keys[i] = [mod(c - a * y), y];
    }
    return build(a, c, mod(b), keys);
  }

  function build(a, c, b, keys) {
    const d = mod(b - a + HALF) - HALF;
    const slots = new Uint8Array(P);
    const addresses = new Uint8Array(P);
    let occupied = 0;
    for (let i = 0; i < P; i++) {
      const [x, y] = keys[i];
      addresses[i] = mod(x + b * y);
      if (slots[addresses[i]]++ === 0) occupied++;
    }

    // Reserve a contiguous slice for each chain, then insert at its head.
    const head = new Uint8Array(P);
    const chains = new Uint8Array(P);
    let end = 0;
    for (let j = 0; j < P; j++) {
      end += slots[j];
      head[j] = end;
    }
    for (let i = 0; i < P; i++) chains[--head[addresses[i]]] = i;

    // Query oldest first. Each distinct key has a unique index; the visited
    // prefix is a view of the chain, not a second copy of its comparisons.
    const counts = new Uint8Array(P);
    const visits = new Array(P);
    let total = 0;
    for (let i = 0; i < P; i++) {
      const first = head[addresses[i]];
      let last = first;
      while (chains[last] !== i) last++;
      visits[i] = chains.subarray(first, last + 1);
      counts[i] = visits[i].length;
      total += counts[i];
    }
    return { a, c, b, d, slots, keys, addresses, counts, visits, total, occupied };
  }

  const byte = new Uint8Array(1);

  function randomSlope() {
    // Each residue has two representatives in 0..253. A match with a stands.
    do {
      crypto.getRandomValues(byte);
    } while (byte[0] >= 2 * P);
    return byte[0] % P;
  }

  function publicTable(pair) {
    // Independent of every private draw. Reflect at ±20 rather than wrapping
    // across the frame; the focus moves at most three addresses per pair.
    const c = 20 - Math.abs((20 + 3 * pair) % 80 - 40);
    const a = (7 + 53 * pair) % P;
    return makeTable(a, c, a);
  }

  let known = publicTable(0), started = 0;
  const state = {
    table: known, previous: null, mix: 1, privateMode: false, held: false,
    serial: 0, pair: 0, time: 0, age: 0, progress: 0,
    index: 0, slot: known.addresses[0], cost: known.counts[0], pass: 0
  };
  // Random access for a scored performance: preserve sequential draws too.
  const draws = drawSlope && new Map();
  function privateTable(base, pair, fresh) {
    let b;
    if (!drawSlope) b = randomSlope();
    else {
      if (fresh || !draws.has(pair)) draws.set(pair, drawSlope(pair));
      b = draws.get(pair);
    }
    return build(base.a, base.c, b, base.keys);
  }

  function enter(table, privateMode, now, previous = state.table) {
    state.previous = previous;
    state.table = table;
    state.privateMode = privateMode;
    state.serial++;
    started = now;
  }

  function next(now, fresh = false) {
    if (state.privateMode) {
      known = publicTable(++state.pair);
      enter(known, false, now);
    } else enter(privateTable(known, state.pair, fresh), true, now);
  }

  function read(seconds) {
    const elapsed = seconds * 1000 - started;
    const fade = Math.min(1, elapsed / FADE_MS);
    state.mix = state.previous ? fade * fade * (3 - 2 * fade) : 1;
    state.time = seconds;
    state.age = elapsed / 1000;
    state.pass = Math.floor(elapsed / SCAN_MS);
    state.progress = (elapsed % SCAN_MS) / SCAN_MS;
    state.index = Math.min(P - 1, Math.floor(state.progress * P));
    state.slot = state.table.addresses[state.index];
    state.cost = state.table.counts[state.index];
    return state;
  }

  // Jump directly to a scan, constructing at most its two exposures. A
  // repeated seek within a scan must not reseed the artwork or its audio.
  function seek(seconds) {
    const scan = Math.floor(seconds * 1000 / SCAN_MS);
    const now = scan * SCAN_MS, pair = Math.floor(scan / 2), secret = !!(scan % 2);
    if (state.held || now !== started || state.pair !== pair || state.privateMode !== secret) {
      state.held = false;
      if (pair !== state.pair) known = publicTable(pair);
      const preceding = !secret && pair && state.privateMode && state.pair === pair - 1;
      state.pair = pair;
      if (secret) enter(privateTable(known, pair, false), true, now, known);
      else {
        const previous = !pair ? null : preceding ? state.table : privateTable(publicTable(pair - 1), pair - 1, false);
        enter(known, false, now, previous);
      }
    }
    return read(seconds);
  }

  function sample(seconds) {
    if (seconds < state.time) return seek(seconds);
    const now = seconds * 1000;
    if (!state.held && now >= started + SCAN_MS) {
      // Skip whole intervening pairs without allocating their visits.
      const skip = Math.floor((now - started - SCAN_MS) / (2 * SCAN_MS));
      if (skip) {
        state.pair += skip;
        known = publicTable(state.pair);
        started += skip * 2 * SCAN_MS;
        if (state.privateMode) state.table = privateTable(known, state.pair, false);
        else state.table = known;
      }
      do next(started + SCAN_MS); while (now >= started + SCAN_MS);
    }
    return read(seconds);
  }

  function hold(down, seconds) {
    if (down === state.held) return;
    sample(seconds);
    state.held = down;
    if (!down) next(seconds * 1000, true);
    else if (state.privateMode) enter(known, false, seconds * 1000);
  }

  function advance(seconds) {
    if (state.held) return;
    sample(seconds);
    next(seconds * 1000);
  }

  function scrub(index, seconds) {
    sample(seconds);
    // Choose the middle of the query so roundoff cannot select its neighbour.
    started = seconds * 1000 - SCAN_MS * (state.pass + (index + .5) / P);
    state.previous = null;
    state.serial++;
    return read(seconds);
  }
  return { sample, hold, advance, seek, scrub };
}

// Retain the completed exposure between paused frames. The stage itself
// remains the suite's ordinary 2D canvas; these programs never touch its GL.
function makeCausticOptics() {
  const P = 127;
  const canvas = document.createElement('canvas');
  // At d+z = mp/(2q) the chirp repeats, up to a sign, every q samples.
  // Frame these real subsidiary foci on either side of the reading plane.
  // This changes only the vertical magnification, never the hash or the keys.
  function lens(d) {
    const sides = new Float32Array(4);
    if (!d) return sides;
    for (let q = 1; q <= 24; q++) {
      const m = 2 * q * d / P;
      for (let k = Math.floor(m); k <= Math.ceil(m); k++) {
        const z = k * P / (2 * q) - d;
        const i = z < 0 ? 0 : 2;
        if (Math.abs(z) > 2.1) continue;
        if (!sides[i] || Math.abs(z) + .065 * q < Math.abs(sides[i]) + .065 * sides[i + 1]) {
          sides[i] = z;
          sides[i + 1] = q;
        }
      }
    }
    return sides;
  }

  const common = `#version 300 es
  precision highp float;
  precision highp sampler2D;
  const float P = ${P}.0;
  const float tau = 6.28318530718;

  vec2 aperture(vec4 lens, float y) {
    return y < 0. ? lens.xy : lens.zw;
  }

  // Monotone axial lens. Give the fine structure around a rational focus
  // more space, while keeping the full width of the incident wave in view.
  float propagation(vec4 lens, float y) {
    vec2 f = aperture(lens, y);
    float r = abs(y);
    if (f.y == 0.) return y * (.047 + r * (.61 + .15*r*r));
    float v = r / .585 - 1.;
    float slope = clamp(.29 / abs(f.x*f.y), .085, .86);
    return f.x * (1. + v * mix(v*v, 1., slope));
  }
  `;

  const triangle = common + `
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.);
  }`;

  // Cache the complex field, not a coloured picture. It is even in u-c and
  // periodic in u with period p. The origin and every integer address fall
  // exactly on texel centres. Split each component over two UNORM8 channels
  // for linear filtering without floating-point render target extensions.
  const halfWidth = (P * 12) / 2;
  const halfHeight = 512;
  const expose = common + `
  uniform vec4 lens;
  uniform float d;
  out vec4 result;

  vec4 product(vec4 a, vec4 b) {
    return a.xxzz*b + a.yyww*b.yxwz*vec4(-1.,1.,-1.,1.);
  }

  void main() {
    vec2 xy = gl_FragCoord.xy - .5;
    float x = xy.x / 12.;
    float y = xy.y / ${halfHeight}. - 1.;
    float q = d + propagation(lens, y);
    // The second difference of the phase is constant. Advance both
    // halves of the signed aperture simultaneously, starting at t=0.
    vec2 a = (tau/P)*vec2(q+x, q-x);
    vec2 b = vec2(cos(2.*tau*q/P), sin(2.*tau*q/P));
    vec4 stepPhase = vec4(cos(a.x), sin(a.x), cos(a.y), sin(a.y));
    vec4 term = vec4(1., 0., 1., 0.);
    vec4 sum = vec4(0.);
    for (int t = 1; t <= 63; ++t) {
      term = product(term, stepPhase);
      sum += term;
      stepPhase = product(stepPhase, b.xyxy);
    }
    vec2 value = (sum.xy + sum.zw + vec2(1.,0.)) / P;
    vec2 packedValue = clamp(.5 + .5*value, 0., 1.) * 255.;
    result = vec4(floor(packedValue)/255., fract(packedValue));
  }`;

  const print = common + `
  uniform sampler2D before, after;
  uniform vec4 oldLens, newLens;
  uniform vec2 centres, open, resolution, rotation;
  uniform float blend, scale, burden, strike, matchedSlope;
  uniform bool paper;
  out vec4 colour;

  vec2 amplitude(sampler2D field, float u, float y) {
    float x = abs(fract(u / P + .5) - .5);
    vec2 at = vec2(x * ${2 * halfWidth}., (1.+y) * ${halfHeight}.);
    vec4 pair = texture(field, (at+.5) / vec2(${halfWidth + 1}., ${2 * halfHeight + 1}.));
    return (pair.xy + pair.zw / 255. - .5) * (2.*sqrt(P));
  }

  // The thin engravings are equal-phase curves. Exposure compensates for
  // spreading near the focus; at the slit we read the discrete slots instead.
  vec3 develop(sampler2D field, vec4 lens, float centre, vec2 xy) {
    vec2 w = amplitude(field, xy.x-centre, xy.y);
    float power = dot(w,w);
    vec2 f = aperture(lens, xy.y);
    float z = propagation(lens, xy.y);
    float distanceZ = abs(z-f.x);
    float width = (1./P + 2.*distanceZ) * max(1.,f.y);
    float iris = f.y == 0. ? 1. : 1./(1.+2.8*width*width);
    float exposure = power * min(width, f.y == 0. ? 1. : .49);
    float phase = dot(w, rotation) * inversesqrt(power+.0002);
    float slope = fwidth(phase);
    float aa = clamp(slope * .65, .012, .55);
    float contour = 1. - smoothstep(0., aa + .047, abs(phase));
    contour *= 1. - smoothstep(.38, 1.4, slope);
    float veil = smoothstep(.035, .96, exposure);
    float crest = max(0., exposure-.86);
    float edge = crest / (.38+crest);
    float light = veil * (.115 + .76*contour + .085*phase*phase) + .78*edge;
    light *= .26 + .88*iris;
    float hot = smoothstep(1.5, 15., power) * veil;
    return vec3(light, edge * iris, hot);
  }

  void main() {
    vec2 p = gl_FragCoord.xy - floor(resolution*.5) - .5;
    float pitch = .925 * resolution.x / P;
    vec2 xy = vec2(p.x/pitch, 2.*p.y/resolution.y);
    float r = abs(xy.y);
    float side = 1.-smoothstep(.474, .514, abs(xy.x)/P);
    float frame = side * (1.-smoothstep(.755, .996, r));
    vec3 image = develop(after, newLens, centres.y, xy);
    if (blend < 1.) {
      vec3 last = develop(before, oldLens, centres.x, xy);
      float turn = smoothstep(.32*r, .68+.32*r, blend);
      image = mix(last, image, turn);
    }

    // Two spectral orders: cool transmitted light and a copper reflection.
    // On paper the colours are optical densities, not an RGB negative.
    vec3 cold = paper ? vec3(.99,.59,.18) : vec3(.14,.82,1.28);
    vec3 deep = paper ? vec3(.82,.89,.31) : vec3(.29,.24,1.04);
    vec3 ember = paper ? vec3(.23,.97,1.02) : vec3(1.32,.37,.105);
    vec3 rose = paper ? vec3(.33,.95,.64) : vec3(1.06,.16,.48);
    vec3 base = paper ? vec3(243.,239.,230.)/255. : vec3(16.,17.,18.)/255.;
    vec3 sky = mix(cold, deep, smoothstep(.36,.92,r));
    vec3 sea = mix(ember, rose, smoothstep(.24,.75,r));
    vec3 tint = mix(sea,sky,smoothstep(-.14,.12,xy.y));
    vec3 pearl = paper ? vec3(1.,.94,.83) : vec3(1.,.96,.81);
    vec3 light = image.x * mix(tint,pearl,.48*image.z);
    light += image.y * mix(pearl, cold, .38) * .52 + .55*image.z*pearl;
    light *= frame;

    // A single slit unfolding into a comb. Address spacing is always one
    // residue at rest. Interpolated geometry only exists during the turn.
    float spread = mix(open.x, open.y, blend);
    // Separate the discrete reading plane from the continuous fringes.
    // Leave the focused exposure untouched, including a repeated slope.
    light *= 1. - spread * (1. - smoothstep(.065, .185, r));
    float origin = mix(centres.x*(1.-open.x), centres.y*(1.-open.y), blend);
    float tooth = clamp(round((xy.x-origin)/max(spread,.0001)), -63., 63.);
    float dx = abs((xy.x-origin-spread*tooth)*pitch);
    float dy = abs(p.y);
    float focus = 1.-spread;
    float life = .62 + .38*burden;
    float reach = mix(.043, .51*life, focus*focus);
    float taper = max(0., 1.-r/reach);
    float radius = mix(min(.55*scale,.21*pitch), 1.25*scale, focus) * taper;
    float needle = (1.-smoothstep(max(0.,radius-.7),radius+.7,dx))*sqrt(taper);
    float haze = taper*taper / (1.+pow(dx/(scale*(1.25+4.*focus)),2.));
    light += (pearl * (2.65*needle + .34*haze) + tint * haze) * (.92+.08*focus);
    light += side * pearl * (.29+.18*spread) * (1.-smoothstep(.0, .98+.15*scale, dy));

    // The last comparison is the match. Engrave its first difference
    // through the waist, where the other visits become indistinguishable.
    // Follow the branch through its actual address, not a nearby fringe.
    float z = propagation(newLens, xy.y);
    float offset = (xy.x-strike-matchedSlope*z)*pitch;
    float normal = abs(offset)/max(1.,length(vec2(dFdx(offset),dFdy(offset))));
    float ray = 1.-smoothstep(.18*scale,.74*scale+.45,normal);
    float window = frame*(1.-smoothstep(.53,.88,r));
    light += mix(pearl,tint,.35)*ray*window*blend*1.65;
    vec3 ink = 1.-exp(-light*(paper ? 1.52 : 1.28));
    vec3 ground = paper ? base*(1.-ink) : base+(1.-base)*ink;

    // Fixed contact, snapped to the device grid independently of cost.
    vec2 delta = p - vec2(round(strike*pitch),0.);
    float size = round((paper ? 10.35 : 4.)*scale);
    float stroke = max(1.,round(scale));
    vec2 arm = abs(delta+.5*(1.-mod(size,2.)));
    vec2 stem = abs(delta+.5*(1.-mod(stroke,2.)));
    bool hit = paper ? (arm.x < .5*size && stem.y < .5*stroke) ||
                       (arm.y < .5*size && stem.x < .5*stroke)
                     : max(arm.x,arm.y) < .5*size;
    colour = vec4(hit ? vec3(paper ? 0. : 1.) : ground, 1.);
  }`;

  // A ray is the first difference of the propagated phase:
  // u(z) = h_b(key[t]) + (2t+1)z, on the branch through the actual slot.
  // Draw only the visits in the current chain, or the recent single hits.
  const paths = common + `
  layout(location=0) in vec2 visit;
  uniform vec4 lens;
  uniform vec2 resolution;
  uniform float scale, scan, clock, count;
  uniform bool separate, repeatPass;
  out float transverse, radiance, axial;

  void main() {
    float y = float(gl_VertexID / 2) / 64. - 1.;
    float signX = (gl_VertexID % 2 == 0) ? -1. : 1.;
    float z = propagation(lens, y);
    float slope = 2.*(visit.x-63.)+1.;
    float u = visit.y + slope*z;
    float age = scan - visit.x;
    if (repeatPass && age < 0.) age += P;
    float r = abs(y);
    float gain;
    if (separate) {
      float front = age*.079;
      float fall = (r-front)*6.;
      gain = age < 1. ? 0. : exp(-.17*age-fall*fall)*1.8;
      gain *= smoothstep(.06,.14,r)*(1.-smoothstep(.15,.57,abs(z)));
    } else {
      float rank = float(gl_InstanceID)/count;
      float wave = fract(.5+clock*.37-r*.71-rank*.39)-.5;
      gain = .12 + .72*exp(-105.*wave*wave);
      gain *= smoothstep(.02,.22,abs(z)*resolution.x/P);
    }
    gain *= (1.-smoothstep(.72,.98,r))*(1.-smoothstep(58.,64.,abs(u)));
    float halfWidth = max(1., .8*scale);
    float x = u*.925/P + signX*halfWidth/resolution.x;
    gl_Position = vec4(2.*x,y,0.,1.);
    transverse = signX;
    radiance = gain;
    axial = y;
  }`;

  const illuminate = common + `
  in float transverse, radiance, axial;
  uniform bool paper;
  uniform float opacity;
  out vec4 colour;
  void main() {
    vec3 cool = paper ? vec3(.58,.37,.13) : vec3(.46,.84,1.);
    vec3 warm = paper ? vec3(.15,.43,.54) : vec3(1.,.65,.32);
    float coverage = 1.-abs(transverse);
    colour = vec4(mix(warm,cool,smoothstep(-.11,.11,axial))*radiance*coverage*opacity, 0.);
  }`;

  function program(gl, vertex, fragment) {
    const handle = gl.createProgram();
    for (const source of [vertex, fragment]) {
      const shader = gl.createShader(source === vertex ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(handle, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(handle);
    if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) {
      const errors = gl.getAttachedShaders(handle).map(s => gl.getShaderInfoLog(s));
      throw new Error([...errors, gl.getProgramInfoLog(handle)].join('\n'));
    }
    const uniforms = {};
    for (let i = gl.getProgramParameter(handle, gl.ACTIVE_UNIFORMS); i--;) {
      const { name } = gl.getActiveUniform(handle, i);
      uniforms[name] = gl.getUniformLocation(handle, name);
    }
    return { handle, uniforms };
  }

  const signed = n => n > (P - 1) / 2 ? n - P : n;

  const gl = canvas.getContext('webgl2', {
    alpha: false, depth: false, stencil: false, antialias: false, powerPreference: 'low-power',
    preserveDrawingBuffer: true
  });
  if (!gl) throw new Error('The Caustic requires WebGL 2.');

  const visits = new Float32Array(2 * P);
  let exposure, engraving, rays, target, buffer, fields;
  let current, lastLight, lastStill, lastScale, lastTime, lastSerial;

  function init() {
    exposure = program(gl, triangle, expose);
    engraving = program(gl, triangle, print);
    rays = program(gl, paths, illuminate);
    target = gl.createFramebuffer();
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(0, 1);
    gl.disable(gl.DITHER);
    gl.blendFunc(gl.ONE, gl.ONE);
    // Hold the focused exposure across all pairs, plus two private slopes.
    fields = Array.from({ length: 3 }, () => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, halfWidth+1, 2*halfHeight+1);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return { texture };
    });
    current = null;
  }

  function field(d, keep) {
    const cached = fields.find(f => f.d === d);
    if (cached) return cached;
    const next = !d ? fields[0] : fields[1] === keep ? fields[2] : fields[1];
    next.d = d;
    next.lens = lens(d);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, next.texture, 0);
    gl.viewport(0, 0, halfWidth+1, 2*halfHeight+1);
    gl.useProgram(exposure.handle);
    gl.uniform4fv(exposure.uniforms.lens, next.lens);
    gl.uniform1f(exposure.uniforms.d, d);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return next;
  }

  function setVisits(table) {
    // In the concentrated case, oldest-first searches walk successively
    // shorter prefixes of this exact head-to-tail traversal.
    for (let i = 0; i < P; ++i) {
      const key = table.d ? table.visits[i][0] : table.visits[0][i];
      visits[2*i] = key;
      visits[2*i+1] = signed(table.addresses[key]);
    }
    gl.bufferData(gl.ARRAY_BUFFER, visits, gl.STATIC_DRAW);
    current = table;
  }

  function draw(state, width, height, scale, light, still) {
    if (gl.isContextLost()) return;
    const { table, time, cost, progress } = state;
    const blend = still ? 1 : state.mix;
    const previous = blend < 1 && state.previous ? state.previous : table;
    const resized = canvas.width !== width || canvas.height !== height;
    if (!resized && current === table && lastLight === light && lastStill === still &&
        lastScale === scale && lastSerial === state.serial && time === lastTime) return;
    if (resized) {
      canvas.width = width;
      canvas.height = height;
    }
    lastTime = time;
    lastSerial = state.serial;
    lastScale = scale;
    lastLight = light;
    lastStill = still;
    if (current !== table) setVisits(table);
    const to = field(table.d);
    const from = previous === table ? to : field(previous.d, to);
    gl.viewport(0, 0, width, height);
    gl.useProgram(engraving.handle);
    const u = engraving.uniforms;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, from.texture);
    gl.uniform1i(u.before, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, to.texture);
    gl.uniform1i(u.after, 1);
    gl.uniform4fv(u.oldLens, from.lens);
    gl.uniform4fv(u.newLens, to.lens);
    gl.uniform2f(u.centres, signed(previous.c), signed(table.c));
    gl.uniform2f(u.open, Number(!!previous.d), Number(!!table.d));
    gl.uniform2f(u.resolution, width, height);
    const phase = still ? 0 : time * 1.16;
    gl.uniform2f(u.rotation, Math.cos(phase), Math.sin(phase));
    gl.uniform1f(u.blend, blend);
    gl.uniform1f(u.scale, scale);
    gl.uniform1f(u.burden, cost/P);
    gl.uniform1f(u.strike, signed(state.slot));
    const matched = table.visits[state.index][cost - 1];
    gl.uniform1f(u.matchedSlope, 2 * (matched - 63) + 1);
    gl.uniform1i(u.paper, light);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.BLEND);
    gl.blendEquation(light ? gl.FUNC_REVERSE_SUBTRACT : gl.FUNC_ADD);
    gl.useProgram(rays.handle);
    const v = rays.uniforms;
    gl.uniform2f(v.resolution, width, height);
    gl.uniform4fv(v.lens, to.lens);
    gl.uniform1f(v.scale, scale);
    gl.uniform1f(v.scan, progress*P);
    gl.uniform1f(v.clock, still ? 0 : time);
    gl.uniform1f(v.count, cost);
    gl.uniform1f(v.opacity, blend);
    gl.uniform1i(v.repeatPass, state.pass > 0);
    gl.uniform1i(v.separate, table.d !== 0);
    gl.uniform1i(v.paper, light);
    // The engraving already contains the matching key; only draw the
    // preceding comparisons or the receding wakes of earlier lookups.
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 258, table.d ? P : cost - 1);
    gl.disable(gl.BLEND);
  }

  init();
  canvas.addEventListener('webglcontextlost', event => event.preventDefault());
  canvas.addEventListener('webglcontextrestored', init);
  return { canvas, draw };
}

function makeCausticStudy(id) {
  const rec = V2_BY_ID.get(id), pp = PAPERS_BY_ID.get(id);
  const { duration, accent, label, min, max } = rec;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const live = makeCausticFlow();
  let flow = live, slopes = null, optics, time = 0, seeking = false;

  // The shell advances its score clock after film.step, and assigns it after
  // film.seek. Read that clock only when the new frame is requested.
  function sample() {
    const seconds = getScoreSec(pl);
    if (!seeking) return flow.sample(seconds);
    seeking = false;
    return flow.seek(seconds);
  }

  // For a scored export, pass slopes as the optional sixth argument to
  // __plates.captureStep(seconds, dt, dissolve, clearTrails, scoredAudio, slopes).
  // Use the same array as the offline audio segment: one integer b (0–126)
  // per 9.6 s pair, indexed from pair zero, not b−a. Matching a is valid.
  // Example: [7, 25] repeats the known rule in pair zero and splits pair one.
  // Capture has its own timeline; null restores the independent live draws.
  function capture(values) {
    if (values == null) {
      if (flow === live) return;
      slopes = null;
      flow = live;
    } else {
      if (!Array.isArray(values) || !values.length || values.some(b => !Number.isInteger(b) || b < 0 || b >= 127)) {
        throw new RangeError('Expected private slopes from 0 to 126');
      }
      if (slopes && slopes.length === values.length && values.every((b, i) => b === slopes[i])) return;
      slopes = values.slice();
      flow = makeCausticFlow(pair => {
        if (pair >= slopes.length) throw new RangeError('Missing private slope for pair ' + pair);
        return slopes[pair];
      });
    }
    seeking = true;
  }

  function render(ctx, w, h, dpr, light, still) {
    const top = isFullscreen() ? Math.round(Math.min(.13 * h, 68 * dpr)) : 0;
    const margin = Math.min(.08 * h, 30 * dpr);
    const height = Math.round(lastScope.yFloor - margin) - top;
    optics ??= makeCausticOptics();
    optics.draw(sample(), w, height, dpr, light, still || (!atHome && !ui.playing && flow === live && !preview));
    ctx.drawImage(optics.canvas, 0, top);
  }

  // Film time wraps for the suite bridge. Neither the held scan nor the
  // private draw wraps with it: both use the unbounded score clock above.
  function step(dt, playing) {
    if (!playing || !dt) return 0;
    time += dt;
    const wraps = Math.floor(time / duration);
    time -= wraps * duration;
    return wraps;
  }
  const film = {
    duration, step, lens: 0, trail: 0,
    get time() { return time; },
    get progress() { return time / duration; },
    get phrase() { return sample().progress; },
    get energy() { return Math.sqrt(sample().cost / 127); },
    get act() {
      const s = sample();
      return s.privateMode ? 3 : s.progress < .5 ? 1 : 2;
    },
    get title() { return titles[this.act - 1]; },
    seek(seconds) {
      time = Math.max(0, seconds) % duration;
      seeking = true;
    },
    reset() { capture(null); this.seek(0); },
    metrics() { return { act: this.act, filmT: time, filmDur: duration, duration, trailTau: 0 }; }
  };

  // When muted the scope shows the first ten Fourier coefficients of the
  // current search's contact train. Use the same tooth offsets, intervals
  // and signs as the score. During playback the shell measures the real bus.
  const spec = { accent, c: new Float64Array(11), s: new Float64Array(11), voices: [] };
  let scopeTable, scopeIndex = -1;
  function getSpectrum() {
    const { table, index, cost } = sample();
    if (scopeTable === table && scopeIndex === index) return spec;
    scopeTable = table;
    scopeIndex = index;
    const visits = table.visits[index];
    const travel = Math.sqrt((cost - 1) / 126);
    const spacing = cost > 1 ? .028 * travel / (cost - 1) : 0;
    const drive = .067 / Math.sqrt(1 + 1.7 * travel);
    spec.c.fill(0);
    spec.s.fill(0);
    for (let k = 0; k < cost; k++) {
      const member = table.keys[visits[k]];
      const hash = Math.imul(1 + member[0] + 127 * member[1] + 127 * 127 * index, 0x9e3779b1);
      const contact = (k + .55 * ((hash >>> 8) & 255) / 256) * spacing;
      const angle = TAU * F0 * contact, x = Math.cos(angle), y = Math.sin(angle);
      let re = (hash < 0 ? -1 : 1) * (k === cost - 1 ? .089 : drive), im = 0;
      for (let n = 1; n <= 10; n++) {
        const real = re * x - im * y;
        im = re * y + im * x;
        re = real;
        spec.c[n] += re;
        spec.s[n] += im;
      }
    }
    limitSpectrum(spec);
    return spec;
  }

  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function getReadout() {
    const { table, privateMode, held, index, slot, cost } = sample();
    const name = privateMode ? 'Private' : 'Known';
    const head = name + ' rule · ' + (privateMode ? 'same ' : '') + '127 keys → ' + table.occupied +
      (table.occupied === 1 ? ' address' : ' addresses');
    const prod = table.total + ' key comparisons per scan';
    const tapePost = ' · slot ' + slot + ' · ' + cost + (cost === 1 ? ' comparison' : ' comparisons');
    return {
      head, prod, tapePre: 'query ', tapeCur: String(index), tapePost,
      coordName: held ? 'Release for a private rule' : 'Hold to focus',
      ariaLabel: rec.title + '. ' + head + '. ' + prod + '. Query ' + index + tapePost
    };
  }

  const pl = {
    id, title: rec.title, subtitle: rec.subtitle, era: rec.era, family: rec.family, domain: rec.domain,
    ints: rec.ints, accent, date: pp.date, lab: pp.lab, system: pp.system, status: pp.status,
    paperTitle: pp.paper_title, paperUrl: pp.paper_url,
    composerSeed: { id, domain: rec.domain, ints: rec.ints, tempo: rec.tempo },
    paramMin: min, paramMax: max, paramDefault: rec.start, paramLabel: label, discrete: true,
    rulerTicks: [0, 42, 84, 126].map(v => ({ pos: v / max, label: String(v), major: v === min || v === max })),
    detents: [0, 1], film, step, orthographic: true,
    instrument: { sample, render, capture, score: causticScore }, getSpectrum, getReadout,
    init() { getSpectrum(); },
    reset() { film.reset(); },
    setParam(v) {
      const { time } = sample();
      flow.scrub(Math.max(min, Math.min(max, Math.round(v))), time);
    },
    getParam() { return sample().index; },
    getSeedU() { return sample().index / max; },
    onPointerDown() {
      flow.hold(true, sample().time);
      return true;
    },
    onPointerMove() { return sample().held; },
    onPointerUp() { flow.hold(false, sample().time); },
    getNotesHTML() {
      return '<h3>What this page computes</h3><p>' + escape(rec.witness) + '</p>' +
        '<h3>What the light illustrates</h3><p>' + escape(rec.illustration) + '</p>' +
        '<h3>Controls</h3><p>Hold the field to keep searching under the known rule. Release to draw one ' +
        'private rule for the same keys. The ruler selects a query from 0 to 126 without changing the table.</p>' +
        '<h3>What you hear</h3><p>Each comparison makes one short contact. The found key rings. ' +
        'When muted, the trace shows ten harmonics of the contact pattern for the current query.</p>';
    },
    getDebugMetrics() {
      const s = sample(), { table, pair, index, slot, cost, privateMode, held, serial, progress, pass } = s;
      const { a, b, c, d, occupied, total } = table;
      const ro = getReadout();
      return {
        id, family: rec.family, accent, label, param: index, u: index / max,
        formula: ro.head, detail: ro.prod, value: ro.tapeCur + ro.tapePost,
        metrics: { a, b, c, d, pair, index, slot, cost, occupied, total, privateMode, held, serial,
          progress, pass, mix: s.mix, age: s.age, time: s.time, x: table.keys[index][0], y: table.keys[index][1] },
        ...film.metrics()
      };
    }
  };
  return pl;
}
