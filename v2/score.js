// Suite score compiler. Concatenated inside the shell IIFE after src/composer.js; `P.composer` is the
// engine. compileSuite(plates) takes the chronological plate list and returns id -> profile.
// Legacy plates keep their fixed P.composer.SEEDS descriptors untouched (including sweep/tubeDriven);
// new plates compile from pl.composerSeed with a rolling contrast: the synth school and key never repeat
// those of the nearest neighbours on either side, wrapping from the last plate back to the first.

const BEAL_SCHOOL = 'Harmonic counterpoint';
const THREE_BODY_SCHOOL = 'Orbital tape';
const chamberSchools = {
  renorm: ['Split reeds', 'G', 'major'],
  untwist: ['Bowed tape', 'F', 'major9'],
  colours: ['Porcelain keys', 'D', 'major'],
  bsd_rank: ['Three bows', 'A', 'minor9'],
  flexible_atom: ['Double harp', 'B', 'aeolian'],
  langton_ant: ['Marimba trio', 'Ds', 'lydian'],
  sha_av: ['Rhythmicon gongs', 'Fs', 'dorian'],
  elliptic_rh: ['Water glasses', 'E', 'major'],
  tate_divisors: ['Crossed dulcimer', 'C', 'dorian'],
};

function compileSuite(plates) {
  // Keep the circular contrast of the ordinary studies independent of the live instruments.
  const beal = plates.find(pl => pl.id === 'beal');
  const caustic = plates.find(pl => pl.id === 'dynamic_dictionaries');
  const threeBody = plates.find(pl => pl.id === 'three_body');
  const chamber = plates.filter(pl => chamberSchools[pl.id]);
  if (beal || caustic || threeBody || chamber.length) {
    plates = plates.filter(pl => pl !== beal && pl !== caustic && pl !== threeBody && !chamberSchools[pl.id]);
  }
  const C = P.composer, SEEDS = C.SEEDS, n = plates.length;
  const out = {};
  const descOf = pl => {
    const d = SEEDS[pl.id] || pl.composerSeed;
    if (!d) throw new Error('no composer seed for plate: ' + pl.id);
    return d.id ? d : Object.assign({ id: pl.id }, d);
  };
  const isFixed = pl => !!SEEDS[pl.id];

  // Pass 1: legacy plates, exactly as seeded.
  for (let i = 0; i < n; i++) if (isFixed(plates[i])) out[plates[i].id] = C.compileProfile(descOf(plates[i]));

  // Pass 2: new plates in timeline order. Ban the previous WIDE and next WIDE already-known neighbours
  // (wrapping); fall back to the immediate neighbours only if the domain's own schools are all banned.
  const WIDE_PREV = 3, WIDE_NEXT = 2;
  const known = j => out[plates[((j % n) + n) % n].id];
  const ban = (i, prev, next) => {
    const schools = new Set(), keys = new Set();
    const add = pr => { if (pr) { schools.add(pr.synth); keys.add(pr.key); } };
    for (let k = 1; k <= prev && k < n; k++) add(known(i - k));
    for (let k = 1; k <= next && k < n; k++) add(known(i + k));
    return { schools, keys };
  };
  for (let i = 0; i < n; i++) {
    const pl = plates[i];
    if (isFixed(pl)) continue;
    const d = descOf(pl);
    let taken = ban(i, WIDE_PREV, WIDE_NEXT);
    if (!d.synth) {
      const dom = (C.DOMAIN_MAP[d.domain] || C.DOMAIN_MAP.combinatorics).schools;
      if (!dom.some(s => !taken.schools.has(s))) taken = ban(i, 1, 1);
    }
    out[pl.id] = C.compileProfile(d, taken);
  }
  // The bank still needs tuning and wave tables at initialization. Only the instrument
  // itself feeds the mix, with no sequencer or drone underneath it.
  function instrument(pl, synth, name, key, mode, tempo) {
    const pr = C.compileProfile({ ...pl.composerSeed, id: pl.id, key, mode, tempo, synth: 'rings' });
    pr.name = pr.school = name;
    pr.synth = synth;
    out[pl.id] = pr;
  }
  if (beal) instrument(beal, 'beal', BEAL_SCHOOL, 'F', 'lydian', 2.5);
  if (caustic) instrument(caustic, 'caustic', 'Granular diffraction', 'A', 'dorian', 2.4);
  if (threeBody) instrument(threeBody, 'three_body', THREE_BODY_SCHOOL, 'E', 'dorian', 4);
  for (const pl of chamber) instrument(pl, pl.id, ...chamberSchools[pl.id], 3);
  return out;
}

// The instruments print complete stereo cycles. Seek and cut in integer frames,
// sampling the model inside each cycle to avoid ties on floating-point boundaries.
function scheduleScans(ctx, destination, seg, at, seconds, render) {
  const rate = ctx.sampleRate, length = Math.round(seconds * rate);
  const start = Math.round((seg.startFilmSec ?? 0) * rate), frames = Math.round(seg.durSec * rate);
  const out = ctx.createGain();
  out.connect(destination);
  let input = out;
  if (seg.readingMode) {
    const lp = ctx.createBiquadFilter(), shelf = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 2350; lp.Q.value = .62;
    shelf.type = 'lowshelf'; shelf.frequency.value = 220; shelf.gain.value = 2.8;
    lp.connect(shelf).connect(out);
    input = lp;
  }
  const level = seg.readingMode ? .60 : 1;
  const fadeIn = Math.max(0, seg.fadeIn ?? 0), fadeOut = Math.max(0, seg.fadeOut ?? 0);
  const fit = fadeIn + fadeOut > seg.durSec ? seg.durSec / (fadeIn + fadeOut) : 1;
  const rise = fadeIn * fit, fall = fadeOut * fit;
  out.gain.setValueAtTime(rise ? 0 : level, at);
  if (rise) out.gain.linearRampToValueAtTime(level, at + rise);
  if (fall) {
    out.gain.setValueAtTime(level, at + seg.durSec - fall);
    out.gain.linearRampToValueAtTime(0, at + seg.durSec);
  } else out.gain.setValueAtTime(0, at + seg.durSec);
  for (let pos = 0; pos < frames;) {
    const frame = start + pos, offset = frame % length;
    const count = Math.min(frames - pos, length - offset);
    const source = ctx.createBufferSource();
    source.buffer = render((Math.floor(frame / length) + .5) * seconds);
    source.connect(input);
    source.start(at + pos / rate, offset / rate, count / rate);
    pos += count;
  }
}

function scanLevels(buf, start, length) {
  const l = buf.getChannelData(0), r = buf.getChannelData(1);
  let power = 0, side = 0, peak = 0;
  for (let i = start; i < start + length; i++) {
    power += (l[i] * l[i] + r[i] * r[i]) * .5;
    side += (l[i] - r[i]) ** 2 * .25;
    peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i]));
  }
  return { rms: Math.sqrt(power / length), side: Math.sqrt(side / length), peak };
}

