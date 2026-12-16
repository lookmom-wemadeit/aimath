// Suite score compiler. Concatenated inside the shell IIFE after src/composer.js; `P.composer` is the
// engine. compileSuite(plates) takes the chronological plate list (66 entries) and returns id -> profile.
// Legacy plates keep their fixed P.composer.SEEDS descriptors untouched (including sweep/tubeDriven);
// new plates compile from pl.composerSeed with a rolling contrast: the synth school and key never repeat
// those of the nearest neighbours on either side, wrapping from the last plate back to the first.

function compileSuite(plates) {
  // Keep the circular contrast of the ordinary studies independent of this score.
  const caustic = plates.find(pl => pl.id === 'dynamic_dictionaries');
  if (caustic) plates = plates.filter(pl => pl !== caustic);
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
  if (caustic) {
    // Retain the bank's tuning and wave tables for initialization and the scope. The
    // actual music is the stereo scan below, with no sequencer or drone mixed in.
    const pr = C.compileProfile({ ...caustic.composerSeed, id: caustic.id, key: 'A', mode: 'dorian', tempo: 2.4, synth: 'rings' });
    pr.name = pr.school = 'Granular diffraction';
    pr.synth = 'caustic';
    out[caustic.id] = pr;
  }
  return out;
}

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

  // Use integer sample boundaries, including when a segment begins partway through a pair.
  function offline(ctx, destination, seg, at) {
    const rate = ctx.sampleRate, length = Math.round(SCAN * rate);
    const start = Math.round((seg.startFilmSec ?? 0) * rate), frames = Math.round(seg.durSec * rate);
    const flow = makeCausticFlow(seg.slopes ? pair => {
      const slope = seg.slopes[pair];
      if (!Number.isInteger(slope) || slope < 0 || slope >= P) throw new RangeError('Expected a slope from 0 to 126 for each pair');
      return slope;
    } : undefined);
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
      // Sample within the scan, away from floating-point ties on the table boundary.
      const state = flow.sample((Math.floor(frame / length) + .5) * SCAN);
      const source = ctx.createBufferSource();
      source.buffer = scan(ctx, state);
      source.connect(input);
      source.start(at + pos / rate, offset / rate, count / rate);
      pos += count;
    }
  }

  async function verify(sr = 48000) {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC) return { ok: false, error: 'OfflineAudioContext unavailable' };
    const length = Math.round(SCAN * sr);
    const ctx = new OAC(2, 2 * length, sr);
    offline(ctx, ctx.destination, { durSec: 2 * SCAN, slopes: [8] }, 0);
    const buf = await ctx.startRendering();
    const l = buf.getChannelData(0), r = buf.getChannelData(1);
    function levels(start) {
      let power = 0, side = 0, peak = 0;
      for (let i = start; i < start + length; i++) {
        power += (l[i] * l[i] + r[i] * r[i]) * .5;
        side += (l[i] - r[i]) ** 2 * .25;
        peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i]));
      }
      return { rms: Math.sqrt(power / length), side: Math.sqrt(side / length), peak };
    }
    const known = levels(0), scattered = levels(length), peak = Math.max(known.peak, scattered.peak);
    const ok = known.rms > .001 && scattered.rms > .001 && peak < .8 && scattered.side > known.side;
    return { ok, plate: 'dynamic_dictionaries', profile: 'Granular diffraction', sr, samples: buf.length, peak, known, scattered };
  }

  return { scan, tick, quiet, offline, verify };
})();
