// Gundersen's 741-square board and Morihara's two smaller seeds. An ant turns
// at every step, so inside each square its path is exactly one quarter-circle
// between two edge midpoints. The lace below is that path and nothing else.
const LANGTON_SEEDS = __LANGTON_SEEDS_JSON__;
const LANGTON_TURN = 12, LANGTON_BAR = 3, LANGTON_LAPS = 8;
const LANGTON_WORD = 288, LANGTON_NOTES = 32;
const LANGTON_ANTS = ['741', '385', '487'];
const langtonLapStart = k => 64 * k * k + 2424 * k;
const langtonQuarter = k => 622 + 32 * k;

// Walk each board once, through lap 7 of the reference. walks[a] keeps, for
// each step i, left[i] (1 left, 0 right), heading[i] after that turn (NESW =
// 0..3) and the index of its quarter-circle; repeated visits share one index.
let langtonCloth;
function langtonWalks() {
  if (langtonCloth) return langtonCloth;
  const W = 128, O = 64, total = langtonLapStart(LANGTON_LAPS);
  const delays = LANGTON_ANTS.map(name => LANGTON_SEEDS[name].delay);
  const seen = new Uint16Array(4 * W * W), keys = [];
  const walks = LANGTON_ANTS.map((name, a) => {
    const seed = LANGTON_SEEDS[name], [west, north] = seed.upperLeft, board = new Uint8Array(W * W);
    // Rows run north to south. Bit zero of each mask is the westernmost square.
    seed.rows.forEach((mask, row) => {
      for (let col = 0; col < seed.width; col++) {
        const digit = parseInt(mask[mask.length - 1 - (col >> 2)], 16);
        board[(north - row + O) * W + west + col + O] = digit >> (col & 3) & 1;
      }
    });
    const steps = total + delays[a];
    const left = new Uint8Array(steps), heading = new Uint8Array(steps), arc = new Uint16Array(steps);
    let at = (seed.start[1] + O) * W + seed.start[0] + O, facing = 'NESW'.indexOf(seed.start[2]);
    const move = [W, 1, -W, -1];
    for (let i = 0; i < steps; i++) {
      const l = board[at], next = facing + (l ? 3 : 1) & 3;
      board[at] = l ^ 1;
      // The centre is the corner between the entry and exit edges. Bit 0: east, bit 1: north.
      const corner = +(facing === 3 || next === 1) | (facing === 2 || next === 0) << 1;
      const key = 4 * at + corner;
      if (!seen[key]) seen[key] = keys.push(key);
      left[i] = l;
      heading[i] = facing = next;
      arc[i] = seen[key] - 1;
      at += move[next];
    }
    return { left, heading, arc };
  });

  const count = keys.length, x = new Uint8Array(count), y = new Uint8Array(count), corner = new Uint8Array(count);
  keys.forEach((key, i) => { corner[i] = key & 3; x[i] = (key >> 2) % W; y[i] = (key >> 2) / W | 0; });
  // First crossing of each quarter-circle, separately in each ant's own steps.
  const first = walks.map(({ arc }) => {
    const out = new Int32Array(count).fill(0x7fffffff);
    for (let i = arc.length - 1; i >= 0; i--) out[arc[i]] = i;
    return out;
  });
  const born = i => Math.min(first[1][i] - delays[1], first[2][i] - delays[2]);
  const oldest = Uint16Array.from(keys, (_, i) => i).sort((a, b) => born(a) - born(b));

  // Compare the turns themselves, never infer agreement from the delays.
  const [A, B, C] = walks, shifted = new Uint16Array(total + 1), level = new Uint16Array(total + 1);
  for (let i = 0; i < total; i++) {
    const l = A.left[i];
    shifted[i + 1] = shifted[i] + (B.left[i + delays[1]] === l && C.left[i + delays[2]] === l);
    level[i + 1] = level[i] + (B.left[i] === l && C.left[i] === l);
  }
  return langtonCloth = { W, O, delays, walks, first, oldest, count, x, y, corner, agree: { shifted, level } };
}