const bealScore = (() => {
  // F Lydian. Eleven voicings against eight examples: the same equation returns
  // over new harmony. Each row gives the bass followed by five melody notes.
  const voicings = [
    [41, 60, 65, 67, 69, 72], [38, 57, 62, 65, 69, 76], [43, 59, 62, 67, 71, 74],
    [40, 59, 64, 67, 71, 74], [41, 60, 65, 69, 71, 76], [45, 60, 64, 67, 69, 72],
    [43, 59, 62, 64, 69, 74], [36, 55, 60, 64, 67, 74], [38, 57, 62, 65, 67, 72],
    [43, 59, 62, 67, 69, 76], [36, 55, 60, 64, 69, 74],
  ];
  // The shared nodes sing A–C–G on the first pass. The outer voices answer in
  // contrary motion from opposite sides of the stereo field.
  const song = [4, 5, 3, 2, 4, 1, 2, 3, 5, 4, 2, 1, 3, 2, 4, 3, 1];
  const answer = [2, 4, 1, 3, 2, 5, 4, 3, 1, 4, 2, 3, 5];
  const hz = midi => 440 * 2 ** ((midi - 69) / 12);

  // Start each damped mode from rest. Taper the last vibration even on a short cut.
  function resonator(buffer) {
    const rate = buffer.sampleRate, left = buffer.getChannelData(0), right = buffer.getChannelData(1);
    return (at, f, amp, pan, attack, decay) => {
      if (f >= .48 * rate) return;
      const w = 2 * Math.PI * f / rate, r = Math.exp(-1 / (rate * decay));
      const a = 2 * r * Math.cos(w), b = r * r;
      const l = amp * Math.sqrt(.5 - .5 * pan), h = amp * Math.sqrt(.5 + .5 * pan);
      const stop = Math.min(buffer.length, at + Math.ceil(6 * rate * decay));
      const up = 1 / (rate * attack), down = 1 / (.009 * rate);
      let y = 0, prev = -Math.sin(w) / r;
      for (let i = at; i < stop; i++) {
        const s = y * Math.min(1, (i - at) * up, (stop - 1 - i) * down);
        left[i] += l * s;
        right[i] += h * s;
        const next = a * y - b * prev;
        prev = y; y = next;
      }
    };
  }

  function playNodes({ bases, turn, gcd, prime }, shared, passing) {
    const ring = resonator(shared), pluck = passing && (passing === shared ? ring : resonator(passing));
    const voicing = voicings[turn % voicings.length], bass = hz(voicing[0]);
    const gap = BEAL_TURN / gcd, sustain = Math.min(.46, .38 * gap);
    const verse = 3 * Math.floor(turn / voicings.length);
    for (let part = 0; part < 3; part++) {
      const count = bases[part], step = BEAL_TURN / count;
      const pan = part === 0 ? -.12 : part === 1 ? -.68 : .68;
      const color = part === 0 ? 2.01 : part === 1 ? 3.02 : 4.12;
      for (let i = 0; i < count; i++) {
        // The three waves share a node exactly when i/count = j/gcd for an integer j.
        const common = i * gcd % count === 0;
        if (!common && !pluck) continue;
        const at = Math.round(shared.length * i / count);
        const j = Math.floor(i * gcd / count);
        const pitch = common ? song[(j + verse) % song.length]
          : answer[(turn + (part === 1 ? i : count - i)) % answer.length];
        const f = hz(voicing[pitch]);
        const voice = common ? ring : pluck;
        const strength = common ? .068 : .106 + .014 * ((i + turn) % 3);
        const tail = Math.min(.18, .43 * step);
        // Three timbres share one pitch at a common node. A short inharmonic
        // attack dies into the pitched part of the pluck.
        voice(at, f, strength, pan, .0018, tail);
        voice(at, f * color, strength * .46, pan, .00065, tail * .31);
        voice(at, f * (color + 2.37), strength * .32, pan, .00032, .005);
        if (!common || part !== 0) continue;
        // Sound the bass once per triple, never on a pair. The prime marks an
        // evenly spaced subset of the g impulses, not a replacement for them.
        const touch = j === 0 ? 1 : j * prime % gcd === 0 ? .91 : .76;
        const sway = .51 * Math.sin(2 * Math.PI * (j / gcd + turn / 7));
        ring(at, bass, .209 * touch, 0, .008, sustain);
        ring(at, bass * 2, .078 * touch, -.22, .003, sustain * .58);
        ring(at, bass * 3, .053 * touch, .36, .011, sustain * .74);
        ring(at, f + .84, .069 * touch, sway, .021, sustain * .92);
        ring(at, f * 2.003, .043 * touch, -sway, .006, sustain * .54);
      }
    }
  }

  function blank(ctx) {
    return ctx.createBuffer(2, Math.round(BEAL_TURN * ctx.sampleRate), ctx.sampleRate);
  }
  function scan(ctx, state) {
    const buffer = blank(ctx);
    playNodes(state, buffer, state.solo ? null : buffer);
    return buffer;
  }

  // Two synchronous stems let the player mute the passing notes without
  // restarting or moving any of the shared notes.
  let live;
  function queue(player, state) {
    const shared = blank(player.ctx), passing = blank(player.ctx);
    playNodes(state, shared, passing);
    // Start both stems on the same clock edge, including after a cold seek. Never
    // backdate the gain attack by the time it took to prepare the buffers.
    if (player.origin === undefined) {
      const start = player.ctx.currentTime + 128 / player.ctx.sampleRate;
      player.origin = start - state.time;
      player.out.gain.setValueAtTime(0, start);
      player.out.gain.setTargetAtTime(player.level, start, .0015);
    }
    const when = player.origin + state.time, offset = state.phase * BEAL_TURN;
    function start(buffer, bus) {
      const source = player.ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(bus);
      player.sources.add(source);
      source.onended = () => player.sources.delete(source);
      source.start(when, offset);
    }
    start(shared, player.out);
    start(passing, player.passing);
    player.turn = state.turn;
  }
  function quiet() {
    if (!live) return;
    const now = live.ctx.currentTime;
    live.out.gain.cancelScheduledValues(now);
    live.out.gain.setTargetAtTime(0, now, .006);
    for (const source of live.sources) source.stop(now + .04);
    live = null;
  }
  function tick(ctx, destination, state, level = 1) {
    const now = ctx.currentTime;
    if (!live || live.ctx !== ctx || Math.abs(now - live.origin - state.time) > .06) {
      quiet();
      const out = ctx.createGain(), passing = ctx.createGain();
      passing.connect(out).connect(destination);
      passing.gain.value = state.solo ? 0 : 1;
      out.gain.value = 0;
      live = { ctx, passing, out, sources: new Set(), solo: state.solo, level };
      queue(live, state);
    }
    if (live.solo !== state.solo) {
      live.passing.gain.setTargetAtTime(state.solo ? 0 : 1, now, .004);
      live.solo = state.solo;
    }
    if (live.level !== level) {
      live.out.gain.setTargetAtTime(level, now, .012);
      live.level = level;
    }
    const next = (live.turn + 1) * BEAL_TURN;
    if (now + .30 >= live.origin + next) queue(live, bealAt(next));
  }

  function offline(ctx, destination, seg, at) {
    scheduleScans(ctx, destination, seg, at, BEAL_TURN, time => scan(ctx, bealAt(time, !!seg.solo)));
  }

  async function verify(sr = 48000) {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC) return { ok: false, error: 'OfflineAudioContext unavailable' };
    const length = Math.round(BEAL_TURN * sr);
    const ctx = new OAC(2, 2 * length, sr);
    offline(ctx, ctx.destination, { durSec: BEAL_TURN }, 0);
    offline(ctx, ctx.destination, { durSec: BEAL_TURN, solo: true }, BEAL_TURN);
    const buf = await ctx.startRendering();
    const full = scanLevels(buf, 0, length), solo = scanLevels(buf, length, length);
    const peak = Math.max(full.peak, solo.peak);
    const ok = full.rms > solo.rms && solo.rms > .001 && full.side > .001 && peak < .9;
    return { ok, plate: 'beal', profile: BEAL_SCHOOL, sr, samples: buf.length, peak, full, solo };
  }

  return { scan, tick, quiet, offline, verify };
})();

