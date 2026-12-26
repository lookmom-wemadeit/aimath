// Two quadric surfaces over F_2, both with two families of lines over the closure:
//   released  x² + xy + y² = zw   Frobenius F swaps the two ruling classes
//   held      xy = zw             F fixes each ruling class
// Bar n reads F^n over F_q, q = 2^n. On the plane spanned by the two classes its
// trace is 0 for a swap and 2 for the identity, so N = q² + trace·q + 1.
// The plane w = 0 cuts each surface in two lines through [0:0:1:0], one from each
// family: x² + xy + y² = 0 or xy = 0. Off that plane z is determined by x and y,
// which leaves q² points; the cut itself has trace·q + 1.
const TATE_DIVISORS_TURN = 12;
// Whole trades before this bar, whole trades inside it, then an eased one.
function tateDivisorsTrades(n, w) {
  const done = Math.min(n, Math.floor(w)), u = w - done;
  return n * (n - 1) / 2 + done + u * u * u * (u * (6 * u - 15) + 10);
}
function tateDivisorsAt(seconds, held = false) {
  const time = Math.max(0, seconds), t = time % TATE_DIVISORS_TURN;
  const turn = Math.round((time - t) / TATE_DIVISORS_TURN), phase = t / TATE_DIVISORS_TURN;
  const bar = Math.floor(t / 3), n = bar + 1, q = 2 ** n;
  const w = n * (t - 3 * bar) / 3, done = held ? 0 : Math.min(n, Math.floor(w));
  const moved = tateDivisorsTrades(n, w), trace = held || n % 2 === 0 ? 2 : 0;
  return {
    time, turn, phase, step: Math.round(4 * t), held, solo: held, t, bar,
    n, q, trace, points: q * q + trace * q + 1,
    cutPoints: trace * q + 1,                      // points over F_q on the plane cut w = 0
    cutLines: trace,                               // how many of its two lines F^n keeps
    fixedRank: trace ? 2 : 1,                      // dimension of the space fixed by F^n
    done, trade: held ? 0 : Math.min(n, done + 1), // applications of F inside this bar
    trades: held ? 0 : n * (n - 1) / 2 + done,     // running total, sets the drawn colours only
    sigma: held ? 0 : moved,                       // the same total, eased between trades
    shift: held ? moved : 0                        // sheaf spacings rolled within each family
  };
}