// Point on the true arc, a fraction f of the way through step i of one ant.
function langtonPin(cloth, ant, i, f, out = [0, 0]) {
  const { arc, left } = cloth.walks[ant], a = arc[i], corner = cloth.corner[a];
  // Corners 1 and 2 are entered through a north or south edge on a right turn.
  const across = (corner === 1 || corner === 2) !== !!left[i];
  const q = (across ? f : 1 - f) * PI / 2;
  out[0] = cloth.x[a] - cloth.O + (corner & 1 ? .5 : -.5) * (1 - Math.cos(q));
  out[1] = cloth.y[a] - cloth.O + (corner & 2 ? .5 : -.5) * (1 - Math.sin(q));
  return out;
}

function langtonAntAt(seconds, held = false) {
  const cloth = langtonWalks();
  const time = Math.max(0, seconds), turn = Math.floor(time / LANGTON_TURN);
  const t = time - LANGTON_TURN * turn, bar = Math.floor(t / LANGTON_BAR), lap = turn % LANGTON_LAPS;
  const quarterLength = langtonQuarter(lap), along = (t / LANGTON_BAR - bar) * quarterLength;
  const quarterStep = Math.min(quarterLength - 1, Math.floor(along)), fraction = Math.min(1, along - quarterStep);
  const lapStep = bar * quarterLength + quarterStep, lapStart = langtonLapStart(lap), refStep = lapStart + lapStep;
  const own = i => cloth.delays.map(d => held ? i : i + d);
  // clocks[a] counts the turns finished before the one under the pin.
  const clocks = own(refStep), turns = clocks.map((n, a) => cloth.walks[a].left[n]);
  const pins = clocks.map((n, a) => langtonPin(cloth, a, n, fraction));
  // The score and tape read 32 consecutive turns per lap, one per eighth note.
  const note = Math.min(LANGTON_NOTES - 1, Math.floor(t * LANGTON_NOTES / LANGTON_TURN));
  const read = own(lapStart + LANGTON_WORD + note);
  // Agreement includes the current turn, so the first bar closes on 622 of 622.
  const sum = held ? cloth.agree.level : cloth.agree.shifted;
  const agreed = sum[refStep + 1] - sum[refStep - quarterStep], lapAgreed = sum[refStep + 1] - sum[lapStart];
  return {
    time, turn, phase: t / LANGTON_TURN, step: Math.round(4 * t), held, solo: held, t, bar,
    lap, quarterLength, quarterStep, lapLength: 4 * quarterLength, lapStart, lapStep, refStep, fraction,
    clocks, turns, pins, compared: quarterStep + 1, agreed, lapCompared: lapStep + 1, lapAgreed,
    note, noteTurns: read.map((n, a) => cloth.walks[a].left[n]),
    noteHeadings: read.map((n, a) => cloth.walks[a].heading[n])
  };
}