const causticScore = (() => {
  const P = 127;
  const SCAN = 4.8; // two bars at 100 BPM
  const TAU = 2 * Math.PI;
  const hz = note => 440 * 2 ** ((note - 69) / 12);

  // Bass, open fifth, and three upper strings. The paired readings share a
  // descending question; the intervals beneath it change as the field turns.
  const shapes = [
    [43, 50, 59, 66, 69], [47, 54, 62, 69, 73],
    [40, 47, 55, 62, 66], [45, 52, 59, 62, 66],
    [42, 49, 57, 64, 69], [43, 50, 59, 64, 71],
    [38, 45, 54, 61, 66], [45, 52, 59, 62, 64],
  ];
  // Sixteenth, string, touch. These lengthen selected successful contacts;
  // there is no beat track. A held search gets a fresh answer on each pass.
  const question = [[0, 4, 1], [3, 3, .61], [6, 2, .82], [11, 1, .58], [14, 2, .41]];
  const answers = [
    [[16, 3, .92], [21, 4, .69], [23, 3, .42], [27, 2, .86]],
    [[16, 2, .81], [19, 3, .55], [22, 4, .94], [29, 3, .48]],
    [[16, 4, .79], [18, 3, .38], [22, 2, .68], [25, 1, .41], [28, 2, .67]],
  ];

  // Small, rounded impulses cut from two inharmonic modes, not white noise.
  function makeTeeth(rate) {
    return Array.from({ length: 16 }, (_, k) => {
      const tooth = new Float32Array(Math.round(rate * (.0024 - k * .000055)));
      for (let i = 0; i < tooth.length; i++) {
        const x = i / tooth.length, p = TAU * (990 + 71 * k) * i / rate;
        tooth[i] = Math.sin(Math.PI * x) ** 2 * (Math.sin(p) + .23 * Math.sin(2.36 * p));
      }
      return tooth;
    });
  }

  // Schedule a whole scan in sample time. No node per comparison and no
  // dependence on which of the 127 searches happened to land on a UI frame.
  function makeScan(ctx, teeth, { table, pair, pass }) {
    const rate = ctx.sampleRate, length = Math.round(SCAN * rate);
    const buffer = ctx.createBuffer(2, length, rate);
    const left = buffer.getChannelData(0), right = buffer.getChannelData(1);
    const turn = pair + pass;
    const chord = shapes[turn % shapes.length];
    const reply = answers[(table.a + 2 * table.c + turn) % answers.length];
    const open = table.total === P;

    // A damped sine recurrence keeps even the long low strings inexpensive.
    function mode(start, frequency, amplitude, pan, attack, decay) {
      const w = TAU * frequency / rate, r = Math.exp(-1 / (rate * decay));
      const a = 2 * r * Math.cos(w), b = r * r;
      const rise = 1 / (rate * attack);
      const end = Math.min(length, start + Math.ceil(6 * decay * rate));
      const l = amplitude * Math.sqrt(.5 - .5 * pan), h = amplitude * Math.sqrt(.5 + .5 * pan);
      let y = 0, prev = -Math.sin(w) / r;
      for (let i = start; i < end; i++) {
        const s = y * Math.min(1, (i - start) * rise);
        left[i] += l * s;
        right[i] += h * s;
        const next = a * y - b * prev;
        prev = y;
        y = next;
      }
    }

    let phrase = question, next = 0;
    for (let i = 0; i < P; i++) {
      const at = Math.round(length * i / P);
      const route = table.visits[i], count = table.counts[i];
      const slot = table.addresses[i];
      const pan = .73 * (slot > 63 ? slot - P : slot) / 63;
      const l = Math.sqrt(.5 - .5 * pan), r = Math.sqrt(.5 + .5 * pan);
      const pulse = phrase[next];
      const accent = pulse && i === Math.round(pulse[0] * P / 32);
      const touch = accent ? pulse[2] : 0;
      const travel = Math.sqrt((count - 1) / (P - 1));
      const step = count > 1 ? .028 * rate * travel / (count - 1) : 0;
      const drive = (.067 + .027 * touch) / Math.sqrt(1 + 1.7 * travel);
      let contact = at;
      for (let k = 0; k < count; k++) {
        // The examined key chooses the tooth. A small deterministic displacement
        // inside each visit keeps a long chain from turning into a pitched buzz.
        const member = route[k], key = table.keys[member];
        const hash = Math.imul(1 + key[0] + P * key[1] + P * P * i, 0x9e3779b1);
        contact = at + Math.round((k + .55 * ((hash >>> 8) & 255) / 256) * step);
        const grain = teeth[(hash >>> 24) & 15];
        const amp = (hash < 0 ? -1 : 1) * (k === count - 1 ? .089 : drive);
        for (let n = 0; n < grain.length; n++) {
          const s = grain[n] * amp;
          left[contact + n] += l * s;
          right[contact + n] += r * s;
        }
      }

      // The found key rings once. On a permutation this is the entire search.
      const [x, y] = table.keys[route[count - 1]];
      const tap = hz(chord[2 + (x + y) % 3]);
      const weight = .043 + .039 * (y / P) + .048 * touch;
      mode(contact, tap * 2, weight, pan, .0008, open ? .011 : .006);
      mode(contact, tap * 4.13, weight * .37, pan, .0004, .003);
      if (!accent) continue;

      const f = hz(chord[pulse[1]]);
      const sustain = open ? .36 : .21;
      mode(contact, f, .172 * touch, pan, .006, sustain);
      mode(contact, f + .81, .058 * touch, -pan, .034, sustain * 1.19);
      mode(contact, f * 2.008, .067 * touch, pan, .002, .083);
      mode(contact, f * 3.97, .026 * touch, pan, .001, .029);
      if (pulse[0] % 16 === 0) {
        const bass = hz(chord[0]);
        mode(contact, bass, .158, 0, .024, .69);
        mode(contact, 2 * bass, .071, 0, .012, .37);
        mode(contact, hz(chord[1]), .074, -.23, .089, .58);
      }
      if (++next === phrase.length && phrase === question) {
        phrase = reply;
        next = 0;
      }
    }

    // Leave room for a handover, including an early release in the middle of a rasp.
    const tail = rate * .068;
    for (let i = 0; i < length; i++) {
      const trim = .79 * Math.min(1, (length - 1 - i) / tail);
      const l = left[i], r = right[i];
      left[i] = trim * l / Math.sqrt(1 + l * l);
      right[i] = trim * r / Math.sqrt(1 + r * r);
    }
    return buffer;
  }

  let teeth, toothRate, active;
  function scan(ctx, state) {
    if (toothRate !== ctx.sampleRate) {
      toothRate = ctx.sampleRate;
      teeth = makeTeeth(toothRate);
    }
    return makeScan(ctx, teeth, state);
  }

  function quiet() {
    if (!active) return;
    const now = active.ctx.currentTime;
    active.gain.setTargetAtTime(0, now, .006);
    active.source.stop(now + .04);
    active = null;
  }

  function tick(ctx, destination, state, level = 1) {
    const offset = state.progress * SCAN;
    if (active && active.ctx === ctx && active.serial === state.serial && active.pass === state.pass &&
        active.table === state.table && Math.abs(ctx.currentTime - active.origin - offset) < .08) {
      if (active.level !== level) {
        active.gain.setTargetAtTime(level, ctx.currentTime, .012);
        active.level = level;
      }
      return;
    }
    quiet();
    const source = ctx.createBufferSource(), out = ctx.createGain();
    source.buffer = scan(ctx, state);
    source.connect(out).connect(destination);
    const now = ctx.currentTime;
    out.gain.setValueAtTime(0, now);
    out.gain.setTargetAtTime(level, now, .0015);
    source.start(now, offset);
    active = { ctx, source, gain: out.gain, level, origin: now - offset,
      serial: state.serial, pass: state.pass, table: state.table };
  }

  function offline(ctx, destination, seg, at) {
    const flow = makeCausticFlow(seg.slopes ? pair => {
      const slope = seg.slopes[pair];
      if (!Number.isInteger(slope) || slope < 0 || slope >= P) throw new RangeError('Expected a slope from 0 to 126 for each pair');
      return slope;
    } : undefined);
    scheduleScans(ctx, destination, seg, at, SCAN, time => scan(ctx, flow.sample(time)));
  }

  async function verify(sr = 48000) {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC) return { ok: false, error: 'OfflineAudioContext unavailable' };
    const length = Math.round(SCAN * sr);
    const ctx = new OAC(2, 2 * length, sr);
    offline(ctx, ctx.destination, { durSec: 2 * SCAN, slopes: [8] }, 0);
    const buf = await ctx.startRendering();
    const known = scanLevels(buf, 0, length), scattered = scanLevels(buf, length, length);
    const peak = Math.max(known.peak, scattered.peak);
    const ok = known.rms > .001 && scattered.rms > .001 && peak < .8 && scattered.side > known.side;
    return { ok, plate: 'dynamic_dictionaries', profile: 'Granular diffraction', sr, samples: buf.length, peak, known, scattered };
  }

  return { scan, tick, quiet, offline, verify };
})();

