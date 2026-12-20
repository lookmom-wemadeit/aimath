function createUniverseOrchestra(ctx, output, studies, composer) {
  'use strict';

  // One four-second bar per study. Follow connected strands before crossing
  // to the earliest unvisited study; rotate the entrance on subsequent tours.
  const count = studies.length;
  const route = new Uint32Array(count);
  {
    const seen = new Uint8Array(count);
    let i = 0, first = 0;
    for (let k = 0; k < count; k++) {
      route[k] = i;
      seen[i] = 1;
      while (first < count && seen[first]) first++;
      const links = studies[i].links;
      i = first;
      for (let j = 0; j < links.length; j++) {
        if (!seen[links[j]]) { i = links[j]; break; }
      }
    }
  }
  const studyAt = (bar, offset = 0) => route[(bar + offset + 17 * Math.floor(bar / count)) % count];

  // Keep the suite's actual rhythms, rests, contours and accents, but let
  // the entire ensemble share one just-intonation D Dorian instrument.
  const scale = composer.MODE_SCALES.dorian.deg;
  const motifs = studies.map(s => composer.generateMotifs(
    composer.SEEDS[s.id] || { id: s.id, domain: s.group, ints: s.ints },
    scale.length
  ));
  const pitch = new Float64Array(28);
  for (let k = 0; k < pitch.length; k++) {
    pitch[k] = composer.keyNote(composer.ROOT.D,
      scale[k % 7] + 12 * (Math.floor(k / 7) - 1));
  }

  // Bass degree relative to D3, three ascending chord tones, then a colour.
  const d = [-7, 0, 2, 4, 1];  // Dm(add9)
  const f = [-5, 2, 4, 6, 1];  // Fmaj7
  const c = [-1, 1, 3, 6, 0];  // Cadd9
  const a = [-3, 1, 4, 6, 3];  // Am7
  const s = [-3, 0, 1, 4, 3];  // A7sus4
  const g = [-4, 0, 3, 5, 1];  // G6
  const e = [-6, 1, 3, 5, 0];  // Em7
  const b = [-2, 0, 2, 4, 5];  // Dm/B
  const u = [-3, 0, 2, 4, 1];  // Dm/A
  const v = [-5, 0, 2, 4, 1];  // Dm/F

  // A falling fourth, a caught breath, then a leap back over the opening
  // note. The second pair answers a step lower. [sixteenth, degree, length]
  const flight = [
    [0, 11, 3, 3, 8, 2, 5, 9, 4, 10, 14, 3, 13, 13, 3],
    [0, 11, 5, 5, 9, 2, 7, 10, 1, 8, 11, 6],
    [0, 10, 3, 3, 7, 2, 5, 8, 4, 10, 13, 3, 13, 12, 3],
    [0, 10, 5, 5, 11, 2, 7, 12, 1, 8, 14, 7],
  ];

  // Each row has its own dynamic arc. The catalogue and the symphonic
  // form turn independently, so an extra study never truncates the coda.
  const lines = [
    { h: [d, f, c, g, v, e, s, d], phrase: 'AAaAAaAC', levels: [82,76,84,88,72,78,84,63] }, // flight
    { h: [v, c, g, a, f, e, g, s], phrase: 'AaAaBBaC', levels: [65,71,74,62,72,76,79,53] }, // dance
    { h: [d, v, f, c, a, e, s, d], phrase: 'AAaaAaCC', levels: [46,41,48,54,57,60,64,49] }, // cello
    { h: [f, c, e, a, d, g, f, s], phrase: 'AaAaBBaC', levels: [61,64,69,65,70,74,77,66] }, // canon
    { h: [v, e, g, a, b, f, e, s], phrase: 'AAaBaBBB', levels: [63,69,74,70,77,82,88,93] }, // ascent
    { h: [d, f, c, g, b, g, s, d], phrase: 'BBaBBBaC', levels: [97,92,96,99,94,98,100,84] }, // tutti
    { h: [u, f, e, a, g, v, s, s], phrase: 'CaAaCaCC', levels: [38,34,40,44,49,56,61,52] }, // air
    { h: [d, f, c, g, v, g, s, d], phrase: 'AAaABBaC', levels: [74,80,85,91,88,95,99,87] }, // return
    { h: [f, c, g, u, v, s, d, d], phrase: 'AaAaCCCC', levels: [70,65,66,56,52,50,45,40] }, // home
  ];
  const cycle = lines.length * 8;
  const harmony = bar => lines[Math.floor((bar % cycle) / 8)].h[bar % 8];

  function nearest(chord, degree, tones = 3) {
    let best = 0, distance = Infinity;
    for (let j = 1; j <= tones; j++) {
      const candidate = chord[j] + 7 * Math.round((degree - chord[j]) / 7);
      const delta = Math.abs(candidate - degree);
      if (delta < distance) { best = candidate; distance = delta; }
    }
    return best;
  }

  const capacity = 256;
  const pulses = {
    write: 0, capacity, active: 0,
    time: new Float64Array(capacity),
    index: new Uint32Array(capacity),
    strength: new Float32Array(capacity),
    duration: new Float32Array(capacity),
  };

  // A close stereo room with two short, dark recirculating reflections.
  const mix = ctx.createGain();
  const tape = ctx.createBiquadFilter();
  tape.type = 'lowpass';
  tape.frequency.value = 4650;
  tape.Q.value = .48;
  tape.connect(mix);
  // A shared tape knee leaves the soloists nearly linear. Even a rake
  // across the orchestral downbeat cannot drive the output beyond .72.
  const head = ctx.createWaveShaper();
  const curve = new Float32Array(1025);
  for (let k = 0; k < curve.length; k++) {
    const x = (k - 512) / 512;
    curve[k] = x / Math.sqrt(1 + x * x);
  }
  head.curve = curve;
  mix.connect(head).connect(output);

  function reflection(seconds, pan, amount) {
    const delay = ctx.createDelay(.15);
    const damp = ctx.createBiquadFilter();
    const feedback = ctx.createGain();
    const wet = ctx.createGain();
    const position = ctx.createStereoPanner();
    delay.delayTime.value = seconds;
    damp.type = 'lowpass';
    damp.frequency.value = 1850;
    damp.Q.value = .5;
    feedback.gain.value = .43;
    wet.gain.value = amount;
    position.pan.value = pan;
    tape.connect(delay).connect(damp);
    damp.connect(feedback).connect(delay);
    damp.connect(wet).connect(position).connect(mix);
    return feedback;
  }
  const leftRoom = reflection(.053, -.73, .125);
  const rightRoom = reflection(.079, .71, .105);

  // Shared slow transport drift keeps the interval ratios intact.
  const drift = ctx.createOscillator();
  const depth = ctx.createGain();
  drift.frequency.value = .227;
  depth.gain.value = 1.8;
  drift.connect(depth);
  drift.start();

  function instrument(partials, pan, level, attack, cutoff, vibrato = 0) {
    const wave = ctx.createPeriodicWave(
      new Float32Array(partials.length), Float32Array.from(partials)
    );
    const seat = ctx.createStereoPanner();
    seat.pan.value = pan;
    seat.connect(tape);
    let bow = null;
    if (vibrato) {
      bow = new Float32Array(241);
      for (let k = 0; k < bow.length; k++) {
        const t = k / 60;
        const bloom = Math.max(0, Math.min(1, (t - .16) / .36));
        const scoop = Math.max(0, 1 - t / attack);
        bow[k] = vibrato * (bloom * Math.sin(2 * Math.PI * (4.7 + pan * .6) * t) - 1.65 * scoop * scoop);
      }
    }
    return { wave, seat, level, attack, cutoff, bow };
  }

  // One band-limited rotor per player. Distinct bow points, reed odd
  // harmonics, a round horn that opens under pressure, and a skin mode.
  const violin = instrument([0, 1, .81, .48, .66, .32, .39, .19, .13, .16, .08], -.51, .102, .066, 3850, 8.4);
  const viola = instrument([0, 1, .64, .51, .19, .29, .18, .12, .08], .36, .083, .091, 2400, 6.1);
  const cello = instrument([0, 1, .82, .63, .49, .28, .32, .12, .15, .07], .12, .129, .108, 1650, 5.5);
  const reed = instrument([0, 1, .06, .49, .036, .17, .028, .064], -.2, .087, .044, 2540, 3.1);
  const flute = instrument([0, 1, .19, .08, .026, .014], .51, .075, .054, 3120, 6.6);
  const horn = instrument([0, .84, 1, .76, .51, .33, .21, .11, .06], -.31, .112, .14, 1750, 1.6);
  const piano = instrument([0, 1, .38, .16, .09, .045, .02, .012], -.28, .117, .006, 3400);
  const harp = instrument([0, 1, .5, .28, .17, .08, .018, .06], .46, .093, .003, 4400);
  const drum = instrument([0, 1, .51, .34, .15, .12, .06], -.06, .142, .004, 820);
  const desks = {
    algebra: piano, geometry: harp, number_theory: reed,
    physics: horn, analysis: flute, combinatorics: piano,
    complexity: harp, topology: viola, logic: violin,
  };
  // The baton changes hands in phrases, independently of the individual
  // studies. On alternate returns the two soloists exchange their lines.
  const principals = [
    [violin, reed], [flute, piano], [cello, viola], [reed, flute], [viola, violin],
    [violin, horn], [flute, reed], [horn, violin], [viola, piano],
  ];

  const live = new Set();
  let stopped = false;

  function ended() {
    depth.disconnect(this.detune);
    this.disconnect();
    live.delete(this);
  }

  // Only sounding notes own audio sources. The bowed desks bloom into
  // vibrato; struck strings lose their upper partials before the fundamental.
  function note(player, degree, at, duration, strength, index) {
    const source = ctx.createOscillator();
    const colour = ctx.createBiquadFilter();
    const amp = ctx.createGain();
    const peak = player.level * strength;
    const attack = Math.min(player.attack, duration * .32);
    const end = at + duration;
    source.setPeriodicWave(player.wave);
    source.frequency.value = pitch[degree + 7];
    depth.connect(source.detune);
    colour.type = 'lowpass';
    colour.Q.value = .52;
    const cutoff = player.cutoff * (.72 + .4 * strength);
    const gain = amp.gain;
    gain.setValueAtTime(0, at);
    gain.linearRampToValueAtTime(peak, at + attack);

    if (player.bow) {
      source.detune.setValueCurveAtTime(player.bow, at, 4);
      const crest = at + duration * (player === horn ? .58 : .41);
      const opening = player === horn ? .31 : .61;
      colour.frequency.setValueAtTime(cutoff * opening, at);
      colour.frequency.linearRampToValueAtTime(cutoff, crest);
      colour.frequency.linearRampToValueAtTime(cutoff * .49, end);
      gain.linearRampToValueAtTime(peak * (player === horn ? 1.23 : 1.07), crest);
      gain.linearRampToValueAtTime(peak * .78, at + duration * .72);
      gain.linearRampToValueAtTime(0, end);
    } else {
      if (player === drum) {
        source.detune.setValueAtTime(520, at);
        source.detune.setTargetAtTime(0, at + attack, .031);
      }
      colour.frequency.setValueAtTime(cutoff, at);
      colour.frequency.setTargetAtTime(Math.max(220, cutoff * .32), at + attack, .085);
      gain.exponentialRampToValueAtTime(peak * .006, end - .012);
      gain.linearRampToValueAtTime(0, end);
    }

    source.connect(colour).connect(amp).connect(player.seat);
    source.onended = ended;
    live.add(source);
    source.start(at);
    source.stop(end);

    const slot = pulses.write++ % capacity;
    pulses.time[slot] = at;
    pulses.index[slot] = index;
    pulses.strength[slot] = Math.min(1, strength);
    pulses.duration[slot] = duration;
  }

  const origin = ctx.currentTime + .012;
  const barAt = time => Math.max(0, Math.floor((time - origin) / 4));
  let step = 0, focused = -1;

  // Miniatures of the actual suite phrases. Preserve their unsnapped
  // intervals and rests; compress four seconds into one. Each desk lends
  // its own spectrum and stereo seat to a lightly articulated attack.
  const signatures = motifs.map((family, i) => {
    const study = studies[i];
    const desk = desks[study.group];
    const ints = (composer.SEEDS[study.id] || study).ints;
    let mark = 0;
    for (let k = 0; k < ints.length; k++) {
      mark = (Math.imul(mark, 31) + (ints[k] | 0)) >>> 0;
    }
    const notes = family[mark % family.length].notes;
    for (let k = 0; k < notes.length; k++) {
      const e = notes[k];
      mark = (Math.imul(mark, 33) + 8 * e.len + (e.rest ? 0 : e.d + 1)) >>> 0;
    }

    const bright = desk === piano || desk === harp;
    const high = (mark & 3) < (bright ? 3 : 1);
    const edge = ((mark >>> 2) & 15) / 15;
    return {
      notes,
      octave: high ? 7 : 0,
      voice: {
        wave: desk.wave,
        seat: desk.seat,
        level: .111,
        attack: (bright ? .003 : .008) + .005 * (1 - edge),
        cutoff: desk.cutoff * (.76 + .48 * edge),
        bow: null,
      },
    };
  });

  const miniatureStep = 1 / 16;
  let freeAt = 0, pendingFocus = false;
  let statementAt = 0, answerAt = 0;
  let part = 3, cursor = 0, attacks = 0;

  function touchDegree(i, second, chord) {
    const notes = motifs[i][0].notes;
    let k = 0;
    if (second) {
      k++;
      while (k < notes.length && notes[k].rest) k++;
      if (k === notes.length) k = 0;
    }
    return nearest(chord, notes[k].d + 7, 4);
  }

  // Write one bar into reusable sixteenth-note trays. Only the scheduler
  // instantiates voices, so a tutti does not build four seconds of nodes at once.
  const trays = Array.from({ length: 16 }, () => []);
  let written = -1, dynamic = 0;
  function put(step, player, degree, length, velocity, owner, late = 0) {
    const tray = trays[step];
    const n = tray.used++;
    const event = tray[n] || (tray[n] = {});
    event.player = player;
    event.degree = degree;
    event.length = length;
    event.strength = dynamic * velocity;
    event.owner = owner;
    event.late = late;
  }

  // The long notes carry the harmony. Keep the study's original weak
  // passing notes, rests and accents; let a bow run into the next attack.
  function sing(notes, player, owner, chord, register, delay, level) {
    for (const e of notes) {
      const at = delay + e.s;
      if (at >= 16) break;
      if (e.rest) continue;
      const target = register + e.d;
      const degree = e.strong || e.last ? nearest(chord, target) : target;
      const span = Math.min(e.len, 16 - at) * .25;
      const length = player.bow ? span + (e.last ? .19 : .085) : span + .84;
      put(at, player, degree, length, level * e.v, owner, e.strong ? .009 : .026);
    }
  }

  function writeBar(bar) {
    for (const tray of trays) tray.used = 0;
    written = bar;
    const pos = bar % cycle, section = Math.floor(pos / 8), col = pos % 8;
    const line = lines[section], chord = line.h[col], next = harmony(bar + 1);
    const pass = Math.floor(bar / cycle), half = col >> 2;
    const lead = principals[section][(half + pass) % 2];
    const i = studyAt(bar);
    const phrase = 'AaBC'.indexOf(line.phrase[col]);
    const melody = motifs[i][phrase < 2 ? (phrase + pass) % 2 : phrase].notes;
    const low = lead === cello || lead === viola || lead === horn;
    const quote = (section === 0 || section === 5 || section === 7) && !half;
    const full = section === 5 || (section === 7 && col >= 3);
    const climbing = section === 4;
    const spare = section === 2 || section === 6;
    const ending = section === 8;
    const cadence = col === 7;
    dynamic = line.levels[col] / 100;

    // The next desks along the strand stay seated for a four-bar sentence.
    // Each owns its notes and its own light, even under a manual audition.
    const seat = 4 - col % 4;
    const bass = studyAt(bar, seat), middle = studyAt(bar, seat + 1);
    const wind = studyAt(bar, seat + 2), brass = studyAt(bar, seat + 3);
    const keys = studyAt(bar, seat + 4), strings = studyAt(bar, seat + 5);
    const skin = studyAt(bar, seat + 6), high = studyAt(bar, seat + 7);
    const bottom = chord[0], third = chord[2];

    if (quote) {
      const tune = flight[col];
      for (let k = 0; k < tune.length; k += 3) {
        const at = tune[k], degree = tune[k + 1], length = tune[k + 2] * .25;
        const accent = k === 0 ? 1 : at === 10 ? 1.06 : .84;
        put(at, lead, degree - (low ? 7 : 0), length + .105, accent, i);
        if (full || (section === 7 && col >= 1)) {
          put(at, low ? violin : horn, degree - (low ? 0 : 7), length + .07,
            .64 * accent, low ? high : brass, .021);
        }
      }
      // The conductor's seed answers the written call inside its long notes.
      sing(melody, lead === reed ? viola : reed, i, chord, 0, 8, .66);
    } else {
      sing(melody, lead, i, chord, low ? 0 : 7, 0, 1);
    }

    // A real break in the ensemble: two unaccompanied bars, then a piano
    // answering in the holes of the solo. No pedal underneath the silence.
    if (spare && col < 2) return;
    if (spare && col < 4) {
      for (const e of melody) {
        if (e.rest && e.len >= 2) put(e.s, piano, low ? chord[3] + 7 : third, 1.62, .69, keys, .035);
      }
      return;
    }
    if (ending && col === 7) {
      put(0, cello, -7, 4.18, .87, bass);
      put(9, harp, 4, 1.87, .65, strings);
      put(14, harp, 8, 1.13, .51, strings);
      return;
    }

    // The bass starts bowed; the dance breaks it into offbeat pizzicati.
    // The last beat walks towards the next root rather than resetting a pedal.
    const dance = section === 1;
    if (dance) {
      put(0, piano, bottom, 1.56, .97, keys);
      put(6, harp, nearest(chord, 1), .95, .76, strings);
      put(12, piano, bottom + 7, 1.12, .66, keys);
    } else if (lead !== cello) {
      put(0, cello, bottom, cadence ? 3.71 : full || climbing ? 2.04 : 2.82, .88, bass);
      if (!cadence && (full || climbing || col % 2 === 0)) {
        const approach = next[0] - Math.sign(next[0] - bottom);
        put(full || climbing ? 8 : 11, cello, full || climbing ? bottom + 7 : approach,
          full || climbing ? 1.09 : 1.18, .62, bass, .023);
        if (full || climbing) put(13, cello, approach, .76, .74, bass);
      }
    }
    if (spare || (ending && col >= 4)) {
      put(6, lead === piano ? reed : piano, chord[3], 1.88, .62, keys, .021);
      if (col === 6) put(10, horn, third, 1.52, .55, brass);
      return;
    }

    // A study in the other row takes the subject a sixth of a bar late
    // in the dance, then copies it at a lower fifth in the wind canon.
    if (section === 3) {
      sing(melody, lead === flute ? reed : flute, wind, chord, 3, 6, .77);
    } else if (dance) {
      sing(motifs[wind][1].notes, lead === flute ? reed : flute, wind, chord, 4, 3, .68);
    } else if (full || climbing || (section === 0 && half)) {
      const answer = motifs[wind][col % 2 ? 3 : 1].notes;
      sing(answer, flute, wind, chord, 9, full ? 2 : 6, full ? .78 : .61);
    }

    // Inner strings lean on a suspension. The bow-change and the harp's
    // upbeat take their placement from the seated studies, not a click loop.
    const inner = motifs[middle][3].notes;
    const resolve = inner[inner.length - 1].s;
    const tone = nearest(chord, 4 + inner[0].d % 3);
    if (lead !== viola && (col || section !== 0)) {
      put(0, viola, tone + 1, resolve * .25 + .06, .46, middle, .018);
      put(resolve, viola, tone, (16 - resolve) * .25 + .08, .61, middle);
    }
    if (quote || full || climbing || section === 3) {
      const root = bottom + 7;
      put(0, piano, root, 2.24, .78, keys, .008);
      put(0, piano, quote ? flight[col][1] : chord[3] + 7, 1.86, .68, keys, .024);
      if (full || climbing) {
        put(6, piano, third, 1.35, .57, keys, .014);
        put(10, piano, chord[3], 1.5, .65, keys, .023);
      }
    }
    if (lead !== horn && !(quote && (full || (section === 7 && col >= 1))) &&
        (full || climbing || section === 7 || (section === 0 && col % 2))) {
      put(full ? 0 : 4, horn, third, full ? 2.13 : 2.64, full ? .76 : .59, brass);
      if (full) put(8, horn, chord[1], 1.85, .69, brass);
    }
    if (full && !quote) {
      // Bring back the falling fourth in the opposite register, across
      // the bar's principal line, with the violin over the horns.
      const partner = lead === violin ? horn : violin;
      const owner = partner === horn ? brass : high;
      const top = nearest(chord, partner === horn ? 4 : 11);
      put(0, partner, top, .83, .84, owner);
      put(3, partner, top - 3, .54, .63, owner);
      put(5, partner, top - 2, 1.71, .79, owner);
    }
    if (!dance && !ending && (quote || full || climbing || col % 2)) {
      const ripple = motifs[strings][0].notes;
      const lift = ripple[ripple.length - 1].s;
      put(lift, harp, chord[1] + 7, 1.27, .62, strings);
      put(lift, harp, third + 7, 1.14, .56, strings, .056);
      if (full || col % 2 === 0) put(lift, harp, chord[3] + 7, 1.23, .56, strings, .112);
    }
    if (full || (climbing && col >= 4)) {
      put(0, drum, bottom, 1.67, full ? .82 : .53, skin);
      if (!cadence && col % 2) {
        put(12, drum, bottom, .84, .4, skin);
        put(15, drum, bottom, .55, .53, skin);
      }
    }
  }

  function scoreStep(grid, at) {
    const bar = Math.floor(grid / 16);
    if (written !== bar) writeBar(bar);
    const tray = trays[grid % 16];
    for (let k = 0; k < tray.used; k++) {
      const e = tray[k];
      note(e.player, e.degree, at + e.late, e.length, e.strength, e.owner);
    }
  }

  function advanceFocus(now) {
    if (focused < 0) return;

    // Strike immediately when possible. During a fast rake retain only
    // the latest target, never a queue of missed studies.
    if (pendingFocus) {
      if (now + .004 < freeAt) return;
      pendingFocus = false;
      statementAt = now + .004;
      freeAt = statementAt + .045;
      part = cursor = attacks = 0;

      // The answer enters on the ensemble's next half-beat after a breath.
      answerAt = origin +
        Math.ceil((statementAt + 16 * miniatureStep + .18 - origin) * 2) / 2;
    }

    // The visitor speaks first. The previous and next chronological
    // studies in this field each answer with their own opening interval.
    // Only schedule the immediate future so leaving cancels the conversation.
    const links = studies[focused].links;
    while (part <= links.length) {
      const i = part === 0 ? focused : links[part - 1];
      const sig = signatures[i];
      const notes = sig.notes;
      const start = part === 0 ? statementAt :
        answerAt + (part - 1);

      while (cursor < notes.length && (part === 0 || attacks < 2)) {
        const e = notes[cursor];
        const at = start + e.s * miniatureStep;
        if (at > now + .025) return;
        cursor++;
        if (e.rest) continue;

        const opening = attacks++ === 0;
        if (at < now - .04) continue;

        const length = e.len * miniatureStep;
        const duration = Math.min(.44, .115 + length * 1.25);
        const level = part === 0
          ? (opening ? .86 : .64) * e.v
          : (opening ? .43 : .35) * e.v;
        note(sig.voice, sig.octave + e.d, Math.max(now + .004, at),
          duration, level, i);
      }
      part++;
      cursor = attacks = 0;
    }
    part = 3;
  }

  function focus(i) {
    if (stopped || i === focused) return;
    focused = i;
    part = 3;
    pendingFocus = i >= 0;
    if (pendingFocus) advanceFocus(ctx.currentTime);
  }

  let nextRoll = 0, nextSlur = 0;
  function pluck(turn) {
    if (stopped || ctx.currentTime < nextRoll) return;
    nextRoll = ctx.currentTime + .15;
    const at = ctx.currentTime + .005;
    const bar = barAt(at);
    const chord = harmony(bar);
    const i = focused >= 0 ? focused : studyAt(bar);
    const inversion = ((turn | 0) % 3 + 3) % 3;
    for (let k = 0; k < 3; k++) {
      const j = inversion + k;
      const degree = chord[1 + j % 3] + (j >= 3 ? 14 : 7);
      note(harp, degree, at + k * .075, 1.12 - k * .09, .84 - k * .09, i);
    }
  }

  function slur(from, to) {
    if (stopped || from === to || ctx.currentTime < nextSlur) return;
    nextSlur = ctx.currentTime + .08;
    const at = ctx.currentTime + .004;
    const chord = harmony(barAt(at));
    const first = touchDegree(from, false, chord);
    let second = touchDegree(to, true, chord);
    if (second === first) second = nearest(chord, first + (to > from ? 2 : -2));
    note(harp, first, at, .32, .56, from);
    note(piano, second, at + .082, .54, .65, to);
  }

  function tick() {
    if (stopped) return pulses;
    const now = ctx.currentTime;
    pulses.active = studyAt(barAt(now - (ctx.outputLatency || 0)));

    if (pendingFocus || part < 3) advanceFocus(now);

    // Advance past a clock discontinuity without replaying missed entrances.
    step = Math.max(step, Math.ceil((now - origin - .045) * 4));
    const horizon = now + .16;
    while (origin + step * .25 <= horizon) {
      scoreStep(step, Math.max(now + .004, origin + step * .25));
      step++;
    }
    return pulses;
  }

  function stop() {
    if (stopped) return;
    stopped = true;
    const now = ctx.currentTime;
    mix.disconnect();
    head.disconnect();
    leftRoom.disconnect();
    rightRoom.disconnect();
    drift.stop(now);
    drift.disconnect();
    depth.disconnect();
    for (const source of live) {
      source.onended = null;
      source.stop(now);
      source.disconnect();
    }
    live.clear();
    tape.disconnect();
  }

  return { tick, focus, pluck, slur, stop };
}