function makeLangtonAntStudy(id) {
  const rec = V2_BY_ID.get(id), { accent, family, label } = rec;
  const pl = bindTimedStudy(id, langtonAntAt, langtonAntScore), { sample } = pl.instrument;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const view = { center: [0, 0, 0], rotMat: new Float32Array([1,0,0, 0,-1,0, 0,0,1]),
    scale: 1, cxNdc: -1, cyNdc: 1, lineWidth: 1 };
  const camera = { view, pitch: 0, roll: 0, lens: 0,
    get energy() { const s = sample(); return s.agreed / s.compared; }
  };
  const film = makeFilm(camera, rec.duration, 3, 9, titles, [], 0, 0, .2, 3.4,
    [[2.55, 3], [5.55, 3], [8.55, 3], [11.55, 3]], () => {});

  // One partial per ant. Its phase is the heading that ant's marimba plays.
  const spectrum = { accent, c: new Float64Array(11), s: new Float64Array(11),
    voices: LANGTON_ANTS.map((name, i) => ({ name, hz: F0 * (2 + i), pan: .55 * (i - 1), c: 0, s: 0 })) };
  const COS = [.2, 0, -.2, 0], SIN = [0, .2, 0, -.2];
  function getSpectrum() {
    const { noteHeadings } = sample();
    for (let i = 0; i < 3; i++) {
      spectrum.voices[i].c = COS[noteHeadings[i]];
      spectrum.voices[i].s = SIN[noteHeadings[i]];
    }
    return spectrum;
  }

  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (6 * x - 15) + 10); };
  const dyes = [P.COLORS.pink, P.COLORS.sky, P.COLORS.mint], floss = P.COLORS.floss;
  const MIDX = 2.5, MIDY = 3.5; // Common centre of all eight laps, in squares.
  const BILLOW = 4.2, BUDGET = 62000;
  // Each axis samples a square at eight arc stations. Slots 0 to 4 on either
  // side of its centre are the 0, 30, 45, 60 and 90 degree points of an arc.
  // One chord is only for the oldest pale lace when the budget runs out.
  const SLOTS = [[], [0, 4], [0, 2, 4], [0, 1, 3, 4]];
  const LEAP = [0, .25 * (2 - Math.sqrt(3)), .5 - Math.SQRT1_2 / 2, .25, .5];
  // The hem in three inks, one per ant, side by side on the path. The doses
  // add up to near white on the dark plate and to deep plum on paper, which
  // stays lighter than the black cross. Apart, each ink needs its own weight.
  const OFFSET = [-.15, 0, .15];
  const HEM = { dark: [1.2, .7, .7], paper: [1.3, .25, .25] };
  const APART = { dark: [1.2, .7, .7], paper: [1, .6, .6] };
  let cloth, lines, full, small, width, height, midX, midY, fieldW, fieldH, tilt, rise, lift;
  let axisX, axisY, edgeX, edgeY, stamp, frame = 0;
  let H, unit, sinYaw, cosYaw, air, tips, tipCount;

  function axis() {
    const at = Float64Array.from({ length: 8 * cloth.W + 1 }, (_, i) => {
      const j = i % 8 - 4;
      return (i >> 3) - cloth.O + Math.sign(j) * LEAP[Math.abs(j)];
    });
    return { at, s: [0, 1, 2].map(() => new Float64Array(at.length)), c: [0, 1, 2].map(() => new Float64Array(at.length)) };
  }
  function compose() {
    if (!cloth) {
      cloth = langtonWalks();
      axisX = axis(); axisY = axis();
      const edges = 2 * cloth.W * (cloth.W + 1);
      edgeX = new Float64Array(edges); edgeY = new Float64Array(edges); stamp = new Uint32Array(edges);
      lines = new LineBuf(2 * BUDGET + 8192);
    }
    const w = G.cssW, h = G.cssH, fullscreen = isFullscreen();
    if (w === width && h === height && full === fullscreen) return;
    width = w; height = h; full = fullscreen; small = w <= 640;
    const left = small ? 18 : Math.max(32, .052 * w), top = full ? 68 : 42, bottom = P.WALL_Y * h - 56;
    fieldW = w - 2 * left; fieldH = bottom - top;
    midX = w / 2; midY = (top + bottom) / 2 + .025 * fieldH;
    tilt = small ? .7 : .6;
    rise = Math.sin(tilt); lift = Math.cos(tilt);
    view.scale = 2 / Math.min(w, h);
    view.lineWidth = small ? .8 : Math.min(1.12, .86 + .00014 * w);
  }

  function wave({ at, s, c }, w, rate, shift) {
    const sin = s[w], cos = c[w];
    for (let i = 0; i < at.length; i++) {
      const a = rate * at[i] / H + shift;
      sin[i] = Math.sin(a); cos[i] = Math.cos(a);
    }
  }
  // The swing uses the last 0.9 seconds of a bar and lands on the bar line.
  function pose(s) {
    const { t, bar, lap } = s, still = P.REDUCED_MOTION;
    const yaw = .885 - (still ? 0 : PI / 2 * (bar + ease((t - 3 * bar - 2.1) / .9)));
    sinYaw = Math.sin(yaw); cosYaw = Math.cos(yaw);
    // Room for the crests of all three billows, at every angle of the swing.
    H = 46 + 2 * (lap + (still ? 0 : ease((t - 10.5) / 1.5)));
    unit = Math.min(.94 * fieldW / (2.32 * H), .98 * fieldH / (1.48 * H));
    air = still ? 0 : TAU * s.time / 6;
    // Released, the three pins coincide and lift the cloth once.
    tips = s.pins; tipCount = s.held ? 3 : 1;
    // Split the three billows by axis: no trigonometry per thread.
    wave(axisX, 0, 1.9, -air); wave(axisX, 1, -1.2, air + .8); wave(axisX, 2, 5.2, -2 * air);
    wave(axisY, 0, 1.1, 0); wave(axisY, 1, 2.7, 0); wave(axisY, 2, -3.8, 0);
    frame++;
  }

  let px, py;
  // Lift the cloth over each working pin, then project without perspective.
  function project(x, y, z) {
    for (let k = 0; k < tipCount; k++) {
      const dx = x - tips[k][0], dy = y - tips[k][1], d = dx * dx + dy * dy;
      if (d < 1100) z += 3 * Math.exp(-d / 162);
    }
    x -= MIDX; y -= MIDY;
    px = midX + unit * (x * cosYaw - y * sinYaw);
    py = midY - unit * ((x * sinYaw + y * cosYaw) * rise + z * lift);
  }
  function station(i, j) {
    const { s: a, c: b } = axisX, { s: e, c: f } = axisY, x = axisX.at[i], y = axisY.at[j];
    const p = (x * x + y * y) / (H * H);
    project(x, y, BILLOW * ((.55 + .75 * p) * (a[0][i] * f[0][j] + b[0][i] * e[0][j])
      + .55 * (b[1][i] * f[1][j] - a[1][i] * e[1][j])
      + .28 * p * (a[2][i] * f[2][j] + b[2][i] * e[2][j])));
  }
  function anywhere(point) {
    const x = point[0], y = point[1];
    const u = x / H, v = y / H, p = u * u + v * v;
    project(x, y, BILLOW * ((.55 + .75 * p) * Math.sin(1.9 * u + 1.1 * v - air)
      + .55 * Math.cos(2.7 * v - 1.2 * u + air + .8) + .28 * p * Math.sin(5.2 * u - 3.8 * v - 2 * air)));
  }
  // Silk light from the slope at the middle of a square.
  function shine(i, j) {
    const { s: a, c: b } = axisX, { s: e, c: f } = axisY, u = axisX.at[i] / H, v = axisY.at[j] / H;
    const p = u * u + v * v, base = .55 + .75 * p;
    const s0 = a[0][i] * f[0][j] + b[0][i] * e[0][j], c0 = b[0][i] * f[0][j] - a[0][i] * e[0][j];
    const s1 = a[1][i] * f[1][j] + b[1][i] * e[1][j];
    const s2 = a[2][i] * f[2][j] + b[2][i] * e[2][j], c2 = b[2][i] * f[2][j] - a[2][i] * e[2][j];
    const zx = BILLOW / H * (1.5 * u * s0 + 1.9 * base * c0 + .66 * s1 + .56 * u * s2 + 1.456 * p * c2);
    const zy = BILLOW / H * (1.5 * v * s0 + 1.1 * base * c0 - 1.485 * s1 + .56 * v * s2 - 1.064 * p * c2);
    return Math.max(.25, Math.min(1.7, .45 + 1.9 * (.25 - .55 * zx - .35 * zy) / Math.sqrt(1 + zx * zx + zy * zy)));
  }

  // Neighbouring arcs meet at an edge midpoint. Transform it once per frame.
  function edge(id, i, j) {
    if (stamp[id] !== frame) {
      station(i, j);
      stamp[id] = frame; edgeX[id] = px; edgeY[id] = py;
    } else { px = edgeX[id]; py = edgeY[id]; }
  }
  // offset moves a strand off the path without breaking it between squares.
  function stitch(a, chords, dye, dose, offset) {
    const { W } = cloth, x = cloth.x[a], y = cloth.y[a], corner = cloth.corner[a], slots = SLOTS[chords];
    const i = 8 * x + 4, j = 8 * y + 4, di = corner & 1 ? 1 : -1, dj = corner & 2 ? 1 : -1;
    let u, v;
    for (let k = 0; k <= chords; k++) {
      const slot = slots[k];
      if (!k) edge(2 * ((y + (dj > 0)) * W + x), i, j + 4 * dj);
      else if (k === chords) edge(2 * (y * W + x + (di > 0)) + 1, i + 4 * di, j);
      else station(i + di * slot, j + dj * (4 - slot));
      let nx = px, ny = py;
      if (offset) {
        const ox = -di * offset * (1 - 2 * LEAP[slot]), oy = -dj * offset * (1 - 2 * LEAP[4 - slot]);
        nx += unit * (ox * cosYaw - oy * sinYaw);
        ny -= unit * (ox * sinYaw + oy * cosYaw) * rise;
      }
      if (k) lines.seg(u, v, 0, nx, ny, 0, dye, dose);
      u = nx; v = ny;
    }
  }
  const lightOf = a => shine(8 * cloth.x[a] + 4, 8 * cloth.y[a] + 4);

  // One ant's own steps from start up to its pin, brightest at the pin.
  const point = [0, 0];
  function thread(ant, start, end, fraction, chords, offset, dose, glow) {
    const { arc, left } = cloth.walks[ant], dye = dyes[ant];
    for (let i = start; i < end; i++) {
      const a = arc[i], light = Math.max(.75, Math.min(1.25, lightOf(a)));
      stitch(a, chords, dye, dose * light * (1 + glow * Math.exp((i - end) / 200)), left[i] ? -offset : offset);
    }
    if (!fraction) return;
    const a = arc[end], corner = cloth.corner[a], side = 2 * (left[end] ? -offset : offset);
    const cx = cloth.x[a] - cloth.O + (corner & 1 ? .5 : -.5), cy = cloth.y[a] - cloth.O + (corner & 2 ? .5 : -.5);
    let u, v;
    for (let k = 0; k <= chords; k++) {
      anywhere(langtonPin(cloth, ant, end, fraction * k / chords, point));
      const ox = side * (point[0] - cx), oy = side * (point[1] - cy);
      const nx = px + unit * (ox * cosYaw - oy * sinYaw), ny = py - unit * (ox * sinYaw + oy * cosYaw) * rise;
      if (k) lines.seg(u, v, 0, nx, ny, 0, dye, dose * (1 + glow));
      u = nx; v = ny;
    }
  }

  const marks = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }], drawn = new Uint16Array(65536);
  let settled = 0;
  function renderGL(PP) {
    compose();
    const s = sample(), { held, clocks, lapStart, lapStep, refStep } = s, { delays, oldest, first } = cloth;
    pose(s);
    lines.clear();
    const gain = (G.light ? .65 : 1) * (small ? .85 : 1);
    const chords = unit * G.dpr >= 12 ? 3 : 2;
    // Settled lace: both smaller walks before this lap and every finished
    // reference lap. With equal clocks the smaller ants have only the arcs
    // they have reached by themselves.
    const [f0, f1, f2] = first;
    const c1 = held ? refStep : lapStart + delays[1], c2 = held ? refStep : lapStart + delays[2];
    settled = 0;
    for (let k = 0; k < cloth.count; k++) {
      const a = oldest[k];
      if (f0[a] < lapStart || f1[a] < c1 || f2[a] < c2) drawn[settled++] = a;
    }
    // Spend what the live thread leaves on round arcs, newest laps first.
    const recent = Math.min(420, refStep), live = held ? lapStep + 2 * recent : 3 * lapStep;
    const over = Math.max(0, chords * (live + settled) - BUDGET), cut = settled ? Math.floor(over / settled) : 0;
    for (let k = 0; k < settled; k++) {
      const a = drawn[k];
      const one = f1[a] < c1, two = f2[a] < c2, pale = f0[a] < lapStart || one && two;
      const n = Math.max(pale ? 1 : 2, chords - cut - (k < over - cut * settled));
      stitch(a, n, pale ? floss : one ? dyes[1] : dyes[2], gain * (pale ? .5 : .95) * lightOf(a), 0);
    }
    // Every ant sews from its own walk at its own clock. Nothing is copied:
    // the inks merge only because the three paths agree.
    const doses = (held ? APART : HEM)[G.light ? 'paper' : 'dark'], glow = G.light ? .35 : .8;
    for (let ant = 0; ant < 3; ant++) {
      const end = clocks[ant], start = end - (held && ant ? recent : lapStep);
      thread(ant, start, end, s.fraction, chords, held ? 0 : OFFSET[ant], doses[ant], glow);
    }
    for (let k = 0; k < tipCount; k++) {
      anywhere(tips[k]);
      marks[k].x = px; marks[k].y = py;
    }
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
  }

  // The 32 turns the score reads in this lap, from the reference walk itself.
  const letter = l => l ? 'L' : 'R';
  let word = '', wordLap, current, readout;
  function getReadout() {
    const s = sample();
    if (current === s) return readout;
    current = s;
    if (wordLap !== s.lap) {
      wordLap = s.lap;
      const from = s.lapStart + LANGTON_WORD;
      word = Array.from(langtonWalks().walks[0].left.subarray(from, from + LANGTON_NOTES), letter).join('');
    }
    const [a, b, c] = s.noteTurns;
    const head = `Lap ${s.lap} · quarter ${s.bar + 1}`, prod = `${s.agreed} of ${s.compared} turns agree`;
    readout = { head, prod,
      left: s.held ? 'Same step count' : 'After 17,542 and 18,487 steps',
      tapePre: s.held ? '741 ' : word.slice(0, s.note), tapeCur: letter(a),
      tapePost: s.held ? ` · 385 ${letter(b)} · 487 ${letter(c)}` : word.slice(s.note + 1),
      coordName: s.held ? 'Release to align' : 'Hold to drop the delays',
      ariaLabel: `${rec.title}. Step ${s.step}. ${head}. ${prod}. ` +
        (s.held ? 'All three clocks show the same step count.' : 'The smaller boards start after 17,542 and 18,487 steps.') };
    return readout;
  }

  function drawOverlayExtra(d) {
    const s = sample(), text = getReadout();
    if (full) d.caption(text.left, text.prod, ink);
    else {
      d.label(d.small ? s.held ? 'No delays' : 'With both delays' : text.left, d.left, 26, ink);
      d.label(d.small ? `${s.agreed}/${s.compared} agree` : text.prod, d.right, 26, ink, 1, true);
    }
    for (let k = 0; k < (s.held ? 3 : 1); k++) d.mark(marks[k].x, marks[k].y);
  }

  return Object.assign(pl, {
    startRight: true, // The working corner is at the left, clear of the prompt.
    film, step: film.step, init: compose, renderGL, drawOverlayExtra, getSpectrum, getReadout,
    getNotesHTML() {
      return '<h3>One path, three starts</h3><p>The ant turns right on white and left on black, flips the square ' +
        'it leaves, then steps forward. Its path through each square is a quarter-circle joining the midpoints of ' +
        'two edges. The lace is made only of those arcs.</p>' +
        '<h3>What is compared</h3><p>The browser walks all three source boards. The 385-square ant is shown after ' +
        '17,542 steps and the 487-square ant after 18,487. From there both make the same turns as the ant that starts ' +
        'on 741 squares: 622 of 622 in the first quarter-lap. The boards themselves still differ, away from the path.</p>' +
        '<h3>Reading the cloth</h3><p>The hem is the lap being sewn, drawn once by each ant from its own walk: pink ' +
        'for 741 squares, blue for 385 and green for 487. Where the paths agree, the three inks lie side by side and ' +
        'merge, near white on the dark plate and deep plum on paper. Pale lace is every finished lap of the 741-square ' +
        'ant, and every arc that both smaller ants had already crossed. Much of that lace is never crossed by the ' +
        '741-square ant in these eight laps. Away from the hem, blue and green arcs were crossed by one smaller ant alone.</p>' +
        '<p>Twelve seconds are one lap and each bar is a quarter of its steps. Every new lap adds four 32-step blocks. ' +
        'After eight laps the drawing returns to lap 0.</p>' +
        '<h3>Drop the delays</h3><p>Hold the drawing or H to set all three step counts equal. The hem comes apart into ' +
        'its three colours and one pin becomes three. The smaller ants now show only what they have sewn by that ' +
        'step. On lap 0 all three turns agree at only 649 of 2,488 steps. This finite comparison illustrates the ' +
        'result. It does not prove that the spiral continues for ever.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = getReadout();
      return { id, family, accent, label, param: s.step, u: s.phase, formula: text.head,
        detail: text.prod, value: `${s.agreed} / ${s.compared}`, lines: lines ? lines.n / 2 : 0,
        metrics: { ...s, settled, cell: unit, marks: marks.slice(0, s.held ? 3 : 1).map(m => ({ ...m })) },
        ...film.metrics() };
    }
  });
}