const threeBodyScore = (() => {
  // Two four-second bars. A song in E Dorian for two tines and a felt bass.
  // The upper line leaves holes in the assignment grid; the four satisfying
  // leaves carry the long notes. The second bar collects the line back in.
  // Bass (opening, pickup, return), melody, four folds, centre of the last dyad.
  const song = [
    [[40,47,43], [64, 0,66,71,  0, 0,69, 0, 67, 0, 0,64, 66, 0, 0,67], [74,71,67,66], 66.5],
    [[38,45,40], [66, 0, 0,71, 69, 0, 0, 0, 64, 0,66, 0, 67, 0,64,62], [66,64,71,67], 66.5],
    [[45,40,42], [61,64, 0,69,  0, 0,71,73,  0, 0, 0, 0, 64, 0,66,61], [69,64,61,59], 61.5],
    [[47,42,45], [62, 0,61,59,  0,66, 0, 0, 69, 0, 0,66, 64, 0, 0,61], [59,64,69,64], 61.5],
    [[43,38,40], [71, 0, 0,74,  0, 0,69, 0,  0,71,69, 0, 67, 0, 0,64], [66,71,74,71], 66.5],
    [[42,49,47], [69, 0,66,64,  0,61, 0, 0, 66, 0,69, 0, 71, 0,73,74], [71,69,66,62], 66.5],
    [[40,47,45], [67, 0, 0,64, 66, 0, 0, 0,  0,59, 0, 0, 62,61, 0,59], [57,61,64,66], 61.5],
    [[38,45,42], [57, 0,61,62,  0, 0, 0,66, 64, 0, 0, 0, 61, 0,59,57], [64,61,66,64], 61.5],
    [[43,47,38], [62, 0, 0,67,  0,69, 0,71,  0, 0,74, 0, 69, 0, 0,66], [67,71,69,64], 66.5],
    [[45,40,47], [64, 0,69,73,  0,71, 0, 0,  0, 0,66, 0, 64, 0, 0,62], [59,66,69,71], 66.5],
    [[42,45,38], [61, 0, 0,66,  0, 0, 0,64, 61, 0,59, 0, 57, 0, 0,62], [66,69,64,61], 61.5],
    [[47,42,40], [59, 0,62,66,  0, 0, 0, 0, 64, 0,61, 0, 62, 0, 0,59], [67,66,62,64], 66.5],
  ];
  const BAR = 4;

  function playBar(buffer, start, state, answer) {
    const sr = buffer.sampleRate, end = start + BAR * sr;
    const left = buffer.getChannelData(0), right = buffer.getChannelData(1);
    const { turn, held, levels } = state;
    const [bass, line, folds, centre] = song[turn % song.length];
    const orbit = t => threeBodyAt(turn * THREE_BODY_TURN + (answer ? BAR : 0) + t, held);

    // A rounded pickup, a harder second harmonic and the brief inharmonic
    // sound of the tine itself. Rotate the fundamental in quadrature so that
    // both the attack and the harmonics can die away ahead of the note.
    function strike(t, note, amp, pan, decay, bite, attack = .006) {
      const at = start + Math.round(t * sr);
      const w = 2 * Math.PI * 440 * 2 ** ((note - 69) / 12) / sr;
      const c = Math.cos(w), s = Math.sin(w);
      const r = Math.exp(-1 / (sr * decay)), soften = Math.exp(-1 / (sr * .114));
      const ring = Math.exp(-1 / (sr * .026)), a = 2 * ring * Math.cos(5.36 * w);
      const l = Math.sqrt(.5 - .5 * pan), h = Math.sqrt(.5 + .5 * pan);
      const stop = Math.min(end, at + Math.ceil(5 * decay * sr));
      const rise = 1 / (attack * sr);
      let x = 0, y = 1, tine = 0, prev = -Math.sin(5.36 * w) / ring;
      for (let i = at; i < stop; i++) {
        const touch = Math.min(1, (i - at) * rise, (stop - i) / (.012 * sr));
        const tone = x + x * (.105 * (3 - 4 * x * x) + (.29 + bite) * y);
        const v = amp * touch * (tone + .38 * bite * tine);
        left[i] += v * l;
        right[i] += v * h;
        const next = a * tine - ring * ring * prev;
        prev = tine; tine = next;
        const z = c * x + s * y;
        y = c * y - s * x; x = z;
        amp *= r; bite *= soften;
      }
    }

    // The heavier body stays in the middle. Let a quiet octave reach the
    // small speaker even when the fundamental is below its passband.
    function felt(t, note, weight) {
      strike(t, note, .2 * weight, 0, .67, .19, .018);
      strike(t + .013, note + 12, .069 * weight, -.18, .41, .31, .034);
    }

    if (!answer) {
      felt(0, bass[0], 1);
      felt([1.88, 2.36, 1.62, 2.71, 2.12][turn % 5], bass[1], .69);
      for (let i = 0; i < line.length; i++) {
        if (!line[i]) continue;
        const t = i * .25, p = orbit(t), hit = levels[0][i];
        const pan = .77 * ((i & 1) ? p.x2 : p.x1);
        strike(t, line[i], hit ? .195 : .096, pan, hit ? .46 : .19, .32 + .49 * p.gap);
        if (hit) {
          // The other orbit answers through the pedal. Its delay and the
          // colour of the attack both contract on a close approach.
          strike(t + .018 + .094 * p.gap, line[i] - 12, .072, -pan, .34, .21, .026);
        }
      }
    } else {
      felt(0, bass[2], .88);
      for (let k = 0; k < folds.length; k++) {
        const t = k * .75, row = levels[k + 1], p = orbit(t);
        strike(t, folds[k], .135, .66 * p.x1, .31, .22 + .54 * p.gap);
        // Hear the actual eight, four, two and one reductions. Surviving
        // notes ring through; damped strings answer an octave below them.
        const drive = .117 / Math.sqrt(row.length);
        for (let j = 0; j < row.length; j++) {
          const u = (j + .5) / row.length;
          const pitch = folds[(k + 1 + j) % folds.length];
          const pan = .72 * (p.x2 * (1 - u) + p.x1 * u);
          const at = t + .021 + .47 * u * u;
          if (row[j]) strike(at, pitch, drive, pan, .36, .72);
          else strike(at, pitch - 12, .74 * drive, pan, .138, .21, .012);
        }
      }
    }

    // A short cross-fed tape return. Leave the measured interval on its own:
    // no pickup, repeat or sympathetic note from the preceding fold underneath.
    const stop = answer ? end - sr : end;
    const delayL = Math.round(.179 * sr), delayR = Math.round(.263 * sr);
    let l = 0, r = 0;
    for (let i = start; i < stop; i++) {
      if (i >= start + delayL) l += .18 * (right[i - delayL] - l);
      if (i >= start + delayR) r += .18 * (left[i - delayR] - r);
      const release = Math.min(1, (stop - 1 - i) / (sr * (answer ? .122 : .031)));
      left[i] = (left[i] + .205 * l) * release;
      right[i] = (right[i] + .179 * r) * release;
    }
    if (answer) {
      // One octave per drawing diameter, centred in pitch (log frequency).
      // The viewport, formula label and truth bit never enter the tuning.
      const half = 6 * state.finalGap, pan = .16 + .64 * state.finalGap;
      strike(3, centre - half, .197, -pan, .69, .47, .009);
      strike(3, centre + half, .182, pan, .76, .32, .017);
    }
    // Smoothly bounded before the suite filters. Both bars meet at rest.
    for (let i = start; i < end; i++) {
      const trim = .8 * Math.min(1, (end - 1 - i) / (.081 * sr));
      const x = left[i], y = right[i];
      left[i] = trim * x / Math.sqrt(1 + x * x);
      right[i] = trim * y / Math.sqrt(1 + y * y);
    }
  }

  function scan(ctx, state) {
    const buffer = ctx.createBuffer(2, THREE_BODY_TURN * ctx.sampleRate, ctx.sampleRate);
    playBar(buffer, 0, state, false);
    playBar(buffer, BAR * ctx.sampleRate, state, true);
    return buffer;
  }

  // Print the common bar once. Both answers run on the same clock even
  // when inaudible, so a change of quantifier never moves the playhead.
  let live;
  function queue(player, bar, time) {
    const { ctx } = player, first = bar * BAR, answer = bar % 2 === 1;
    function print(held) {
      const buf = ctx.createBuffer(2, BAR * ctx.sampleRate, ctx.sampleRate);
      playBar(buf, 0, threeBodyAt(first, held), answer);
      return buf;
    }
    const normal = print(false), alternate = answer && print(true);
    if (player.origin === undefined) {
      const at = ctx.currentTime + 128 / ctx.sampleRate;
      player.origin = at - time;
      player.out.gain.setValueAtTime(0, at);
      player.out.gain.setTargetAtTime(player.level, at, .002);
    }
    function start(buffer, bus) {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(bus);
      player.sources.add(source);
      source.onended = () => player.sources.delete(source);
      source.start(player.origin + time, time - first);
    }
    start(normal, answer ? player.some : player.out);
    if (answer) start(alternate, player.all);
    player.bar = bar;
  }

  function quiet() {
    if (!live) return;
    const now = live.ctx.currentTime;
    live.out.gain.cancelScheduledValues(now);
    live.out.gain.setTargetAtTime(0, now, .006);
    for (const source of live.sources) source.stop(now + .04);
    live = null;
  }

  function tick(ctx, destination, { time, held }, level = 1) {
    const now = ctx.currentTime;
    if (!live || live.ctx !== ctx || Math.abs(now - live.origin - time) > .08) {
      quiet();
      const out = ctx.createGain(), some = ctx.createGain(), all = ctx.createGain();
      some.connect(out); all.connect(out); out.connect(destination);
      some.gain.value = held ? 0 : 1;
      all.gain.value = held ? 1 : 0;
      out.gain.value = 0;
      live = { ctx, some, all, out, held, level, sources: new Set() };
      queue(live, Math.floor(time / BAR), time);
    }
    if (live.held !== held) {
      live.some.gain.setTargetAtTime(held ? 0 : 1, now, .012);
      live.all.gain.setTargetAtTime(held ? 1 : 0, now, .012);
      live.held = held;
    }
    if (live.level !== level) {
      live.out.gain.setTargetAtTime(level, now, .012);
      live.level = level;
    }
    const next = (live.bar + 1) * BAR;
    if (now + .4 >= live.origin + next) queue(live, live.bar + 1, next);
  }

  function offline(ctx, destination, seg, at) {
    scheduleScans(ctx, destination, seg, at, THREE_BODY_TURN, t => scan(ctx, threeBodyAt(t, !!seg.held)));
  }

  async function verify(sr = 48000) {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC) return { ok: false, error: 'OfflineAudioContext unavailable' };
    const length = THREE_BODY_TURN * sr, ctx = new OAC(2, 2 * length, sr);
    offline(ctx, ctx.destination, { durSec: THREE_BODY_TURN }, 0);
    offline(ctx, ctx.destination, { durSec: THREE_BODY_TURN, held: true }, THREE_BODY_TURN);
    const buf = await ctx.startRendering();
    const full = scanLevels(buf, 0, length), held = scanLevels(buf, length, length);
    const peak = Math.max(full.peak, held.peak);
    const channel = buf.getChannelData(0);
    function difference(start, stop) {
      let sum = 0;
      for (let i = start; i < stop; i++) sum += (channel[i] - channel[i + length]) ** 2;
      return Math.sqrt(sum / (stop - start));
    }
    const leaves = difference(0, BAR * sr), folds = difference(BAR * sr, length - sr);
    const target = difference(length - sr, length);
    const ok = full.rms > .001 && held.rms > .001 && full.side > .001 && held.side > .001 &&
      peak < .8 && leaves < 1e-6 && folds > .001 && target > .001;
    return { ok, plate: 'three_body', profile: THREE_BODY_SCHOOL, sr, samples: buf.length, peak,
      full, held, leaves, folds, target };
  }

  return { scan, tick, quiet, offline, verify };
})();

