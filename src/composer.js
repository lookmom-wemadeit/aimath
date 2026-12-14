// Parametric generative composition engine. Concatenated inside the shell IIFE (where `P` is the page
// namespace) and also loadable standalone under Bun/Node (module.exports). It owns no globals: everything
// lives inside the closure below and is published as `P.composer`.
//
// A discovery is a compact descriptor
//   { id, domain, key, mode, synth, ints, tempo, space, tubeDriven, sweep, fx, name }
// and compileProfile(desc) turns it into a complete profile: a pure just-intonation key lattice, a 16-bar
// voice-led A-A'-B-A progression, a theorem-seeded Euclidean motif family, the synth-school parameters
// expected by makeBank/stepArp/renderLiveSuiteOffline, gain staging, and a gentle reading-room variant.
(function (host) {
  'use strict';

  // ---------------------------------------------------------------- pure just-intonation lattice
  // Concert-pitch roots (A4 = 440 Hz) in the 80..165 Hz bass register; every pitch is root * 2^o * J12[i].
  const ROOT = {
    A: 110, As: 116.5409, B: 123.4708, C: 130.8128, Cs: 138.5913, D: 146.8324, Ds: 155.5635, E: 164.8138,
    F: 174.6141, Fs: 92.4986, G: 97.9989, Gs: 103.8262,
  };
  const KEY_LABEL = { A: 'A', As: 'A#', B: 'B', C: 'C', Cs: 'C#', D: 'D', Ds: 'D#', E: 'E', F: 'F', Fs: 'F#', G: 'G', Gs: 'G#' };
  // Circle-of-fifths order: neighbouring picks are harmonically related, far picks contrast.
  const KEY_CYCLE = ['C', 'G', 'D', 'A', 'E', 'B', 'Fs', 'Cs', 'Gs', 'Ds', 'As', 'F'];
  const J12 = [1, 16 / 15, 9 / 8, 6 / 5, 5 / 4, 4 / 3, 45 / 32, 3 / 2, 8 / 5, 5 / 3, 9 / 5, 15 / 8];
  const keyNote = (root, st) => { const o = Math.floor(st / 12); return root * 2 ** o * J12[st - 12 * o]; };
  const foldInto = (hz, lo) => { while (hz < lo) hz *= 2; while (hz >= 2 * lo) hz /= 2; return hz; };
  const isPureOf = (root, hz) => {
    if (!Number.isFinite(hz) || hz <= 0) return false;
    const r = foldInto(hz / root, 1);
    return J12.some(j => Math.abs(r / j - 1) < 1e-9);
  };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  // Seven-degree scale templates in J12 semitone indices, the chord shape stacked on a degree
  // (offsets in scale degrees), and the progression family each mode draws from.
  const MODE_SCALES = {
    major:      { label: 'Major',            deg: [0, 2, 4, 5, 7, 9, 11], shape: [0, 2, 4], fam: 'bright' },
    minor:      { label: 'Minor',            deg: [0, 2, 3, 5, 7, 8, 10], shape: [0, 2, 4], fam: 'dark' },
    dorian:     { label: 'Dorian',           deg: [0, 2, 3, 5, 7, 9, 10], shape: [0, 2, 4], fam: 'dark', sub: { 5: 3 } },
    lydian:     { label: 'Lydian',           deg: [0, 2, 4, 6, 7, 9, 11], shape: [0, 2, 4], fam: 'bright', sub: { 3: 1 } },
    aeolian:    { label: 'Aeolian',          deg: [0, 2, 3, 5, 7, 8, 10], shape: [0, 2, 4], fam: 'dark', flow: true },
    mixolydian: { label: 'Mixolydian',       deg: [0, 2, 4, 5, 7, 9, 10], shape: [0, 2, 4], fam: 'bright', sub: { 4: 6 } },
    major9:     { label: 'Major 9',          deg: [0, 2, 4, 5, 7, 9, 11], shape: [2, 6, 8], fam: 'bright' },
    minor9:     { label: 'Minor 9',          deg: [0, 2, 3, 5, 7, 8, 10], shape: [2, 6, 8], fam: 'dark' },
    cathedral:  { label: 'Minor Cathedral',  deg: [0, 2, 3, 5, 7, 8, 10], shape: [0, 4, 8], fam: 'dark' },
  };
  const degSemi = (deg, j) => deg[j % 7] + 12 * Math.floor(j / 7);

  // ---------------------------------------------------------------- deterministic randomness
  function hashStr(s) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pickOf = (rng, a) => a[Math.floor(rng() * a.length) % a.length];
  const seedOf = (desc, salt) => hashStr(`${desc.id}|${(desc.ints || []).join(',')}|${salt}`);

  // ---------------------------------------------------------------- 16-bar voice-led grammar
  // Degrees are 0-based scale degrees (0 = tonic). Each family offers alternatives per macro section.
  const GRAMMAR = {
    bright: {
      A:  [[0, 5, 3, 4], [0, 3, 0, 4], [0, 2, 3, 4]],
      A2: [[0, 5, 1, 4], [0, 3, 1, 4], [0, 2, 5, 4]],
      B:  [[3, 1, 5, 4], [5, 2, 3, 4], [1, 4, 5, 3]],
      A3: [[0, 3, 4, 0], [0, 1, 4, 0], [5, 3, 4, 0]],
    },
    dark: {
      A:  [[0, 5, 2, 6], [0, 3, 5, 4], [0, 2, 6, 3]],
      A2: [[0, 5, 3, 6], [0, 2, 3, 4], [0, 6, 5, 4]],
      B:  [[2, 6, 3, 5], [3, 5, 2, 6], [2, 5, 3, 6]],
      A3: [[0, 3, 6, 0], [5, 3, 6, 0], [0, 5, 6, 0]],
    },
  };
  const SECTIONS = ['A', "A'", 'B', 'A'];
  const ACTS = [1, 1, 2, 3];
  const VOICE_LO = 240, VOICE_HI = 520;

  // All distinct sorted voicings of the given pitch-class frequencies inside the 240..520 Hz band.
  function voicings(hzs) {
    const opts = hzs.map(h => {
      const b = foldInto(h, VOICE_LO), o = [];
      for (let f = b; f < VOICE_HI; f *= 2) o.push(f);
      return o;
    });
    const out = [];
    for (const a of opts[0]) for (const b of opts[1]) for (const c of opts[2]) {
      const v = [a, b, c].sort((x, y) => x - y);
      if (v[0] !== v[1] && v[1] !== v[2]) out.push(v);
    }
    return out;
  }
  const travel = (a, b) => (Math.abs(Math.log2(b[0] / a[0])) + Math.abs(Math.log2(b[1] / a[1])) + Math.abs(Math.log2(b[2] / a[2]))) * 12;
  const spread = v => Math.log2(v[2] / v[0]) * 12;
  function bestVoicing(cands, prev, next) {
    let best = null, bc = Infinity;
    for (const v of cands) {
      const c = prev ? travel(prev, v) + (next ? travel(v, next) : 0) : spread(v) + Math.abs(Math.log2((v[0] + v[1] + v[2]) / 3 / 340)) * 6;
      if (c < bc - 1e-9) { bc = c; best = v; }
    }
    return best;
  }

  function generateProgression(desc) {
    const mode = MODE_SCALES[desc.mode] || MODE_SCALES.major;
    const root = ROOT[desc.key];
    const rng = mulberry32(seedOf(desc, 'prog'));
    const g = GRAMMAR[mode.fam];
    const sub = mode.sub || {};
    let degs = [].concat(pickOf(rng, g.A), pickOf(rng, g.A2), pickOf(rng, g.B), pickOf(rng, g.A3));
    if (mode.flow) degs[1] = 5, degs[2] = 2, degs[3] = 6;
    degs = degs.map(d => (sub[d] !== undefined ? sub[d] : d));
    const semis = degs.map(k => ({
      bass: degSemi(mode.deg, k),
      chord: mode.shape.map(o => degSemi(mode.deg, k + o)),
    }));
    const raw = semis.map(s => s.chord.map(st => keyNote(root, st)));
    const bars = [];
    let prev = null;
    for (let i = 0; i < 16; i++) {
      // Final tonic bar also looks ahead to bar 0 so the loop closes smoothly.
      const next = i === 15 ? bars[0].chord : null;
      const v = bestVoicing(voicings(raw[i]), prev, next);
      bars.push({ bass: foldInto(keyNote(root, semis[i].bass), 80), chord: v, section: SECTIONS[i >> 2], act: ACTS[i >> 2], barIdx: i, deg: degs[i] });
      prev = v;
    }
    return { bars, semis };
  }
  // Mean per-voice semitone travel across all 16 transitions (including the wrap 15 -> 0).
  function voiceLeadingMean(bars) {
    let s = 0;
    for (let i = 0; i < bars.length; i++) s += travel(bars[i].chord, bars[(i + 1) % bars.length].chord) / 3;
    return s / bars.length;
  }

  // ---------------------------------------------------------------- Euclidean / Bjorklund motifs
  function bjorklund(k, n) {
    if (k <= 0) return new Array(n).fill(0);
    if (k >= n) return new Array(n).fill(1);
    let A = Array.from({ length: k }, () => [1]), B = Array.from({ length: n - k }, () => [0]);
    while (B.length > 1) {
      const m = Math.min(A.length, B.length), nA = [];
      for (let i = 0; i < m; i++) nA.push(A[i].concat(B[i]));
      const rem = A.length > B.length ? A.slice(m) : B.slice(m);
      A = nA; B = rem;
    }
    return [].concat(...A, ...B);
  }
  const GRID = 16, STEP_BEATS = 0.25;

  // Rhythm = Bjorklund onsets on a 16-step bar, rotated to start on an onset; weak onsets become rests
  // until the rest budget (28..45 % of the bar, time-weighted) is met; step 0 and beat onsets always sound.
  function rhythm(rng, k, lo, hi, rot) {
    const pat = bjorklund(k, GRID), ons = [];
    pat.forEach((p, i) => { if (p) ons.push(i); });
    const first = ons[rot % ons.length];
    const steps = ons.map(s => (s - first + GRID) % GRID).sort((a, b) => a - b);
    let ev = steps.map((s, i) => ({ s, len: (i + 1 < steps.length ? steps[i + 1] : GRID) - s, rest: false }));
    const order = ev.map((e, i) => i).filter(i => ev[i].s !== 0 && ev[i].s % 8 !== 0);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    order.sort((a, b) => ((ev[a].s % 4 === 0) - (ev[b].s % 4 === 0)));
    let rests = 0;
    for (const i of order) {
      if (rests >= lo) break;
      if (rests + ev[i].len > hi) continue;
      ev[i].rest = true; rests += ev[i].len;
    }
    const merged = [];
    for (const e of ev) {
      const l = merged[merged.length - 1];
      if (l && l.rest && e.rest) l.len += e.len; else merged.push(e);
    }
    return merged;
  }

  // Smooth contour over the sounding notes: stepwise motion on an arch from start to goal with at most
  // two expressive leaps; the goal degree is forced on the last note.
  function contour(rng, count, start, goal, bump, maxDeg) {
    const out = [];
    let d = start, leaps = 0, run = 0;
    const maxLeaps = 1 + (rng() < 0.55 ? 1 : 0);
    for (let i = 0; i < count; i++) {
      const u = count > 1 ? i / (count - 1) : 1;
      const target = Math.round(start + (goal - start) * u + bump * Math.sin(Math.PI * u));
      if (i === 0) d = start;
      else if (i === count - 1) d = goal;
      else {
        let diff = target - d;
        if (Math.abs(diff) >= 2 && leaps < maxLeaps && rng() < 0.6) { d += clamp(diff, -3, 3); leaps++; }
        else if (diff !== 0) d += Math.sign(diff);
        else if (run >= 1) d += (rng() < 0.5 ? -1 : 1);
      }
      d = clamp(d, 0, maxDeg);
      run = out.length && out[out.length - 1] === d ? run + 1 : 0;
      out.push(d);
    }
    return out;
  }

  // A (antecedent) opens on the 3rd/5th and rises to a half-close, A' (consequent) answers and lands home,
  // B lifts an octave-ish higher with denser pulse, C is a calm descent to the tonic.
  function generateMotifs(desc, maxDeg = 7) {
    const ints = desc.ints && desc.ints.length ? desc.ints : [hashStr(String(desc.id)) % 97 + 3, 3, 2];
    const rng = mulberry32(seedOf(desc, 'motif'));
    const a = Math.abs(ints[0] | 0), b = Math.abs(ints[1] | 0), c = Math.abs(ints[2] | 0);
    const kA = 6 + (a % 3), rot = (b + c) % 5;
    const startA = 1 + (c % 3), goalHalf = 3 + (a % 2);
    const defs = [
      { name: 'A',  k: kA,     lo: 5, hi: 7, start: startA,         goal: goalHalf,       bump: 2 },
      { name: 'A2', k: kA,     lo: 5, hi: 7, start: startA,         goal: 0,              bump: 2, rot: rot + 1 },
      { name: 'B',  k: kA + 2, lo: 5, hi: 7, start: 3 + (b % 2),    goal: 5,              bump: 2 },
      { name: 'C',  k: Math.max(4, kA - 2), lo: 6, hi: 7, start: 4,  goal: 0,              bump: 0 },
    ];
    return defs.map(df => {
      const ev = rhythm(rng, df.k, df.lo, df.hi, df.rot === undefined ? rot : df.rot);
      const n = ev.filter(e => !e.rest).length;
      const degs = contour(rng, n, df.start, df.goal, df.bump, maxDeg);
      let ni = 0;
      const notes = ev.map((e, i) => {
        if (e.rest) return { s: e.s, len: e.len, rest: true };
        const strong = e.s % 4 === 0, last = ni === n - 1;
        const v = last ? 0.9 : e.s % 8 === 0 ? 1.0 : strong ? 0.88 : 0.68 + 0.12 * rng();
        return { s: e.s, len: e.len, rest: false, d: degs[ni++], v: Math.round(v * 100) / 100, strong: strong || e.len >= 3, last };
      });
      return { name: df.name, notes };
    });
  }
  const PHRASE_OF_BAR = ['A', 'A', 'A2', 'A2', 'A', 'A2', 'A', 'A2', 'B', 'B', 'B', 'B', 'A', 'A2', 'C', 'C'];

  // Concretize a phrase on a bar: strong/long notes snap to the nearest chord tone inside the scale.
  function concretize(phrase, bar, scale, root, barIdx) {
    const rel = hz => foldInto(hz / root, 1);
    const close = (x, y) => Math.abs(x / y - 1) < 1e-9;
    const tones = [];
    scale.forEach((hz, i) => { const r = rel(hz); if (bar.chord.some(c => close(rel(c), r)) || close(rel(bar.bass), r)) tones.push(i); });
    const snap = d => {
      let best = d, bd = 99;
      for (const t of tones) { const dd = Math.abs(t - d) + (t < d ? 0.01 : 0); if (dd < bd) { bd = dd; best = t; } }
      return best;
    };
    const out = [];
    for (const e of phrase.notes) {
      if (e.rest) { out.push({ d: -1, t: e.len * STEP_BEATS, v: 0, s: e.s }); continue; }
      let d = e.strong ? snap(e.d) : e.d;
      if (barIdx === 15 && e.last) d = e.d <= 3 ? 0 : scale.length - 1;
      out.push({ d, t: e.len * STEP_BEATS, v: e.v, s: e.s, strong: e.strong, last: e.last });
    }
    return out;
  }

  // ---------------------------------------------------------------- reading-room lofi modifier
  const READ_VEL = 0.66;
  const hash01 = (id, bar, s) => (hashStr(`${id}|r|${bar}|${s}`) % 10007) / 10007;
  // Deterministic per-step decision: velocity multiplier and whether the note rests. Strong beats, long
  // notes, phrase endings and the bar's first note are melodic anchors and always sound.
  function stepModifier(pr, evt, barIdx, readingMode) {
    if (!readingMode) return { play: evt.d >= 0, v: 1 };
    if (evt.d < 0) return { play: false, v: 0 };
    const anchor = evt.strong || evt.last || evt.s === 0 || evt.t > 0.5;
    const pDrop = anchor ? 0 : evt.t <= 0.25 ? 0.5 : 0.3;
    const play = pDrop === 0 || hash01(pr.id, barIdx, evt.s) >= pDrop;
    return { play, v: READ_VEL };
  }
  function readingBar(pr, notes, barIdx) {
    let out = notes.map(e => {
      const m = stepModifier(pr, e, barIdx, true);
      return m.play ? { ...e, v: Math.round(e.v * m.v * 100) / 100 } : { d: -1, t: e.t, v: 0, s: e.s };
    });
    // Guarantee at least one breath per bar that carries a weak note.
    if (!out.some((e, i) => notes[i].d >= 0 && e.d < 0)) {
      const i = notes.findIndex(e => e.d >= 0 && !e.strong && !e.last && e.s !== 0);
      if (i >= 0) out[i] = { d: -1, t: notes[i].t, v: 0, s: notes[i].s };
    }
    const merged = [];
    for (const e of out) {
      const l = merged[merged.length - 1];
      if (l && l.d < 0 && e.d < 0) { l.t += e.t; } else merged.push(e);
    }
    return merged;
  }
  function withOffsets(notes, beatSec) {
    let acc = 0;
    for (const e of notes) { e.o = acc * beatSec; acc += e.t; }
    return notes;
  }
  function getReadingProfile(pr) {
    if (pr._reading) return pr._reading;
    const bright = clamp((pr.midFilt - 900) / 1400, 0, 1);
    const cutoff = Math.round(2100 + 700 * bright);
    const rp = Object.assign({}, pr, {
      readingMode: true,
      velScale: READ_VEL,
      cutoff,
      atk: Math.max(pr.atk * 1.6, 0.006),
      hold: pr.hold * 1.3,
      tau: pr.tau * 1.25,
      gain: pr.gain * READ_VEL,
      midFilt: Math.min(pr.midFilt, cutoff),
      droneGain: pr.droneGain * 0.85,
      barMotifs: pr.readingBarMotifs,
    });
    rp._reading = rp;
    Object.defineProperty(pr, '_reading', { value: rp, enumerable: false });
    return rp;
  }

  // ---------------------------------------------------------------- 13 synth schools
  // Each school carries the complete synth-parameter set consumed by makeBank/stepArp.
  const SYNTH_SCHOOLS = {
    dx7: {
      school: 'Yamaha DX7 4-Op FM', name: 'DX7 dyadic FM tine', barSec: 1.55,
      droneGain: 0.06, bassGain: 0.20, bassStyle: 'dx7',
      midWave: [0, 1, 0.36, 0.08, 0.14, 0], midFilt: 1650, midSpread: 0.50, midGain: 0.20, midDetune: 2.2,
      space: 0.34, fx: {}, wave: [0, 1],
      modRatio: 1.0, fmIdx: 1.35, fmTau: 0.110, tineRatio: 7.0, tineIdx: 0.72, tineTau: 0.055, tineGain: 0.26,
      overRatio: 2.0, overGain: 0.14, overTau: 0.085, filtMul: 7.2, filtEnd: 3.4, filtQ: -2.4,
      atk: 0.002, hold: 0.014, tau: 0.235, gain: 0.33,
    },
    rings: {
      school: 'Mutable Instruments Rings Modal', name: 'Rings modal wood bar', barSec: 1.65,
      droneGain: 0.06, bassGain: 0.22, bassStyle: 'pluck',
      midWave: [0, 1, 0, 0.26, 0, 0.06], midFilt: 1080, midSpread: 0.52, midGain: 0.24, midDetune: 1.2,
      space: 0.34, fx: {}, wave: [0, 1, 0, 0.24, 0, 0, 0.06],
      modalRatios: [1.0, 2.0, 3.984], modalT60: 0.52, modalBright: 3400, modalMix: 0.72,
      modRatio: 2.0, fmIdx: 0.18, fmTau: 0.015, overRatio: 2.0, overGain: 0.14, overTau: 0.055,
      filtMul: 5.0, filtEnd: 2.2, filtQ: -2.0, atk: 0.0018, hold: 0.010, tau: 0.205, gain: 0.42,
    },
    glass: {
      school: 'Glass Harmonica & Shimmer', name: 'Glass harmonica & shimmer', barSec: 2.45,
      droneGain: 0.06, bassGain: 0.22, bassStyle: 'bowed',
      midWave: [0, 1, 0.22, 0.04, 0.02], midFilt: 2200, midSpread: 0.62, midGain: 0.25, midDetune: 1.8,
      space: 0.46, fx: { shim: 0.34 }, wave: [0, 1, 0.14, 0.03], beatHz: 0.65,
      modRatio: 2.0, fmIdx: 0.08, fmTau: 0.060, overRatio: 2.0, overGain: 0.24, overTau: 0.340,
      filtMul: 6.8, filtEnd: 3.8, filtQ: -2.8, atk: 0.032, hold: 0.048, tau: 0.440, gain: 0.39,
    },
    ks: {
      school: 'Karplus-Strong Harp', name: 'Karplus-Strong plucked harp', barSec: 1.50,
      droneGain: 0.03, bassGain: 0.24, bassStyle: 'pluck',
      midWave: [0, 1, 0.34, 0.16, 0.08, 0.04], midFilt: 1320, midSpread: 0.56, midGain: 0.21, midDetune: 1.5,
      space: 0.42, fx: { mimeo: 0.20 }, wave: [0, 1, 0.44, 0.26, 0.15, 0.09, 0.05],
      ksPick: 0.22, ksDecay: 0.9965,
      modRatio: 1.0, fmIdx: 0.10, fmTau: 0.012, overRatio: 2.0, overGain: 0.16, overTau: 0.140,
      filtMul: 6.5, filtEnd: 2.4, filtQ: -2.4, atk: 0.0015, hold: 0.012, tau: 0.285, gain: 0.42,
    },
    buchla: {
      school: 'Buchla 259 Wavefolder + 292 LPG', name: 'Buchla 259/292 vactrol fold', barSec: 1.70,
      droneGain: 0.03, bassGain: 0.24, bassStyle: 'buchla',
      midWave: [0, 1, 0.18, 0.08, 0.03], midFilt: 960, midSpread: 0.48, midGain: 0.22, midDetune: 1.0,
      space: 0.30, fx: {}, wave: [0, 1],
      foldPeak: 0.84, foldRest: 0.20, foldTau: 0.070, lpgMid: 720, lpgEnd: 260, pitchDrop: 24,
      modRatio: 2.0, fmIdx: 0.16, fmTau: 0.022, overRatio: 2.0, overGain: 0.08, overTau: 0.080,
      filtMul: 6.8, filtEnd: 1.8, filtQ: -1.4, atk: 0.0035, hold: 0.012, tau: 0.255, gain: 0.39,
    },
    juno: {
      school: 'Roland Juno-106 + MN3009 BBD Chorus', name: 'Juno-106 BBD chorus DCO', barSec: 2.60,
      droneGain: 0.03, bassGain: 0.24, bassStyle: 'juno',
      midWave: [0, 1, 0.50, 0.33, 0.24, 0.18, 0.13, 0.09], midFilt: 1480, midSpread: 0.54, midGain: 0.26, midDetune: 1.8,
      space: 0.38, fx: { juno: 0.62 }, wave: [0, 1, 0.50, 0.33, 0.25, 0.19, 0.14, 0.10], subGain: 0.28,
      modRatio: 1.0, fmIdx: 0.06, fmTau: 0.045, overRatio: 2.0, overGain: 0.08, overTau: 0.180,
      filtMul: 4.8, filtEnd: 2.1, filtQ: 0.8, atk: 0.016, hold: 0.028, tau: 0.335, gain: 0.39,
    },
    makenoise: {
      school: 'Make Noise DPO / Optomix / Mimeophon', name: 'Make Noise DPO + Mimeophon', barSec: 1.75,
      droneGain: 0.03, bassGain: 0.23, bassStyle: 'optomix',
      midWave: [0, 1, 0.22, 0.12, 0.06, 0.16], midFilt: 1240, midSpread: 0.50, midGain: 0.23, midDetune: 2.0,
      space: 0.28, fx: { mimeo: 0.44 }, wave: [0, 1],
      foldPeak: 0.78, foldRest: 0.22, foldTau: 0.055,
      modRatio: 1.5, fmIdx: 1.05, fmTau: 0.065, overRatio: 2.0, overGain: 0.12, overTau: 0.065,
      filtMul: 6.2, filtEnd: 2.0, filtQ: -1.6, atk: 0.0022, hold: 0.010, tau: 0.175, gain: 0.42,
    },
    tape: {
      school: 'Reel-to-Reel Tape Ambient Synth', name: 'Tape-warped ambient', barSec: 2.35,
      droneGain: 0.03, bassGain: 0.19, bassStyle: 'tape',
      midWave: [0, 1, 0.36, 0.18, 0.08, 0.03], midFilt: 1020, midSpread: 0.46, midGain: 0.19, midDetune: 4.0,
      space: 0.40, fx: { tape: 0.44 }, wave: [0, 1, 0.42, 0.22, 0.10, 0.04], detuneCents: 4.5,
      modRatio: 1.5, fmIdx: 0.12, fmTau: 0.035, overRatio: 2.0, overGain: 0.10, overTau: 0.110,
      filtMul: 3.8, filtEnd: 1.9, filtQ: -2.2, atk: 0.014, hold: 0.022, tau: 0.310, gain: 0.32,
    },
    fmbell: {
      school: 'Chowning FM Metallic Bell', name: 'Chowning antipodal FM bell', barSec: 1.95,
      droneGain: 0.06, bassGain: 0.20, bassStyle: 'dx7',
      sweep: (seq, d) => (d >= 4 ? 0.68 : -0.68),
      midWave: [0, 1, 0.14, 0.24, 0.08, 0.10], midFilt: 1850, midSpread: 0.68, midGain: 0.20, midDetune: 2.0,
      space: 0.44, fx: { mimeo: 0.28 }, wave: [0, 1, 0.12, 0.18, 0.06], beatHz: 0.55,
      modRatio: 2.0, fmIdx: 1.85, fmTau: 0.195, overRatio: 2.0, overGain: 0.24, overTau: 0.240,
      filtMul: 6.8, filtEnd: 3.4, filtQ: -2.0, atk: 0.0022, hold: 0.018, tau: 0.320, gain: 0.33,
      overAlt: (s) => (s & 1) ? 2.0 : 1.5,
    },
    formant: {
      school: 'Bowed Cello & Alto Formant Choir', name: 'Cathedral bowed formant choir', barSec: 2.80,
      droneGain: 0.06, bassGain: 0.25, bassStyle: 'bowed',
      midWave: [0, 1, 0.50, 0.33, 0.25, 0.20, 0.16, 0.13, 0.10], midFilt: 1750, midSpread: 0.62, midGain: 0.30, midDetune: 3.2,
      midFormant: true,
      space: 0.54, fx: { shim: 0.24 }, wave: [0, 1, 0.50, 0.33, 0.25, 0.20, 0.16, 0.13, 0.10, 0.08],
      formants: [[450, 6.2, 0.72], [800, 7.5, 0.42], [2800, 9.0, 0.18]], vibCents: 16, vibDelay: 0.12,
      modRatio: 2.0, fmIdx: 0.05, fmTau: 0.060, overRatio: 2.0, overGain: 0.12, overTau: 0.280,
      filtMul: 5.5, filtEnd: 3.0, filtQ: -2.4, atk: 0.038, hold: 0.055, tau: 0.420, gain: 0.48,
    },
    moog: {
      school: 'East Coast Moog / SH-101 24 dB Ladder', name: 'Moog 24 dB ladder lead', barSec: 1.45,
      droneGain: 0.05, bassGain: 0.23, bassStyle: 'moog',
      midWave: [0, 1, 0.48, 0.32, 0.24, 0.18, 0.14], midFilt: 1120, midSpread: 0.50, midGain: 0.19, midDetune: 4.5,
      space: 0.30, fx: {}, wave: [0, 1, 0.50, 0.33, 0.25, 0.20, 0.16, 0.13, 0.11, 0.09],
      detuneCents: 5.5, subGain: 0.24,
      modRatio: 1.5, fmIdx: 0.05, fmTau: 0.015, overRatio: 1.5, overGain: 0.06, overTau: 0.070,
      filtMul: 5.8, filtEnd: 1.5, filtQ: 3.0, atk: 0.0025, hold: 0.012, tau: 0.195, gain: 0.33,
    },
    prophet: {
      school: 'Prophet-5 / Oberheim Brass + Dimension-D', name: 'Prophet-5 brass & Dimension-D', barSec: 2.50,
      droneGain: 0.03, bassGain: 0.24, bassStyle: 'prophet',
      midWave: [0, 1, 0.50, 0.33, 0.25, 0.20, 0.16, 0.12], midFilt: 1380, midSpread: 0.62, midGain: 0.26, midDetune: 5.5,
      midLfoHz: 0.20, midLfoDepth: 280,
      space: 0.42, fx: { dim: 0.55 }, wave: [0, 1, 0.50, 0.33, 0.25, 0.19, 0.14, 0.10], detuneCents: 5.0,
      modRatio: 2.0, fmIdx: 0.06, fmTau: 0.045, overRatio: 2.0, overGain: 0.08, overTau: 0.180,
      filtMul: 4.6, filtEnd: 1.9, filtQ: 1.4, atk: 0.018, hold: 0.030, tau: 0.340, gain: 0.38,
    },
    hybrid: {
      school: 'Hybrid East/West Modular', name: 'Hybrid East/West modular', barSec: 1.68,
      droneGain: 0.05, bassGain: 0.22, bassStyle: 'moog',
      midWave: [0, 1, 0.42, 0.26, 0.14, 0.08], midFilt: 1520, midSpread: 0.56, midGain: 0.21, midDetune: 3.5,
      space: 0.38, fx: { mimeo: 0.34 }, wave: [0, 1, 0.44, 0.28, 0.14, 0.08],
      foldPeak: 0.72, foldRest: 0.18, foldTau: 0.060,
      modalRatios: [1.0, 2.0, 3.0], modalT60: 0.48, modalBright: 3800, modalMix: 0.52,
      modRatio: 1.5, fmIdx: 0.65, fmTau: 0.045, overRatio: 2.0, overGain: 0.18, overTau: 0.140,
      filtMul: 5.8, filtEnd: 2.2, filtQ: 1.8, atk: 0.0022, hold: 0.013, tau: 0.235, gain: 0.36,
    },
  };
  const SCHOOL_IDS = Object.keys(SYNTH_SCHOOLS);
  // Domain -> contrasting schools and moods; entry #14..#100 picks without hand-authoring.
  const DOMAIN_MAP = {
    combinatorics:  { schools: ['dx7', 'rings', 'ks', 'makenoise'],        modes: ['major', 'dorian', 'mixolydian'] },
    number_theory:  { schools: ['formant', 'moog', 'glass'],               modes: ['minor9', 'major9', 'cathedral'] },
    algebra:        { schools: ['prophet', 'juno', 'hybrid'],              modes: ['major', 'lydian', 'dorian'] },
    geometry:       { schools: ['glass', 'fmbell', 'buchla'],              modes: ['lydian', 'major9', 'major'] },
    topology:       { schools: ['fmbell', 'tape', 'glass'],                modes: ['aeolian', 'dorian', 'minor'] },
    analysis:       { schools: ['formant', 'moog', 'prophet'],             modes: ['minor', 'cathedral', 'aeolian'] },
    complexity:     { schools: ['makenoise', 'buchla', 'ks'],              modes: ['mixolydian', 'minor', 'dorian'] },
    physics:        { schools: ['juno', 'tape', 'hybrid'],                 modes: ['lydian', 'minor9', 'mixolydian'] },
    logic:          { schools: ['rings', 'dx7', 'moog'],                   modes: ['dorian', 'major', 'aeolian'] },
  };

  // Analytic gain staging: low roots get a small loudness-contour boost, then drone/bass/mid are
  // normalised to one shared band budget and the arp gain is held in the album's pluck window.
  function stageGains(p) {
    const lowBoost = clamp((110 / p.root) ** 0.3, 0.92, 1.08);
    let bass = p.bassGain * lowBoost, mid = p.midGain, drone = p.droneGain;
    const total = drone * 0.8 + bass + mid;
    const s = clamp(0.50 / total, 0.85, 1.15);
    p.droneGain = Math.round(Math.min(0.06, drone * s) * 1e4) / 1e4;
    p.bassGain = Math.round(clamp(bass * s, 0.18, 0.26) * 1e4) / 1e4;
    p.midGain = Math.round(clamp(mid * s, 0.17, 0.30) * 1e4) / 1e4;
    p.gain = Math.round(clamp(p.gain, 0.30, 0.46) * 1e4) / 1e4;
  }

  // ---------------------------------------------------------------- compile
  function resolveDescriptor(desc, taken) {
    const d = Object.assign({}, desc);
    const dom = DOMAIN_MAP[d.domain] || DOMAIN_MAP.combinatorics;
    const rng = mulberry32(seedOf(d, 'pick'));
    if (!d.synth) {
      let cands = dom.schools.filter(s => !taken || !taken.schools.has(s));
      if (!cands.length) cands = SCHOOL_IDS.filter(s => !taken || !taken.schools.has(s));
      if (!cands.length) cands = dom.schools;
      d.synth = pickOf(rng, cands);
    }
    if (!SYNTH_SCHOOLS[d.synth]) throw new Error('unknown synth school: ' + d.synth);
    if (!d.mode) d.mode = pickOf(rng, dom.modes);
    if (!MODE_SCALES[d.mode]) throw new Error('unknown mode: ' + d.mode);
    if (!d.key) {
      const start = seedOf(d, 'key') % KEY_CYCLE.length;
      d.key = KEY_CYCLE[start];
      if (taken) for (let i = 0; i < KEY_CYCLE.length; i++) {
        const k = KEY_CYCLE[(start + i) % KEY_CYCLE.length];
        if (!taken.keys.has(k)) { d.key = k; break; }
      }
    }
    if (!ROOT[d.key]) throw new Error('unknown key: ' + d.key);
    if (taken) { taken.schools.add(d.synth); taken.keys.add(d.key); }
    return d;
  }

  function compileProfile(desc, taken) {
    const d = resolveDescriptor(desc, taken);
    const sch = SYNTH_SCHOOLS[d.synth];
    const mode = MODE_SCALES[d.mode];
    const rng = mulberry32(seedOf(d, 'tempo'));
    const pr = Object.assign({}, sch);
    pr.id = d.id; pr.domain = d.domain; pr.synth = d.synth; pr.key = d.key; pr.modeId = d.mode;
    pr.ints = (d.ints || []).slice();
    pr.mode = `${KEY_LABEL[d.key]} ${mode.label}`;
    if (d.name) pr.name = d.name;
    if (d.tubeDriven) pr.tubeDriven = true;
    if (d.sweep) pr.sweep = d.sweep;
    if (d.fx) pr.fx = Object.assign({}, sch.fx, d.fx);
    if (d.space !== undefined) pr.space = d.space;
    const t = d.tempo;
    pr.barSec = t ? (t < 8 ? t : 240 / t) : Math.round(sch.barSec * (0.92 + 0.16 * rng()) * 100) / 100;
    const root = pr.root = ROOT[d.key];

    // 16 voice-led bars + legacy semitone prog/sc views
    const { bars, semis } = generateProgression(d);
    pr.bars = bars;
    pr.prog = semis.map(s => [s.bass, s.chord]);
    pr.sc = [...mode.deg, 12];
    const raw = pr.sc.map(s => keyNote(root, s));
    let k = 1;
    while (Math.min(...raw) * k < 439.9) k *= 2;
    pr.scale = raw.map(h => h * k);

    // motif family; legacy fields come from phrase A
    const phrases = generateMotifs(d, pr.scale.length - 1);
    pr.beats = 4;
    pr.beatSec = pr.barSec / pr.beats;
    pr.motifs = phrases.map(ph => ({ name: ph.name, notes: ph.notes }));
    const legacy = (ph) => ph.notes.map(e => e.rest ? { d: -1, t: e.len * STEP_BEATS, v: 0 } : { d: e.d, t: e.len * STEP_BEATS, v: e.v });
    pr.motifFamily = phrases.map(ph => legacy(ph));
    pr.motif = pr.motifFamily[0];
    let acc = 0;
    pr.off = pr.motif.map(m => { const o = acc; acc += m.t; return o * pr.beatSec; });
    pr.barShift = PHRASE_OF_BAR.map(n => (n === 'B' ? 1 : n === 'C' ? -1 : 0));
    const byName = {};
    phrases.forEach(ph => { byName[ph.name] = ph; });
    pr.barMotifs = bars.map((bar, i) => withOffsets(concretize(byName[PHRASE_OF_BAR[i]], bar, pr.scale, root, i), pr.beatSec));
    pr.readingBarMotifs = pr.barMotifs.map((m, i) => withOffsets(readingBar(pr, m, i), pr.beatSec));

    stageGains(pr);
    pr.getBar = ft => bars[((Math.floor(ft / pr.barSec) % 16) + 16) % 16];
    pr.getMotifForBar = (barIdx, readingMode) => (readingMode ? pr.readingBarMotifs : pr.barMotifs)[((barIdx % 16) + 16) % 16];
    return pr;
  }

  // Compile a list of descriptors with mutual contrast (schools and keys are not reused while free ones remain).
  function compileSet(descs) {
    const taken = { schools: new Set(), keys: new Set() };
    for (const d of descs) { if (d.synth) taken.schools.add(d.synth); if (d.key) taken.keys.add(d.key); }
    const out = {};
    for (const d of descs) {
      const t = { schools: new Set(taken.schools), keys: new Set(taken.keys) };
      if (d.synth) t.schools.delete(d.synth);
      if (d.key) t.keys.delete(d.key);
      const pr = compileProfile(d, t);
      taken.schools.add(pr.synth); taken.keys.add(pr.key);
      out[pr.id] = pr;
    }
    return out;
  }

  // ---------------------------------------------------------------- the 13 existing plates
  const SEEDS = {
    alphatensor:  { id: 'alphatensor',  domain: 'algebra',       key: 'A',  mode: 'major',      synth: 'dx7',       ints: [47, 4, 2],    tempo: 1.55 },
    funsearch:    { id: 'funsearch',    domain: 'combinatorics', key: 'D',  mode: 'minor',      synth: 'rings',     ints: [512, 8, 3],   tempo: 1.65 },
    alphaevolve:  { id: 'alphaevolve',  domain: 'geometry',      key: 'E',  mode: 'lydian',     synth: 'glass',     ints: [593, 11, 48], tempo: 2.45 },
    cycles:       { id: 'cycles',       domain: 'combinatorics', key: 'B',  mode: 'dorian',     synth: 'ks',        ints: [3, 3, 3],     tempo: 1.50, tubeDriven: true },
    jacobian:     { id: 'jacobian',     domain: 'analysis',      key: 'Fs', mode: 'minor',      synth: 'buchla',    ints: [2, 3, 1],     tempo: 1.70 },
    kakeya:       { id: 'kakeya',       domain: 'geometry',      key: 'G',  mode: 'major9',     synth: 'juno',      ints: [3, 2, 1],     tempo: 2.60 },
    cohenlenstra: { id: 'cohenlenstra', domain: 'number_theory', key: 'C',  mode: 'major',      synth: 'makenoise', ints: [5, 3, 125],   tempo: 1.75 },
    isp:          { id: 'isp',          domain: 'algebra',       key: 'Cs', mode: 'aeolian',    synth: 'tape',      ints: [8, 2, 1],     tempo: 2.35 },
    exotic4:      { id: 'exotic4',      domain: 'topology',      key: 'D',  mode: 'lydian',     synth: 'fmbell',    ints: [4, 7, 28],    tempo: 1.95 },
    riemann:      { id: 'riemann',      domain: 'number_theory', key: 'A',  mode: 'cathedral',  synth: 'formant',   ints: [1, 2, 5],     tempo: 2.80 },
    abc:          { id: 'abc',          domain: 'number_theory', key: 'E',  mode: 'minor9',     synth: 'moog',      ints: [3, 5, 7],     tempo: 1.45 },
    schanuel:     { id: 'schanuel',     domain: 'logic',         key: 'B',  mode: 'major9',     synth: 'prophet',   ints: [2, 1, 3],     tempo: 2.50 },
    tensors:      { id: 'tensors',      domain: 'algebra',       key: 'A',  mode: 'dorian',     synth: 'hybrid',    ints: [7, 3, 9],     tempo: 1.68 },
  };
  const compileAll = () => compileSet(Object.values(SEEDS));

  // ---------------------------------------------------------------- evolving 16-bar motif sequencer
  // Same grid and callback contract as pumpMotif(st, pr, ft, fire): fire(eventTime, scaleIdx, vel, barIdx).
  // Degrees already carry the per-bar chord-tone snapping, so barShift is not applied.
  function pumpEvolvingMotif(st, pr, ft, readingMode, fire) {
    const list = bar => (readingMode ? pr.readingBarMotifs : pr.barMotifs)[((bar % 16) + 16) % 16];
    const adv = () => { if (++st.step >= list(st.bar).length) { st.step = 0; st.bar++; } };
    const evt = () => st.bar * pr.barSec + list(st.bar)[st.step].o;
    if (st.bar < 0 || !!st.reading !== !!readingMode || ft < st.last - 0.25 || ft > st.last + 0.5) {
      st.reading = !!readingMode;
      st.bar = Math.floor(ft / pr.barSec); st.step = 0;
      while (evt() < ft - 1e-9) adv();
    }
    st.last = ft;
    const maxDeg = pr.scale.length - 1;
    for (let guard = 0; guard < 16; guard++) {
      const et = evt();
      if (et > ft + 0.035) break;
      const m = list(st.bar)[st.step];
      if (m.d >= 0 && et >= ft - 0.06) fire(et, clamp(m.d, 0, maxDeg), m.v, ((st.bar % 16) + 16) % 16);
      adv();
    }
  }

  const api = {
    ROOT, J12, MODE_SCALES, SYNTH_SCHOOLS, DOMAIN_MAP, SEEDS,
    keyNote, foldInto, isPureOf,
    generateProgression, voiceLeadingMean, bjorklund, generateMotifs,
    stepModifier, getReadingProfile,
    compileProfile, compileSet, compileAll, pumpEvolvingMotif,
  };
  host.composer = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof P !== 'undefined' ? P : {});
