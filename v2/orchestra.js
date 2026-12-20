function createUniverseOrchestra(ctx, output, studies, composer) {
  'use strict';

  // One four-second bar per study. Follow connected strands before crossing
  // to the earliest unvisited study; rotate the entrance on subsequent tours.
  const count = studies.length;
  const route = new Uint16Array(count);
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
  const studyAt = bar => route[(bar + 17 * Math.floor(bar / count)) % count];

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

  // Nine eight-bar lines. Lowercase a is the composer's answering A2.
  // The raised sixth first appears when the room opens in the fourth line.
  const lines = [
    { h: [d, d, f, f, c, a, s, d], phrase: 'AAaAAaCC', level: .64 },
    { h: [d, v, c, a, f, c, s, s], phrase: 'AAaAAaAC', level: .73 },
    { h: [f, c, a, u, f, c, s, d], phrase: 'AaAaBBaC', level: .78 },
    { h: [d, g, f, c, e, g, a, s], phrase: 'AAaABBaC', level: .84 },
    { h: [v, e, g, a, b, f, e, s], phrase: 'AaBBaBBC', level: .89 },
    { h: [d, g, c, f, b, g, s, d], phrase: 'ABBBaBBC', level: .98 },
    { h: [u, f, e, a, g, v, s, s], phrase: 'aAaACaCC', level: .72 },
    { h: [d, v, f, c, g, a, s, d], phrase: 'AAaABaAC', level: .81 },
    { h: [f, c, g, u, v, s, d, d], phrase: 'AaAaCCCC', level: .61 },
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

  // The inside desk carries common tones across the changes, repositioning
  // only at paragraph boundaries rather than reattacking block chords.
  const inside = new Int8Array(cycle);
  for (let k = 0; k < cycle; k++) {
    const target = k % 8 ? inside[k - 1] : k >= 24 && k < 48 ? 7 : 4;
    inside[k] = nearest(harmony(k), target);
  }

  const capacity = 128;
  const pulses = {
    write: 0, capacity, active: 0,
    time: new Float64Array(capacity),
    index: new Uint16Array(capacity),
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
  mix.connect(output);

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
        bow[k] = bloom * vibrato * Math.sin(2 * Math.PI * (4.7 + pan * .6) * t);
      }
    }
    return { wave, seat, level, attack, cutoff, bow };
  }

  const piano = instrument([0, 1, .38, .16, .09, .045, .02, .012], -.24, .092, .006, 3400);
  const cello = instrument([0, 1, .67, .45, .29, .18, .13, .09, .06, .035], -.11, .087, .16, 1150, 5.5);
  const viola = instrument([0, 1, .54, .39, .22, .15, .10, .05, .035], .26, .061, .105, 1850, 6.5);
  const reed = instrument([0, 1, .055, .37, .035, .15, .022, .055], .12, .067, .065, 2200, 3);
  const harp = instrument([0, 1, .48, .25, .12, .065, .04, .02], .38, .073, .003, 4100);

  const desks = {
    algebra: piano, geometry: harp, number_theory: reed,
    physics: viola, analysis: reed, combinatorics: piano,
    complexity: harp, topology: viola, logic: piano,
  };

  const live = new Set();
  let stopped = false;

  function ended() {
    depth.disconnect(this.detune);
    this.disconnect();
    live.delete(this);
  }

  // Only sounding notes own audio sources. The bowed desks bloom into
  // vibrato; struck strings lose their upper partials before the fundamental.
  function note(player, degree, at, duration, strength, index = -1) {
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
      colour.frequency.setValueAtTime(cutoff * .65, at);
      colour.frequency.linearRampToValueAtTime(cutoff, at + attack);
      gain.linearRampToValueAtTime(peak * .78, at + duration * .65);
      gain.linearRampToValueAtTime(0, end);
    } else {
      colour.frequency.setValueAtTime(cutoff, at);
      colour.frequency.setTargetAtTime(Math.max(650, cutoff * .32), at + attack, .085);
      gain.exponentialRampToValueAtTime(peak * .006, end - .012);
      gain.linearRampToValueAtTime(0, end);
    }

    source.connect(colour).connect(amp).connect(player.seat);
    source.onended = ended;
    live.add(source);
    source.start(at);
    source.stop(end);

    if (index >= 0) {
      const slot = pulses.write % capacity;
      pulses.time[slot] = at;
      pulses.index[slot] = index;
      pulses.strength[slot] = Math.min(1, strength);
      pulses.duration[slot] = duration;
      pulses.write++;
    }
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
        level: Math.min(desk.level, harp.level),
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

  function scoreStep(grid, at) {
    const bar = Math.floor(grid / 16), beat = grid % 16;
    const position = bar % cycle;
    const section = Math.floor(position / 8), col = position % 8;
    const line = lines[section], chord = line.h[col];
    const i = studyAt(bar), tour = Math.floor(bar / count);
    const crest = section >= 3 && section <= 5;
    const refrain = col === 0 && (section === 0 || section === 3 ||
      section === 5 || section === 7);
    const last = position === cycle - 1;
    const level = line.level * (col === 7 ? .82 : col === 6 ? 1.02 : 1);
    const lead = desks[studies[i].group];
    const player = tour % 2 && lead === piano ? reed :
      tour % 2 && lead === reed ? piano : lead;

    // Cello breathes through repeated roots. The inner part enters later,
    // leaving the first statement exposed and the final cadence nearly bare.
    if (beat === 0) {
      const change = !position || chord[0] !== harmony(position - 1)[0];
      if (change || col % 2 === 0 || last) {
        note(cello, chord[0], at, last ? 3.9 : crest ? 3.55 : 3.12,
          level * (change ? .92 : .74));
      }
    }
    if (beat === 2 && section !== 0 && !last && !refrain &&
        (crest || col % 2 === 0)) {
      const desk = player === viola ? reed : viola;
      note(desk, inside[position], at, crest ? 2.85 : 2.15, level * .57);
    }
    if (beat === 10 && crest && col !== 7) {
      note(piano, nearest(chord, inside[position] + 3, 4), at + .018,
        1.45, level * .48);
    }
    if (beat === 12 && section === 4 && col % 2 === 0) {
      const previous = studyAt(bar - 1);
      note(harp, touchDegree(previous, true, chord), at, .92, .42, previous);
    }

    // A4 falls to E4; the viola resolves the suspended second to F4.
    // On each return the study takes up the latter half of the sentence.
    if (refrain) {
      if (beat === 0) note(piano, 11, at + .016, 1.75, level, i);
      if (beat === 3) note(piano, 8, at + .03, 1.4, level * .76, i);
      if (beat === 6) note(viola, 9, at, 1.85, level * .83, i);
    }

    let phrase = 'AaBC'.indexOf(line.phrase[col]);
    if (tour % 2 && phrase < 2) phrase = 1 - phrase;
    const notes = motifs[i][phrase].notes;
    const onset = beat - (refrain ? 8 : 0);
    if (onset < 0) return;

    for (let k = 0; k < notes.length; k++) {
      const evt = notes[k];
      if (evt.s !== onset) continue;
      if (evt.rest) return;

      const anchor = evt.strong || evt.last || onset === 0;
      if (!anchor && (!crest || col === 7 || focused >= 0)) return;
      if (last && beat >= 12) return;

      const low = !refrain && (player === viola ||
        (player === reed && !crest) || section === 6);
      let degree = evt.d + (low ? 0 : 7);
      if (evt.strong || evt.last) degree = nearest(chord, degree);
      else if (section < 3 && degree % 7 === 5) degree--;
      if (last && evt.last) degree = 7;

      const start = at + (beat % 2 ? .024 : .009);
      const length = evt.len * .25;
      const duration = player.bow
        ? Math.min(length * .96 + .13, (16 - beat) * .25 + .16)
        : Math.min(1.85, length * 1.3 + .52);
      const velocity = level * evt.v * (focused >= 0 ? .68 : 1);
      note(player, degree, start, duration, velocity, i);
      return;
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

  function pluck(turn) {
    if (stopped) return;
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
    if (stopped || from === to) return;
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
    pulses.active = studyAt(barAt(now));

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