// Impressions in 4/4 at 80 bpm. Live and offline both cut from the same
// three-second masters. The alternate take stays under the playhead.
const {
  renormScore, untwistScore, coloursScore, flexibleAtomScore, bsdRankScore,
  langtonAntScore, shaAvScore, ellipticRhScore, tateDivisorsScore
} = (() => {
  const BAR = 3, TURN = 4 * BAR;
  const hz = note => 440 * 2 ** ((note - 69) / 12);
  const tau = 2 * Math.PI;

  // Hammer rise, second and third harmonics, ratio / strength / decay of
  // the short contact mode. The body loses its upper partials as it dies.
  const felt = [.012, .51, .12, 3.04, .14, .065];
  const piano = [.004, .37, .07, 5.05, .33, .043];
  const crystal = [.002, .14, .03, 3.98, .48, .19];
  const porcelain = [.0012, .24, .08, 2.72, .44, .039];
  const brass = [.002, .56, .09, 5.37, .64, .022];
  const string = [.003, .68, .16, 4.01, .37, .083];

  function desk(buffer, start, bar, held) {
    const sr = buffer.sampleRate, end = start + BAR * sr;
    const left = buffer.getChannelData(0), right = buffer.getChannelData(1);
    const turn = Math.floor(bar / 4), part = bar % 4, time = bar * BAR;
    function key(voice, t, note, amp, pan, decay) {
      const [attack, even, odd, ratio, edge, fall] = voice;
      const at = start + Math.round(t * sr), stop = Math.min(end, at + Math.ceil(5 * decay * sr));
      const w = tau * hz(note) / sr, r = Math.exp(-1 / (decay * sr));
      const c = r * Math.cos(w), s = r * Math.sin(w);
      const q = Math.exp(-1 / (fall * sr)), a = 2 * q * Math.cos(ratio * w), b = q * q;
      const l = amp * Math.sqrt(.5 - .5 * pan), h = amp * Math.sqrt(.5 + .5 * pan);
      const rise = 1 / (sr * attack), cut = 1 / (.011 * sr);
      let x = 0, y = 1, z = 0, prev = ratio * w < Math.PI ? -edge * Math.sin(ratio * w) / q : 0;
      for (let i = at; i < stop; i++) {
        const body = x * (1 + even * y + odd * (3 * y * y - x * x));
        const v = (body + z) * Math.min(1, (i - at) * rise, (stop - 1 - i) * cut);
        left[i] += v * l; right[i] += v * h;
        const next = a * z - b * prev, tmp = c * x + s * y;
        prev = z; z = next; y = c * y - s * x; x = tmp;
      }
    }

    // Two continuous bows, not a succession of retriggered notes. Retune
    // the rotors from the drawing at 80 Hz without resetting their phase.
    function duet(note, amp, spread, interval, swell) {
      let x = 0, y = 1, u = 0, v = 1;
      const near = Math.sqrt(.5 + .5 * spread), far = Math.sqrt(.5 - .5 * spread);
      const w = tau * hz(note) / sr;
      for (let k = 0; k < BAR * 80; k++) {
        const lo = start + Math.round(k * sr / 80), hi = start + Math.round((k + 1) * sr / 80);
        const angle = w * 2 ** (interval(time + (k + .5) / 80) / 12);
        const c = Math.cos(w), s = Math.sin(w), a = Math.cos(angle), b = Math.sin(angle);
        for (let i = lo; i < hi; i++) {
          const gain = amp * Math.min(1, (i - start) / (swell * sr), (end - 1 - i) / (.076 * sr));
          const one = x * (1 + .39 * y + .11 * (3 - 4 * x * x));
          const two = u * (1 + .53 * v + .07 * (3 - 4 * u * u));
          left[i] += gain * (near * one + far * two);
          right[i] += gain * (far * one + near * two);
          const m = c * x + s * y, n = a * u + b * v;
          y = c * y - s * x; x = m; v = a * v - b * u; u = n;
        }
      }
    }

    // Short, seeded brushes: a folded paper backbeat and a much thinner
    // offbeat. Keep the kick centred, with its pitch dropping into the bass.
    function brush(t, amp, pan, open) {
      const at = start + Math.round(t * sr), dur = open ? .041 : .014;
      const stop = Math.min(end, at + Math.ceil(6 * dur * sr)), r = Math.exp(-1 / (sr * dur));
      const l = 1 - pan, h = 1 + pan, speed = 1 - Math.exp(-(open ? 13500 : 32000) / sr);
      let seed = 1 + at - start + 193 * bar, low = 0, slow = 0;
      for (let i = at; i < stop; i++) {
        seed = (Math.imul(1664525, seed) + 1013904223) | 0;
        low += speed * (seed / 2147483648 - low);
        slow += speed * .37 * (low - slow);
        const v = (low - slow) * amp * Math.min(1, (i - at) / (.001 * sr));
        left[i] += l * v; right[i] += h * v;
        amp *= r;
      }
    }
    function kick(t, amp) {
      const at = start + Math.round(t * sr), stop = Math.min(end, at + Math.round(.4 * sr));
      const r = Math.exp(-1 / (.072 * sr)), q = Math.exp(-1 / (.019 * sr));
      let phase = 0, drop = 104;
      for (let i = at; i < stop; i++) {
        const v = amp * Math.sin(phase) * Math.min(1, (i - at) / (.002 * sr), (stop - 1 - i) / (.01 * sr));
        left[i] += v; right[i] += v;
        phase += tau * (52 + drop) / sr; drop *= q; amp *= r;
      }
    }

    // Cross the two heads through a dark return. Absolute bar indexing
    // keeps the print identical whether cut on its own or inside a turn.
    function print(echo) {
      const dl = Math.round(.28125 * sr), dr = Math.round(.375 * sr);
      const tone = 1 - Math.exp(-9000 / sr), release = 1 / (sr * (part === 3 ? .056 : .026));
      let l = 0, r = 0;
      for (let i = start; i < end; i++) {
        if (i >= start + dl) l += tone * (right[i - dl] - l);
        if (i >= start + dr) r += tone * (left[i - dr] - r);
        const a = left[i] + echo * l, b = right[i] + echo * r;
        const trim = .91 * Math.min(1, (end - 1 - i) * release);
        left[i] = trim * a / Math.sqrt(1 + 1.5 * a * a);
        right[i] = trim * b / Math.sqrt(1 + 1.5 * b * b);
      }
    }
    return { time, turn, part, held, key, duet, brush, kick, print };
  }

  // A thumb piano travels along the feather. G stays still in the left
  // reed; the right reed reads the excess itself, including its flat part.
  const feather = [
    [43, 50, 71, 69, 67, 62], [40, 47, 64, 71, 74, 69],
    [36, 43, 76, 71, 69, 64], [47, 50, 62, 67, 69, 71],
    [40, 47, 67, 71, 62, 69], [45, 52, 72, 69, 67, 64],
    [38, 45, 69, 64, 62, 67], [43, 50, 71, 67, 62, 59],
  ];
  const skips = [[0, .77, 1.145, 2.265], [0, .545, 1.51, 1.915], [0, .39, 1.89, 2.63]];
  function reeds({ time, turn, part, held, key, duet, print }) {
    const row = feather[(4 * turn + part) % feather.length];
    const taps = skips[(turn + part) % skips.length];
    key(felt, 0, row[0], .214, 0, .86);
    key(string, 1.505, row[1], .113, -.17, .46);
    duet(67, .067, .82, t => 4 * renormAt(t, held).gap, .105);
    for (let i = 0; i < taps.length; i++) {
      const t = taps[i], p = renormAt(time + t, held);
      key(brass, t, row[i + 2], i ? .117 : .164, .78 * p.scan, .32 + .12 * p.a);
      key(piano, t + .043, row[i + 2] - 12, .057, -.42 * p.scan, .49);
    }
    print(.23);
  }

  // The Vanishing Normal. A sung A–C–E pickup on a late electric piano.
  // Roots, pickup bass, left hand, right hand. Each return reharmonises
  // the tune; the last voicing is struck by the marked points themselves.
  const knot = [
    [38, 45, [53, 57, 60, 64], [69, 72, 76, 74, 72]],
    [34, 41, [53, 57, 60, 62], [67, 69, 72, 69, 65]],
    [36, 43, [53, 58, 62, 69], [67, 69, 74, 72, 67]],
    [41, 48, [53, 60, 69, 76, 79], [76, 72, 69]],
    [45, 40, [55, 60, 64, 69], [72, 76, 79, 76, 72]],
    [38, 45, [53, 57, 60, 64], [69, 67, 65, 64, 60]],
    [34, 41, [53, 57, 60, 62], [62, 65, 69, 72, 76]],
    [36, 43, [53, 60, 67, 74, 77], [74, 69, 67]],
    [34, 41, [53, 57, 60, 62], [69, 72, 76, 74, 69]],
    [43, 38, [53, 58, 62, 69], [70, 69, 67, 65, 62]],
    [36, 43, [53, 58, 62, 67], [62, 67, 69, 74, 72]],
    [38, 45, [53, 60, 65, 69, 76], [72, 69, 65]],
  ];
  const phrasing = [[.012, .422, .785, 1.91, 2.292], [.041, .604, 1.162, 1.544, 2.462],
                    [.018, .397, .965, 1.537, 1.927]];
  function tape({ time, turn, part, held, key, duet, brush, kick, print }) {
    const [root, pickup, chord, line] = knot[(4 * turn + part) % knot.length];
    const s = untwistAt(time, held);
    // One string shadows the other. A signed detuning lets it pass through
    // the stationary F rather than turning round when the normal disappears.
    duet(53, s.contact ? .053 : .042, .86, t => .46 * untwistAt(t, held).bend, part === 2 ? 1.48 : .23);
    for (let j = 0; j < s.count; j++) {
      const t = s.contact ? 0 : .185 + 1.875 * j / s.count;
      const p = s.contact ? s : untwistAt(time + t, held);
      const pan = .83 * Math.cos(p.azimuth + (2 * j + 1) * (held ? 1 : 2) * Math.PI / p.count);
      const pitch = chord[Math.round(j * (chord.length - 1) / (s.count - 1))];
      if (s.contact) {
        key(crystal, 0, pitch, .26 / Math.sqrt(s.count), pan, 1.04);
        key(piano, .017, pitch + .028, .075 / Math.sqrt(s.count), -pan, .78);
      } else {
        key(crystal, t, pitch + 12, .042, pan, .103 + .17 * p.bend);
      }
    }
    if (s.contact) {
      // Two beats of glass alone over the unison. The rhythm section only
      // comes back when mathematical time moves past the inflection.
      key(felt, 1.5, root, .242, 0, .64);
      kick(1.5, .16);
      brush(1.918, .056, .34, false);
      brush(2.274, .115, -.14, true);
      for (let j = 0; j < 3; j++) key(piano, 1.514 + .375 * j, line[j], .154 - .027 * j, .17 - .24 * j, .4);
    } else {
      key(felt, 0, root, .222, 0, .83);
      key(felt, 1.885, pickup, .139, -.08, .37);
      if (part !== 2) key(felt, 2.605, root + 12, .103, .06, .18);
      for (let j = 0; j < chord.length; j++) {
        key(piano, .011 + j * .012, chord[j], .082, -.54 + .32 * j, .64);
        if (part !== 2) key(piano, 1.72 + j * .007, chord[j], .047, .44 - .22 * j, .27);
      }
      const hits = phrasing[part];
      for (let j = 0; j < hits.length; j++) {
        const t = hits[j], accent = j === 0 || j === 2;
        key(piano, t, line[j], accent ? .179 : .127, .16 - .073 * j, accent ? .455 : .273);
        if (accent) key(string, t + .023, line[j] + .026, .049, -.37, .54);
      }
      kick(0, .151); kick(part === 1 ? 1.159 : 1.501, .129);
      brush(.778, .17, -.14, true);
      key(porcelain, .776, 54, .079, -.12, .046);
      if (part !== 2) {
        brush(2.283, .159, -.12, true);
        key(porcelain, 2.28, 54, .07, -.14, .044);
      }
      for (let j = 0; j < (part === 2 ? 3 : 4); j++) {
        brush(.411 + .75 * j, j & 1 ? .041 : .071, .42, false);
      }
    }
    print(s.contact ? .19 : .146);
  }

  // Each pigment always strikes the same key. First present the two
  // palettes antiphonally, then let the actual two rails play the answer.
  const pigment = [0, 69, 74, 66, 71, 64, 61, 78];
  const ground = [38, 47, 43, 38, 43, 42, 40, 47, 47, 43, 38, 45];
  function tiles({ time, turn, part, held, key, brush, print }) {
    const s = coloursAt(time, held), root = ground[(4 * turn + part) % ground.length];
    key(felt, 0, root, .205, 0, .76);
    key(string, 1.512, root + 7, .123, .12, .41);
    if (part === 0) {
      for (let j = 0; j < 2; j++) {
        const t = 1.5 * j;
        key(porcelain, t, pigment[1 + 2 * j], .163, -.61, .38);
        key(porcelain, t + .137, pigment[2 + 2 * j], .121, -.34, .27);
        key(porcelain, t + .75, pigment[5 + j], .145, .66, .48);
      }
      for (let j = 0; j < s.n; j++) brush(BAR * j / s.n, .042, .48 - .96 * j / s.m, false);
    } else {
      const outer = part === 1, rail = outer ? s.rim : s.path;
      for (let j = 0; j < rail.length; j++) {
        const t = (outer ? .25 : .375) * j - (part === 3 ? BAR : 0);
        if (t < 0 || t >= BAR) continue;
        const last = !outer && j === s.m;
        const pan = .73 * (2 * j / s.m - 1), note = pigment[rail[j]];
        key(porcelain, t, note, last ? .218 : j & 1 ? .103 : .153, pan, last ? .98 : outer ? .127 : .19);
        if (last || j % (outer ? 3 : 2) === 0) {
          key(string, t + .018, note - 12, last ? .143 : .081, -pan, last ? .82 : .28);
        }
      }
    }
    print(.17);
  }

  // Distant bass strings and close treble strings on a B minor soundboard.
  // Every tooth has its own pitch, including those absent from the sumset.
  const low = [47, 50, 52, 54, 57, 59, 62], high = [62, 64, 66, 69, 71, 74, 78];
  const tooth = [35, 37, 38, 40, 42, 45];
  const pedals = [35, 43, 38, 45, 40, 47, 43, 42, 38, 45, 40, 35];
  function harp({ time, turn, part, held, key, print }) {
    const root = pedals[(4 * turn + part) % pedals.length];
    key(felt, 0, root, .192, 0, .83);
    key(felt, 1.54, root + 12, .085, .13, .42);
    for (let k = 0; k < (part === 3 ? 13 : 12); k++) {
      const t = k === 12 ? 2.875 : k / 4;
      const { i, j, residue, multiplicity } = flexibleAtomAt(time + t, held);
      const pitch = tooth[residue % 6] + 12 * Math.floor(residue / 6);
      const touch = k % 3 === 0 ? 1 : k % 3 === 1 ? .59 : .74;
      key(string, t, low[i], .096 * touch, -.72, .205);
      key(string, t + .017, high[j], .079 * touch, .72, .167);
      key(brass, t + .042, pitch, .137 * touch, .28 * (residue / 14 - 1), .115 + .073 * multiplicity);
    }
    print(.132);
  }

  // The Order of Silence. Cello, viola, and the two ends of a single
  // violin stroke. Each line follows the three empty places in its turn.
  const bowLines = [
    [[45, 60, 71, 69], [41, 60, 69, 67], [45, 60, 67, 69]],
    [[48, 59, 67, 69], [43, 59, 69, 67], [41, 57, 64, 64]],
    [[50, 57, 65, 64], [52, 55, 62, 64], [45, 60, 64, 64]],
    [[45, 55, 72, 71], [48, 64, 71, 69], [43, 62, 69, 67]],
    [[41, 60, 67, 69], [50, 60, 69, 67], [52, 59, 67, 67]],
    [[50, 57, 64, 65], [43, 59, 65, 64], [48, 55, 64, 62]],
    [[41, 57, 62, 64], [40, 59, 65, 64], [45, 60, 67, 69]],
  ];
  const bowChanges = [1.875, 2.25, 1.5, 1.125, 2.25];
  // A slow rise and a long tail turn the contact resonator into the low
  // bow. More pressure doubles its upper partials without another attack.
  const lightBow = [.128, .48, .08, 4.01, .042, .73];
  const fullBow = [.128, .96, .16, 4.01, .084, .73];

  function silence({ time, turn, part, held, key, duet, brush, kick, print }) {
    if (part === 0) {
      // Air between three touches of wood. Both takes share this bar.
      for (let i = 0; i < 24; i++) {
        const drift = Math.sin(time + i * 2.4);
        brush((i + .4 + .23 * drift) / 8, .011, .48 * drift, true);
      }
      for (let i = 0; i < 3; i++) {
        brush(i, .126 - .014 * i, .42 * (i - 1), true);
        kick(i, .024 - .003 * i);
      }
      print(.34);
      return;
    }

    const [cello, viola, start, finish] = bowLines[turn % bowLines.length][part - 1];
    const change = bowChanges[(3 * turn + part - 1) % bowChanges.length];
    const breath = Math.sin(.63 * time);
    const pressure = held ? 1.24 : 1;
    key(held ? fullBow : lightBow, 0, cello, pressure * (.126 - .012 * breath), -.12, 3.6);
    duet(viola, pressure * (.076 + .008 * breath), .74, t => {
      const age = t - time;
      const u = Math.max(0, Math.min(1, (age - change) / .112 + .5));
      const slide = (finish - start) * u * u * (3 - 2 * u);
      const vibrato = Math.min(1, age / .56) * .044 * Math.sin(tau * 4.83 * t);
      return start - viola + slide + vibrato + .019 * Math.sin(tau * .31 * t);
    }, part === 1 ? .102 : .16 + .048 * breath);
    print(.19);
  }

  // Three Ants, One Hem. Eighth notes read 32 consecutive turns of each walk
  // and the heading after a turn picks the bar. With both delays the three
  // marimbas agree. With equal clocks each plays its own turns.
  const marimba = [.0035, .16, .035, 3.93, .33, .034];
  const hems = [
    [39, 58, 62, 65, 67], [41, 57, 60, 65, 67], [43, 58, 62, 65, 69], [36, 58, 62, 63, 67],
    [39, 55, 58, 62, 65], [34, 57, 60, 62, 65], [43, 58, 62, 65, 70], [41, 57, 60, 65, 69],
    [36, 55, 58, 62, 63], [38, 57, 60, 62, 65], [39, 58, 62, 65, 67], [41, 57, 60, 62, 67],
  ];
  function hem({ time, turn, part, held, key, brush, print }) {
    const row = hems[(4 * turn + part) % hems.length], { walks, delays } = langtonWalks();
    const { lap, lapStart, lapLength } = langtonAntAt(time, held);
    key(felt, 0, row[0], .12, 0, .78);
    key(felt, 1.5, row[0], .07, 0, .46);
    for (let j = 0; j < 8; j++) for (let ant = 0; ant < 3; ant++) {
      const { left, heading } = walks[ant], register = [0, 1, -1][ant];
      const i = lapStart + LANGTON_WORD + 8 * part + j + (held ? 0 : delays[ant]);
      const amp = held ? .075 : ant ? [.035, .05][ant - 1] : left[i] ? .085 : .11;
      key(marimba, .375 * j + (held ? .022 * ant : 0), row[1 + heading[i]] + 12 * register,
        amp, (held ? -.55 : -.5) * register, .38 - .08 * register);
    }
    brush(2.3, .06, -.2, true);
    // One tick as each 32-step block of the lap is finished, at its real time.
    const blocks = [[288, 11], [943 + 32 * lap, 9], [1534 + 64 * lap, 9], [2185 + 96 * lap, 9]];
    for (const [from, count] of blocks) for (let k = 1; k <= count + lap; k++) {
      const t = TURN * (from + 32 * k) / lapLength - BAR * part;
      if (t >= 0 && t < BAR) brush(t, .010, .4, false);
    }
    print(.16);
  }

  // Back by Twelve. A gong of order d sounds at every multiple of d. The
  // lowest needs all 48 classes at zero: each bar, or once in 48 steps.
  const gong = [.007, .24, .10, 2.41, .42, .40];
  const roots = [42, 40, 35, 37, 42, 33, 40, 35, 37, 42, 35, 40];
  // Harmonic, strength, decay, pan.
  const gongs = [
    [1, .16, 1.7, 0], [2, .085, 1.2, -.22], [3, .07, .9, .3], [4, .055, .7, -.42], [6, .04, .45, .5],
    [8, .032, .36, -.58], [12, .026, .22, .64], [16, .02, .18, -.7], [24, .013, .14, .74], [48, .007, .09, -.78],
  ];
  function returns({ time, turn, part, held, key, duet, brush, print }) {
    const root = roots[(4 * turn + (held ? 0 : part)) % roots.length], { exponent } = shaAvAt(time, held);
    duet(root + 24, .020, .7, () => root === 42 || root === 37 ? 3 : 4, .9);
    for (const [harmonic, amp, decay, pan] of gongs) {
      if (exponent % harmonic) continue;
      const order = exponent / harmonic, note = root + 12 * Math.log2(harmonic);
      for (let j = 0; j < 12; j++) {
        if ((12 * part + j) % order === 0) key(harmonic < 8 ? gong : crystal, j / 4, note, amp, pan, decay);
      }
    }
    brush(.75, .03, .3, false);
    brush(2.25, .03, -.3, false);
    print(.2);
  }

  // Its Own Reflection. Frequency is proportional to the real part, so the
  // four centres sound 2:3:4:5. On hold the pair bends by equal amounts in hertz.
  const glass = [.003, .06, .015, 2.32, .20, .21];
  const waters = [52, 50, 45, 47];
  function reflection({ time, turn, part, held, key, duet, print }) {
    const base = waters[turn % waters.length], { c } = ellipticRhAt(time, held);
    const centre = base + 12 * Math.log2(c);
    const bend = (t, side) => 12 * Math.log2(1 + side * ellipticRhAt(t, held).d / c);
    key(felt, 0, base - 12, .10, 0, 1.1);
    for (let k = 0; k < part; k++) key(glass, 0, base + 12 * Math.log2(1 + k / 2), .03, .4 * (k - 1), 1.2);
    for (const side of [-1, 1]) {
      duet(centre, .05, .75 * side, t => bend(t, side), .35);
      // One drop per ring. The right answers 13 ms late, so a unison keeps its width.
      for (let j = 0; j < 6; j++) {
        key(glass, j / 2 + (side > 0 ? .013 : 0), centre + 24 + bend(time + j / 2, side), .042, .45 * side, .55);
      }
    }
    print(.24);
  }

  // The Fixed Pair. Each trade reverses the two notes of a pair and leaves
  // the pair itself alone. Held, the low string always speaks first.
  const dark = [.0022, .34, .15, 2.003, .42, .028];
  const wire = [.0015, .28, .22, 3.01, .58, .019];
  const strings = [
    [48, 55, 58, 63, 67, 74], [45, 53, 60, 65, 69, 72], [46, 53, 57, 62, 65, 70], [43, 50, 58, 62, 65, 70],
    [51, 55, 58, 62, 67, 70], [50, 53, 57, 60, 65, 69], [41, 53, 58, 60, 63, 67],
  ];
  function dulcimer({ time, turn, part, held, key, duet, brush, print }) {
    const row = strings[(4 * turn + part) % strings.length], { n } = tateDivisorsAt(time, held);
    duet(row[0], .028, .6, () => row[3] - row[0], .5);
    for (let i = 0; i < 6; i++) {
      const t = i / 2, swapped = tateDivisorsAt(time + t, held).trades & 1;
      const low = row[i % 3], high = row[3 + i % 3];
      // Two strings to a course, the second a little late and 4 cents sharp.
      for (let k = 0; k < 2; k++) {
        const late = .006 * k, sharp = .04 * k, gain = 1 / (1 + k);
        key(dark, t + late, (swapped ? high : low) + sharp, .085 * gain, -.55, .62);
        key(wire, t + .25 + late, (swapped ? low : high) + sharp, .075 * gain, .55, .5);
      }
    }
    for (let k = 0; k < n; k++) brush(BAR * (k + .5) / n, held ? .008 : .05, 0, !held);
    print(.18);
  }

  function instrument(id, play) {
    function render(ctx, bar, held) {
      const buffer = ctx.createBuffer(2, BAR * ctx.sampleRate, ctx.sampleRate);
      play(desk(buffer, 0, bar, held));
      return buffer;
    }
    function scan(ctx, { turn, held }) {
      const buffer = ctx.createBuffer(2, TURN * ctx.sampleRate, ctx.sampleRate);
      for (let i = 0; i < 4; i++) play(desk(buffer, i * BAR * ctx.sampleRate, turn * 4 + i, held));
      return buffer;
    }
    function offline(ctx, destination, seg, at) {
      scheduleScans(ctx, destination, seg, at, BAR, t => render(ctx, Math.floor(t / BAR), !!seg.held));
    }

    let live;
    function queue(player, bar, time) {
      const { ctx } = player;
      const normal = render(ctx, bar, false), alternate = render(ctx, bar, true);
      if (player.origin === undefined) {
        const at = ctx.currentTime + 128 / ctx.sampleRate;
        player.origin = at - time;
        player.out.gain.setValueAtTime(0, at);
        player.out.gain.setTargetAtTime(player.level, at, .002);
      }
      function start(buffer, bus) {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(bus);
        player.sources.add(source);
        source.onended = () => player.sources.delete(source);
        source.start(player.origin + time, time - bar * BAR);
      }
      start(normal, player.normal); start(alternate, player.alternate);
      player.bar = bar;
    }
    function quiet() {
      if (!live) return;
      const now = live.ctx.currentTime;
      live.out.gain.cancelScheduledValues(now);
      live.out.gain.setTargetAtTime(0, now, .006);
      for (const source of live.sources) source.stop(now + .04);
      live = null;
    }
    function tick(ctx, destination, { time, held }, level = 1) {
      const now = ctx.currentTime;
      if (!live || live.ctx !== ctx || Math.abs(now - live.origin - time) > .08) {
        quiet();
        const out = ctx.createGain(), normal = ctx.createGain(), alternate = ctx.createGain();
        normal.connect(out); alternate.connect(out); out.connect(destination);
        normal.gain.value = held ? 0 : 1;
        alternate.gain.value = held ? 1 : 0;
        out.gain.value = 0;
        live = { ctx, normal, alternate, out, held, level, sources: new Set() };
        queue(live, Math.floor(time / BAR), time);
      }
      if (live.held !== held) {
        live.normal.gain.setTargetAtTime(held ? 0 : 1, now, .012);
        live.alternate.gain.setTargetAtTime(held ? 1 : 0, now, .012);
        live.held = held;
      }
      if (live.level !== level) {
        live.out.gain.setTargetAtTime(level, now, .012);
        live.level = level;
      }
      const next = (live.bar + 1) * BAR;
      if (now + .4 >= live.origin + next) queue(live, live.bar + 1, next);
    }
    async function verify(sr = 48000) {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!OAC) return { ok: false, error: 'OfflineAudioContext unavailable' };
      const length = TURN * sr, ctx = new OAC(2, 2 * length, sr);
      offline(ctx, ctx.destination, { durSec: TURN }, 0);
      offline(ctx, ctx.destination, { durSec: TURN, held: true }, TURN);
      const buf = await ctx.startRendering();
      const full = scanLevels(buf, 0, length), held = scanLevels(buf, length, length);
      const peak = Math.max(full.peak, held.peak);
      const l = buf.getChannelData(0), r = buf.getChannelData(1);
      let power = 0;
      for (let i = 0; i < length; i++) power += (l[i] - l[i + length]) ** 2 + (r[i] - r[i + length]) ** 2;
      const difference = Math.sqrt(power / (2 * length));
      const ok = full.rms > .001 && held.rms > .001 && full.side > .001 && held.side > .001 &&
        peak < .8 && difference > .001;
      return { ok, plate: id, profile: chamberSchools[id][0], sr, samples: buf.length, peak, full, held, difference };
    }
    return { scan, tick, quiet, offline, verify };
  }

  return {
    renormScore: instrument('renorm', reeds), untwistScore: instrument('untwist', tape),
    coloursScore: instrument('colours', tiles), flexibleAtomScore: instrument('flexible_atom', harp),
    bsdRankScore: instrument('bsd_rank', silence),
    langtonAntScore: instrument('langton_ant', hem), shaAvScore: instrument('sha_av', returns),
    ellipticRhScore: instrument('elliptic_rh', reflection), tateDivisorsScore: instrument('tate_divisors', dulcimer),
  };
})();