function makeTateDivisorsStudy(id) {
  const rec = V2_BY_ID.get(id), { accent, family, label } = rec;
  const pl = bindTimedStudy(id, tateDivisorsAt, tateDivisorsScore), { sample } = pl.instrument;
  const titles = rec.acts.map((name, i) => ['I', 'II', 'III'][i] + ' · ' + name.toUpperCase());
  const view = {
    center: [0, 0, 0], rotMat: new Float32Array([1,0,0, 0,-1,0, 0,0,1]),
    scale: 1, cxNdc: -1, cyNdc: 1, lineWidth: 1
  };
  const camera = { view, pitch: 0, roll: 0, lens: 0,
    get energy() { const s = sample(); return bank((s.sigma + s.shift) % 1, .5, .5); }
  };
  const film = makeFilm(camera, rec.duration, 3, 9, titles, [], 0, 0, .17, 3.6,
    [[1.8, 3], [5.25, 3], [7.5, 3], [10.5, 3]], () => {});

  // One steady pair of partials. A trade exchanges their gains.
  const C = P.COLORS;
  const spectrum = { accent, c: new Float64Array(11), s: new Float64Array(11), voices: [
    { name: 'I',  hz: F0 * 3, pan: -.45, c: 0, s: 0 },
    { name: 'II', hz: F0 * 5, pan: .45,  c: 0, s: 0 }
  ] };
  function getSpectrum() {
    const swap = .5 - .5 * Math.cos(PI * pose(sample()).sigma);
    spectrum.voices[0].s = .13 - .08 * swap;
    spectrum.voices[1].s = .05 + .08 * swap;
    return spectrum;
  }

  // Reduced motion shows only the numbered quarter-second poses, without the roll.
  const still = { sigma: 0, shift: 0, roll: 0 };
  const live = { sigma: 0, shift: 0, roll: 0 };
  function pose(s) {
    const p = P.REDUCED_MOTION ? still : live;
    if (P.REDUCED_MOTION) {
      const moved = tateDivisorsTrades(s.n, s.n * (s.step - 12 * s.bar) / 12);
      p.sigma = s.held ? 0 : moved;
      p.shift = s.held ? moved : 0;
    } else {
      p.sigma = s.sigma;
      p.shift = s.shift;
      // A third of a spacing per turn. Any faster and the roll would cancel
      // the half-spacing exchange of the rim stripes.
      p.roll = TAU / SHEAVES * (s.time / 36 % 1);
    }
    return p;
  }

  // CSS pixels. A string with middle angle g and twist A is
  //   rho [cos(A/2) u(g) + v sin(A/2) u'(g)],  v from -1 to 1 along the axis,
  // which is straight for every A. The other family uses -A.
  // At 6.5 spacings the two families alternate around each rim, so a finished
  // trade exchanges every stripe.
  const YAW = .34, PITCH = .15, SHEAVES = 17, TWIST = 6.5 * TAU / SHEAVES, FILL = .4, PARTS = 12;
  const cosYaw = Math.cos(YAW);
  let sinYaw;
  const cosPitch = Math.cos(PITCH), sinPitch = Math.sin(PITCH);
  // The middle angle nearest the viewer. Its two strings cross at the front.
  const FRONT = Math.atan2(cosYaw * cosPitch, sinPitch);
  let width, height, full, small, cx, cy, half, rho, row, strings, lines;
  function compose() {
    const w = G.cssW, h = G.cssH, fullscreen = isFullscreen();
    if (w === width && h === height && full === fullscreen) return;
    width = w; height = h; full = fullscreen; small = w <= 640;
    const left = small ? 18 : Math.max(32, .052 * w), fw = w - 2 * left;
    const top = full ? 68 : 42, bottom = P.WALL_Y * h - 56, fh = Math.max(1, bottom - 16 - top);
    cx = w / 2;
    cy = top + fh / 2;
    row = bottom - 2;
    half = (small ? .4 : .433) * fw;
    // On a phone turn the other end forward, which moves the pinned crossing
    // clear of the start control.
    const lean = Math.sin(YAW);
    sinYaw = small ? -lean : lean;
    // Keep both tilted end rings inside the field, on a tall screen too.
    const tilt = half * lean * sinPitch;
    rho = Math.max(1, Math.min((small ? .42 : .46) * (fh + 16), fh / 2 - tilt - 3,
      (fw / 2 - half * cosYaw) / lean - 2));
    view.scale = 2 / Math.min(w, h);
    view.lineWidth = small ? .84 : Math.min(1.1, .84 + .00016 * w);

    const count = w > 1600 ? 11 : 7;
    if (count === strings) return;
    strings = count;
    lines = new LineBuf(4 * SHEAVES * strings * PARTS);
  }

  // Project (axial position v, cross-section y, z) to the stage.
  const px = (v, z) => cx + half * v * cosYaw + z * sinYaw;
  const py = (v, y, z) => cy - y * cosPitch + (z * cosYaw - half * v * sinYaw) * sinPitch;

  function ruling(twist, dye, roll, dose) {
    const near = rho * Math.cos(twist / 2), far = rho * Math.sin(twist / 2);
    for (let k = 0; k < SHEAVES; k++) for (let i = 0; i < strings; i++) {
      const g = roll + TAU * (k + FILL * (i / (strings - 1) - .5)) / SHEAVES;
      const c = Math.cos(g), s = Math.sin(g);
      let x, y;
      for (let j = 0; j <= PARTS; j++) {
        const v = 2 * j / PARTS - 1;
        const a = near * c - v * far * s, b = near * s + v * far * c;
        const nx = px(v, b), ny = py(v, a, b);
        if (j) {
          // Facing is taken at the middle of the part, across the axis only.
          const m = v - 1 / PARTS, ma = near * c - m * far * s, mb = near * s + m * far * c;
          const face = .5 + .5 * (ma * sinPitch + mb * cosYaw * cosPitch) / rho;
          lines.seg(x, y, 0, nx, ny, 0, dye, dose * (.12 + .72 * Math.max(0, face) ** 1.6));
        }
        x = nx; y = ny;
      }
    }
  }

  function renderGL(PP) {
    compose();
    const s = sample(), p = pose(s), twist = TWIST * Math.cos(PI * p.sigma);
    const roll = p.roll + TAU * p.shift / SHEAVES;
    // On hold the strips step back so that the two coloured lines lead.
    const dose = (G.light ? .65 : 1) * (small ? .84 : 1) * (s.held ? G.light ? .7 : .82 : 1);
    lines.clear();
    ruling(twist, C.pink, roll, dose);
    ruling(-twist, C.mint, roll, dose);
    PP.gfx.drawLines(lines.a, lines.n, 'LINES', view);
  }

  const POWERS = ['F', 'F²', 'F³', 'F⁴'];
  let readout, lastStep, lastN, lastTrade, lastHeld;
  function getReadout() {
    const s = sample();
    if (lastStep === s.step && lastN === s.n && lastTrade === s.trade && lastHeld === s.held) return readout;
    lastStep = s.step; lastN = s.n; lastTrade = s.trade; lastHeld = s.held;
    const head = `q = ${s.q} · ` + (s.held ? 'no trade' : `trade ${s.trade} of ${s.n}`);
    const prod = `${s.points} points · fixed rank ${s.fixedRank}`;
    readout = { head, prod,
      tapePre: `${s.points} = ${s.q}² + `, tapeCur: String(s.trace), tapePost: ` · ${s.q} + 1`,
      coordName: s.held ? 'Release to let them trade' : 'Hold to keep each family',
      ariaLabel: `${rec.title}. Step ${s.step}. Frobenius applied ${s.n} ${s.n === 1 ? 'time' : 'times'}, ` +
        `field with ${s.q} elements. ${s.points} points. ` +
        (s.fixedRank === 1 ? 'The fixed classes have rank one, spanned by the sum of the two families. '
          : 'The fixed classes have rank two, spanned by both families. ') +
        `The cross stands for the plane cut w = 0. Its two lines are ${s.cutLines ? 'each kept' : 'exchanged'}.` };
    return readout;
  }

  // One line of the cut w = 0, drawn through the front of the waist. Released,
  // only its ends carry the family colour: Frobenius fixes the pair as a sum.
  // Held, each line is fixed on its own and keeps its colour along the whole arm.
  function arm(d, twist, dye, held) {
    const near = rho * Math.cos(twist / 2), far = rho * Math.sin(twist / 2);
    const c = Math.cos(FRONT), s = Math.sin(FRONT);
    const X = v => px(v, near * s + v * far * c);
    const Y = v => py(v, near * c - v * far * s, near * s + v * far * c);
    const inner = held ? 0 : .7;
    d.line(X(-1), Y(-1), X(-inner), Y(-inner), dye, 1);
    d.line(X(inner), Y(inner), X(1), Y(1), dye, 1);
    if (inner) d.line(X(-inner), Y(-inner), X(inner), Y(inner), ink, 1);
  }

  function drawOverlayExtra(d) {
    compose();
    const s = sample(), text = getReadout();
    if (full) d.caption(text.head, text.prod, ink);
    else {
      const head = width >= 330 ? text.head
        : `q=${s.q} · ` + (s.held ? 'no trade' : `trade ${s.trade}/${s.n}`);
      d.label(head, d.left, 26, ink);
      d.label(small ? `${s.points} points · rank ${s.fixedRank}` : text.prod, d.right, 26, ink, 1, true);
    }
    const twist = TWIST * Math.cos(PI * pose(s).sigma);
    d.ctx.lineWidth = small ? 2 : 2.2;
    arm(d, twist, pink, s.held);
    arm(d, -twist, mint, s.held);
    d.ctx.lineWidth = d.hair;
    const waist = rho * Math.cos(twist / 2);
    const y = waist * Math.cos(FRONT), z = waist * Math.sin(FRONT);
    d.mark(px(0, z), py(0, y, z));
    // The surface on the left. Its plane cut, which names the cross, on the right.
    const form = s.held ? 'xy' : 'x² + xy + y²';
    const surface = form + ' = zw', cut = `w = 0: ${form} = 0`;
    const action = `${POWERS[s.bar]} ${s.cutLines ? 'keeps' : 'swaps'} its lines`;
    if (!small) {
      d.label(surface + ' · schematic', d.left, row, muted);
      d.label(cut + ' · ' + action, d.right, row, ink, 1, true);
      return;
    }
    // Two rows between the lower rim and the lowest label line. Under 330 px
    // the cut keeps only its plane; the surface equation stands above it.
    const upper = d.bottom - d.step, wide = width >= 330;
    d.label(surface, d.left, upper, muted);
    d.label(wide ? cut : 'schematic', d.right, upper, wide ? ink : muted, 1, true);
    if (wide) d.label('schematic', d.left, d.bottom, muted);
    d.label(wide ? action : 'cut w = 0 · ' + action, d.right, d.bottom, ink, 1, true);
  }

  return Object.assign(pl, {
    startRight: true, // The opening crossing sits at the middle of the stage.
    film, step: film.step, init: compose, renderGL, drawOverlayExtra, getSpectrum, getReadout,
    getNotesHTML() {
      return '<h3>The claim</h3><p>Take a smooth proper variety over a finitely generated field of characteristic p > 0. ' +
        'A divisor defined over that field gives a Galois-fixed class in degree-two étale cohomology with Tate twist one. ' +
        'The preprint claims that, with rational ℓ-adic coefficients for any prime ℓ ≠ p, these divisor classes span ' +
        'all the fixed classes. The two surfaces here are classical examples where this is already known.</p>' +
        '<h3>Two families of lines</h3><p>Over a large enough field both quadrics carry two families of lines. All ' +
        'lines of one family have the same class. On x² + xy + y² = zw over F₂, Frobenius exchanges the two classes. ' +
        'It fixes their sum, the class of a plane section, and its multiples. The fixed classes have rank 1. ' +
        'On xy = zw each class is fixed and the rank is 2. The rank is the number of independent fixed classes, ' +
        'not the number of classes.</p>' +
        '<h3>What the cross stands for</h3><p>Cut each surface by the plane w = 0. The cut is a divisor defined over F₂. ' +
        'It consists of two lines, one from each family, meeting at the point [0:0:1:0] in the coordinates x, y, z, w. ' +
        'On the first surface it is x² + xy + y² = 0. This has no nonzero solution over F₂ or F₈, so Frobenius ' +
        'exchanges the two lines there while the pair stays fixed. Over F₄ and F₁₆ it factors and each line is defined. ' +
        'On the second surface the cut is xy = 0, the lines x = 0 and y = 0, and each is fixed from the start. ' +
        'The cross is white where only the pair is fixed over F₂, and coloured on hold.</p>' +
        '<h3>Reading the bars</h3><p>Bar n applies Frobenius n times, which is the Frobenius of the field with ' +
        'q = 2ⁿ elements. An odd number of trades leaves the classes exchanged and an even number restores them. ' +
        'Each finished trade exchanges the pink and mint stripes at the rims. ' +
        'Compare the end of a bar with its own beginning. The drawing carries its colours from bar to bar, making ' +
        'ten trades in all, so the colours on the stage show a running total and not the power n alone. ' +
        'Hold the drawing or H for xy = zw. The strings then move only within their own family.</p>' +
        '<h3>Counting points</h3><p>The surface has q² + tq + 1 points over the field with q elements. Here t is the ' +
        'trace of that Frobenius on the two classes: 0 if it exchanges them and 2 if it fixes both. Away from the plane ' +
        'w = 0, x and y determine z, which gives q² points. The cross accounts for the other tq + 1. The first surface has ' +
        '5, 25, 65 and 289 points for q = 2, 4, 8 and 16. The second has 9, 25, 81 and 289. Over the fields with ' +
        '4 and 16 elements the first surface also has both families, so the counts agree.</p>' +
        '<h3>What is not shown</h3><p>The hourglass is a schematic, not a plot of either equation in real space or a set ' +
        'of points over a finite field. Its crossing stands for [0:0:1:0] and is not placed by coordinates. ' +
        'The drum halfway through a trade is only a passing position. Two quadrics do not test the general theorem. ' +
        'The checked Lean statements for divisors cover smooth projective schemes of dimension at most two over ' +
        'finite fields, with rational and integral ℓ-adic coefficients. The extension to any dimension and to finitely ' +
        'generated fields rests on the preprint.</p>';
    },
    getDebugMetrics() {
      const s = sample(), text = getReadout(), p = pose(s);
      return { id, family, accent, label, param: s.step, u: s.phase, formula: text.head,
        detail: text.prod, value: s.points, lines: lines ? lines.n / 2 : 0,
        metrics: { ...s, shownSigma: p.sigma, shownShift: p.shift, half, rho, strings,
          waist: rho * Math.cos(TWIST * Math.cos(PI * p.sigma) / 2) }, ...film.metrics() };
    }
  });
}
