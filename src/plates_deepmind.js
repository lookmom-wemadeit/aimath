/* ───────── Plate 01 · Forty-Seven Products (AlphaTensor · 2022-10-05) ───────── */
{
  // 47 interleaved triples (u, v, w) of 16-bit support masks: the 4,4,4 witness over F2.
  const MASKS = [4,256,19,100,2192,4098,84,1029,258,68,3477,2,1,1,261,257,923,4,1281,770,20,871,144,4096,12290,69,264,24578,800,24,8194,885,8,12375,5,256,25863,768,16,4096,12358,3080,36872,12290,3288,32776,29698,3240,769,152,4100,39432,12288,34000,2568,12320,49364,2056,47136,49252,32,22720,40962,168,20544,43778,49160,21504,2984,49240,1024,800,18472,22560,32800,1024,39426,100,136,53320,42498,152,36872,30210,27144,32,32912,49320,20480,35616,8,4096,31711,3080,38912,28772,4368,14,1024,12456,64,35072,34944,57344,33824,3176,2048,12320,17472,3584,32,8736,224,32768,2,16,4105,3224,36864,29728,16384,22048,168,16,37900,1538,920,8,21504,4744,12360,33792,512,12456,49156,33816,37890,1056,38152,2,1104];
  const RANK = 47, HB = .64, PIT = 2 * HB * .94 / 15;
  const NU = 80, NV = 24;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const pop = (x) => {
    x -= (x >>> 1) & 0x55555555;
    x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
    return Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
  };
  const popArr = (a) => { let n = 0; for (let i = 0; i < a.length; i++) n += pop(a[i]); return n; };

  const UM = new Uint16Array(RANK), VM = new Uint16Array(RANK), WM = new Uint16Array(RANK);
  for (let r = 0; r < RANK; r++) { UM[r] = MASKS[3 * r]; VM[r] = MASKS[3 * r + 1]; WM[r] = MASKS[3 * r + 2]; }

  // Target: ones at (4i+j, 4j+k, 4k+i). A cell (a,b,c) is bit a*256+b*16+c of 4096.
  const TARGET = new Uint32Array(128);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) {
    const c = ((4 * i + j) << 8) | ((4 * j + k) << 4) | (4 * k + i);
    TARGET[c >> 5] |= 1 << (c & 31);
  }
  // Every prefix tensor and its Hamming distance to the target.
  const PRE = [new Uint32Array(128)];
  const RES = new Int32Array(RANK + 1), ONES = new Int32Array(RANK + 1);
  const PROD = new Int32Array(RANK);
  let maxProd = 0;
  for (let r = 0; r < RANK; r++) {
    const next = PRE[r].slice();
    for (let a = 0; a < 16; a++) if ((UM[r] >> a) & 1)
      for (let b = 0; b < 16; b++) if ((VM[r] >> b) & 1) next[a * 8 + (b >> 1)] ^= WM[r] << ((b & 1) * 16);
    PRE.push(next);
    PROD[r] = pop(UM[r]) * pop(VM[r]) * pop(WM[r]);
    if (PROD[r] > maxProd) maxProd = PROD[r];
  }
  for (let r = 0; r <= RANK; r++) {
    let d = 0;
    for (let i = 0; i < 128; i++) d += pop((PRE[r][i] ^ TARGET[i]) >>> 0);
    RES[r] = d; ONES[r] = popArr(PRE[r]);
  }
  const TARGET_ONES = popArr(TARGET);
  const bitOf = (t, c) => (t[c >> 5] >>> (c & 31)) & 1;
  const CERT = RES[RANK] === 0 && TARGET_ONES === 64;

  const C = P.COLORS;
  const S = {
    P: null, rf: RANK, ref: 0, userYaw: 0, userPitch: 0, drag: false, x0: 0, r0: 0,
    lines: new LineBuf(4300), pts: new PtBuf(750),
    hb: new Float32Array(3), tip: new Float32Array(3), tmp: {}, spec: null, specKey: ''
  };
  const nInt = () => clamp(Math.round(S.rf), 0, RANK);

  const arc = (t, keys) => { let s = 0; for (const [h, w, d] of keys) s += d * rush(t, h, w); return s; };
  const film = makeFilm(S, 12, 3.2, 8.8,
    ['I · COUNT', 'II · CANCEL', 'III · LOCK'], ['rf', 'ref'],
    -38, 2, .14, 3.8, [[.35, 2], [3.2, 2.6], [6, 2.2], [8.8, 2.6], [11.3, 2.6]], t => {
      // Rewind to the empty loom, then audition every outer product in order.
      S.rf = RANK * (1 - rush(t, 3.2, .55) + rush(t, 6.2, 2.3));
      S.ref = bank(t, 1.7, 1.4);
      S.pitch = DEG * (24 + arc(t, [[1.3, .9, 9], [3.2, .8, -26], [6, 1.6, 20], [8.8, 1, -9], [10.9, 1, 6]]));
      S.roll = DEG * (-5 + 12 * bank(t, 3.4, 1.1) - 9 * bank(t, 6.4, 1.6) + 7 * bank(t, 9.2, 1.1));
      S.zoom = .64 + .06 * bank(t, 1.9, 1.5) + .08 * bank(t, 9.8, 1.9) - .05 * bank(t, 5.6, 1.5);
      S.lens = .2 + .1 * bank(t, 3.3, 1.2) + .08 * bank(t, 9.5, 1.5);
      S.energy = .94 + .08 * bank(t, 5.9, 2.5) + .1 * bank(t, 10, 1.9);
      S.lead = .045 + .02 * bank(t, 3.3, 1.2);
    });

  const cx = (i) => (i - 7.5) * PIT;
  const MASK3 = [UM, VM, WM], tooth = [C.sky, C.pink, C.mint], roles = [3, 1, 2];
  // Each selvage curls round its own lattice edge. The sixteen warp threads
  // leave the inner hem at the exact coordinates of the corresponding mask.
  function comb(k, t, v, p) {
    const h = t / HB, arch = 1 - h * h, bend = Math.sin(PI * v);
    const r = .55 + .24 * v + .18 * arch + .075 * bend;
    const twist = .36 * h + .35 * (2 * v - 1);
    p[k] = t * (1 + .38 * v);
    p[(k + 1) % 3] = -r * Math.cos(PI / 4 + twist);
    p[(k + 2) % 3] = r * Math.sin(PI / 4 + twist);
  }
  function curtain(k) {
    return (u, v, o) => {
      comb(k, (2 * u - 1) * HB, v, S.tip);
      o.x = S.tip[0]; o.y = S.tip[1]; o.z = S.tip[2]; o.role = roles[k];
      o.alpha = .55 + .45 * v;
    };
  }
  // A support-weighted silk sheet for each changing w slice. Only the
  // transition has radiance; at every settled prefix the veil is absent.
  function veil(u, v, o) {
    const i = Math.round(15*u), j = Math.round(15*v);
    o.x = cx(i); o.y = cx(j); o.z = .025 * Math.sin(TAU * (u - v));
    o.role = 1;
    o.alpha = ((UM[S.term] >> i) & 1) * ((VM[S.term] >> j) & 1);
  }
  function interference(o) {
    const term = Math.floor(S.rf), t = sm(S.rf - term);
    if (!t) return;
    if (S.term !== term) {
      S.term = term;
      G.fillGridVerts(15, 15, veil, S.veil, false, false);
    }
    o.material = MATERIAL.glass; o.energy = 4.8 * t * (1 - t) / Math.sqrt(pop(WM[term]));
    for (let k = 0; k < 16; k++) if ((WM[term] >> k) & 1) {
      o.center[2] = -cx(k);
      G.drawSilkMesh(S.veil, S.veilIdx, S.veilIdx.length, o);
    }
    o.center[2] = 0;
  }
  function weave(k, a, b, s) {
    const L = S.lines, pts = S.pts, mesh = S.wings[k], col = tooth[k];
    const m = a > 0 ? MASK3[k][a - 1] : 0, n = b > 0 ? MASK3[k][b - 1] : 0;
    for (let u = 1; u <= NU; u++) {
      const j = (u * (NV + 1) + NV) * 13, i = j - (NV + 1) * 13;
      L.seg(mesh[i], mesh[i+1], mesh[i+2], mesh[j], mesh[j+1], mesh[j+2], col, 1.45);
    }
    for (let p = 0; p < 16; p++) {
      const on = mix((m >> p) & 1, (n >> p) & 1, s), t = cx(p), tip = S.tip;
      comb(k, t, 0, tip);
      if (on) {
        const x = tip[0], y = tip[1], z = tip[2];
        tip[(k + 1) % 3] = tip[(k + 2) % 3] = 0;
        L.seg(x, y, z, tip[0], tip[1], tip[2], col, .82 * on);
        pts.add(tip[0], tip[1], tip[2], col, 1.38 * on, 8);
        comb(k, t, 0, tip);
      }
      for (let j = 1; j <= NV; j++) {
        const x = tip[0], y = tip[1], z = tip[2];
        comb(k, t, j / NV, tip);
        L.seg(x, y, z, tip[0], tip[1], tip[2], col, .42 + 1.35 * on);
      }
      pts.add(tip[0], tip[1], tip[2], col, .9 + .58 * on, 5 + 5 * on);
    }
  }
  function composeScene(drift) {
    const L = S.lines, pts = S.pts;
    L.clear(); pts.clear();
    const size = Math.min(1, G.cssW / 530);
    const rf = clamp(S.rf, 0, RANK), a = Math.floor(rf), b = Math.min(a + 1, RANK);
    const s = sm(rf - a), flash = 4 * s * (1 - s), A = PRE[a], B = PRE[b];
    let cancelling = false;
    for (let k = 0; k < 3; k++) weave(k, a, b, s);
    // Walk only occupied, changing or target bits. The flash belongs to the
    // XOR transition, never to a vanished cell in the settled prefix.
    for (let i = 0; i < 128; i++) {
      let bits = A[i] | B[i] | TARGET[i];
      while (bits) {
        const c = i * 32 + 31 - Math.clz32(bits & -bits);
        bits &= bits - 1;
        const x = cx(c >> 8), y = cx((c >> 4) & 15), z = cx(c & 15);
        const old = bitOf(A, c), next = bitOf(B, c), target = bitOf(TARGET, c), w = mix(old, next, s);
        if (target) {
          const lit = .5 + .5 * Math.cos(TAU * (x + y - z - drift * .25));
          pts.add(x, y, z, C.ice, .56 + .82 * w, 4 + 3 * w);
          if (w > 0) {
            pts.add(x, y, z, C.mint, .42 * w, 17 * size);
            pts.add(x, y, z, C.sky, 1.95 * w, (12 + 11 * lit) * w * size);
          }
        } else if (w > 0) pts.add(x, y, z, C.pink, 1.25 * w, 6);
        // Only a 1 -> 0 off the target is a cancelled pink coefficient.
        // The three incoming threads stop within this cell, even when paused.
        if (old && !next && !target) {
          cancelling = true;
          const reach = PIT * (.84 - .16 * s), light = 2.12 * (1 - sm((s - .8) * 5));
          L.seg(x - reach, y, z, x, y, z, tooth[0], light);
          L.seg(x, y - reach, z, x, y, z, tooth[1], light);
          L.seg(x, y, z - reach, x, y, z, tooth[2], light);
          if (flash) pts.add(x, y, z, C.white, 1.85 * flash, 11);
        } else if (old !== next && flash) {
          pts.add(x, y, z, next === target ? C.mint : C.pink, .64 * flash, 13);
        }
      }
    }
    // One thread per pair of supported coordinates, through the third axis.
    for (let k = 0; k < 3; k++) {
      const m = (k + 1) % 3, n = (k + 2) % 3, p = S.tip;
      for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) {
        const prev = a && (MASK3[m][a-1] >> i) & (MASK3[n][a-1] >> j) & 1;
        const next = b && (MASK3[m][b-1] >> i) & (MASK3[n][b-1] >> j) & 1;
        const active = mix(prev, next, s), seat = (i & 3) === (j >> 2);
        if (!seat && !active) continue;
        p[m] = cx(i); p[n] = cx(j); p[k] = -HB;
        const x = p[0], y = p[1], z = p[2]; p[k] = HB;
        const power = cancelling ? .035 + .12 * active : .095 + .42 * active;
        L.seg(x, y, z, p[0], p[1], p[2], active ? tooth[k] : C.ice, power);
      }
    }
    comb(2, 0, 1, S.hb);
    pts.add(S.hb[0], S.hb[1], S.hb[2], C.floss, 2.55, 30);
  }

  P.registerPlate({
    id: 'alphatensor', title: 'Forty-Seven Products',
    subtitle: 'Multiplying four-by-four matrices with fewer products.',
    date: '2022-10-05', lab: 'DEEPMIND', system: 'AlphaTensor', status: 'Peer-reviewed',
    accent: 'sky', discrete: true,
    paperTitle: 'Discovering faster matrix multiplication algorithms with reinforcement learning',
    paperUrl: 'https://www.nature.com/articles/s41586-022-05172-4',
    paramMin: 0, paramMax: RANK, paramDefault: RANK, paramLabel: 'r',
    rulerTicks: [0, 10, 20, 30, 40, 47].map((v) => ({ pos: v / RANK, label: String(v), major: v === 0 || v === RANK })),
    detents: [0, 1],

    init(PP) {
      S.P = PP;
      const gfx = PP.gfx;
      S.idx = gfx.buildGridIndices(NU, NV);
      S.veil = new Float32Array(16 * 16 * 13);
      S.veilIdx = gfx.buildGridIndices(15, 15);
      S.wings = [0, 1, 2].map(k => {
        const v = new Float32Array((NU + 1) * (NV + 1) * 13);
        gfx.fillGridVerts(NU, NV, curtain(k), v, false, false);
        return v;
      });
      S.spec = { c: new Float32Array(11), s: new Float32Array(11), accent: 'sky',
        voices: [tone('235 Hz · 47 products', 235, -.38), tone('245 Hz · 49 products', 245, .38), tone('320 Hz · 64 products', 320, 0)] };
      this.reset();
    },
    reset() { S.drag = false; film.reset(); },
    film, step: film.step,
    setParam(v) { S.rf = clamp(Math.round(v), 0, RANK); film.take(); },
    getParam() { return S.rf; },
    getSeedU() { return clamp(S.rf / RANK, 0, 1); },

    onPointerDown(x, y) {
      if (!S.view) return false;
      const p = project(S.view, S.hb[0], S.hb[1], S.hb[2], S.tmp);
      if (Math.hypot(p.cssX - x, p.cssY - y) > 46) return false;
      S.drag = true; S.x0 = x; S.r0 = S.rf;
      return true;
    },
    onPointerMove(x, y, dx, dy, W) {
      if (!S.drag) return;
      S.rf = clamp(Math.round(S.r0 + (x - S.x0) / (.42 * W) * RANK), 0, RANK);
    },
    onPointerUp() { S.drag = false; },
    onOrbit(dx, dy) {
      S.userYaw += dx * .006;
      S.userPitch = clamp(S.userPitch + dy * .006, -1.2, 1.2);
    },

    renderGL(PP, drift) {
      const gfx = PP.gfx;
      const o = aim(S, S.zoom, 0, 0, 0, S.lead, false, 26);
      for (let i = 0; i < 8; i++) fit(o, i & 1 ? HB : -HB, i & 2 ? HB : -HB, i & 4 ? HB : -HB);
      for (const v of S.wings) for (let j = 0; j < v.length; j += 13) fit(o, v[j], v[j+1], v[j+2]);
      o.time = drift;
      composeScene(drift);
      interference(o);
      o.material = MATERIAL.petal; o.energy = 1.08;
      for (let k = 0; k < 3; k++) {
        o.section = -1.5 + .51 * Math.cos(PI * drift * .5 + TAU * k / 3);
        gfx.drawSilkMesh(S.wings[k], S.idx, S.idx.length, o);
      }
      gfx.drawLines(S.lines.a, S.lines.n, 'LINES', o);
      gfx.drawPoints(S.pts.a, S.pts.n, o);
      const pr = project(o, S.hb[0], S.hb[1], S.hb[2], S.tmp);
      gfx.drawTetherNDC(pr.ndcX, pr.ndcY, C.floss, .55);
    },

    drawOverlayExtra(d) {
      const n = nInt(), res = RES[n], done = n === RANK && res === 0;
      d.caption('T = ⊕ᵣ uᵣ ⊗ vᵣ ⊗ wᵣ  over F₂',
        done ? '47 products · 0 wrong coefficients' : n + ' products · ' + res + ' wrong coefficient' + (res === 1 ? '' : 's'),
        done ? foam : res ? floss : ice, done ? 1 : .6);
      if (!d.small) d.x -= 24;
      const x = d.x, top = Math.max(.29 * d.w, d.top), span = .32 * d.w;
      const yv = (v) => top + span * (1 - v / 64);
      d.line(x, yv(0), x, yv(64), muted);
      const marks = [[64, '64', sky], [49, '49', floss], [47, '47', foam]];
      const names = ['school 4³', 'Strassen²', 'AlphaTensor'];
      for (let i = 0; i < 3; i++) {
        const y = yv(marks[i][0]);
        d.tick(y, marks[i][2]);
        d.row(y, d.small ? marks[i][1] : marks[i][1] + ' ' + names[i], marks[i][2]);
      }
      d.flush();
      const yn = yv(n);
      d.line(x - 7, yn, x + 7, yn, ink, 1);
      d.label('r = ' + n, d.right, yv(0) + d.step * 1.1, ink, 1, true);
      d.label('residual ' + res, d.right, yv(0) + d.step * 2.2, res ? floss : foam, 1, true);
      if (!d.small && S.view) {
        const rows = [['uᵣ', sky], ['vᵣ', pink], ['wᵣ', mint]];
        const tip = S.tip, v = S.view, al = n ? 1 : .25;
        for (let k = 0; k < 3; k++) {
          comb(k, cx(8), 1, tip);
          const p = d.at(v, tip, 0);
          d.row(p.cssY + (k - 1) * 26, rows[k][0], rows[k][1], p, al, 'comb ' + 'xyz'[k]);
        }
        d.flush(d.left + 83, 40);
      }
    },

    getSpectrum() {
      const n = nInt(), key = S.rf + '|' + S.ref;
      if (S.specKey === key) return S.spec;
      S.specKey = key;
      const sp = S.spec, c = sp.c, s = sp.s;
      const lock = sm((S.rf - 44) / 3), pres = Math.max(S.ref, 1 - lock);
      c[1] = .18; c[2] = .12; c[4] = .08; c[8] = .04;
      s[3] = .05 * Math.min(1, 2 * RES[n] / 64);
      sp.voices[0].c = .12 * clamp(S.rf / RANK, 0, 1);
      sp.voices[1].c = .1 * pres;
      sp.voices[2].c = .08 * pres;
      limitSpectrum(sp);
      return sp;
    },
    getReadout(compact) {
      const n = nInt(), res = RES[n];
      return {
        head: compact ? 'T = ⊕ᵣ uᵣ⊗vᵣ⊗wᵣ · F₂' : 'T = ⊕ᵣ uᵣ ⊗ vᵣ ⊗ wᵣ · 4×4 matrix product over F₂',
        prod: n + ' products · ' + res + ' wrong coefficient' + (res === 1 ? '' : 's') + ' · target has ' + TARGET_ONES + ' ones',
        tapePre: '4×4 · F₂ · ', tapeCur: 'r=' + n,
        tapePost: compact ? ' · Δ=' + res : ' · residual ' + res + ' of 4096',
        markCh: ('4×4 · F₂ · ').length - .25,
        coordName: 'PRODUCTS ' + n + ' / 47',
        ariaLabel: 'Forty-Seven Products. ' + n + ' of 47 outer products applied; ' + res + ' wrong coefficients out of 4096.'
      };
    },
    getNotesHTML() {
      return '<h3>What the paper reports</h3>' +
        '<p>AlphaTensor (DeepMind, <em>Nature</em>, 5 October 2022) searched for decompositions of the matrix-multiplication tensor with reinforcement learning. For 4×4 matrices over the field with two elements it found 47 scalar products, improving the 49 obtained by applying Strassen’s 2×2 algorithm twice. Over the integers or reals the best known count then remained 49 (a later, separate result gives 48 over the complex numbers; see plate 03). The factorisations are public: <a href="https://github.com/google-deepmind/alphatensor/tree/main/algorithms" target="_blank" rel="noopener">google-deepmind/alphatensor</a>.</p>' +
        '<h3>What this page computes</h3>' +
        '<p>The 141 numbers embedded here are 47 triples of 16-bit masks, taken from the published <code>factorizations_f2</code> 4,4,4 witness. In the browser each triple’s outer product is XOR-ed into a 4096-bit tensor; all 48 prefix tensors are cached, and every coefficient is compared with the target whose ones sit at (4i+j, 4j+k, 4k+i), i, j, k = 0…3. This is the 4×4 multiplication tensor in the published convention, with the third index transposed. The check reports the final residual (0 wrong coefficients) and the target’s 64 ones.</p>' +
        '<p class="mono">T = ⊕ᵣ uᵣ ⊗ vᵣ ⊗ wᵣ · r = 1…47 · residual(47) = 0</p>' +
        '<p>This verifies a 47-term decomposition over F₂. It is not a proof that 47 is the minimum rank.</p>' +
        '<h3>What the glass illustrates</h3>' +
        '<p>The block is a literal 16×16×16 lattice. The ruler (or a horizontal drag on the floss handle at the front comb) applies the first r products. Mint points are cells whose prefix parity equals the target, ice seats are target cells not yet set, pink points are wrong coefficients that later products must cancel. The three silk combs show the support masks of the latest product; its Cartesian product flashes white through a pink veil as those cells switch. Cancellation is a parity effect; the glass does not interpolate counts.</p>' +
        '<h3>What you hear</h3>' +
        '<p>Harmonics of 110 Hz at weights 0.18, 0.12, 0.08, 0.04 for n = 1, 2, 4, 8, plus voices at 5 × (47, 49, 64) = 235, 245 and 320 Hz. The 235 Hz voice follows r/47. The 245 and 320 Hz reference voices sound while the tensor is unsolved and retire once the witness locks. A 330 Hz quadrature partial grows with the number of wrong coefficients.</p>' +
        '<p>Primary sources: <a href="https://www.nature.com/articles/s41586-022-05172-4" target="_blank" rel="noopener">Nature article</a>, <a href="https://github.com/google-deepmind/alphatensor" target="_blank" rel="noopener">repository</a> (Apache-2.0).</p>';
    },
    getDebugMetrics() {
      const n = nInt();
      return {
        rank: RANK, targetOnes: TARGET_ONES, residual47: RES[RANK], onesAt47: ONES[RANK], certPass: CERT,
        products: n, residual: RES[n], onesAtN: ONES[n], prefixResiduals: Array.from(RES),
        maxProductCells: maxProd, tensorSide: 16, ref: S.ref, ...film.metrics()
      };
    }
  });
}

/* ───────── Plate 02 · No Three on a Line (FunSearch · 2023-12-14) ───────── */
{
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const WORDS = 6561, CAP = 512, HOPS = 14;
  const NU = 48, NV = 80, ARC = 40;
  // Exact port of build_512_cap() from the published notebook. Words are indexed
  // v[0]·3⁷ + … + v[7], the order of itertools.product(range(3), repeat=8).
  const supMask = (a) => a.reduce((m, i) => m | (1 << i), 0);
  function buildCap() {
    const S16 = [[0, 1, 2, 3], [0, 1, 2, 5], [0, 3, 6, 7], [0, 5, 6, 7], [1, 3, 4, 6], [1, 4, 5, 6], [2, 3, 4, 7], [2, 4, 5, 7]].map(supMask);
    const S8 = [[0, 1, 2, 7], [0, 1, 2, 6], [0, 1, 3, 7], [0, 1, 6, 7], [0, 1, 5, 7], [0, 2, 3, 6], [0, 2, 6, 7], [0, 2, 5, 6],
      [1, 2, 4, 7], [1, 2, 4, 6], [1, 3, 4, 7], [1, 4, 6, 7], [1, 4, 5, 7], [2, 3, 4, 6], [2, 4, 6, 7], [2, 4, 5, 6]].map(supMask);
    const Z5 = [[0, 4, 7], [0, 2, 4], [0, 1, 4], [0, 4, 6], [1, 2, 6], [2, 6, 7], [1, 2, 7], [1, 6, 7]].map(supMask);
    const w8 = [], w4 = [], w42 = [], w5 = [], d = new Int8Array(8);
    for (let idx = 0; idx < WORDS; idx++) {
      let m = idx, sup = 0, wt = 0;
      for (let i = 7; i >= 0; i--) { d[i] = m % 3; m = (m - d[i]) / 3; if (d[i]) { sup |= 1 << i; wt++; } }
      let refl = 0;
      for (let i = 1; i < 4; i++) if (d[i] === d[8 - i]) refl++;
      if (wt === 8 && refl >= 2) w8.push(idx);
      if (wt === 4 && S16.includes(sup)) w4.push(idx);
      if (wt === 4 && S8.includes(sup) && refl === 1) w42.push(idx);
      if (Z5.includes(255 & ~sup) && refl <= 1 && (d[1] * d[7]) % 3 !== 1 && (d[2] * d[6]) % 3 !== 1) w5.push(idx);
    }
    return [w8, w4, w42, w5];
  }
  const FAM = buildCap();
  const CAPIDX = new Int16Array(CAP);
  { let k = 0; for (const f of FAM) for (const w of f) { if (k < CAP) CAPIDX[k] = w; k++; } }
  const famSizes = FAM.map((f) => f.length);
  const famOf = (i) => i >> 7;

  const MEM = new Uint8Array(WORDS);
  let duplicates = 0;
  for (let i = 0; i < CAP; i++) { if (MEM[CAPIDX[i]]) duplicates++; MEM[CAPIDX[i]] = 1; }
  // z = (−x − y) mod 3 digit-wise, via a 81 × 81 table on base-3 halves of four digits.
  const NEG4 = new Uint8Array(81 * 81);
  for (let a = 0; a < 81; a++) for (let b = 0; b < 81; b++) {
    let r = 0, aa = a, bb = b, p = 1;
    for (let i = 0; i < 4; i++) { r += ((6 - (aa % 3) - (bb % 3)) % 3) * p; aa = (aa / 3) | 0; bb = (bb / 3) | 0; p *= 3; }
    NEG4[a * 81 + b] = r;
  }
  const zOf = (x, y) => NEG4[((x / 81) | 0) * 81 + ((y / 81) | 0)] * 81 + NEG4[(x % 81) * 81 + (y % 81)];
  let pairsChecked = 0, forbiddenHits = 0;
  for (let i = 0; i < CAP; i++) for (let j = i + 1; j < CAP; j++) {
    pairsChecked++;
    if (MEM[zOf(CAPIDX[i], CAPIDX[j])]) forbiddenHits++;
  }
  const CERT = CAP === 512 && famSizes.every((n) => n === 128) && duplicates === 0 && forbiddenHits === 0 && pairsChecked === 130816;

  const digits = (w, out = new Int8Array(8)) => { for (let i = 7; i >= 0; i--) { out[i] = w % 3; w = (w - out[i]) / 3; } return out; };
  const wordStr = (w) => { const d = digits(w); let s = ''; for (let i = 0; i < 8; i++) s += d[i] === 2 ? '2' : d[i]; return s; };
  const nonzero = (w) => { let n = 0; const d = digits(w); for (let i = 0; i < 8; i++) if (d[i]) n++; return n; };
  // In generator order, eight pearls on each of sixteen pleats.
  // Reserve the central aperture for the missing word, even in the folded pose.
  const C = P.COLORS;
  const FCOL = [C.sky, C.pink, C.mint, C.ice], FROLE = [3, 1, 2, 4];

  // The showcase pair opens and closes the film; the hops between them are fixed, deterministic pairs.
  const SHOW = [40, 455];
  const HOPPAIR = [];
  for (let k = 0; k <= HOPS; k++) {
    if (k % HOPS === 0) { HOPPAIR.push(SHOW); continue; }
    const x = (k * 197 + 31) % CAP; let y = (k * 317 + 211 + k * k * 29) % CAP;
    if (y === x) y = (y + 1) % CAP;
    HOPPAIR.push([x, y]);
  }
  const pairRank = (a, b) => { const lo = Math.min(a, b), hi = Math.max(a, b); return lo * (1023 - lo) / 2 + (hi - lo - 1) + 1; };

  const S = {
    P: null, sep: 0, hop: 0, manual: false, mx: SHOW[0], my: SHOW[1], userYaw: 0, userPitch: 0,
    drag: false, lines: new LineBuf(8300), pts: new PtBuf(CAP + 90),
    pa: {}, pb: {}, pw: 0, cur: new Float32Array(CAP * 3), tmp: {}, spec: null, specKey: ''
  };
  const arc = (t, keys) => { let s = 0; for (const [h, w, d] of keys) s += d * rush(t, h, w); return s; };
  const film = makeFilm(S, 12, 3.4, 8.1,
    ['I · SORT', 'II · SEEK', 'III · ABSENT'], ['sep'],
    -26, 2, .14, 3.8, [[.4, 2], [3.4, 2.8], [5.8, 2], [8.1, 2.6], [10.6, 2.6]], t => {
      S.manual = false;
      S.sep = rush(t, 1.7, 1.7) - rush(t, 10.9, 1.1);
      S.hop = HOPS * rush(t, 5.75, 2.35);
      S.yaw = .51 * Math.sin(S.yaw);
      S.pitch = DEG * (16 + arc(t, [[1.4, 1, 8], [3.4, .8, -18], [5.8, 1.6, 16], [8.1, 1, -14], [10.8, 1.1, 8]]));
      S.roll = DEG * (-4 + 9 * bank(t, 3.5, 1.2) - 12 * bank(t, 6, 1.6) + 8 * bank(t, 9.5, 1.2));
      S.zoom = .6 + .06 * bank(t, 2, 1.7) + .08 * bank(t, 6.3, 1.9) + .06 * bank(t, 10, 1.7);
      S.lens = .2 + .1 * bank(t, 3.4, 1.2) + .1 * bank(t, 8.4, 1.5);
      S.energy = .94 + .1 * bank(t, 6, 2.2) + .08 * bank(t, 10, 1.6);
      S.lead = .05;
    });

  // The pair on screen: either the user's, or the hop in progress. B fades in over the last quarter of each hop.
  function pairs() {
    const pa = S.pa, pb = S.pb;
    if (S.manual) { pa.x = S.mx; pa.y = S.my; S.pw = 0; }
    else {
      const k = Math.min(HOPS, Math.floor(S.hop)), f = S.hop - k;
      const A = HOPPAIR[k], B = HOPPAIR[Math.min(HOPS, k + 1)];
      pa.x = A[0]; pa.y = A[1]; pb.x = B[0]; pb.y = B[1];
      S.pw = k >= HOPS ? 0 : sm((f - .7) / .3);
    }
    pa.z = zOf(CAPIDX[pa.x], CAPIDX[pa.y]);
    if (S.pw > 0) pb.z = zOf(CAPIDX[pb.x], CAPIDX[pb.y]);
    return pa;
  }
  const bpos = (i, k) => S.cur[i * 3 + k];
  function wing(f) {
    const sx = f < 2 ? -1 : 1, sy = f & 1 ? -1 : 1;
    return (u, v, o) => {
      const spread = .48 + .52 * S.sep, scallop = Math.sin(PI * v);
      const a = .09 + v * 1.31 + .20 * Math.sin(PI * u);
      const r = .31 + u * (.66 + .29 * scallop + .032 * Math.cos(TAU * 16 * v));
      o.x = sx * (.16 + spread * r * Math.cos(a));
      o.y = sy * (.13 + r * Math.sin(a) * (sy > 0 ? 1.06 : .93));
      o.z = (.18 + .48 * (1 - spread)) * Math.sin(PI * u) + u * (.23 * Math.cos(PI * v) + .052 * Math.cos(TAU * 16 * v)) + .09 * sx * sy;
      o.role = FROLE[f]; o.alpha = .45 + .5 * u;
    };
  }
  const WINGS = [0, 1, 2, 3].map(wing);
  function fan(o, f) {
    const L = S.lines, pts = S.pts, mesh = S.env[f], col = FCOL[f];
    const stride = 13 * (NV + 1);
    if (S.built !== S.sep) G.fillGridVerts(NU, NV, WINGS[f], mesh, false, false);
    for (let i = 0; i < mesh.length; i += 13) fit(o, mesh[i], mesh[i+1], mesh[i+2]);
    for (let j = 0; j <= NV; j++) {
      const k = NU * stride + j * 13;
      if (j) L.seg(mesh[k-13], mesh[k-12], mesh[k-11], mesh[k], mesh[k+1], mesh[k+2], col, 1.75);
      if (j % 5) continue;
      for (let i = j * 13; i < k; i += stride) {
        L.seg(mesh[i], mesh[i+1], mesh[i+2], mesh[i+stride], mesh[i+stride+1], mesh[i+stride+2], col, j % 20 ? .54 : 1.12);
      }
      if (j === NV) continue;
      for (let row = 0; row < 8; row++) {
        const index = f * 128 + j / 5 * 8 + row, i = (6 + row * 6) * stride + j * 13;
        const x = mesh[i], y = mesh[i+1], z = mesh[i+2];
        S.cur[index*3] = x; S.cur[index*3+1] = y; S.cur[index*3+2] = z;
        pts.add(x, y, z, col, .82 + row * .09, (3.7 + .38 * row) * S.px);
        if (row === 7) pts.add(x, y, z, C.white, 1.62, 11 * S.px);
      }
    }
  }
  // Empty central origin where the forbidden third word z = (−x − y) mod 3 never appears.
  const seat = new Float32Array(3);
  // Read clockwise from twelve. Each open sector uses one, two or three
  // equal lengths for trits 0, 1 or 2; the membership seat stays empty.
  const registerR = .139, dial = new Float32Array(64 * 2);
  for (let i = 0; i < 64; i++) {
    dial[2*i] = registerR * Math.sin(TAU*i/64);
    dial[2*i+1] = registerR * Math.cos(TAU*i/64);
  }
  function registerWord(m, word, weight) {
    for (let j = 7; j >= 0; j--, word = (word / 3) | 0) {
      const first = 16*j, end = first + 4 * (1 + word % 3);
      for (let i = first; i < end; i += 2) {
        const x = dial[i], y = dial[i+1], u = dial[i+2], v = dial[i+3];
        S.lines.seg(m[0]*x+m[1]*y, m[3]*x+m[4]*y, m[6]*x+m[7]*y,
          m[0]*u+m[1]*v, m[3]*u+m[4]*v, m[6]*u+m[7]*v, C.floss, 1.72 * weight);
      }
    }
  }
  // Build two tapered blown-glass silk ribbons sweeping from pearls x and y
  // toward the hollow central void, narrowing and dissolving before they can meet.
  function chord(u, v, o) {
    const m = S.view.rotMat, arch = Math.sin(PI * u);
    const th = S.angle + S.bend * .24 * arch + S.exit * (1 - u) * (1 - u);
    const r = mix(registerR + .047, S.length, u);
    const ct = Math.cos(th), st = Math.sin(th), w = (.012 + .068 * arch) * (v - .5);
    const x = r * ct - st * w, y = r * st + ct * w;
    const z = u * S.depth + .15 * arch + .042 * arch * (v - .5);
    o.x = m[0]*x + m[1]*y + m[2]*z;
    o.y = m[3]*x + m[4]*y + m[5]*z;
    o.z = m[6]*x + m[7]*y + m[8]*z;
    o.role = S.role;
    o.alpha = sm(u / .30) * (.22 + .78 * Math.sin(PI * v));
  }
  function mark(o, p, w, slot) {
    if (w < .001) return;
    const m = o.rotMat, pts = S.pts;
    registerWord(m, p.z, w);
    for (let k = 0; k < 2; k++) {
      const i = k ? p.y : p.x, x = bpos(i, 0), y = bpos(i, 1), z = bpos(i, 2);
      const a = m[0]*x + m[3]*y + m[6]*z, b = m[1]*x + m[4]*y + m[7]*z;
      S.angle = Math.atan2(b, a); S.length = Math.hypot(a, b);
      S.depth = m[2]*x + m[5]*y + m[8]*z;
      S.bend = k ? -.78 : .78; S.role = k ? 5 : 4;
      // Separate close approaches on the shorter arc, without moving a bead
      // or the register. The centre remains vacant even for neighbouring words.
      if (!k) {
        const u = bpos(p.y, 0), v = bpos(p.y, 1), t = bpos(p.y, 2);
        const da = Math.atan2(m[1]*u + m[4]*v + m[7]*t, m[0]*u + m[3]*v + m[6]*t) - S.angle;
        const gap = Math.atan2(Math.sin(da), Math.cos(da));
        S.spread = .5 * Math.max(0, .61 - Math.abs(gap)) * (gap < 0 ? 1 : -1);
      }
      S.exit = k ? -S.spread : S.spread;
      const verts = S.sails[slot*2+k], col = k ? C.floss : C.ice;
      G.fillGridVerts(ARC, 8, chord, verts, false, false);
      o.material = MATERIAL.petal; o.section = -1.5 - .49 * Math.cos(PI * o.time); o.energy = .85 * w;
      G.drawSilkMesh(verts, S.sailIdx, S.sailIdx.length, o);
      for (let j = 0; j < ARC; j++) {
        const l = (j * 9 + 4) * 13, r = l + 9 * 13;
        const fade = .4 + .6 * sm((j + .5) / 11);
        S.lines.seg(verts[l], verts[l+1], verts[l+2], verts[r], verts[r+1], verts[r+2], col, 1.55 * w * fade);
      }
      // The leading trit sits nearest the bead. Use the real ribbon width.
      let word = CAPIDX[i];
      for (let j = 0; j < 8; j++, word = (word / 3) | 0) {
        const l = (6 + j * 4) * 9 * 13, r = l + 8 * 13;
        const f = (word % 3 + 1) / 3;
        S.lines.seg(verts[l], verts[l+1], verts[l+2], mix(verts[l], verts[r], f),
          mix(verts[l+1], verts[r+1], f), mix(verts[l+2], verts[r+2], f), col, 1.84 * w);
      }
      pts.add(x, y, z, col, 1.42 * w, 15 * S.px);
      pts.add(x, y, z, col, 3.3 * w, 42 * S.px * w);
    }
  }

  const capTicks = [0, 128, 256, 384, CAP - 1].map(v => ({
    pos: v / (CAP - 1), label: String(v), major: v % 256 === 0 || v === CAP - 1
  }));
  P.registerPlate({
    id: 'funsearch', title: 'No Three on a Line',
    subtitle: 'A 512-point cap set in eight ternary dimensions, found by searching programs.',
    date: '2023-12-14', lab: 'DEEPMIND', system: 'FunSearch', status: 'Peer-reviewed',
    accent: 'sky', discrete: true,
    paperTitle: 'Mathematical discoveries from program search with large language models',
    paperUrl: 'https://www.nature.com/articles/s41586-023-06924-6',
    paramMin: 0, paramMax: CAP - 1, paramDefault: SHOW[0], paramLabel: 'x',
    rulerTicks: capTicks,
    detents: capTicks.map(tick => tick.pos),

    init(PP) {
      S.P = PP;
      const gfx = PP.gfx;
      S.idx = gfx.buildGridIndices(NU, NV);
      S.env = [0, 1, 2, 3].map(() => new Float32Array((NU + 1) * (NV + 1) * 13));
      S.sailIdx = gfx.buildGridIndices(ARC, 8);
      S.sails = S.env.map(() => new Float32Array((ARC + 1) * 9 * 13));
      S.spec = { c: new Float32Array(11), s: new Float32Array(11), accent: 'sky',
        voices: [tone('165 Hz · word x', 165, -.45), tone('247.5 Hz · word y', 247.5, .45)] };
      this.reset();
    },
    reset() { S.drag = false; film.reset(); },
    film, step: film.step,
    setParam(v) {
      const a = pairs();
      const x = clamp(Math.round(v), 0, CAP - 1);
      let y = S.manual ? S.my : a.y;
      if (y === x) y = (y + 1) % CAP;
      S.mx = x; S.my = y; S.manual = true;
      film.take();
    },
    getParam() { return S.manual ? S.mx : pairs().x; },
    getSeedU() { return clamp(this.getParam() / (CAP - 1), 0, 1); },

    onPointerDown(x, y) {
      if (!S.view) return false;
      const pa = pairs(), p = project(S.view, bpos(pa.y, 0), bpos(pa.y, 1), bpos(pa.y, 2), S.tmp);
      if (Math.hypot(p.cssX - x, p.cssY - y) > 40) return false;
      S.mx = pa.x; S.my = pa.y; S.manual = true; S.drag = true;
      return true;
    },
    onPointerMove(x, y) {
      if (!S.drag || !S.view) return;
      let best = -1, bd = 1e18;
      for (let i = 0; i < CAP; i++) {
        if (i === S.mx) continue;
        const p = project(S.view, bpos(i, 0), bpos(i, 1), bpos(i, 2), S.tmp);
        const dd = (p.cssX - x) ** 2 + (p.cssY - y) ** 2;
        if (dd < bd) { bd = dd; best = i; }
      }
      if (best >= 0) S.my = best;
    },
    onPointerUp() { S.drag = false; },
    onOrbit(dx, dy) {
      S.userYaw += dx * .006;
      S.userPitch = clamp(S.userPitch + dy * .006, -1.2, 1.2);
    },

    renderGL(PP, drift) {
      const gfx = PP.gfx;
      const o = aim(S, S.zoom * 3, 0, 0, 0, S.lead, false, 30);
      S.px = Math.min(1, gfx.cssW / 550);
      S.lines.clear(); S.pts.clear();
      for (let f = 0; f < 4; f++) fan(o, f);
      S.built = S.sep;
      o.time = drift; o.material = MATERIAL.petal; o.energy = .86;
      for (let f = 0; f < 4; f++) {
        o.section = -1.5 + .52 * Math.cos(.5 * PI * drift + f * PI / 2);
        gfx.drawSilkMesh(S.env[f], S.idx, S.idx.length, o);
      }
      const pa = pairs();
      mark(o, pa, 1 - S.pw, 0);
      mark(o, S.pb, S.pw, 1);
      gfx.drawLines(S.lines.a, S.lines.n, 'LINES', o);
      gfx.drawPoints(S.pts.a, S.pts.n, o);
      const t = project(o, bpos(pa.y, 0), bpos(pa.y, 1), bpos(pa.y, 2), S.tmp);
      gfx.drawTetherNDC(t.ndcX, t.ndcY, C.floss, .55);
    },

    drawOverlayExtra(d) {
      const pa = pairs();
      const wx = wordStr(CAPIDX[pa.x]), wy = wordStr(CAPIDX[pa.y]), wz = wordStr(pa.z);
      d.caption('z = −x − y  (mod 3)', 'x ' + wx + ' + y ' + wy + ' → z ' + wz + ' ∉ cap', foam, 1);
      const x = d.x, top = Math.max(.29 * d.w, d.top), span = .32 * d.w, seg = span / 4;
      d.line(x, top, x, top + span, muted);
      const fc = [sky, pink, mint, ice];
      for (let f = 0; f < 4; f++) {
        const y0 = top + f * seg, y1 = y0 + seg - 3;
        d.line(x - 4, y0 + 1.5, x - 4, y1, fc[f], .9);
        d.line(x - 4, y0 + 1.5, x, y0 + 1.5, fc[f], .9);
        d.label('128', x + 8, (y0 + y1) / 2, fc[f], .8);
      }
      const yOf = (i) => top + seg * (famOf(i) + ((i & 127) + .5) / 128);
      d.tick(yOf(pa.x), ink, 6); d.tick(yOf(pa.y), floss, 6);
      d.label('pair ' + pairRank(pa.x, pa.y).toLocaleString('en-US'), d.right, top + span + d.step, ink, 1, true);
      d.label('hits ' + forbiddenHits, d.right, top + span + 2 * d.step, foam, 1, true);
      const v = S.view, c = d.at(v, seat, 0);
      if (!d.small) {
        d.row(c.cssY - 4, 'z', floss, c, 1, 'empty');
        const a = d.at(v, S.cur, pa.x * 3); d.row(a.cssY - 30, 'x', ink, a, 1, 'bead');
        const b = d.at(v, S.cur, pa.y * 3); d.row(b.cssY + 30, 'y', floss, b, 1, 'bead');
        d.flush(d.left + 63, 38);
      }
    },

    getSpectrum() {
      const pa = pairs(), pb = S.pb, pw = S.pw;
      const key = pa.x + '|' + pa.y + '|' + pb.x + '|' + pb.y + '|' + pw;
      if (S.specKey === key) return S.spec;
      S.specKey = key;
      const sp = S.spec, c = sp.c;
      c[1] = .16; c[3] = .14; c[6] = .08; c[9] = .04;
      const nzA = nonzero(CAPIDX[pa.x]) / 8, nzAy = nonzero(CAPIDX[pa.y]) / 8;
      let nx = nzA, ny = nzAy;
      if (pw > 0) {
        nx = (1 - pw) * nzA + pw * nonzero(CAPIDX[pb.x]) / 8;
        ny = (1 - pw) * nzAy + pw * nonzero(CAPIDX[pb.y]) / 8;
      }
      sp.voices[0].c = .14 * nx; sp.voices[1].c = .14 * ny;
      limitSpectrum(sp);
      return sp;
    },
    getReadout(compact) {
      const pa = pairs(), n = pairRank(pa.x, pa.y);
      return {
        head: compact ? 'z = −x − y (mod 3) · F₃⁸' : 'z = −x − y (mod 3) · cap set in F₃⁸',
        prod: '512 points · 130,816 pairs · ' + forbiddenHits + ' triples',
        tapePre: 'F₃⁸ · ', tapeCur: 'x=' + pa.x, tapePost: compact ? ' · y=' + pa.y : ' · y=' + pa.y + ' · z ∉ cap',
        markCh: ('F₃⁸ · ').length - .25,
        coordName: 'PAIR ' + n.toLocaleString('en-US') + ' / 130,816',
        ariaLabel: 'No Three on a Line. Bead x ' + pa.x + ' and bead y ' + pa.y + ' of the 512-point cap set; the third point z is not in the set.'
      };
    },
    getNotesHTML() {
      return '<h3>What the paper reports</h3>' +
        '<p>FunSearch (DeepMind, <em>Nature</em>, 14 December 2023) evolves short programs with a language model and an automatic evaluator. For the cap-set problem it found a 512-point cap set in F₃⁸, larger than the previous 496, and used the structure of such programs to improve the asymptotic lower bound on the cap-set capacity to 2.2202. The authors then found an explicit construction of the 512-cap by hand; it is published in the <a href="https://github.com/google-deepmind/funsearch/blob/master/cap_set/cap_set.ipynb" target="_blank" rel="noopener">repository notebook</a> as <code>build_512_cap()</code>.</p>' +
        '<h3>What this page computes</h3>' +
        '<p>The notebook’s generator is ported exactly: weight-8 words with at least two reflections, weight-4 words on 8 + 16 supports, and weight-5 words with a restricted zero set, 128 words each. Words are indexed 0…6560. Cardinality is 512 with no duplicates. For all 130,816 unordered pairs of distinct points, z = (−x − y) mod 3 is computed digit by digit and looked up in a membership bitset; every lookup misses (0 forbidden hits). Three distinct points of F₃⁸ lie on a line exactly when they sum to zero, so this is the cap-set condition.</p>' +
        '<p class="mono">512 points · 130,816 pairs · 0 triples</p>' +
        '<p>The 512-point example alone does not imply the asymptotic bound 2.2202, which comes from a separate construction.</p>' +
        '<h3>What the glass illustrates</h3>' +
        '<p>Each wing holds one family in generator order, eight words on each of sixteen pleats. Two pearls (x, ruler; y, drag the floss pearl) send silk chords to the empty central register. It stays hollow because the computed third word z is never in the cap. This is a lookup illustration, not a Euclidean collinearity claim.</p>' +
        '<h3>What you hear</h3>' +
        '<p>Harmonics of 110 Hz at weights 0.16, 0.14, 0.08 and 0.04 for n = 1, 3, 6, 9. Two voices at 165 and 247.5 Hz are scaled by the number of nonzero coordinates of the selected words divided by eight. The fifth above them, 371.25 Hz, is deliberately never sounded.</p>' +
        '<p>Primary sources: <a href="https://www.nature.com/articles/s41586-023-06924-6" target="_blank" rel="noopener">Nature article</a>, <a href="https://github.com/google-deepmind/funsearch" target="_blank" rel="noopener">repository</a> (Apache-2.0).</p>';
    },
    getDebugMetrics() {
      const pa = pairs();
      return {
        capSize: CAP, pairsChecked, forbiddenHits, duplicates, familySizes: famSizes, certPass: CERT,
        x: pa.x, y: pa.y, z: pa.z, zInCap: !!MEM[pa.z], pairIndex: pairRank(pa.x, pa.y),
        sep: S.sep, hop: S.hop, pairBlend: S.pw, ...film.metrics()
      };
    }
  });
}

/* ───────── Plate 03 · 593 Kissing Spheres (AlphaEvolve · 2025-05-14) ───────── */
{
  // 593 × 11 signed 48-bit little-endian integers (sphere_centers), then the rank-48
  // complex ⟨4,4,4⟩ factors, two base-9 digits per byte, digit = (re+1)·3 + (im+1).
  const B593 = 'IfZvoeL/cWcXIgz8hR0cfm0AA4+8Xj0A9LokHs7/lh3qYcAFbKoyleP6b9sZIM/+6tqZw10AGYD8bW0Ci7URwpr/YYktMYsEjLPRr6X85a+ndmf9l9PzD0ABnV8p5w3/x5A87TcCnNL2r/r8M1Yz1M37bnDnTLQBYJuPg9z97LtH3Gr+ISwjVt3/anghIHcFtsu/JB0DkER0AnL8nLayMyX+MRq+TawArAuI3UT+HY9nABD9WezAS/D/3FH0Sl8C1aRlvw4D4b53obb8ZzbqwJ3/bAt4av0D5a5u3j4E31kWP2sC6ibKQEf/m2OqzEn/fkCovMQCPN9iGM//UQQTpqoATA7nZsYEuhDWj/MBIpVLdhQCXKW1AYn6AYyqdiL/ixXpUfn+4ghXm9z9jSZP204A7GBOpQAAnNpQmx79OseAJRL+FmYkLB8FnFF0k6QCeV7/XHv4p1eCXjEA1QFWmp3/hv81A039fV9OqNUAMX7Ww+j+F3kpUpz/Y6/ssPMAInablpIAg+5P/ugCxQj17LoDRYwEpCAArJw+ERYHouZedWECaMTWAu0BtC/xg1EBU2Pjx6oAqFSVLfsAIdMP9/3+7ShPB9z9Wcq1rVP/Y+uw9kH8j7MxU1r/KLB9mgD/46s0hAT+wvUp/wT9nfl6q38DO8STHMf+jT1l1FX84jaI1E7/0KYbwO4Dxt0Tdl8DQwmzFGkDRWf8mSn/tfFDUlX96Q5lnmkAsH+zNzD9GYksv9EFkxvfKKgCMI+E4JcA3bnPkQIDglRrg9r+wLR5xh3+CvDP1P76wRpcNuL+3lden4n8kkd49lz/2HrbNWz/qrBI5TIAfVgviAgAMW/UplL8LemBzuj7+N0Wymf9aTG9QpUCSNzBXtkFybWimT8CXmFAPK8BLmVpWN38BGl4OAv+bDfayQ7/S2ZVSnj/SILGPP7/PSEvxPz9KznKYWoEOCeO7ID+39K+oPYEf84WmxkBatBorn0Do8B7qJwAZdSNA5UAP7nTEcz/H4TTPvn/TbVFtqgDP3G5WiYEjBfO5I8C8x6Qimb9ApThuNwA048jM43/y7FlazD/LYKFmcQB7hZogF8EyYcdjykEYfZNTRwA9DAIKFb9nSS2p5sC4Gv5jCkFN+f0BAL/GVuJOUMCcyM8Yff7WxzPNxgBjZ1VF5n5gJd4hXb9oKJcGKH+Y1k2Kl8An48GEQACOflygI395jMjhzH/wanVfDkAT+sW/iQBMrMbzmoBQpZDflz9WgvsldP7cB2dvo0AFxxCRxcAAN5hYB3+ZeGMmDz78PvepAEC+X8m+u8EucXXysL/cnrZSAf+zoVEBs38n2rt9ab9CBpK75D75G62gzIBl5WDQGn7GERLCUsBXQ8gPw3/b+EMhMn9ycELdigBDF3gbHsDARLA7mj+ceLJuhMAUlv7UnIAKe8d6SMEpYcF0TT/P2KV3VkDCzCAOCj8ZuRO3KD9WJfw6ZYBA0cUF/f/hN9yJEwF9lK7x+r+lKrXHBX8Ize1mHb/iqVltxQBL7Uac1MBotoOnZ0EWNjllD3/FI1Xyu8DhN1oYsMBTbZfUJkAzlpmfbQEt/pjbg0BcvefOQX9OnP6wCYEf1eTuxAA19pcjfkFHslWtWUCIZPXoLH9dabpJJsAc1zvyqn/zbQ6RxsC0Ppd1vMB5DAHlkP91kV/5pQDJVrKTjP7T2jMJ4oAM/UO50gA5LgaB8ADcrLipTABNU5Cja/9nw1eLlkBxNZfFHP/WSU6RAEEHz03w68C9FllhZn/fYe7zh3/4ryYGx4CkIYMs90Bpc7+wDL+fBywRv8A2J3/3rH4dts45uoAA525tt0BfxwRONf9WqH6W8P/GUDobZX+e7BRlsX98QHcRbEGGYwHZrj/2QpIiBT+o9XdVZ/+jRtHBrD8RDjMa7D/2fk+Uxv9u3hAbJf9czx8UOL7P0S8/dn7enHMCP793r5uvKz8tZFGZMT+ieZZecv+58HIDKH93GNG8+UDeOIH6e79IKY4mBACJoVy9uz+669uXXb7gnlBGP39SniyIAb9LaAuy6oCqiofT1D8cV+7TVP/Tq6J2+7+0BYwzvsBjH91mkv9xY4sqNX8PSty+Z79zKDTwkYD/t1RYz0Bf80ayyX7ZmAYuVz7FW0pP4UBMqxnTFX/xZtYaJX+QeOWjiwDnh9r8an90AOF7UECFLivOAIAOoLou+T/+q/AQJX+8AOJYYj+prEzLEYDYKuFdrP7NlLteuP/MwKHWbsC4DawkiX+cToXmXb+k6u07Ib6BzU5VnkCXJkn9ZgAcYui4NIEt/dx1xwBqDaj8dMDaBMVMOP9rs56Lz7+vi79Xi0A3+0XIN3/36d+7xz/TZ0jG2j6dxdbDx/+zvf2vm79yOuEjhcBGyP4nlP/jkm1gVECnJWML+MFuYRmTS4AItVS/6b6pIHeQIz/CST0OXj/tCJSRw3/KfFqvhoCzkUxa+IBN86mVokBZZmUdVQCGlzd3s3/YoHZblgDNyMt4I//vctAx7f7VAGn41n/DpyNpyj+BxiDHhT6fjPR3lf+hP6JsWYBus1u1IAAYZFO3bgEVYbEiXID6561fxn/S8L8Hdz5T6RGuw4Akze1QDEBTR0HKqv/CqrEvDL+ZKbYOL0BzLXoAvMAI/TJbTMBbL4x08r8A+BeeBr8IfCqWFYBgZXO2FcEBYSSrz4ByLNu5F0DRIjZwlgCRRsiXRb9sRXLObcCDKsaQh4CdXxjI7YAoGJWoXcBPyPoBRoGUKMDCjECyJtAp9n/qQa4SWL9Sza7REcB5L5JyVQCr5x5sAH8krK4iukBbAFXGF394SE+6y/+NIhxIlYE8R0cIoD/vjAFcnD+CyOzbr/+7Ndhj5oD50OC4lv+7r7U0lQAR6FvCdn9UioCX536Nd7X9G79GRzDI1v9UPLvlHoA/rrODr7/EeAn+aYBRevlLjYEynq8OqIE40qIh78AMBBBxIT+2kGqIBcEIABLqEb9hMtZG58D8y3/Kx4GNovf7hkEExkrxW/+QO4+tR8BlfJm4Sz95yBaP33/ldia07sAxpHTKJwAh1VCXHP+yIugubD/kjklOQAAMUD8oXIA9PvKcpD7mofPhUgDq05FlC8BrOFtgRMClOqA8Uv8fitjVhL87iJHcuz8NPCWAcQCqEZ0qEoA7iJiY20Ce8NeFvn84Igh+iEBV/Lx9LsAsylgxMMFDO6kohD/l4oi5HgC3yauX1oBAmABXJUAGixmirgCgsy+bf77nT0NZ3IAi0azTeH+WpL/oAMC1cBwXCP8/7+2j8gCnSCCEYj6ZPWvE1YAMecJZz/+As4+kBwBYd/3MYz7vQyzZV7/5ElOhmv8TR2f6FAD8l5OMZADF1cB3ef93TxW8Wz/MNpkuOr+smjxfqv+ojbRChH/ZNAopuf8bmcgsfYDw8Qr7nr8waHxYjD/4UvsbyD9B82mbff/h/g7ihj70OcGhHMC/HtuemgEMhTODXr9Fb6QaEACrmpHYM/8rAQuxw3/+/lA+1cBuT/oUUP+ps9WpD/9ImEYxT8A/dg8NQUAnikT9ZsB5a0wd+X5/7fFyaQBle1SOwAFSYM71RP+rfOLPR//Cdc+7sj/foJVBksBtlcIBvX7ClrK8Tz66p5PpWP/rN9lF2gCx2+jSGv/Vvec+9f/m470Hy7+HYGeUgwCBA/RVJMCatroWLX8+odtXPT8ErckPNj8NyXXI+7/Iz/P+s8BjsS7RWj7MH9nVYcArIQOcW387PzIphYCEDBSU1QCe+Yao2kDih19wCYC8y2MYrUAfdhONLb++1lIJlIBG3D5RE8Bu2R0VysBz454128CT5J+dMABsOO/dNj+B9mLImwCQczBqaX4hFddAqr9oyPwI2H8ESV94U4D68qN4ZH+cGqESsj9Fw2flzb9mH+QY7/9WT+6UuMDYXztZof9F3GOZ+7+KIjPuoIBYhKlP8UD8PFlPFYG+f9RQGMCSZCesbn+IdO9stABHOhLyLEAPRycRYr88QLsT+gA0APfG7EBoHzB6U8BpmY/a7kB4ZZwM1UD74YbLr4CM6Nqeh8BNNnlQK357u2quNH+ditR6uL+ocLWYs/+PoSjg+IAMBENfzoCcQl9rc8Eg1Ipjn3/wbxvSSP/wrWb2SX/NYhH/wMBeC0jxaP/WEyWTcH6clgnq6kCYbYK4aP+jwVLUZoClUxEFmADn0QSsaj8TyPB94H8JOK+m7AB17hQqTABRpHE2Xb7ZmS1aVL72Le8wEz+BhGqHBz/VsZKXeQCkEQSF+P8wdeKzkkDp5xG85oB9C4F6Gn+sO2Oduf+oyIyl4D+guEbfgUEF56PrAgALbtrCuMDdXK5fWf/ZhVhKZn94UobaUUBUs8eL8/++5Mmc0EBZnzHXYX9NT13Q68FheSc523/iao985b/7im59AUBl/t2HB4B1bxDEwYAiiLblFP91HSIvRAD6Ow9W5sAYJRWcHH5J6t3Stz+bP1tu1ME9DcHVkb/Su5YL+L+fEk3hc4C8FnbZor/DbilnfsE2jwh08ADxFoBDlsAL+63eSAArNSdr678TzU2niT+X0LoE5r7MtUg0rgDt6DqyKkAzPPL1O/+rTO2qDH9va/YNhMARIOXPswEJpqJsFUDmDYICC4CP74N7ZP7B3GyelMA4RmAPhL/2qK525gBijdWeP3+N6xWI93+7SkNVAUCd5Mx0aL/r5atQOL8GthwjpIFWhSxgS0ESL0gT/gCZtI5dcsB6gE3PSn+kDPDj5z8Q9deoeH97YvGYmP72wN8O2UBQHzlhQ7/RDyrvRX9xvppNZoFflYPRIIAtOC2Ftr+BFk0Jjf/fuTaiMAAS4ayc+79GOQ++MD/1dv8Isr+7GjeD6j/V0NyYyz+yWqWiswDuyC7Q+r9eEyMi38AX7pggTf5NcQdgfwB8E3be+L9+Lo/uq3+jFu7uqP+YqF0nncDDGi2fLADnv6Zy63++LF9TJr7yprj4M7+fXXDLnL8FRvLpyz+XIJxYp0CsXlwliP9vlkjzaEBgkj5ZLj/XlXqX0EDnehd4rED+HpMr9gA06+lxMcB89//lS3+Dul50+gAFVIgqtv8ILSkbWsFh8PN1hf90iC/76v+tD5Toir/yhhlRj8Emtu1lzL/eYBK1ZEC0gZAguYDQQkx77wD4MpN8VcDFwKdo3n9NOhb9Db/qrqYgsICCl5rjAT9+6ldhNf+fHS2n54AyM+tlm8E9I5Wru0CoFKrJzT+8AiNbjwAOucW/776tWPcGIv+OoP+B5QApTOpsT0DVfwwlZMDgBnrvK78JpGAbnD8TQMZmBcCiRoPKZMA17kZMBUBdKxYplQB64d1kO4AAiUWphkDUU1smQj8Jmrpt4QDVY1vzxgDOcl19TABPONJmRwCyRBNukn+HWFVKbUD4nwUs5cFa6Qbz97/EU+MbkP+glddBCv//w4uY9T8KeQYXlkCJYhXbML9H5svmmD6jY6nhaIAobwBrf8E48v+WPr9vI9rqa78W05fZ5IAjiBoLnMAlGK2fRb/czkXNrv/Z21HXwoCQ8rWEFb/0ei1MYcAKSYkg6sAgWjmYln+Q1hKQJn72eG7udn750p4v9z/rw5zPcACHRaGwxj9uYrpxv36xJ0SUBAB5kuk/SP/aRhfQov8IjHAficBqiAuEYr+wKCbBWr7d7M8RZgBVE7df8P6uql3UIYB4dZ7rpT9pb/p+1r9hi2fFKMA6yotB7f/+VnrQan+WJmGItUBjrmW4kb9X6a0c7L8zi3L9LkAThSUglD7w47rKuf7VaV4rzkExki3SjoAo1F2DWkBXUHncY0CYGgWX4j7Qk4H7TkCkkasDDb/4Q+aTncC42tb4+7+vNBRv0QEiQsaryEBQJzNHYP8bw2NwK38drnmJCL/1TwD7aME7AhcOwYAf2Eu7bL/yS/KIg3+5XfN3s0AkZyU/Sf6hfNGsCL/NtINGz0Aih36cnj7u9Bpwwr/d9HL/oIAppjK3v8AEgwpyP3+nj8gTBsBQTAC2dUBB4rx51D5a02r5CsDtEXi04ABjkejFxf+aPeTgRYCZGlp/e0AvNttYDMDua1yTgn8oRXvqjD9bGUHNl4EcqCAAKD7Ez4FodgD1H/q17v+fY7Xo1EBSzHNU6AABJ23dYD/ahdOp6kA4hvej7T+kwRrxO/8piF5btL+YH98b939/CdTeLsBgcXt0En8hRH8Kmn6O1r2wh8AP0q/VMAB+WzljMgAbkP5YjID8EeJD6r92trwdwcCu+4BAB38oFHSv9H7cwcuLFAD2+TbaHP7ndOperj+CulssTEC0be8jtP+vL65+EgC9ZDIlYgAavqDzP7+iquWX6j94eWidyD/vfq2qbD/M8HXMzT9JksTu7UEjaA4kGL+sYMIofn9/+PBhbUEC/PQqTAAh6wYIKUBoaJpD9cDz4nKx778yeH16U7/IbY+Odb8WyZr8yL+WJw0T1oD2WaIPTP9bXU8e90C0cg+1l8CA2z4jFkAZ72O+LUEgPyODUr+Ye7dia3+8wUGJWP/XvWdQUr8fcoBw5YFlarqp0QCFvznwkIBiJTMYlMAgppGM1EBLmM7scL8CUzhtNf+f9H8m+UDUNRQ4AYD/YXxMOr985ohcR4Bj5svAjP8OVJufcYBcUxUMzb7wkYIwUIBs+Tt5rkCjVWcAeMBn9XabL8D8UHUiuUA2z3yVU8C7S97EBYAXUCSX4EDirJVcSMBKeMdKEMA7q6nviT+tUFKXmn9Mgj87D78SeLQfX4ELXRvhnv9d3wl2Gb8wQXVevgAJXeUTPf/2IfIa/YAEREm/Cj/5jnmo3r+fbRe1CIBZ6AA5KX7AF0oo9/6nnD3Y5n+u7hTm9QBCDRXgOb65i+BMXMCnHJ25uEB8gzvhSYC+uz7azf/+LIRFar//vlyAPH51C/FQjD+vLM9T2P8mkmKLtAB8pr7TQ8DeKLIJnYByhr/KQn/tDeblKv+pQbBtCEExEKT+OH/zzzS4BIEJydhvR4CDmCw/IQE61/kJNH7fcSAJLQBjI3vzwn/e7ETL7H/b1+sr6kBMtQuqS77yECfYTMECqa6Hfb/+7MbdL8BlXlKFhv8yptNPagAULoTtHb9aalPYEf+uuh68rkB+WnPItcCRO0Kjkv90hUmper/rCLnfXb928Ldt57/E6kHs+77YMKxvTIEbh4oCRgFcLVFfaj94erRzEb+iriUF7j/dsMZ7Zj/elq3An8B4A77Wvr7QjcJmPf/BVPLtxz81GAYj5gAWfKAz2YC+Vq5pbr+lkzNozABOXbmHr/+ntSyUHoC6lnWlFD6xQIN+mQA3kaeo0sCya3N5hMCBpiTrqH8/SY8Rof/MSpBNYL7L3qHCDwAGA0odKwBLB9nESsAsZF6YpX/XC59xC0GcIxWPAYDxItdHr39D31MiAUB8zi67ucDfzZzOz3+wE6ZoHn9dZqdvnr/lDqvnaH7dIjO/LgCXekhFaX++Onqe8ADK8ZLVi0CS0t7RfQAKfHlp6gEjrykiAL/0JW5uaQEIruO68j9xff+enL+ti3qDbD8iNyJzNb9hbz5O4oBxQx6WUP9oSHnnAYAYyvVsUkBYpGQCSEDFMUMfS8A2QDZcWr81W1oeiICG1py6OgC4ufvztYAUnc2On/7m+xroVQEWxE6UF8CJTrbp0L/FVTPgSD7tyu37/z+HwjT3xX8CkyuDiIC4lRE8bwBLBCQQ9f/9RpZ3BMA1QwPghgB+YEEsXkFweZQrNABSHwOAOgADxyWOIkDm2J/r/H/Ki24yiADmEPvrHcE+uVVedL653Pw4if/+b8Fk0D9nn6trUUAGTGYrOP96B7GoMn/k0MQRDsCWJvcRDH+zvE7Mu37Tn73wmz+Sv2a8cwELv4R33z8m0J3L9cDGJqPuzsB39HIEeEAzdDlUFf+YQ7YEXgAMlsHkpP9Xb3JzqP+r0yOl60CRN7HKlj9o96Jmub91mcdi0H/Py/6BRICE4AhlP0DneRLX0wCQ4y6ZtMDqsx7Sgr8SMsJvukBxhpTgskCUkfcmQ3+A3REHs7/DxjM7vwBa+kUOFwDrBTwWF78UmVp82cB2faukg7/AyWjNNUDcSQDTqIExyKhZbT7dRdpBBkB75lJePv9sBRcukz9RIN1y/oD4TDwQIMCggJqzV//baW0lL3+BgoWJ0UAENwGvdz6lSv8QfP+GWEnc6D9nrotfEQA18hNIxcCa+ug2Kv+oBeY2Vr6k5tg6sQCsGhAWZQARewnxHwBzPurBy8CINFJ13/7AQiF4A7+2cZzk4QDrpakcSsCa0ehcoUESzkN3q7+BqIqcO0AKxjYiO0C/fA6bGD6OSdgO4z/zJhdv/UAofjhF+MATD0QmUz/O2rR/bIAsCBLfjf/R1508278dGk2zPr/3Jfflij9weM4hpYA6igysfUBO/d4Co4EzCSrsHj9RkU6P1YEGG3LKbv8uNkfy7L61Ve+bFL+rN8BglEFh/xzcs3/i28Ctnz9IplHiob9tc/oYKD9QiQqydQBfZEpLfoAmHJ4Vzb/D3mnOVD/nSCJsM7+Tg6a1Y7/cDwge3z9+aVkXGMB6DM38mQCT4gS17T8rRCoqD4BDOeOtgQAIXykEYD8YRdcA4f5LCF3yjz/jxRPNkr8dvb+3mj91r+dDCoAeUta0Y8D19L1TmMBoWzBFvT+DdQdPh8DBH2I3qz9TWHgBWcEz5FiIxYCjgiYOz390DSdOx4A8B2UeS//QXlmKKwACUfclPz8OQ5ErzkB+CBrkcX+EYgr8cwHpx/ica8AYIn0xAb/YFuNPQYCmik7L8UBbmYsLu4APDAVTPX/M1vKDvj77AvTeQn/V/SgRUT8qucSfvf/23iDtd0A2vDKCFb54T8hBaAA+ebRsmD/6/go1zAColbwDqkAmYPSYn/8TXYQ7+L6oSSHzMH91XX7cwD+tglm4kX7SBYDULP/whbhxfEAxSo+lxn/Y8WNdZf9JycU88j9IXOscNn/S6NjnoAAfi1Xh/H+YE78yG38FU5cRQ8HgLO3HMsC7sV7ArwCpIx3D6QAve2l84H/TcsFy4sBRoBqLaQAtymaX8L9cI8ltQEAYkYptTj7fzeCPkv+sTx3B4YAzvrqDy0AQfFbGrT7Q5f/kxQACrFhCrn+uajtT1X/I4ZlOmz6S/WmSAf/7s/jnAgARpw8vAn/NlPK3dYA6dhZZIUB0cVfJd3+PZxpJloEB5jfQCAFMDUA9GYBnfOpNSv+3gBsaBkFGrMiAQUCXRTBQy4AhOlhpjkAzWjsilgBb/flhkMCppnaiL0AWpGqgsEC7aQavSwEojMUQn3/eGF1XG8GHRZlqBcCElstf9v/x8jRPX0Cl4zCruAAd6/arVX+ujrcUJz84GxXNL0EPKEsglIBGHnW8av/dHRaMuD/mu/YqtYCrIEmc5v6B2NrKVH9/EE/yLcCgM4+c87/Md8jWtIAGraPoCP+Ub8HIkv+45mCOOoF9PiSe7//Ot/J2af+SOx80w8DMXFTsyb8lNhUR9wBjLW7yZP+hQVeBIYCC5Kiax//bTD0Gtz+wn3IkIAAyQTBmOQCdhHvClr9xrMFCGH6oi+tLQECsvQBqM/7mogu3QwA3C+ZplD5JnZ0n2r/w+BIoAP/KIPBvwH/D6O+7EX9EW5v3XsDgnaJTHIAhRBccLb+4jB/sxoDn6RIQtf9V/gAz2/7DAoqUFgDUM7NCJwC3Ej56Lz+57iAqvIAb11sksf9xVaiJAYDopPX+i8EQqiW+1L+xzTUgx8ClZVEIJMB8oSnHfEDoohIsKP9tEzhQuP+hC1D/3MCg1/iV839HcDB22n+xIcfUNj7rJqHHzECyfuSKvkElJ9oJAwAlKIIkHIA8TMIFGsCz+KehiEFNRHHIGcAvApRuZb+nhqPhfX661373oYA7AHQhbD8jeWgwuv+ovdXkF0Bo3FaY77+wmIHNlT9pwNqvU4BbU2QrHP8ywdXz2YFS65gKqIAj464SSz7Z5+LZ4X/KniMDLAB8ndwJQ4AUFru8y/9NAWq9DT+QRX0licBQHfQKdb+9pMje+n7YzS9Uf4AoGxzxpcCek6YhnT8njSOIIgBu34XgPP9oKJTYG/6KyxEmIj9MXhbHGv/66VMeKoAX243vFYCAKP6ffcAhJoMJGUFrk9r65v7lTRq254AAThlEJn/BEpZBY0COfMD1yj+rSkFo5D8kslTG/3+90ZV0CgCIy+swM4BUIO5n9wBKlBQB0X9vayEqCEBaN1M/q/9m4xBICkAKUvyNZIGfwsL7PL+UgkdPwUD0bH0/zP/bblDdcwC4bOmwav+DT98sdT6seqziFMBfWAByyT9qez6m4D/w/xZBWsCKry4tREDMT721mf9MDeG9QX8kCPlN4AAmrq6QHMCZfMthokCGHIFMjMC7H+g0pADOA1WP4T/5o1WKnMCF95jjcoBKLkk7Lr+r3vGfKsEWqpGC2AC+KCegwz/ZsDaH2UErEhVAVIDVWJ/lsb71lwFmaL8aF5PSGACFwN7C3kAMoXH8kn+Kwboq9sASl+oYo38/sTiwvv7rH9D8aD/li4g8zICYoAUZ04BGyTaT4f60dtK0o7+avosb1b/6ldhWE78jVtujkcCeu5ZB3oBkjrn0Ez/fB0keFT93/nf8O/8jyofE8H8hQ2W12n/jsEHpgj+46JMsnv96J5bhET7+KXLD3r9S20uqI4AeqccKjf9KGRGX+4BzT5qatcA75rOGYoAjxLnkogFXouExDoAuu4iqAECOn2L/tH7OyoI0RMAFZQhY6b7s80u9Vf/REXgVzT7WVO7BuEDh7E1aBr+gFLaIl8ArIlI6dP/YXBLLmoGdgYp+Ff/XKLLqoMBRKiiKIgDbEMxKrH/qSWazPADRdbHhWb/qCU+NFIAf22Hyvr/uxVWoh8C8pIYMWcC7Pvt6tr9Fz5loFn7wksZzEAB/yE5feb+fg+oVR//sqIXuHT8RQ2kotP+xXepbrD+Rg8kCmH6brNXNw3+WK7YH5/+sUUJVUYCJEI5E8ADBqPjdOIDnmO0LxUDW8t1jfT8oLYBYnn/EypXOaP9ozvo/g0AS3+zt98DZg+sVyMBp8aw27oCsBNcmXL8CCNJXqX+1Bzp8CH+PcaO7ur/izMLYwr/RAR51EEBDx1yqff9ZDgIcSH/GCxcEL0AaPQykYEGHLR35jD8/aUYxYoD4x+GXI8CFpRQ730Dpp6Qd8UBA8RCCsYBxnBTK7D+9g3jUnP9aZmp3Gj+Jqif5cn8SCVKHsYAd2jhddgE+Uyk06gENJw44qH/EMWYAMwC4tHYclT7fUlQADgE8e/udGwA1pVWPFv/+pgvUeoC6WuZFmX/sc6/ftP+Vbqr02L+FvuBIb4BMftN9kb8Lq4xjrT6GzxQFSYBZWWOJYz/jhj+Axf+EJNcCWH/jjiUigcDs9iwnKX/1AWlcIcD9bffdTwDoud75xcDw8JsrbwAm/EfBDT7ptF7xif/hF5rTxn+3eLzFM77xbODXa8Cmyg/gTj+XgFWIVf+4PCX4cgD7jtDqIj/TUrvRKn5Cp9VXlj+Gl4cYr7+Wrd2/1v8XMDnAroAMc496SECA+2wNuMCWqZ3ZfMB4ptBKnYB05vrBq3/2GrPvVgC/ypPfkAAQ++ptO8AQphI5p//xVgKLEf+xa408E3/5aXahBr+CClkfUr/R1e/scr6uoaVOiL6yAWtT+ACy6RLcRECvmnW2iz+/W2epiH+lPgBCb4CLgRLrdv+yLFuiVACvnkzbtb/TbqDhG75n/JmJgsBB17OJQH9lYwjgsgA2gLwyzH97Q4Uni8BCJVaGQYDIxnjWMf/UYbo1SEFX8Od04L9RBW8CqL7LwOhuncCcx1KZOn9plXt76gChxuChT0BWEWcvsv+TKsF7jEBNLNmzvsAVqJjRrQDVXrBxdf/TxQObCoGWlDDyqX8ThFGFs0CI/hnIs8B3SLeq0H/E+6eULP/NUeVq1sCS4fM+JL+sdQcvUj5gSl7FQMDwp4fHzUB7soDvVoAXtRS8WUCu0/CPm3/sd6EgBcD/IoSTTT9Kw/uRkUArvQ/X9H+/Hn3yaH+X2Fxi4L/PPqKQEH7yAIoh5L8ZbeaguUAuBipziQGxveC0u//vG9VbdL+S+HDh0gA+2QyBtQB/t9uQEb+5QevOhv+tuQ9Y9b7Src+oMgCYBDqrl7+tmL33T7+l/ro4J3+AP38ye0Bh4M/S88DLDnFuDz/sjHkhbcC0QeQ2X4ELxZ1qPv+SACyVWz8A0NE0SEAwFmE8838QXVLsov7M+lu8ikFlOHPC90AOqgSxbICGI36z+P/65SWngUCXPk/GisADR1DGGD9kqXQDZEDf9QUxP0ALZAnnDT96BKIRHz+8Zk4WboGB54LchYALuZXdKgApmaUoy7+jbgq90f/T3PfcZQBgIKyMWMEypDnZHIDVeDP2GIAtOJNDgT9zXeBfxb+EwDJw3oBTKlkNRr9qJ2NYTECvKB97XD82Hz88uP9VczA9IUC6zWSVCP/NWCxG8QA9Vt6ZuIEWdNeUoD/axVTHN0CzfEmPlT/rdllZcz9yl+YGGD83PWS2HQCQmwAWgD92rXryfMDxJ5+tb39OXDWjUH8KE/FsRr8kcN4Qe38WskM+QoDIpxUEIcA5/NPB1wCDxNrx/P/UGvhXRr8L0hs6d/+3+Frzkb9zvajUwD/EBwFPAADUitVms/7qWF+lvf/xZpF1QT6qNqxs5v9ZoTtFEwCOyJx3mr/sdJRLUIADKoOqO/9Y6INqxH+B8AyPfv9RF5+Mx36RhmtXFIA0SVU0ScAoufxTqn+xRAcXjD+2EdZTLz83Fg9lar+/IeXqQoD8RKLICAAqsUffN37JR5Vs+IBu9Bek2wAzm+yKnb9L7fCfvz8hZ9FBjYD6XbN9QMC/oIdkA8Czp6Y8Av8ueCCYtAEwDVkh5n95Uxtanr/DAzO7jEA5cQ6hAQAHNGQFrwFGC1k1bf8XRUptDD+k1rlTPsCcFfUBeP+kUPUnQEDWgVyx7X879oIXeX/nNUhaJr9tYHCQmMAaAmN3AgB1ilNgSb/wy0vUKsFD7TqtfT/3kPhFVz8LvQjk437+n7twKMAUwct1hz/oOv8VDIDSGDrHgwC3Ef9wT4CRmEwZbAEpmxNoq3+TCbbTikBWhHUBt0ARvBD5IwDI0Fn5CgBAHji2FoBTM7ZQ3kF23+ZfQYCSkOCCWoBvBbGQHgCw/X5zSoDeXdSTm3+6eQGQLj8k5K9VmYFeFZSE5b+bms+wxf+2zujhur/P/fc9ugAmFu/d3/9BqKSw2ID/pb3cmUCzxz25uQAB39KqkUAB2rKN9QC0+BAmEj7jSBq1p4BZnaK9wMC2j9Gk1D7cXqhOLv/n3FQ8GX+BYyxmS78wrH4t+MBdb1zBUIAOHoTQ3395IYIKWEA/oS8GmQFIubYO8n8a7UC4hb/g50YC+P+ZI76aKj9F2jgw3AEY40FdXECoVUDDhAB+pXXGnoDQYlZHpMEjXABCi/+c0XDb8YCLUV7QWMBB3iWJh8E19M1OnwBqVhXBh7/uC0NEowCqeOXLfj8D2rlDA/8bRvyYVwCGHNjnxwBGDZ8GYz9hj1oojICsEKTK5YBJLWLpycE7qA79M79cvWtlwb718me/fP/nEJVgo3/6hfIdcH9MaF6bc0BmVv3FxUE5ed8P5EBqZrCcTP7V74Xy4ID1zR/Wyn8xNiX08L+IrbwtCP/dR6mFKYBRGMsnob/MojiOfb9a5jddfb/jA3CzPP75HDZtVX+mNlRyIcArpojhCgC+xf6gm8CyJVP6/IB2xP5kIn7WmjEdjIDsLOiKdID2lEYTT4DUa0m768ArNwS0SsDLbCGStsBY2nVCKb8ZtT/ccwC810uBSP9ujNk4J79ReONrqr/kXDatEf72QsoxbQBFDnnWhABBE2JIwwEYQ7qMRP/kZSUr1j9DUWSRY4DoKHV+3X+cnm9QxACV6amEYUFAdgjq5wCBOHVCYEAwFA1X0z/+Id6XSIEOwGA7Gr97od0VOgCTxZmRQsA1QMuDOT6RF4ABpgCsVmLvsb9hXqhoGAA11ukV0UB63s6ur0AJFQIr8X85+n7xD4B+V+CbHYAQRTBFHoCciDB5qT+iH77YZn9kBTLZ0wDBN2FNb/+RsbUOAEAm/YqSGwDHV32poMGwfIyjMgAPNMmIzgC8p6fOkH/G4/qCq3+6gZ243P/seKjpGAA8ax6Vej/3gWFlyn+9z8JJwQFXkJBd4b6ZjY+rWT9DEogluH8qmvyxRgDrSzHZKj+4dr4wIX+74iqZTb9fg9kznYAN+bZ6Q39HUwhVXL+SoMn/ZEFXvpXOZ8B2zfvio/8xfW55iMCjFEf5G8AnfaUke0B7/bk0A/+qOpFKib6RnYdVij8rHbB3u/76dUl9/v9vS+C7vf9zECKrCr/qzH04uT/CUzIpc4A3NDCszkB6wkpKMv9vD2Z2C8BT01bcncEEweGaCUE8ApoCTL9zvfDbpz+bRkSWv4A4iV2vdz6UOhMnqj/cih2Pkr/chYOmmn/Wl3ufXr/XxX45UMAvNBbBmj9knIlgWH6OcvAZST+gJumBH/+55ygbwoBYw3TEEH9RhGhpDAA4CrM75T636rK6ZUAIw3JhHb8A/heJ9sB+G9yj037GJhbjM8CRAXLolUAOrr/h1sCWCDBGsf/uX0PZesCKCWHf0z+7mnQPmUE298wfdP84rJWzMH8jF9NNGIAH8ogZfwDHzpWkb8A3EfOlmwB2ea75qoDLb2IMAb+Thti9K37uHeabev9I58nRTn+DYu1qF8B4fmOqv76c5e9IF7/ymUIzTECrfpNX3T/OX1oAaACdXLmmnoAGkatd/ACK0N2iX4DVH+88SIEHY/CDrn9ph9prB0B6ONOUHr9K+iBRBUAIwfcvNMAJl25Ot4BK7ZosWX8Oo30RVP6nwfu/jP7zQ/XM7j+hRnzef7+4W3+UUsAzAiSYlD/2L7ekXwEdqsrFfL/vSKvh3j/dR6apfEEh4vY7IYBLj+Lm6f/7P4o+1H6iyUfzV//YkpqJOQAWKcvGTkB5LgBLfD7LdUw4WABrmKQ0IIAs5B0eqEDXB6TYw4BIH3HZs8B/X1/i+cF7orL/o7/nKrtTsX/Pg0E/ZwBdmaqKvYCB8jUIaMBmNM4BpT77Ag2SZr914EXAxID3hC4jNj9bxVezQr/G1+Bbvr78EFZg54AH9rd9KX8/6JvueQBgnJlFRv9J0Xh4lz/6dCYhiD+9JCm0+EA27lDHuH9YP4jccgFKTIOiVz/v4K7/Yf/+hv6K/n8sb6c86f78mDTDYH9VTNdsUcCI+Xjt4n9ra56QB4CIZWwLf4D2+ggx+7/3jXcYVUCxEnrFv36Va0hE9MA1xYMUmQAPGJIOKMDTAbzZQwBcKIuh8L8spJTdRH/LN3kjgoAxPI3MggEkzEJTvYAJ8z1xLsDd2B6eAgA+N3kWiL/S7S5zqkG628Lg2D/aB47Ap8A4tqlAs/9l7pMGLMDcRFOfqr9c1zlyQn9tkhymwL8NkjVVrcBX8PFA9wASjb7qZT/PNFvzi7/tY58AVr+PHJdG2D6YQB3SxwAR9H3QTIB+5Iof7oAMFasVScEJ6SCl7r5Y2vdMl3/k9FVCa7+z16ujLP/ktgREj/+E+QmUdkC4BSeZgMB+Zf7zOH8X+ZaOfMB2+0z8WkBfgJO4CQBll+exq3/6w4pPzECBhdk/OL8h7apmiQBfWy7/nUAk717xSIHU0o0WRz+UWvRPjwCv1dZw7QFPeYWkc4BilwoIXv7Kwq1qL3/ZsBfTU8CF9DZZ2ACb5RxPVkBQKBObhX9GkI5ke/+cZzQLEAB9+8qtowBvqCnh6YEdAOX4ML/h8P0S+f+MxiaLDwE8XLu2W4BJuDHfqMCKxC5joABGCOxZwwAwTU++1L8yiPp0wH8LCRZjuv+8fv9Tp4Dqq+k57D8NzP9gW4B9YKyXjcCW6WVeMkCB+JXkkACl3Olwxz8k1lMXHgCmOM9ZhIBdI4L1Xz+GtVEijr8D/6AKQwDeQb0LG760qmP2l7+BL6cXej/GfTy6G8Dj7+CbPoESLRAx4gByBW6KIv/ceSkPlH/Vlsl5uH/FbVeE6z/HbZicG4AKStpmIsB4RT7VD4BiIeoKOz8IY3uuT4EnzRmOiMAGacu/Tf9ilTy6gACXdfOUQ8BRzDwZrgFhpxRDKj9YrctIi3+mTEzchIDCjCsYJQCPB14BKYDeaeMsmMEbJSPy28BU1Mu+4kBbnUPJRb/6od4o1v96PNBifX7N/13+HYBLldnz+/+exkvLub9PA5KfiAFSuxCxz8DJaoLFr4A21WuoBX+6Yq1NqwECFW72vsBD5eMpAr+Hs+e814CSHHFMA//wkDjCUACl0pu91D+fbDQ6DQCsDOnV4IBfyGo/Sz/iy73u4EC/Kgyf3cDk9behgUEehisujv/r7xWElj/SqE9NWP6R0OTXFH/LzhWvMT+L6m8BJv8KfMan88Boq5SySAE9cNvva0BiXBEKyn9BQi3zhIEaTWN3wX9XjJzf1QD0e8Pwcn+31PzXB8DdZ+Udsj8sPq3R5r9rbnT1jwAP11ahH39xMZGfRQDThpFE90AdKWMIFH9xdejRyP+dIPCd2wF0bE9J43/85HkD0T8zXdJ9d7/BOVIpOr4VKAB7539cBs2GxP+s1bTY67+sCb9YlX/X3O6YQT/e8cvgQMBuh9JLiMClfJw7KsABhU6XwACQ6vFMqQAUfrvLHoCICzSkHADiDSz2ab+2uXpzrwCYVbnATQFXbG3VxH/a9+wQboCLMROz5QDgVAYmVL+iepETVz8t+owuBIDGYK+Q18AIOTBQf8EpBfIRvn82WQTdPsAXLgfUJv96/zyL6gDrC9E2WUBdTxdCW7+1eqSESEBVk0K6c4AcAIz7w0CnOqkZVwC39hPzN0EgoyHpX8CuoTl8nb/5kikM78C6kerjyr+7mue2tX+zb6WvKL/bSI4w436Z+k8W0n/2q//qDb/ytqeVoIAwb3AE4kBs2oNCDgA8Wa5438Bz8wC+vv/CufLPTwFh97xlDAGu5zrxzD91OqBCkD+xvMCzYP9E6jyjRMBsCrmpR0ALcstbt7+XyD9C+AB/pIVDP0BBE0PC8T+hr0sGfwACBfjkU/+Ag4osnD8jEmotPgGueVXCeD+5U1au+D9zQDGMjEA0WWhohMCA13e1Jv99weopTT7XmynPZEBX0IBL5//S4tcey8E8jS2iVD7qFqjLKb+Fuv99pACfMXQ06QCdlyieIX/dFZR5EEAXqiTCVn+3cj/z8n74b8FyF37Un8AbUD/Ep5BWnsBaAumz+j7NeLTT7kCkdWpajwFjII7kSsAeynBPngDzUPfczQASdaROpMAgeAaYTL8Y8/o+bcEppP+TVn+k+KAM3UAqcUZgbcAoPoJwlz+3sWQpm8CwwtBn37/J7pF8ZsBFN9mha4CdnzgLv8DijadCQACO5cteKYDWIj5p6H9Po4y47f7ZEFhhHIC8Q3h9t8B+R9/SVgAX1eg/4f9904RH9oEASV6RmP+EzFXKpQBHdT+Sj7+AiejM5D9/kiZe1YDdSXd6tL8ab3lJxD9yrGAsv8CY0hGqmEB6UQ/aWwEc+YftggCBpLF8Wr+CdScc8r9PEUGaoz94P3v59oDrN+CdjQBi+fviQYDgR+MahoESZ7ltS8Bf4tFmib+OlAdr6H/KIYA6GsA1ws5aQcCc9AwZxMBuYdbGCb6zQPYKVoDAT2lORsACbe4oV8BdMhRHngDMt1oNcgDl4wcdSL/OCLzHYYBObMm38j+Uz425YD+z7hN5d/9NcQnO4D9BSBnfgP+cueApqQBCyNGTKP9Yt5GuQIHdEjslvIBawG5owP/spOthsf7uv8aVsoDqJLIz339x+6Olrv8bUMO177/gOYcapb9gUSh5Kf+2Faa1e39QTe3M38EDHHH6V7/WQfiUnT8pV0+8cP/Bcy6RUsAbpipKSMAhl3lLxgElMQzV2z/dLxC2zkFQqZeylsCUo1qgxAC+/c25vz8ehmtWWr9DJfBByEAyeHTZIH9+/9tvCH/7FQ8MKgBODVPGmQDsNgre0L7bXyWCK7+9iwxi1IAaYWn5SQAqnI7mCb91z4tK2MFqONsivkAzWIa3k0A/5MmW5T8hIHxWs8Cgai4Ow4DL1kFIwIGBJ0yy0z9DV7aSTIA5vgDnUkCEK7ZVf/9MCRPFkQAso6kfuH+847SV4UCs/BdUuv/srRzwyv/8V0K3SH+2Y35NZoD/vnu4awFzP6DocsE/wG1BUkBvgaM2QABCPfiVLT/fNR+vuv/JZ4mg/YAh3GIjd76PaYcETL9QjW6rfMCAH6tVcv87ZiBT13/9vk80T37UtjlPY3+EvcEsHD+RBE9cfz+vgIJ1l8EpaL4QN3/UYqRoCr7gaJxMzcC/r5U7+wCoSimeHv+iOe+J7z7mNE5BOIAGozGt3P+izFjKEX+Tu9m5kQAHxjEf4QAPMWgxnD/vwi7zXb+wybA9GD8Ak+8Wtv9FXdh1qf9YbwPq5wE4Z/aF+/8liJ9/gX8jXSiRNj8xsv5q6H/h7xfZC7/dVzeHL0Av2gJwfT9iIgMD8AEESALwJT9sOMULBEFRHKSd7r/QY/D3+wBz5iIFtb+yn+k4RwE0oQgcRYBVYrUC9IA6FzYFgADX9YZtPX8uVPKD2H/c//XH9ECyWbnyfYACi4WxDcBdKyW3NL+P4HL1zz8jOT4cpkEkmNeHfT7pNvP6+7/X5LOH0L/GQQ6HpgC5BjVG/3+ubsrl08BdsQ0Xij+XGhFStACpsFVRSj9+q0vlkIANvpZhzAHorUI+MH+3K0wJj4CyoorZsEFrNJjYAQAh/FJSC0AsgKqFkoBIE+6EIcB4KJ2gacDvxgTblUByXxHon39qLVBtmkAKRMD+lkE2omoRkP8p2xbjPMDaxS8EyEBBrUfycj+zQ3IsiD+JNaFi7oAVkqK7ej7PGY65coB8K4HZ/v8H6crGpf8iJ4kUp79rvyRz38BzsEwQFEE41Cdudf8wpg3vsL8I+8x7i4AFiNkS1j99ud2G9/+dvjqLckBjEvDTY7/LZ8r5Vn7/0npSyv9PWWlCq79qPM9MpwEUZAFZ+0B1aKn4pP8YTurDmECdi6R4fAAKeFXjrsDM16RmoD/baT3PbgCHvYyzIP9pGI1ZoUCu14RbQz9np9Qadj/Ru+RmtMBZemLQpkDe0cPvg7/yh1OpCf+DOxdcBz8QT0kNf3+al7VR+b8FbXNf2/7khlYGJwC/su8yfsBHMdC1ID//D74hEADP41drzsCg9RqlFoAGuowm6n9aC2r/DEBMEDx1Mv6brTngG380RGAJP/7Qqt0cbP/pnmAp5YDiDo8/Gb+wNMX/9//qls8XF/+Fo8sO0r9Xw3phSMBYtYZ9lIC3AME4gcEYh1GYH8E4wRQrZQBcoRuLGgDdOjKGw4CykdnziwEKm+X5fP98Wpsqzr+xywaRrv9mP7eQzIDjBwWwywCq6ZLdqn90mDPM33/JzJlSrv6LlUNlmYAyjK1454Aj3f5vYgAZSJ5/bX/2EeYiJwCXExs050F1Z8ALN0BMoN4sX4BF2L+Vvn+t+ZYR7MCMo37Fdb/dHVg4W4Frkj2Q8D7E6aTabH8kWKOjd77JkFymPQBEpFCXeUCmkSw8Ob7Um/TTOr9HTQQ/1z/KqeDs3v+x6qeIE0Au6Yqbkf/6rSr6NgAd9dqhvv+CZSmGF0A/eZI7z0FbpxVe1b9yVdLAFwBrKhu32X9LN3bX5/8+u0RHVkDtuBtEX0DDBUu6E7+OcNKmJT9ttI6TdP/fzB0g8cDhRsg4WoBxhnx+iD8dGFO7Fn9KpDUBdn+zW3qPn7906CUIhf/SK1wvxECnAfWwBQFGGRrbej8kuerCZoFtOifojb96ijEJrz7K6cxdiYAeNn/6rv/2c8xNE3+udF+UGACpAFzd7L/5TijABIA83NsMqoCqtzfqnsA9hVQrgb+E8mNEur9gaZ/uuEE+jekPxwAUccEWgcEH3BFL+ICVf3H9Fz7DNxjK3kBfQa/u3n/hXQ+JWEBtJ8AR0wA6KrrancDLoFqXWz8mpkznT//h3MQtbID8dPzgsUCQ/QzxY/+iE0Tt0oAPxto9JH6O1ORHBz+0w4vTdQAWG6YHBwEuCelf6X/ED96I7z90nxh9N8EQJXrQzoCCT+k+XMA6N2pfT4B/uFpEp3/7ztZd5YEyBsA1OT/ZGGx7wT9GTsIvhD6m2TN8ez+8LxTgpEAUf+ojFMAZTNJ6ycDmNUcZTsAE3C20Cr/7/0zqPwCW1OTpkj7vFUFKAf+RAsvcmQA0o7VF1P9JqWDONQCVD7qPr8AE3XQlbz8fAmvIYECbWUbUp79sWxzuMP6KEynRlj94q4OrUoCXRSB0N/+C+Q+ISb+JIR2bZcE0LXWS+X9P3VUz07/HoRp6lv+dRroy+sC1Hx3MakA2v6YEgQBz1zQsGsCJjEomwT9dClnAk8AwEgFDGcFulV4w1L8CJcuT9z5xW/bAPD73ALZm4cB5zPl3uH+wkA0edEC/kq+IoUAorlMAD7/Sf+jhnj/+4VwQYEBODPfb0kAZoRK8Q7/NRYNO7D+IjY4DuT6QTK/MrIBCaIo494C+Xo9NAkDzngtUVAE82YLn/oBPntkfw8DqoTvOEEBj+oOg3QAk+LjVv3/G8nhZrMGv3M2QI4AwZ3WgAIBqciPJf0AZrZAHrsCPGcJTIL8XfNqRpL/ZqlppToBvK0uhO38lJ0B8iwC7gDTVTwBpgKHN5T/6X80t7ECXgKjc1MEXeS98zUDcKniilMDwxmff+/8ed8D4Fn7jUBcYF//rTXtfg3/KqcBBNT+ZRWZnnP+0kBeFCoCpIzxkjP+Xuhj+mf6u8BQRGr8hal6NRECKtXriUUBWCeORuX+eypr3ZUEzD9EvEMAvhF/zzoAuPe2QV/+ORObT4D6Nlf/ZM/9tUjP9OT++KIbE2T/DaEfA9L/rJ3yzMsANNU5L/gC3k8+SYL9PsGPyuL71l9bXkoD79g/OV//08R3lX//nBeWY3v+otQpVr381G478pH/fmEhmYP7qImV02IE0OCtzSH9amcTDkMExOid9eoAQsJDu3b+2Zoxf+f8alPct1cBtC1VDXoB2hYYxMkCtFgzKon/KdkHHfICD4D1no0Bc8pjIG76+WIhYWD+z3hQrHAD2tqgNtz9eRIIFC4CSwDKcVz+N+FYDz8BulA00p/7gjyMIu38Go9umOL+UTj3ORMCDNgpWR79NXKHTs4ARL8GfJAD6i2U4TsEE7Rx7aH+L2ioXBoBAvA5qvoAowov1h7+cYfBr1UABSXGlyIDkg+yXWb6bVttF+z76w3QBbP8GcP6+GH+kwdKXuwBGAid5Q4EOZLSwJ7+j9Qm1X3/yvb/9l386xYPuvH+T6OlfjD++JnMnRj6lldfmXAAVAoOCzwAYubQRWL+bwkedAn9FEfAnkkDkN78V2IAur7haQL8ORfZS8H7rKe0tpT9SuNgwrgA7TWGLLYAfqY4Xzv9nmHnjTAAoHVui1X/XfIusDn7iF5vX4D+WYiew3H+ySoa/d4CS61jxfIDfiOqZXn/6cPS2d//jgZvAe8BFbeU8ZMEkZJ/33n+YOvSJ9D6ZLSndhMAQ5eeU+//DeEYvf39zZwdpSL9QIRDpigA9TBq1Y8DOuqY6zn+fcRhyrP8tE81T8z/K0rOgJcE6WubEYn7wGiU0Fz+A+Wvok//BWjwAK0B7jRiwSX71uYH7zACISO9g7kBIkzW3v37xEp5tfoBLOs7LD4AyN/pSK4Ax5DeAUj/t1nGlsv61rpAT3L+Sj/Ir28Ds7x0lcf6GdivUTr/wMLz09kEJrOeKnUAOWNtolv+GM1xWdX/CbH3yCsDmq3PIZkBMOUG177+MuXyXMD+WXU20/n/+AHschH+8LIrPYkBGUV9fbL9SIqdzBH51lBvDx8A0sr5J3L88EgkrhP+4/6A6HX+vtwLwrwB15+XnVUGfwnhlE0C6AXedmf/06DoSnf/raQKw64AhGKBps8BldQuEiH+7aw2KSwB+jgC72gDX7F7X/773+V5qGj/FB77Om3+VnSg48b+qaQfPs3+Rp+WK5f99MGRHIr91AUpxwb/YEevlIj9lrpqJsb7T4brdtkAtaQ8C0r6Ds3Kz0/9RVrCUdf+alJHTOwEXcyp8RD75PKp95MCpXsdfen/p78EP8j+92fkbwoCNW52v6kCfv++ScD/CwlY1IYDeD/ITPMAZJ4sx6ICwJ1UvEf9IWvMrjkANAiipiX/NFx4KNwBZpSIWLgBm7iOLBb607wF2ToA5V8ZZGUBrtbzIu78obEDStgD+Yd1ge/9NZcDQdL77+e4xg0CEafS4cMBgoQlA0UC6894gc38I9FlotP95256flUCSx6YRoYAgsio0EIFSQWEd5j/Xa4qN/X90OIwGRQDYvn6OMH8/iTle2f+qzxtouv+HOZ+vnP8n7kqnZIAFu6h+n0BFj1a7df5+Pdc8n4Aj523qsL+52eDWbH+OIerzFH+X3aC9Dn9cNIYr9/4+LhaoZ4CmASn4cn+jEGQ2yP/06xOz8sAcnGworcCJeyCb5P/Ynkd82/+spkmJr//SiYHi/sBGry9qyv+4QLUyJ4BebTDNGb9CY9PC5IBwjMdVMX+Rahbs9b9O4YemIkGgR6MVTL8Hlh51V0ABu+hFk38Gr9wlVUCyVgeFfYCFeUYgv0D2P1VpEj+HWwSACT/vWGlT2sAMiePR9EAx609uaUBSMi2CKAF1BJfxOP/k46VHSIC8PWJ6fEAArS47ar/SbW3dOL+NeCReW4CtTZ9fp38XVzTcaoDU+89DCb7cyUjxd7/YIzWnBX/6I5YVY0EJJYf0/IDy9afEBQEV32mKR8CuFi5VDkDgI2QQ0ABGiFpzzABDFm25mUC3ZmOlQj8I7ebxUwCwSUHFc39lGXq8wABgkkWx64ANBb8qAv+Dh36VqUDolnxQpoB681P00z+HoXYyQIHOKFJ/cQBiDTmFV/+r8BbQC3+uw/bB2D/AkrdCPz+nLoUE/ADpxs57SUBpcS4VTgCk/raIzP/pgWDLT/+YdViwg/+ebNowSED6qtQ3d0F6R4oMBT9ppxaHkcAz2G1ec8ApCoUsf4BcdD/rfv8I7G/mBwAE3WwGhz/GySNcD0C5KfScF0CwhRb347+CAEgk/L5X0QNP0UABEbTZn4B4uU84CUEi2+2/8798aX+GAj/Kt+/o18A+dx5nxQBkKlsTpP9x2oFvGADBOILOFj89aP1RtMENsBz3TYAnZjui94AwipYrGz7ySJ0ODv/v8D/45EDPsTyPhz+HVKkDrYEN+7PwBb9ifGPdlf/OrdKwZX+WSQfUrH/8dHP5OH8v/ShIQ0CSvtoZ637sb3tBvD+QpnJ7YX8SgyX02z7yWwbA9EBuCqfjDn9C6h+wpz+jn9i1OD7UIbzzoP+oKBH2uEA+UwUAXT9rovx2wcDEddeinj/c9g1yaP9teiUvSj9n2pIbP7/bA/pTr/5XacuEbz+m6948HsAy7mqx+X/qyKTlmj7DMK/IIUBS4r9zRwCQPhhXCACsYFtx8j+0lfPryr9qIq2z44AyPIwItf9pbiRS04FioNcofL+4Tskv9D+q9KoqwH8p77amO7+m5tx4v4DcfAE9IkDXCTcyS8CsXXyfXz/f9c7LZn+fzXzkLT+B8+33sIBWq1/HZb/drPMhwn+zWQqtOQC9u3ocnv+i/xIdZwGgM2fjFf9Ld1tHoMHjJAFUtH/AblJBGAAMQIbeLMC55aCASr/FUrl2hcByK14AGIALxjP7RH/soCoWWr/9VaGehX9STEpUGAAkN1lwXgBLuln2iACAqgyimP5Zq3+lEMAsgPQ9+8BimXJLVoBOQ5KY18DWsk4TBsAa6XdMwIDo62gcHcCSpP0puf8NDK2acQECXLb6y/99liBpkb9UfrfN+T9vPhSaKMB07Yx9hj/dlH4G537pjBmaRD+qb7YET0AaDd3NPr9rwsSoR39cipZcPEAD6Tc7tn/T/wZyy79TMtHH6MD80l57osAwvpkl44B8lKIHNn8RIkmi8cB+akuFBQBGyQoQw76jo/Mr1gCcOY241kBjIGSjr0Dc7gCyAwB8/69QH79pWEcljf/3WmdqO/73L4afu4Em6g386IAQ6DZKsL8CvcoWbf+we5razIBAhsqAoT8TeasXTYFhsF89qED1C8ngOr+/B/ea5r/38yT4fX64uOqZfb/WMM/PioATrrYL44AUuluFU8BQPcb65L91fDuO4QErY57ha/9jBnYnd0ASGU4roT9Z14oJxQBaToBD7b7lvuiqez+ZV/ix00DfMD9n2sDmPkEiOoAPFS3MjsC7LR5iI3/Ds4GO7cAcS5tPMICTSeyN1H8DY2cf7z/3e5Zcsf+Pj0jDHID1hOEzCP+IxJrEIf/55Z/XTkG9wHwZFUAg6oncej+o5cXLbP+w9b3gKP+eHDT8kMB8fXrk8IDAp3sBykBvNHd2oH5UFy+lx/91GkyMpf9GaIa+N39Q2b84tQAkvqMQGH+9/TvnMAEtBE2fOX9csZn6kH+pjdJbgUE5cYKqf/9xvmN9NH/zHdF+hv/gkmu1dQAG5UMcUIF1gJq4kn/l3wJ5t0B3HbVST8CW5AWXfv6l+G7Vez/i2y0ZPD7iE3Vgyr9rvH8t4QEQiNTWd/+hfzl5lIADRRfeob+kH10WSQCkUZGEBP/ahavuWv+rGNE+UL9T9nIgIEFIB2zwW0Cji5G9aD7QfF0g0b9SaiVF8//zOAKNQAAJcJA9eD9qKfNEpj9oa6Z5XP8EuXU9Q4ByMyTQEP9ornlMZsApB+epV//5gwTDsn+fnN2BIMDV4cY0kYA3bz049r6ngyHNy38TP7G6579hnglD/AAvpuDDm0An4GzuDL8RYnfF1IDD1xtHhkE0JLhpfP8GKJFm//+EoBVicwDAqiaAAABKpnFy9MCMZBKIOD/QMyDGgT/XwNk42b/cLKBxhQGHUqb3tv+K7rnITkAxc78DMABKdr0m78Bv3NMKcAEcJa5NKgBjMVrQ2gDmKL8ajQCJMi2EQD+djEcV2D9IxZ7T9IAw6SaPeMAsIHmf7AATM6jsbQGx4s43cr9967QSLH/lENVBp3/35cFJSL8OkpbOz/6w6T4C10C6Y39zub++XjY9uX+GzCoF8j6yy1C6SEBiMu21zgAtTepcWECVdJNVA//fU7DSG0CWqvV/Tf/NRP0c3r9Dwl6PNT6adC20av/kHa0QlkB9XbU6AwFWJNuwnX/GXbLFlQDP8EftggBgNroB8n+IEpWRSwBD6ITQKACYBIddkb8nQS7sGYEbNLloZP/QOJSu779k8xxzkQBikpGrrgCQy6mV1MC1g+23UX/LHGVEWkBqZU4zDgFEL5MmQQAVEprY7f5/4IUhWQByZGtIbj7xnADn+8BGOgP45MB9RCBAf0BqlmnypoB0MhdtaX/0ceXTXf+8CtxJvYAxvsdU2T9sS8LoA3+l7Dg2IIAe2Pv3bj8oPvmE8r9h1eJOKT/7zLMQVcCFPfplcz+WMtPTjgF1pHGv4QD9T0LRAgE0sBMLlAAyretGEf+Btifb4IByLJrYtwAhT3CQu7/3NJsyQQASryr+IQA6esn6e8BGSe53NX6cHcg8J4Fnw9mGhIC8xi/ky8DY6kzTHX9kRurtVYAmONp+bMCfKYXG939qua/Sy8DK5VPrCUAFS0H8ZMBx1iziyX+GJhceI7+g6JeQqMDSBsbo7sFo6Hfcx7/gYcgvywFfGiln8YBJU6Q6i37TGZKlqP8rrOPkpf/B1kzqeYCY3LI4BwBzCBNmhr+O3wO4NL+UYlMRF3+Pryuy5z+OSTn+ZL7hU4eXvj9o3Q1IJQByzN8ujUCpKwybHMCR1WeWiX8gKDp3Mr+lujrs/v8iglbW+T7l8REqc/+tKOX9e/7jYx8hYD+iueebE0CEmMH7T79R0htC9QAEKNp6CwAzDraIFAA6T0Z02T+3LETPTYGgCzTqDf9dGYZutX+FjGo8GYBbZiWMj0BfT784dH/JPWkXrb/TS0nbEb8gbKVoyUFwsdSD+z7nI9/QuMCk1YhHwcDlOmM9GT/648upg4CYhZ4Opr/UpuGiwv+ne72iA797qCTUHYFqWiMzCsBJiNccYr+B9xs6X0CQBim+HX/TSjwg7v9Ma1Cy9cExhAawbf+ifpNakUBP+f9oKYG7Q34mxj93aoOHLP+lDnioKn/nKJmmJX9Ez+RmZkAUdGB1dj8HiRzYQMD8UVeSZv/6ETTVB8Bplmhnbv/Fbf5xgkE5y2PqmQAfhhcPqX6n6f2GC8DVkrJaTb8Hhfun80BTqEvoaT+NY68i87+YR7lRYwCy45oCScAT2c162T6t68yRuD/aw7JSwX+IHGTAZEAtT5goiv+Lubb1WT8XXPuIub+Onu+BLYCmkwrbS3/sijmjZf/T/eOBZ0EPqwvqFkA3a2Wp9YBLKBzHdoARZXi+FUDYA8kdwj/Bz7mxkkFOyULpYICETzlMZoBiy9eMHwB4wfhfGL8/HZko8gDtjKEixkALq6d7uP/XqF208gFbrikVzr94ejLbZX/svsYq4b+3gtSePwCHTDRa74D9S0vEroCcWsCcwf9Mtimiub/89BxuI8C5wgGmVAFGPGhQUQCE/mILIEBIKWiCWv/K4YQtPwCa4+iJZv/YfULH4z94i/z9zb7zQ/gYKn/dyWgUZD+9vxr/j0Ex5dS5KP/Isd/27v+HHezPBUAVFX48yn8/A0WKnL/wmYIq9z6UGfpLLf9xnycVaL+7tEFmmgCYVT2/vECAVEgmE4EvH8sdQEArK2pVjwBlhHMpBMAyJFeV10DQ+MWpmgCy59IzYAFmeCgbEQCTu+/s60CFoMy5VP+7mSRKlcAx32cUe0EkgCXJR/+ERvBEYf/6mepuaT6f+oXRVH/PSOtECgEEYjbjVT+trXnBi7/fBUD+swB4R18JOAALryHCOMAZLGjxSv/iPNknYMADmL9p+//BVGlc78BL5R7Op//2tqudgn65zdNXML7l/K4DUcBs124O2D+eHKGMIr9lzzheSr85kROsLX+yAFJBrP9pzR5S3wCpB0x1wkA/1b68yf9tiUthMr/GUXkQsv+0iN2+aQBeEkAuYkEzI8l/Wr8yyIyouIEenOwTQr+67YejX7+8yZlXdMFnLFWM38AFF/jNigBnzUR8JUCp72GlGn+Sa3MWPf+fR+6ieoCrA8vgW8CrnTgDPT7NDeJaOECmoSGuxcDFsa0qjAAPz61CRf+bEg2v50E2yfcI3L/9CltX5oDceyllNX97NyDPOr99wIRPHP8Pq0+VMf9dDq+v7z/1ISxWHMBSbDAW5z+xutHe2oCLj4iBT4DxsXFJAEA9jbksaoEgTLSMBwE/wMRo2D7rWm+PUEAyHz7oof+Vv+7mPYBRmxOIjIDAUQFhFoCPnD0x20EIb5mvM3+hLsPh5YEYwq1VLX+pg/L0/EA4pqukTkC6LBZ29X+05nWuoP80MxGd9r/LqckqUsB7MH5SvL9FmjCuob5S6Fy9PYAfM9wYCMCj5G89PMAR7z8AJ78LveIAjn+JMISDlL/bhHqu6kDhP4Mg7MCJzB7ABUAsxMrKIoC/tk8tGAAK8zkaxEEuhxIMc37RmM2GOj6wllfF1cCHRA7j7oBZiKSLUcAbPxat2YARdMF6CgAZczbBQMAS9WK1bwA15zDFZn8oexQMvr7dV8THNABdIGqnhoEM6kXkXgB9mqNkLr+aIigeHL9JYKwQ+UEQ75wOQ4CCI30rfj/E0htAw8ET5vhwhcFPKyMgoADTniXIgL+etcjZjIA6aGA/m/+fZt13ZUCcI/kDDMDSr7u66sAbcOlSDEDUo4c3nD6wO2lRrsC8Tjy4lMEQKgCitP/2m0wREUAWspFpLMBPLAKbqz9yVJbfCcA0hN3CgEAWLDh2Vr9OGiqcE/8zGxINOYBFfrr+hgCZ8TntS0BBz2cnyD7jwDUD87+Qk/jGGcBXy0nKzb9cCqhVl/7vLrx93z++b50FvT+bOot8S78UnaVyp7+7Ve1x9n/03mroCUBvbeQjtoDcJmom+gFLIFPZQEAxGTnX7f9wB88xdj9QHe8s2kAPgychEMCkYC8N4j8kGtUH5j/c/JXxO8Ak6OnjfsCLON5nEAA7rF0apj8o8knNj/8iCil6mL+eJOS4H4FZvhjY0QAC4iUKHYB4MedcpD8ETyd0dMAdhI2Oq8C+UibbZL/vThqk9ACvrLfkC36P3Hn6lj9X+NhR2X/L6k13wb9H61IWiABNqLept8B3aMaXjX8P3Z2uUoDTefPD9f9bnAudy0BvHchvjwB+x/d/u771BzTLsn/t7pAlg38zTKgBTgAjU6L9g0Emh4u1t7+5qDzumb8l0FIUK/7s9UN3ur/NkACyJz89eXZRbb6ncOtSCX+sLEt8V0BJQngb5P+FwRTV6oB9tktdxX/6aG9KN4Azyq2c7EAxz9T5/7/QUSn3N/+HWnGmK79u20e1yEAaVemrscCaLdcI6/8RxE8ELL/7y5g6uEF5UBnNJgAvhwhiFT7x1/xL1H/Njx4UvQBdaFsrlr8XUn8tWX+ojUjL7MBPlX2Nv34qIlhAjv+49tY5qABqa2tzdIBbn5o8J8AlLKP9AMBRQOYrrYDFFE0Rfb71emAEcME7fWQ5c39etsVMhMATfQvFzkCdBoulQcDFsx+cBkBOgZZwQ4AEUmwRiADXjYv/OH/364I1Uv/YgoyGsz/ExXkzj4Dkv3GmFr9ArATF+j8I0tY4gL6MM+QzqsCSRTqgev/cJN2ZFH9AMjS0TMCiBvcGtX/89KrEEL/9Lk42cQBWcIAyVn8qSY8IksBC7H/rS4BipYmpMP/v3t8gcL8Mz4dRe8C7J79p08EcxH7zMD+NUhm2NQEUV1FknUBaXWes/j7W5vooPj6GC30uP37WgfiF2L+HRVKjzsBAl2uU/IDpRj0aKf/HSCDgMQAE+QgGgcAxKD+Q5sB/bwVYboBcLHHdOcCJ7L+wcwAb2WlQvIBjccDk2EBZwClBaH6yArgIdUAWZUqx4QC4QizyL79vioeBiYElRaAO2X9MINQyGL+Y6+4XID/uOq9uEz98dKjJMr8Yn3LyE4BjVwt50f9HUPXA8b6s4arrxUBYFwzWL3842LXnbf8YDBXZ84BdBK0mYX+Z2BHXwUE/y2VuwoFx7boV/8DJ/7+e54BrmEH8sP+MCn3fw78lpSke1YAyPJIikL/1xtqEvX/n8pc0GL+8n76BmED3ULZMLj9soF6fdUAWJIiivb+LSdBboj+mjQOTX0BcIIjHFD8pl9YyVsFqmax/RP+Gf2c0KMDMsyYQtcAftvOzzwDi3bos0QD7dkyaZL/K0nYcA38nw/Wdj7/Ny48HpX+K1jlW1L8rY8d6AACoJzSUzoE+xzoiiEC3II7U80BJbA8FFH7D4iPBGMAjwjV99r9mLq18Tf8a0yeYLEDxtTemlQAbLUNa0T9NHxX+0X+ifwUciL9lEB5WQwDLPSk4TEAEbH5+kj+d7bo7+T8ENarAvf9trvf9+oA8Duu3tr+NtsbdRMAaKRnBIACDfkE/xX+8Y3IxMQAHNRW4kAA848lTUwHlFmN0p79PCJ/Rn7/4o0BsHoDs8dGdsL/7H2/s00DQvC7xVYB+0WH9dUCKdtowJICMieCEC8F8GhS5dECt9fHFJABJoXmEC7+TjJwkG0D7ELDp2cEW347+f39D8Z2wQQArNFFM/8CBOBe1mT/VAFSawf801jEmKcAFeRTB6b8TFdHsUX9L5IzCp//0T6Ki5sDuznZY+oEIJxCHGsC2YUSH/UBAaOIf70E7S6xAUIATMZWzC7/eakx+XwAbh+YjZ8CW3fWelICfL7bC04AazScsDUCW3UkCsj+bh55tdD9D6L4BfkCxrKAAPgBkU2AbW76X6YmAsEEqnLI1hUBhOELmmP+CtVEXtL+ySBq9t/7cDZO7lgAhHIToUYCV7lppx372FQuMsb9xyL5mYv/f/fiKsL+5ROTNGEAVqk1RG/7YXm8CRgAPxnZe/kCz4OwZzMBVyjn4fYD1PlXLXQAOeo5pf3+c8ml6qj+ce1OU2X7blpUeb0AAjiAdR38xHLrlxD+Qw0xm37/oLQseVf7jALJfkoA+9x+/X4Bxx+8f1H8MBFh6Lz84EuQzQ4CVssYXfb++OxTN3MCoDDtZmkANF79bDwDHElFuzIDHw0LjOYElt+9OoYAHKcT5vcAmGBgzS8DlgGOWvX8s3h+aDT5s4GVwCT/0tToT57+rnYtB7sChQFAYJoAa4PH3HUBdatNCtMBqRWQwd0DyoYwwCv+QfS5Wsf90eM1Ze3+xrZD29kE4F0HsDYBwoMAhJH+cKSpj90Cbvx61F4Es7B436YBUTZorR0BdOysWogE+zvOWK8BvInOg5j8/BOLJKEBr1Ye1Xv//q9fSzICQ/xXMZL8S78vKDsBwAfggckAFfXuJSEEzZqCtP38Rk4HPpgAmGzCqRn+VKznuqP/R/tn04UAqOEseykGMWEywJYBquolTM3/XSgiy8wDGalQXZr/ohzJwWH7ZkxZO2AB6kzXvcMFn20JBgEBksgqtIz/dCzGPZL/5oXiedz869Kcjb//On/H990AlDra7PH8Tk1B5PIEayutPdcB7nuAron/25q1m04CbYfdKqT82cZka5H+G86u7zADolc5TRj+/MoRSiACA3BnNEQFEL0FgFgC5b335Gf9s3LODOYA6RQ36TkCNLJt9gEBMSB0iSsEuxRy9BACknbZOx//yDJQVnkBwwKGtTYDo0BPy1QB/ew8XUUEsmm3KQj/D3dfS0P7iq71Oyn+bJB+5En7UhqGNWH/XxJjgQ8DkIvZ+/T+Hx/2/8EAZaSDYIcD0xHT4er9/vAZYPsCK4tOLr3+1jUcWoYEYPi6vioBBmtK0e7+QHNVP8sBzMeHwDoCNCUvDJUA1/3nrqv+kAmsowgDIRESQUMC6oooq6/6c12KZ8794WBxhlz+vR9TdpsEDEF9oE7+jcUMLn0GUkst4PIAypi/oTACy7ICZAX8Ygsf0FQCK26MPZoCIp76RXX+K6c4IDUBRgqEPVEAAc/fMkUAMHOoGCD9wmhB1NL+mF6pvWkG8s2YYRoBIWdL8CABuQgRAi0BuLD6pCP/As/yL7f9Dt2+dWL79r5lbWYAruooM84AV7ZzqP0BGp6KLW8DG4NMk4sAy2pHKDj9S5H8yQr/zcEHs1oBMVbv8vwEZZOFAtL68RKd4r7/l7VnUewBDEhMzSj/FzGhTb/95N49HwgA2sp7C138qYbnj9b8NIMWR7n/brJI1az9hGWBxkoB05qCEf7+Inlg1kwDi/7bOST793jN120D+31oQBMFmc9JlcoA0WkOTa38dJYJwEABygwcDzn/+Jt4+Yn8mv8qSgECeWy5pzH9J/iNm7gAL7PpT8r7chBllP/+W+i91pj//cvBgLP9PclcpO39YGD3/FwDZBAq/ngAOEsrk30ETjOYVcT/G+cXlFL++u1zINj/duzm3mgAQCZQXNH5G5BOMoj+njILtdP6+SKe8ZIAQgVoFY8AEISduYUD+OzlaZsAXwAGQvb+VP2xm/H7gweJa0P9n+ObEBID+acCNZD95vvQHwX/v9Idvxv9b934LTj6T7DWKmb+pixD8D8EKMGe2WoBnSDo0Zb+B8SRy0D/AE0otQwA3R4jBS7/GBVRJsID1NdRXW4ApEfpj57/s0E8v9kA/EdA7LoD7bDMhev4H7IYdUD9VHBsoTT98wCYxXz/AeOUkhUAx/XFe6/+0u41aXz/8jcIqlb/cjKVo+j+S6TVYGIB3IIoLSj6NYJJuKAAT8BGYbkDK2N1FfYDxGUBMgsACdqpb7EAphLvgSz9JA4I8W391hCex6X7Ru3OkdL/03d2vev/+hQVoDsBaODM2Ub+ZOdBA8UFgX0FgdAAJhj3HBAAYcEhNsYEMHhBUEMBHi9SuAz/IapMtkYBpjbXZX399+2RANIAMf/M5Wz9L1K9adj9fPas0DX+RJcZ3W3+IL8XoKz8eXubkXL9XHIsD3H8w50BpTAFLj3Pw9EATC3gonADuvVTtN/+ew2svW8B9LvjI5cEOiBWzGb+xzh6JD4F8xHiOHX+bCzYInoCA74A8ZwCXIuh3Vj/tDfrKOr6+ew+qej9ON9zQO4AnMEOzpEFq59vVX4APpORcZcBTk8IoJD8sgpKQpz/NczqBqH+uI1EnIQBmqkOibP+lb0W/BH8knHnrf37WN7jaSL/X7L/4qH/pcXJRtAEYrZ9gNUCmhh0/8r+ZA3EI7YB0Td+zcsCDvDaw30AuPrE0mr9quXlDD7/WS3xauMDtlUk/iYB+YcrzecCVmM9vOf9d8DO17b+124G7fX8Vu5GVJj5tzmKQS0AHCxssSv/xVlLvHsAFusmxYr/7v32ZJUAWVD6eH4BFCytPagDVBTn7CICugbh8lkCGY7vqWD7ujxjhhcDuzsb1eMDg7JhyTMD7PZil2QABRcHlgX/hlUb1Gb/NorDxBICnyNxVo/+BRkq3jT/uhCvTccChsF88Y4AdFE/F5L/4KIsNYv6jwEN2v75gEtau5kAwJ1r1/YEFuLsOakAAcaUOqIC189Fxsv98cXEAG39buqwj3X/gE7fkfUAS+zSvQwAWpwgFeP9g+Pmx2r7UTZiqHX8xJmhxXoE+GdYEyX8hGz6nLYBIY5EuF3/FJqDgXcBklkBaC3/bs5Flb/8JdwzL8j94hv3e2ACgqj7z0AEUb7QGXT+/XQfvLcA8x+sI8wArFedLLkCFhvZ9GwHstp67uz97krXHnEAPluaD/AAU0nEKvv+lKblVMX8ns3xH1AAbDeyPHABuz4megsBXA/sfDL+8Gc9PMn9ebGseWf/6w5B/lQBZcAWx/b8aGgRr739wcqo1U0F8wAz5jkCMUf99p4BD8OERGL7aqAe5bAAVC/NBhv71PYU9fcEVVxdDQn9WLT+rmEAKDQ804UB76fdqI3+UzLDCAv9qLnPvVkAQWF6g9f8S6yIy8/+LeUqMVIFAhOqv2n9bI1NQwwB+71EkxD/43aq/1v+ldoHKB4C8Db4OeADmeIgjk78C1HZeez/YoE6HXb9sx5LiNsB/Esoz+0Am7V6Z4b/L1Vof/7/TPB9SVD+ZsB4lV0AdVcwoPgFHXE9xzkE0H1NMsT+OcreXnoB+F9dxokCYQkCNd8DvKudhir/D0L8tHAEXsre3Tz9dwxhFLr8vJoBwk/+iBFoMrr9HbbQ3Y3/ULCk5ksBqfOMILYBU5Rd5nQD2GI2ip77xwitp+8CqcKd5JD8y8aMssj+TcOXCPoC/k3W230BW4KEB1P5QcKQN9r/c7VE1nv/W3epuFoBKzevOPsAn77F5o3+llKY/+oA21OGJMwFCBjnlDMB+r2d40AAxrO3o67+iC71fAECvimZw6n+bfEQNMsEPOuzvRH+RPlkemIDv3I0IPr+pQHcVYgD7B70YeYA+Mn7UH7927CE97kCs4UP1Y4AdKAt7hMDNIKuSYcAQqGUgr0Gqa1YsiUAvkUpUpv/xWCkHTQAzT2Qgf7/CSFAgQ4Ad9yAEzEDgJSRx837lfsmPe8Bp2yUm7UEuIhQJZj/H51YULb8QrZn1QH+R2dyn6cDPGzWcyr/l5VBf6r/beBpXMf9q1Ig8jwB14BomCoCYM5Dswf9IUhSQAf+LitZs5IFBr5x8jv7FiK5+/T+fnnPcZYBeHhDUSoBZwGMudz+cSmILcf7ztIlgQb+pPX/wMwAcKyEZon+9i6M48T8UUBkf7H+8Y+KHKv7Bl4CsScBrrIjv6IEek5k7MgBD77Urzb/HUOncNMBli586H8AdAkT/Fz/EYrQ+tr5Rvr1LmL+ofu01jgAr+B+nhv8iFKhlawAA6wlv3cESa3GjIr+J/qkViP+zm1sj/UDuATP9g8EQh/b08X8ha2jHYwEXaM2tlIBfReMesP9DnaVKTwBjnkDZ3n94/+h4p7/zNWv9hUBsVYt31cDX6NfRtT89nVajtr/gBQCZNT6pYz5eQkDvflO9Pr+sbll2XAC+dzwTDv81LFuywn/LqySJFYBXY2vJrz+HNZNZecA0SM835n/MMi0MBL4VQCWVpsBGFki9Qb/CWe8rPABuplUAhYBOUn+CTMAaTIJgZv9PVdI/ZX+L51zLmD+iG65msH+f5nL5n4Flg2/CGYBAwvVUrMAl8KtsK8DzowW2rn9VaGRhYP+wXnXProAtSeVM5QCCmgwsxwDSoyR6UQDY9vY1OQA9wjNjxcB/BxHC8UBv6npCqkD3gxXebgADr8HnRoE6rAjnMT7r1ZtxRMDVOdzQ/b7GhkS+Nb+TQmI1FcByia3rwEBYSpmh9L9tAYQsYv78U8RBUQAtjYK7pX+LblfgSMD1G30SZv+GmNmP1z+bP18cwAFHPrE47MCgSrALd8CHJQySgz89mXQf1sBBSWl304CFEKb1EECCmxjMxMGvJz6XPv/cXjJi9sAlPLeebz/rc+mAHT+fccywKAD/2EgSr/+qjf7QA/7Om2RgLv920p8CTz/NgqMBEYDYJB+wq7/buFx6XAAL9L3Qx8CE3ghwLsFzCYlfk0AHPoW8wICe9YBNML/m516oQ/6/dgKc0/97w1glQkBGw7fnAj9bTAwaLH+92+w01kDFQcmCbD+hgX5uAL+QFx7Fh3/Qq1Yy2//Fyfm0738qM5n8/v+axKV5935JbN4zlj+6ih75Jr/FXng49kBLKLOgcr+NEI0k0YCXAfQKLb74m2hWJMBm8kztc38Z8kiUdj/R6aCoe8AsHRCMk8BpiFg8RwFdf1l70z+hg+jRiH9U33IqPb8z+yv6q/7V6blvwT+ZanMlPL8UayWpL3+knzp6or/jrYYm0oA+SrdLWn8yMgCrNgA5WL4WaP+Nw4xU1D9P4o6gAH6umDbkOz7KAWKaGsBefupw+f/XxxJnaIAnF9SFDwCiGJUn0r9k/u/RGQAXocbI+YAZmVrc979NC46/iL+0bOrtMwB1nDNnAH/L7TFpUsHBqy3VR3/bZJZ1R3+5kWRkiYC+Foeg4j94Rbs2AIDJ/lDIOX+oeIM4z3/dJAejT36ymNoTu4AgiiKvoj98BZcM6H+LMgvZHn/JrbGbD/9Nb+/fv0Dzw0enfT/+TcXCzv8PExMLnMDQcJ1GkD8olWLUa8Ai/lNTmkAE81/a3z8ZtdVmHsDGdX39xoEF7+6iMEAPuDXFxIAJ9hGxGT/XNtxi/0Abm8+m3wBJw49PDMBOISNlb/+X/oRzzH8NIUI0d3+PUIyyWIGis5Ki0YDudkyti4CdzEOPgcC1PmbGZf/zpKlxawCVBj0PHICRI/94rgALvmjGAsGIztvhPgBgQ8Xehb/Y/PPmgoAFUZRlE8E5zVYQPL9+ZEOT8z9P0gG+v8EGXh/Ovj8cdcMru0BPvD570L/E71vJ/EAnGR1gbQBrNREa5v89CHF8Lj+rMJAa8r6iQvOKpL/xEvJ5eP/R9EJ+M8DJRMTtWABi9Xu+yYAzp2Pttn+8+MYmSX84RgnPhf6EDRp0/7/ClfqKEgCRMP71SgCAxNLdpX/mQTlELz9IoNBfdH9JFuFZKMBeu1oO8H+S4Iq6V8EyF8J7xIDyCQHZB0B/msf1Oz9B0std+ECHsEfUTL/pn/qL2/85J5V98P7oDUjLc0BGL8U7cYCSwp5k7T/PO/M2wQArkIcK2L+BGaoKhwGqupYd1j+4MxpGgf7zISiSdQBt9ix1O0AuPyq0D0A+8Gjf3QBfsXCbxIDzh/qPHUFBQfxkeQB3HEQM7L7XWfTJqH+hEWtdVYBbsr28vMA4MSfX0L/MgVELjQB7bDd6G/826BtuLYDXpmbZ638BOq40zYCFdXrlsb+STTuxMX+qsvbyQ4ENJFBBjoA4h3hcekD582jw+T/fDoUTeL7G+BwFBkBcD2BGTADp4TZM/P/o4417cEFBYXAIdoATkaUSfX9rtLlH/UAP7790fL/ime8asj6JHkEGen/qTSghXoC33Wo5HcAVbWjAYX8ytcyRJf+T5SqMnD9+gVo1b8AutD7s6YBd1BshTYCNpXDdj39F+ErxDX6hWqhvlEDIeCkOLn/qTmzi7j+2qbRnmH9cCv9SgQA1BtVpl/+NSMkBVn94EuhTpP8eAqlhGD92YxeByP84c0minIC1CGbVJgEnZTAken9w7HWJen+/A+s5hMAuF7OWwn/7ynkryEFKGOMtM0CQtnWXgz9y0ddpjQDvcTzvaIAC6STB8IEZ5/uRnMBYEWPCo8BTa9TbgMBomEbMqn95+pWewj/oEL555r61EG9CWQES6QJJmH/BBkb7WYAKZRw/XL9ZF6XIdcBqx7UdW8DXrgP2AIBT1jeKNf9tlAW9q3+IBV5FU4BNN0MGMz/FvLYX4P6rbDuqX79bawGjZ0C1ksLEdr6KCl2Q7EAZzvMFo3/x/A+W5wCibxiRJX+EZbcYbr8ahU4dOv9Ol0fdVMA6okdLJABPwYdR0MBoO/d+UP+SA1RQF4ANvt3oRQCaDwSzbf8s89L4roBXSKL9H75k1KdRTj9Ua51io4DmxAOKkAAYY94NZwAu4A77oECC4IQP+oEx9k4s/v7zUIBTjD/15g3ZXL/3Ed4d9YBsBGPq6/8F3xjR3/9ppg555b+syMO/F78xVfc29r+TaaMXIYCxEwrA8UAqJOV0hUErrUb0f/6nfLKAZj/UyO7UBwD5JnEXjcBcUaEAe8B2x9oCnz/bm9nWxb9cbZcliH/WmBFKzj+S8FF9Oj/Vx8jK9wEaFLxhNkD4vm9Q7T/Qrq//N36ZaBGqM7+/aAPVdYBbiJnH10AMHXdPZb/EiOku/b9n08J9uz+XrHFlNkFpPbXVab8wM96buP/QExW1KT+PbybcYX8vWKmkDb8oODxR/MBecBuNvQAg2UdbE79Sqqjx8gAJjVSYwj97Sva7B//w1igBPL8BqEAkGr9X8Yt31/6lIFS7478oqTuzff+4EhPSoH5BKbte4AAf1KC3OH+8mLz7OH8S/rFaO3/DDke87/7ljg5/+sAykj3Dar/uzqCwOT/U0BNAv/9Z85SwH/9uCQAbJwCTBaRP7D/iYb9pD/9eYHDoy0CjntPjM78Tb3FB9z/2uq3PGn+Hnk8ReIBk/Ezx1cByu06u2r8zWu8S0v6VA94O/YE0NzyybEEoVgo5Db+WxANB8kBbLJ2OaH+nC8cZSMAdIQ1FbYDyzMsnFoBioP01Cn/bDobdaUABwUJfqz8uCem54MBA4DJafX+H8g2/zECU1mH6Dr6+GrUFyECil3YNVb+wbMjh6z7c2bv+5X+fZM14sr+1keqQwUC4pk5C8UCLZrTb1sA9jRh40AEZV3oBhIAQQfXGUoB011l1lwCgAdngfX8UWJN9fn9IXsG4fMEZsnsO6n8EA3Sx3L+UZV8qWkCIuVFGWMDNRqdW078IfhdWe4AofPCFGD+kcvO7vv7ze694jL8ZLjYUrb/GFdlYpb7QDKj0Jz/36zR7rn/JpIN/hD+OnxF4h77SAbhQgoDDz7Kx2v+BDGVoa4AgDsxJOr+DXnohBf+vsff6rICvreOJJwB39PLgaQFH+4smv7/Ga6OMGsA9P67sNL96o9DvQv/8CuCVFf7/mBve/0AHzcSRFv7PiRWFzcChZ6Kg40Bf32L808DZg3OKikCfZi4x3X+6Xdgp7wCFyU9u1P7UqV1w1wA/N7MYzb9+H2DdqkESFV4asj7z0uaNpP/a5nPUKUAr4aVLRT9wPFy6p8AZ9pgzCkBMsRP0ZsBlaSDD0X4hIR3SqICE/21jBcCnTA1wlgAfKFWAxoB/iwod9QA04fiTAT/QuZeN779dCUiBAkBVdQU6aT/QBKjxokBDR19N6sDW3vn3JH7IfTf63oAMFHYtDcCRPzMrbv+3EMJs0b98ERAPK79/DGk7LYARP4VHKz+vxoZIbr6wYhXjvX/Cc88xaIBMxjF/54BmuF2SOL/fJfqEloChOSjYSz6YM4MRvQCPpgh+fEAihcZ7PACRut6mCL8NaQ8aBD+UCbKnwT/VW4Y9pz+O23W9cX+hFAzMSsAlYF3xEwAyIwVzLYDlhblwtn6+QEYSBQEs/apeyD9YjCDZfH8taVURZ0Atz9HpvD9IK7uuGAADI4MoOP8Kp17JowEyPvljQwAYKf5uGv9sC6vYUj9nanCOkMBSgS+f/v+91COa4sF05A4HC0C+XMdvEQA4j4oy+8ERyHCGkQC2TFxn8QAm4VGZrn8l0s8WVEAq8S8+Y7/VmC/5uD9IRv400P6FVvC57P/+s/XR/z9Fe9eZj0AfDfhuOsEiD7m0xMCmbzYw1X+5oV+YdT9kClAnocDuoUMU5j8Thz29lT/f77PpOr+vWUeLaYCk9Nm9AcBmcuJt2b8mI7zGp7+EZxzcwAFcTBYb6MA0bGb1cz96tF55osAOaQyyV/9ZAdMwIX/Nz+ojA79duDvuYT8S5AnSdv7JygnDkYCSb5Rt8z/SIdf8/r/BqVU2kT6Q0F2WUcDAB4fdc8BvZLSjwT9R4teNB0BsG6/yv38vDKGLkwD40v+khkAI/dKDmUCC7IqiM774EmmGI8CYUQuNiL9tYJNZev/OEhcoR0FBq6PmGb9n9xzbjsCNCS/0Zj/NM5LnND+0XQ6Yjb/AP8UTDQDUiWEpHIBxwP7Ez8Cq/TIApv6h3xGh/78gAIX0jP/YyMFz/ABRUMakkb7s3fjYS/+gdrrO2YBOXXY8e39sgOODhYBVlqi+qz6pfPYAsv/+a45JJn8jL6xyLz//aYpOHD/LXXvjsoD+wEv+0v74GjjfpsBxiRJ5av/nbZdCzb/wxzM05kBOTofJR3+4nmZaJP7qNqvWW0Dw9KFgfsCw5SHY+L/y21gB6ECK4EWIDAB+l6vdwn+ozEGVw0Be4UYk00EWQx9wqsCM91R5PsDVxPQFJAB34lGNLz98xY01LECT9YWI3L/7W7Wd+v/V0AP8oT/sLx4ZKsBRUFmRb/5wlc9l8sC3/b0j1QBdLLcFaUB7nWWuX35FoUO0hX/k4hJ/8f9uiH3DPwDKwFcwqn9UBQn4mf9AZOgYYUBaaBmp9z+F6wR5qT/d1p+wbX/M/y3PsYC91ku4fz+wLEvyYcAFcrqlc79i9uXbhb6CGXSuNb/R+8qsVAFpFD9B4sAGQP7+joAHsPFKBwBbS4RJ/r9q8DXhuQBzg5UgikEb5CBizf9ksAeLaEB/pN4KcEB9Qd7F2IBDtkjQhL+bH/amDD8i7nvosMAi3XrRkj9DV4MDYH7fczjOVcAgs+VObIDs7rhqK/8jsX53o8D6mlbQ6oAkVcBIrz+kaXSK4oDUIIasWz88/u9M9b7cViccUv/ONTbXUoA56RTu2v9wNHf4cEFqfwDCVYBSPJYu10A1JchU3X8ufQblgH7DUrT+2H+EMlG66gAkeJ0BwwAPfibKXsAVkPSrHsAz/RiJqH/BnUqhgr/KodeGI79JzHMzaL/8hxG+MUC3QTKMKsCZJ5+kHwF1lEM3rz+72dZZyL+JIedZ/v71sNsnBEDuQ0kfJ8As1RfX337F1i50BgA7Su6E34AG1IGpBD7ua/pBXf+diPixFsA11MBpqYFksQ5brcAtZWRsw7//msxJcD+5hHzZDcCXJCK0fv/7BYlqMsERhn0ALEBzkPirnr/SghKSNL/a5rY90wEUGlErej/6leJC1ABKhVBvaUAMwCkTZEFKU4N+jMAridtwI/60TjQs9b8sapag5gDXTbYuNgBIyh9dVX/W/NNQLgB7lohnvcC/9yScfb/FigYeK799S/TL/j8nXjY4WL+eFfO6sD6VEoRvv4BRdjCp58AB00LhZD+FLZz2mgC8nHnrA4FScsTd1ABb2aHERcDliucvCP+KusfqTIAL2PpiDwE28bzU00DcNNIriME9xhgdgn+NSoABxv9bjiFvBgEuuf6NxYChqmNmqEA6ZYH84gBDZPHXrD/RFSkULcA/brU2cH9zn0G9U3+TB1jRu/9wtEuvfr/B8Va1ar8cuz/eV8A2X2axF0EEV7iVXgA7w7HZ2sCM9hkgKYFPHEctn4BKCWKyFMAdnGlK/MA4cWOE3T92nnzND0AQ0YwxAP7DcH+ZSn8zEEWYrv/FyrrL7n/C/hHWuUD2Is4FpABeqC5bTgEM6lSb0AA1DRuqfT7Z0cLGp7/WvgPW1gFym4TX9H8gzCLLMkDft4lCjP+5Y2XpVkBdkJ4NTcBitYhlHD9EaS+YNf/RzU18aMEnY7DsN8DjTuIb5YAAp9hv0sCS4UC9YwFdDDo+iMB5/eHHSH/eGzxK7QBPsjKsZH+GuUK51oBYaC5Jwz/mOJKcj/9MykUy4EEtEt9//ADLlt7dN797T6Qi/j+TmibG4cBeC7kcBj+RqTHW6kCCGtdb2wEHLkD2GkAxlnTmQv/ODhLH0kBde1e+yYFCbiGQ7T+Sv7ST9QC1zdTwYAA9+vH4JP9ZGv+GvD87U/7TpMCh0CNbAoERey523b/gahFN4j9i9f6cen+i4feZOT9ikJSqHEAMQtki4j+HcSGZDIGCqCrknX9iYk3WWj/4YcSZsn8zHLcrfcDWRZJi8gB/gpIrIkAFYWTZ1b63qvdTGwCgKaPhzb/NT5K6r4ArCyvT6oBtx5xcNX93z575TP82m1yaoUDWmQg9ZgArmynTT4ClSoTOQT+T2cGApwBbco+1H0FUG2W5jMC0uBDJRgBqGm9gJwAFot/hC0ACaz+9zT/yZiIwQX9G+lRm4QCBepddRkEQVlWwLP8pJTYumj79QpWVjsCT8HMA40Ax+UxPcsB1K9UfZP9MgsruJ3/15bUIgD+C1qtZD7+YXG/ojEDEzS31DT/m7HckJj67TrtGPn8KRtkzBUCY6OWkuH+bLNE+MwDTndagjn+j3xDzckE9JGRPb3+gMp3Fkb9z2TbBh3+8lfOj0D80ec/cxr/t3tCXhD+g6UZOQoDKseaytj/rQYwDu0Aezl9wsD95k0TA6T9PKV0sm4B1+X9DRQG3kGYvKT/pU8kiI3+LyUqF+D7bbzK3UT7LZJ2YMb6w9c/TwsBgKZftDT+K6tslnoBqPYYwpj/Dfg3U6X83u5B9m7+Tw2QXgYB3ANva1b/0xaeB1gDPVjxy+4AZrMUNw0COmURpR8Domeb53EBbMQemXr+FsA87EUBKeK0mdsGOYj5LZ///EziSp39WeKQ/A39E+mpDm//2jgyTOH9qBkar0n/ergBsIj+NTqetOX5QzXKAs/9osjzSyYA5UX+yZ0CfjOKirj+RcIk3Kv9hSI49P0DbP80Rxb+rWFAfeQAhf9YJy8ECMxuXEb8QzPpqHMCGy4SWUcDpILCcz4A1/+flW0CECb4q00BO78uKTUC+RPRtm37KUz5iZcAWrZ5k3n/07+xBQj/PHdkVdD8aspQhwoDuQMInssGh9bCOdsAB7+/t2EBr/2R4kT9qUfY5WX/fZbc/Yn+s/BR4yz+vSvMtJv++KJPvvD+fk1wlnH8PxiH9AkAxuXCfdz5vw9mC1MDT3eqtDz9QzHS/Bn+zFlFDAcBx0opLiIACC2O3479pjZJ2gUBPu5qUZAA5t8Nxwz8bgJXhqkEwyv7cCv+0Q5S9+n7unViUTUAJfAcEPoDiM+dZ2sAjyMDYnb9gI4zAzkBSZlxNoP7KuSAI9oDzRn/yUr+3WNiDKEAZk3kvoj+kFPea9IAIXNTu0AD4LdZ7zYC4ci1bqL9rUV3m737N0/lHosB7qV3JVoCCuLFiCUAWPBZ40T8Sta1xor+zVPmzuADWLcr7KMC9UEv8ykBJiqa+XkCWdxd7QEBIG6tVuD9MSlkReT6EjstLvAC3PzEPiYAf59SxS7+n7YirWT8csagqvEAN29l/9cBHzhbH+QDX4+bUAEBnK4UqR4DHrhP0Y0EUnrNjGL9j7aYTSYGTGrAnDkB7LljmmoBur14ehsEsNa+NBP/QHvYaqT9o2PYaW/9eS7OuaP+dNeKBk7+V54t+xcAEiX1lGT9F00ORr/+5lEIDWoA02nXV1H9aHws3an7rnd8ksr8YFxgBqz8irwyOxEDKJjbNKQEGYGrAqcAzdabBu8Am7+nPCoBk9hilykEbHiDdg4DbMDgVvUAWeaDVvUAYHRVsBr78U7YA3L99LI4QyMCSr40hgD+2Q0AmPL8ZDRpqZD/yP/kiGACudMwEpgCkRAnhPf+MJk0tM7/V1o3YTIBa2wqzxz+AjOb8gX+JfpYLTcBkrUoHRD/JKKxs4cBI6VkpaUDioIJqxL5RZeqPYIDXPeqwvD7GKjpugj/+Ch9ixQBXNZGyuIB5U0Oij3/1xY4+iQE+AmpuRb+8A++n1wDeZjT7DgDk9nXk0YCuY07dF0ANhwI7PQAfAzf33ICesFMWVwAWPfFMzr9V01SrlT9kdwRqIP6tEs6iEIB8yx8n98BH265fgMEU2ze1O383mTQnNj/5HVE5cwAi6HFQVr/aOzr0v0CozT5aMf+Dx83gDkB7ICinTT4FShQj0z/iqTHlwYB/w6mfvL9dq2/NTf+4yOZEpMDn4y8JKX7tvMQz5gAJ06v7nr9uHEy04EA+5pQl+P+JqTg+MUBlS8WmK8ApigMWLsElGdPRdf9URIyEoX8b/tX1Ab/kCzSczICWKt1V24ENZA7WcD/IxdWG2oBYYEsS9/8I2HFpGEBEM1L66YB8BjV7PL6ZId/1VL9K0SEKiX9mallW5UDA8OHS7j9b6BDq8ABOtGFmBADAJ5YQRf8uz1og//83Tp5K9cArmYJ3BkBXiNaHjT/Ozp5FfUE/5Qp2eMAnHv8vX37dbwigH3/GNrzvxf9RW9KbnsCcJAMg3sCqI3wg5QAbIVx2/3+Db4kJiQA5YlclXEBorgGXOsEMqH4YbMDcBhoTLz99yH0bAgElK1ZH+j+DJvPnmYGtwZ/iYkCSUsJ214BpXT96qD/B5X3uf/9QueXNHMCNkwJFM4AMLKtTsb/ixttbKX/1KdOGXcCineQfCf7Vke+U5sBxtM0HGz+kEQAfcEB89TzK3ACQ4w8hKj8jor+bTADYXn5Bu4C/YGvZf/8i2Qlgs3+IQkvdogEXeFc2q4Eg6gAILIB1cjVJeQA8yeedRv9ceoaMB0DmjAlZLX82qKkt2f+AxOJp5QBieUf0hcBKZ5IeGX86iyag5cBX2u6riIAeNbnRp4BFK5TTLYCBo02I9z+0OS7mq39k+ypa/b7TIHEQIb7m+AKS2j+jxZkWZb8miFE1t3+9bi4XgUAAjp6SU3+2fEycT0EXJcCRYsFXSUo/wz91/f3nD8AQSJYc6cDaWmhMa0C8IzfTrgAKF8h7jMA1CUj3fj/jnd6tXr8FozHGaQAinGvvuP9t84PKNv9CU2d29kCgqHi5VcCVpgqMiT7qP1M4YIDGu+AgH8BUjgRVv38H04oOEUGGbIxJJr+ve1rO0oEMVkjUw7+tFkAhWz+1/xMqgL+Wge6w2X+ETruzVgADKfWoY0BVLC1LAf/5NyPVZoCXONKMxoAwcKRofkACWSVGJ0AB1hRzef56e8LyyQBy1GGSMb/pXAj7UD+vcJm4j3+ghyzH0j7c8ItSlP+7Z1NdpX8DhoFqdr8SrgT+er9LDv02hYB9X2cKyT+phbECz79Zi3NlhIA/3uYxXoEeW18MokDkV9CeX77w31WJib/uVnzNWD+Cga6uEb+/iAJAcsESUoyndf7buIxIgAA6wPweUL+uzCvYeMD3gwpA1r/axUaWIIC7L4Qnc8BwXE9xjn+MMXHGiP9XAsYHNQAg0fHwI77ohRxEsQCoaETG0UDS3J1ZrABnA/GqUUClKGVWnIAB+2ZgrP+1gRl1kv+UGlKB4r8pqAE7GAE2lO/z9IBelbHh+38yuPFqWv9O0yK8Vn8EYcoUJz7l9ltM5D+caORB3b+6T3Y1ekAjSH8caQCBlzEagoE7f+aAYn+pEpVu78FYdsEiaL9UYZV6hkByes8aRkBjKNLBzgF/vzf/N3+C8aFU8f/GIUTG57908PaK/IASz4X5ZH9YLlLl8cASsqDE1UBdRQbI7P+VQC22DEAwUFZWX4FOUvoIYECSLyq1mL9NRJiWCUFknsD80//g6imxW4AxXfJDGb93ETJI2wBjJIRTdcBeg4Ex/sClCjUNUv/KycXAjoDE+EScQ7/FF+0sRcAiioHqRwBOxWIoaL8tLoXh5//n43TzbgFkyKLWqED1aUmZmEAb0FrnBz/BereYMgBDSBL7ib9fNzCYN8CG4BVsd/+9qUmUjQAxa2BOM8CMCPIXqr5fXz22JcDf2Woae//l7jFzloBNA5gs3r+2FmCgAEAxejEPzsDuSn3QN38y9XCbKX7qvypMm4DKtrqK7YA+chDPbb87TXUUTj+tqnW92H8yi6QPVb+mhuCO7//o0l4DV8C1cAwU5ICsqdjLPH8+p09cIz9lY1acBf++e3RwlQEHHRWxM76o+FbkK8BHXpHl7P/LabOtV4AljuCFPwAs6MJDGwH1eHj0ND+W31Q5oQAE3p2tBL+dh5TRuf+r+PlI7IBgpZiYzMAhQ+52soDY3yE058B+RXMi/AEa38v4rf/Zv1xHPcBpws9E+8DVwYg/Eb8O3tO5rH/DYf+lLACT00Lu9cBfXYZQn4CLEQTpSf9D2swF+n/vFd04Ir8oJhbMsv+TgU62aMCuQzATx/9zcHzxBcAL2+5O439WomXHjYAEk2lXxf508M9siQA8KPgjEEAvC9pPo//U+PgkcoA7dXDl9sDEsYMMrwA2bwisIf+/3CbvUj/M2ZGF+H/zm+4BTsDm3AndTYANOmzfuIEfQy6Eln9+bop2T77DgEq/In/svmf/Q/+RaMkePQBT6GjHtYFZgukY9gDcl5Vew8EhELmEQUCopowYAUCR3ndP94AMMzyQRYArUJW5y7/8+/3gbT/E+WRd5YDTi109Cf/mqS2GlwBVDe3xq8CD1cta/4FXHVHlBME2DgMNJT+BZ0AiRkAZVFRrVz/SE1+k8P9v/0y8SEBJ0+Yivr/ie393rIBO1lFZ8L7SJauxXT64gQH//ICNCdwacD/RMB1c1j8WyYgJlP9t+WYhEf/JxGR/cv/RwvHmhAAQa/isL0AUE5nN2j9OoPqmAIB4gk1eLD+YAtUl9cBwywXxy/9J0iHhNcC10HXGb7/eY9kGc/44Yze2j0BFIQudbP+DDhyYAoEiYlcHcQF7guQcZsAS56iFZj9voUGj5QAyfoDRSgAMvKrNNEB3sRc3vX9rWMLemv9M33iC0oDD2opiLEBlkaq6BgD7NKKyAwC5cS9rBH/P9jP0yUBNjh5C+z/wRMP3oD9c5rOn+cBGq5ROUP/W+0Uz7r/9gFfgrH4UZTWxLj+tEm/ZIICv0V2XC7/+/RmyZICDcSSpicCdAAKIsoBHvQiOZIB2d1XJVMDmUo8MI4CQX4liI4DpPwiJs/6Q0pm59b66BQlsLn9PIKYBCj+cIjqCKQDMoZKm1UBSM1PMTABZ6JsBK4Au9Bp4/n/fnjX9UUDZ/ZpCe/7I8rd39QB8ZSJak78vUSJjZwDwzCTjj//Yxqsq3sB5vHJUgUEc45dasgDPOgZ4lMAQIzWFFcEgeGgncMAIBLKCg0AeYuuKM4B+kpq3NECeeUOk0oDeaCPy2n89f3rUhr+Zh1JoTH7DuNh+I8CShWJBjEB+FNgFAABVQ5JM2b/2IH8XxEDENGse14Cbkhcgov+S9ZQshABy9wTNcP9IqjFfM4FnYAoEN39QsDcRasBJwnH9lAETBmVxXABxKZzox4BMt9w1Qb+ET+cB0H9LcesuuwD3UWJtqH+rv7E/7X9cjyzA7r9XmJHp+354X8b1AMAMWnipiX/2KJcgUAAk3N7FZYB1ZadsVn8Crtj4T0BsBk3Eaj9IrCpejX85ZNNZCAE6TNW/P0C5op3ZyIE7gkRTt79eMybPDL/yucZVp3/UpCWnqIBUQwVMfL8Ek3VEnD+edP74Xr9CYjH/Rb+mMcNFOb9rOGhzb0AJywRA1gALzzSRQ0GiWhXx9IBi1md/5QDLqYqrUn+HPJLguL8KmFWooL+h9RNIjj+CS+bKZMAGEf4Y84CEClidvYAdyi6pcIBiqfpbhoAQPELDB77mOR/tTf880iIhxIAg+fNp0AFU5tJL0ABtZrl+/IALRcgR5YAWZv4ZPL9qcMiHWwBIp6yEswANsuOCzj9GSvKLHL/0bJXrGoAKNyDln8FeWtMP/sFAvd/dWP/ZQBidTv8A4J0kywA+3vX21AFJ9neCfn80FwXIVH9ts40PGQC26Ho1jUDvzZbW4H+/vJfH34BAuWhLpIBXtgc2/QAmwJHcbH9YSM7k+X8Q8ZVSnUBTEo2xGADh9ARuJT6Z+qveG4BhAUCFOEBdG7VgicAexUob9r+eoietaECewHfQa78qT8NJu/8yo2Ki5P9LU7aQyv8AU9biHz+UGP2xt39ojwPU9sAxqTyodUCsE/AYzcB/QhusxsDNHnfNNH+/zip2An7S0FgS5kAIFii/a76zSesDWz+BP6UF6sExVoJxGQDLwxeml4AMMhmzyv9y94SZcH+CuEdqVECA+QHD/QAw35s+4UB7Vqdm0z8Bqkqrp0CTxsWdNEBLjVMJEMAD37buvUBqmEGdSf9VACaGpP+1Ks7h48C0K2F6H8CsONFGGX6dmiNDsgAf83AuUn8DcCq5gkEFWucpDz7+asiVjIC4eGgw+z/omzK98b9kPQFVfj8ACw1vub+7qshpvD/DC1rD+D8n10xMB4ASTI5RyEEj/BLSk79nANFF5z8PULGu/f834cS8YQAKIWIj5X8Hu2GbyT+BUGZJ5r966Io5uECQ4yLmsD/Os6CXN0Cq6wCKjX+FXFFDhT9E95iivr+Thovw7T9oTEvol3+DxipnTMFGcIB8ioAdcRppB79h+DkgSwCzJifFRH853KTdYgCJ+9Rty4A1gObGbj+v6+zOgcC0DZlsX4GzVeM3gf/UoGc3d39EhpxOAr/ikfpJGYDQKbJ17kBxpr9ILUAmXtkVFr8oYe3vOoCwszMOX38g8jW4awEnpraSZL/EaGLe7H/iSRdiUP8l+uDdMj+Zw0mJGQC4G1U72L+g8cLJLEAGf3d5Q/8IHYPKvMB9kAbhZwF0YnsPWH+8kvxe1j/l8vpCfEA411EaNT9mkB+nvH63FXoVcv+4SoorUL9dyIka/oBx/e/aGr/f4xu4P/+ceDbUFb869ADZzUAAR7XQn0Bxv5zvY0AL+1DaXcAmr8G+5n8Tfvkow8A6e314y/718+CwzsDxIA8nYIESxBqw0oBQEkNrNEA6a9SSsf7rPNl58cAlLwnLG/987tafhj83kiWuUT892XXC6T83RMp0pMC8I6vm8EAvdrTyjn9xOBElEz8m3grGi4C0rQVh9b+ZNiYNAkBWnZkIu3//5y09oj/e5gHpP4D65/GnuP67c9LjPYBR7vYbUz8B2GBx5b+EFetsQL+MSX99hQCKnn7YnkCKgdOXFD/rZvGVxX/X3mP/FP/xcVnDUT520f8E04CyyzL6fz/kmuhfY4AEYkzJPIDh7bsgfH9GvhvOAcARFEjLfH7woltEOj661Achn/8HILQ1v0BxC4Uos3/4TBH448B8yyIi2r998z7vMz807P59lP/NISB8XwDFbskjKcDEaM+42P8UYOGHv4E+Ql37/r8+hzfcJwBz/e0XZj+CWA0wq3+6QjjwRUAVt/lxOX+QpNcYZsBqCYdNzL9E+1mFcgCY9Z6Uw8BC3X4H+P/1IXdG5r9GL5o7Q0Cwgu9OrYAIAKxWGgC3h8P52IC4TWhSHoCmWzggCcGGSF4SG78j81zUdv+jFrq9yMEC5b4NloARrXFymcBGwUhUqkEAITN8DT9U/Dq0a4BnHS4vkwBBpm0dh/8yHBfO5YA6p993l0DX017+ioCligon8H+L1cS/v0BMv0n6boCSYG9xvL/+kei5Hv765YYlI/86dVCXi8EosbeIQYBvZ1+97UBImKKQQL+XbiAyJD8ASU0fHT/nf8xyscCRLAIOfUAkCj7SqX+LjmTEQP77gsU9C0FVJeuPUEA9gOqnRP+jQ82KtcAI/BulmwCguJMiFL9HcEAJt8CvjoAJ/sAnkiu/EEBVHh5aQ4EblvWSIr/OiBGdqL+KMRLBioGiBIW/w//8+rbADcBP9gT0NQD77uhqK4AdSoDae8ASZqQUgkCw8eqP/gChZnEjIL8yqomNzUBhj5TOLQDlsRJEJAAwdCXNSP8yIUhm6n8tXrdNOr/7zDPpZX+iR7YGIoDxQOy5WIDgiwjjur9kMt9Iw4B0obsgoT9/q094qz/gcE1tHb8Kkofy/b8OhLvKi37roRwn7n+8F8PdxICEvyXRlL+Oc+GH8L/mEA9wv/+jBzN53MBRv2pKY4CzYNOd7f/Fxg15En8gEPqImr8Br881975rSwsuIb9WekMN9P9HPKP12P895qArYUAb2YHwIr9WRJm2Tb+rDanwEIBC72Or1v7x097NIj96ZooQwABMNV7FKH7vD0JqksCOWKk5qQFJG8GlVP/NXkI5Aj7q45d3gMCOiLmm1IDfUsAbWv/6aA3/5L/DwzU69QAbVfL3U8AnQhhIvv9/17Rudz9LwFmWe0ArtdfcpMB/3UUrb0CUbtKVn768px8cpL9wvOopV4EeBmdCLoCj6IDcS8AgjyAqwAAH3bqxx8CTh/Vu5IE9kZOlgYCEYFLaPMCXsH5n1r9/i3ZtK4DdV8L1a0AYf9xZw8BjbEWOgj++P2pS6cCGhMQqDEDZbWF4GQCfG+7Obb7eT5yRaICW60e+H4DjKYJyvACuppeeX//TwnMQGYDbmLbTOIB7UIt8FUCWTUqeFX9IDLohB8AyQCZ1BH956eR6aL/qPFO/Cf+I/46RSj/cyqF66f8bqKj+fcAdwHY5LX6kFah3n39KFn6TGT+0KKt0Yj+aAlk05oDsapCBzb8BRErd5QAVhMLvrYB63mtSCQD4B7+9m/9P+J0VA38VVzmRhj+a+F6jiICf37o8zH8UGqGBOcCa8NANFb8vfLv4LQBECo0TBABVeqzyM4AziHAs3j9+m09AAgCfE3cWj4Cn9chV8AAjDUg0kz+r77I5D37IVjlLqL/V2jnELH6BgoaCVADTtkbOb8BN66RBvz/VTGOpnH/sVyvZfT7tzLhSsYAGBWc96n87c8rNNEDCLSq1nAC37VHuy7+wf0uhCgAmTYP0cP6og9kQgYAbIVd24P71TXMGIz8NIq2K7T7rZkGYbb+elMg0acA2KebW538Rgcuo3r8q+74h5L9kYedHpgAIzbs19H/W+5lZUABIiTKSgwAIiPUNOoBDU4sQHj+wWKoBFAC0EyrMO8GA88IXN3/X4yPFY8DTsbdkOgBxJfByZABP3o0xEn+wuNzoJ4AbB7IsN0BKOWeTSH/p6pgJhwCsGy3Fzj6GWvB/qIAQV0/wHgA/Z5Y4AQDEYKlkV4EpQPTYXsCKIhjhbb9hJ7ivngBeYXTTAH+7j+AqIoBiTwqllwAiwH26vkA7VAL55D+uuHz+2n9XS9nzl4A8qXm6GwDg1ENjL0DM7nulDQGrnQdWpsFnL9J1h8AvnAug/oBNYsZJ2//TErhVdQB4ZgfM5sDjgYR0RkBsrCiGUr9+24hMNIAQJeUqWgAH43+F2P79O6iqocDMq/jXFgB0XhsEuIBxSW/lxEAfmXsSfYAqCUblb3+SqUCTAkCz2GEC9wAuJGOSEv/ayb04Xn56zmv0cwDBoqXZfECslYCgSQBzuNUc2j/MpJOVIr7dz+aeRP9bLrl08oB2i4iT8X/1sferDwFQlXVmoMBUKUg8GP/5Ea0Nb78G7LohBIDiCSLSDn7BueTJdQCT/y71bUCMFMaahwCzkO39Fv+byzwCOgABG38WGAEYnc/EfgBI2SXQb7/+cFbawMC5cgC24UAKr2cyAL8i68fpgH/CN7OUvP8+FGe/x0CVZ7j5UMB0F6l4BQDE2U+s1AG755DuiYAaoYZLaUAxxadzmn/2Iq/FF77fWz71Nf/WOAhP/v+3GFQZ7r/w5OeMqb8tMm7uof948SB6ov6jwcf9ZX98OQq0sX9kszws2wBdtnSyoP/263qOF7/OYdf6foAvpPS8TQCXI8tvbn5kROpJW3/pUE1pM8AgoqabET9AP+t/KUA9eGjtV8BpB9C9SP764v63qcBFhIC1Mn96zqpahD7NP0eg9/991HuJEL/zHaDoeQA3AJj1zb9mhfptAYBjtvubk4CPOImw4gF36+BxY8AqHxUHJYBtT/NZg77cjkx2en9hPtyW64BiaHXDSgCuGh1GHn8ljkiC2cDH406BqwA/PZxxxIByXaTYmL9Qe59ZvP+LtsN6pYDzYJ5xXkHGn3ZtNv8ToBR+XL9/D1a7cz/qnJjle7+r7/8hpf/RDYTsuQAB//BdwkC8elff8n+BWovf1kAb+Y72GX+MgRJcnIBRgHuKyoF4eRqznD/2pB6pm3/qNTL5nr8BPQCCGT/2QYgqAoBJgymDgwEhn0IYsQC27tvqOn8S0Y8pm0C/ndb5ZX89nRjn9AEiTgk6br/9SmJBKYCUwuEq0f/J+Ui264A+nicTDL+uZsXG6H/t/oiH1D7mMG2X+QBYvt61ksDy38Ivv3+vvxBRwEBiqqKX+b+f6DUsyj+FOEaYq8Gs5lU29P8RmFfkH/+ImX82+cBSRCc9+z9h5gWHxD/mN5iq8v8wVdSvWP76SDVDFT+8ruzzT0DsffMfrn/hT1enmYArabQ4hn9nTBTKvQDfwM2xcr+3sr/ZlIAq2Bj55P8juJRCEIDWZiweKv8okKKSf3/UVbMiVj6YzJKwxD/ntMlHg0CqX5F1gX/K1c7XRQA8B6VUSYFFeX2qUwA3wESCmj92xVIZXj/84+rGA0A1K8rwn8EZQ9DJmsDbwBY41kEXdJgxEQBnbgTfFb/zfIz6GMDiM9VbI0DrgAGqlEC7064iXn/MMpjLTMA8pSn7BQFytPN9xYCfEodZRL/bazGpG36V+gtx4H/3sQxd2j+itjziG8DeOsWV2MAAudRUGAB+/WOqHr+Rh3+GEwBx18QWDwArNZHHwAEKHulyHz/A34qZdX/Z3kbMy4AqzzgvEL6RTkoXxcFh8mIZD4BOajPSHX/qjhPCav9aIdPg3EAzzZ86qH7e9DUEyUAl3kt9WgBWAlU7ZX7VjPUeov/oHl92938c+dfJAP/YYzOyNH/NcW6WpQDQTeWEMwDh/xxc/gByosSz0/9eV0D6S0AJH6CIRIFcptzq2IEfWAxIQv+H2hepEABBQKRzj4BHHdzzpH9ytPz6nEDCpOQz5v9qOvlB0UAOHWarCz/F5Rbsf39ZD3gNM38glN/sJ7+9riXSoIBZVG2Eb3+PpwKnx/5KBst32wAiMtgBTsCHhP/zgcDBt96DpwAAGQV7CP7425nuOcB9fik4WwAVNfNnmUFBoffuawAkqBcvtn7r/CfdagBQAuJfNkA1wbD6hn+SIculS3/QnxI6SP/XlmbFGr5YNOGWZn9QarMx8UA7JNEb2AAA+I561b/6QjzUyn+uJhnQegB28Lhx7j+VrCWHPr8L+suzMoDFKu/pXwAeL8KcsX9pMNpybEBzbuqZsj98+DK1X/+VT4wk9QAVp+qLIP9rCJIKYX8Z8JQmP37uC1NWrsAKC0aPK8Ayuy+G6AFKAn9E8n+NooKMXoD/0PMzMz6ZNTIS1v8YFMnBxYB7tMhIWUAZfew2AoF8CHVoAcAp1JBUtz/62pdP27/1glqIa/+e6QB7xMDMnkMBpH8yJxdQIr/weZLqI//NZ9bGHn9Vu6RwiH7rMB+HfYD0P1F2fEAK0xbxx0AIiT8XWj+WTsUonADzUQipM8Cg4gowDj9r9ulce/+BavI4B0AyxsH3WUCEsiqc/L9Pp1yW0n/JNrRRpj9Yt5veZr9LpoxWIf9vgeyOtn5ROnGmJv8a9UnIiACkHc08jr/vgSDld77yQS1q8sBp90uZ4ACIp8lGJQAibYlOkEEQ12sOMn9+u/uRBAB8FlJqB38Vr/1itX/o6/IW/z/qsMYQUT/0lHc+GUDYgHB/QUEfCvjvS/+UVa3ouX7ui0LwYb+Oe4ZskcBOCMxTIwCBH8fHhr7';
  const B48 = 'UCg8KDwoPChMJkwmBCo6LCVDJzEpHycxHEAuRhxADDJIKBgoGCg4KCg2KDYoGigCMSsNKUMnDSlIKAgoCCgYKB4MRiIKIkYuFiRMJgQqBCoYKBgoOChIKEYcCjRGNB5CLAQmOiY6KhYqFioWKhYsBC5AQjJEIEIyKBooNig2KAIOMAweDjAiRlAoUChQKBQoMg4yDjJCCjQoPig+KD4oSiwELAQkTCoWMAwgRCAMEC4EJjokOiQWLCgGKD4oPigSEBwgQiAOMEIoPigGKEooSixMJAQsTCo6HkQKIgouCi4UKAAoUCgAKEwqBCZMKjokLEwkBCQEJhZAIkAiECIgRChOKBooNigaRB4OIAwyNBAgDhA0QDRANCg+KBIoPigGJAQmFio6KjpCHi4QNEYiQCo6JAQkBCQEDB4OMEQyNEAAKFAoACgUKDokFiwWLEwqTCY6LDosOiw0CkQgDh4MMCg2KAIoAigCGChIKAgoCCg6LDosOixMJkQwNEYiQDRGDSgNKEMoHygpKSkpKSkrKywoJCgsKCooHzEnHykxQw0NRkMKQwoxHisrKysrKykpJCgsKCwoKigNK0MlDSsxJ0MKQworKCcoKTIpMiceK0YpKScnJyclJR8pHykpMSUNDUYNRkMKMR4xHx8xMR8NQyUoDShDKCkoMScxJx8pQyUrQ0MNQw0nHx8xHzEfMUMNJycnJx8xQw0fMTEfMR9DDScnJycpKSsrJQ0rQw0rMScfMh8yHzJDCg1GDUYNRjEeKSgnKB8yQwopMikyJx4lCitDJQ0lDScfKTIpMh8oDSgrKCsoKygnKCkxJx8pMSUNDSsNKw0rMSdDDQ1DJSUpKSkoJygnKCsoJSVDJQ0rJycxKB8oKTIlCicfKTEnHyUNJQolCiUKJx4pMh8yHzIlCjEoHygfKA0oHykpKSkpDSspMSkxJx8rQ0MlQyUNKzEnMSgfKDEoQyhDCiUKK0YfMh8oMSgfKEMoJx4pMiceK0YNQ0MNQw0xH0MoKygrKDEoLh4iMigoLh4cMCgoKCgcMCgoQC4QIigoKCgGAEBEMjQoKCgoKCgcIAo0RhwKNCgoKChGNCgoChwoKCgoKChALkIgDjAcQEIgMEQoKCgoMEQoKCgoKCgKHBhKOAYwLhBEKCgQLkAiKCgoKC4yIh4oKEIwLgoiRkIwIAwwRCAMKCgCCCgoCg4gIjJCHg4oKDJCABpQNgoOHjQoKCgoMg4oKCgoRAoMRigoKCgoKDAiEAwoKAo0KChGHCgoKCgOQCgoHBA0QBwQQjAoKCgoDEYoKDQwKCg0MCgoLkYiCkQyLkZCEA5AKChCECgoIh4oKC4yNCAoKDQgKCgoKCgoCkIeHBwgNDAcICgoKCgGUEAMMhxEHgwyRB4uCigoKCgwDCgoRhwoKEYcKCgcEAwyHBBEHgocKCgKHCgoNhgoKB40QAwgDDBEKCggDCgoLh4oKCIyECIoKCgoECIOMCIKLkYOMAwKREYMCigoKCgoKCgoIh4cICgoKCgcIEIwIkZCMC4K';
  const NS = 593, DIM = 11, RANK_C = 48;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const unb64 = (s) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };

  // ── exact kissing certificate ──
  const RAW = unb64(B593), VB = new Array(NS * DIM), VF = new Float64Array(NS * DIM);
  for (let i = 0; i < NS * DIM; i++) {
    const o = 6 * i;
    const lo = RAW[o] | (RAW[o + 1] << 8) | (RAW[o + 2] << 16);
    let hi = RAW[o + 3] | (RAW[o + 4] << 8) | (RAW[o + 5] << 16);
    if (hi >= 0x800000) hi -= 0x1000000;
    VB[i] = BigInt(hi) * 16777216n + BigInt(lo);
    VF[i] = hi * 16777216 + lo;
  }
  let minNorm2 = 0n, maxNorm2 = 0n;
  const NORM = new Float64Array(NS);
  for (let i = 0; i < NS; i++) {
    let s = 0n;
    for (let k = 0; k < DIM; k++) { const x = VB[i * DIM + k]; s += x * x; }
    if (i === 0 || s < minNorm2) minNorm2 = s;
    if (s > maxNorm2) maxNorm2 = s;
    NORM[i] = Math.sqrt(Number(s));
  }
  // Every pairwise squared distance is compared with the largest squared norm in exact
  // arithmetic: coordinates are split at 2²², so each partial sum stays below 2⁵³.
  const SPLIT = 4194304, XH = new Float64Array(NS * DIM), XL = new Float64Array(NS * DIM);
  for (let i = 0; i < NS * DIM; i++) { XH[i] = Math.floor(VF[i] / SPLIT); XL[i] = VF[i] - XH[i] * SPLIT; }
  const Ma = Number(maxNorm2 >> 44n), Mb = Number((maxNorm2 >> 22n) & 0x3fffffn), Mc = Number(maxNorm2 & 0x3fffffn);
  let pairsChecked = 0, pairFails = 0, bestA = Infinity, bestB = Infinity, bestC = Infinity, bi = -1, bj = -1;
  for (let i = 0; i < NS; i++) for (let j = i + 1; j < NS; j++) {
    let A = 0, B = 0, Cc = 0;
    for (let k = 0; k < DIM; k++) {
      const dh = XH[i * DIM + k] - XH[j * DIM + k], dl = XL[i * DIM + k] - XL[j * DIM + k];
      A += dh * dh; B += 2 * dh * dl; Cc += dl * dl;
    }
    const c0 = Cc - Mc, c1 = Math.floor(c0 / SPLIT), lo = c0 - c1 * SPLIT;
    const b0 = B - Mb + c1, b1 = Math.floor(b0 / SPLIT), mid = b0 - b1 * SPLIT;
    const a = A - Ma + b1;
    pairsChecked++;
    if (a < 0) pairFails++;
    if (a < bestA || (a === bestA && (mid < bestB || (mid === bestB && lo < bestC)))) { bestA = a; bestB = mid; bestC = lo; bi = i; bj = j; }
  }
  let minDist2 = 0n;
  for (let k = 0; k < DIM; k++) { const x = VB[bi * DIM + k] - VB[bj * DIM + k]; minDist2 += x * x; }
  const KISS = minNorm2 > 0n && minDist2 >= maxNorm2 && pairFails === 0 && pairsChecked === NS * (NS - 1) / 2;

  // ── exact complex ⟨4,4,4⟩ certificate: Σᵣ (2a)(2b)(2c) = 8T with zero imaginary part ──
  const DG = unb64(B48);
  const ZR = new Int8Array(3 * 48 * 16), ZI = new Int8Array(3 * 48 * 16);
  for (let e = 0; e < ZR.length; e++) {
    const b = DG[e >> 1], d = (e & 1) ? b % 9 : (b / 9) | 0;
    ZR[e] = ((d / 3) | 0) - 1; ZI[e] = (d % 3) - 1;
  }
  const TRE = new Int32Array(4096), TIM = new Int32Array(4096);
  const nz = [0, 1, 2].map(() => []);
  for (let r = 0; r < RANK_C; r++) {
    for (let f = 0; f < 3; f++) {
      const l = [];
      for (let i = 0; i < 16; i++) { const e = f * 768 + r * 16 + i; if (ZR[e] || ZI[e]) l.push(i, ZR[e], ZI[e]); }
      nz[f].push(l);
    }
    const a = nz[0][r], b = nz[1][r], c = nz[2][r];
    for (let p = 0; p < a.length; p += 3) for (let q = 0; q < b.length; q += 3) {
      const abr = a[p + 1] * b[q + 1] - a[p + 2] * b[q + 2], abi = a[p + 1] * b[q + 2] + a[p + 2] * b[q + 1];
      const base = (a[p] << 8) | (b[q] << 4);
      for (let s = 0; s < c.length; s += 3) {
        TRE[base | c[s]] += abr * c[s + 1] - abi * c[s + 2];
        TIM[base | c[s]] += abr * c[s + 2] + abi * c[s + 1];
      }
    }
  }
  let complexResidual = 0, complexImagMax = 0;
  {
    const tgt = new Uint8Array(4096);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) tgt[((4 * i + j) << 8) | ((4 * j + k) << 4) | (4 * k + i)] = 1;
    for (let c = 0; c < 4096; c++) {
      complexResidual += Math.abs(TRE[c] - 8 * tgt[c]) + Math.abs(TIM[c]);
      complexImagMax = Math.max(complexImagMax, Math.abs(TIM[c]));
    }
  }
  const CERT_C = complexResidual === 0 && complexImagMax === 0;

  // ── unit directions and a fixed 3 × 11 orthonormal frame ──
  const U = new Float64Array(NS * DIM);
  for (let i = 0; i < NS; i++) for (let k = 0; k < DIM; k++) U[i * DIM + k] = VF[i * DIM + k] / NORM[i];
  const NB = 8, BF = new Float64Array(NB * DIM);
  {
    let seed = 9157;
    const rnd = () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 2147483648 - 1; };
    for (let r = 0; r < NB; r++) {
      for (let k = 0; k < DIM; k++) BF[r * DIM + k] = rnd();
      for (let q = 0; q < r; q++) {
        let dt = 0; for (let k = 0; k < DIM; k++) dt += BF[r * DIM + k] * BF[q * DIM + k];
        for (let k = 0; k < DIM; k++) BF[r * DIM + k] -= dt * BF[q * DIM + k];
      }
      let n = 0; for (let k = 0; k < DIM; k++) n += BF[r * DIM + k] ** 2;
      n = Math.sqrt(n); for (let k = 0; k < DIM; k++) BF[r * DIM + k] /= n;
    }
  }
  const E = new Float64Array(3 * DIM);
  // First axis: the base axis turned toward direction `sel` by w; the others complete an orthonormal frame.
  function frame(sel, w) {
    for (let k = 0; k < DIM; k++) E[k] = (1 - w) * BF[k] + w * U[sel * DIM + k];
    const norm = (o) => { let n = 0; for (let k = 0; k < DIM; k++) n += E[o + k] ** 2; n = Math.sqrt(n); for (let k = 0; k < DIM; k++) E[o + k] /= n; return n; };
    norm(0);
    for (let row = 1; row < 3; row++) {
      for (let cand = row; cand < NB; cand++) {
        // At lock the first two axes span the actual pair in R^11.
        for (let k = 0; k < DIM; k++) {
          const b = BF[cand * DIM + k];
          E[row * DIM + k] = cand === 1 ? mix(b, pairAxis[k], w) : b;
        }
        for (let q = 0; q < row; q++) {
          let dt = 0; for (let k = 0; k < DIM; k++) dt += E[row * DIM + k] * E[q * DIM + k];
          for (let k = 0; k < DIM; k++) E[row * DIM + k] -= dt * E[q * DIM + k];
        }
        if (norm(row * DIM) > .25 || cand === NB - 1) break;
      }
    }
  }

  const C = P.COLORS;
  const NU_S = 64, NV_S = 112, NU_L = 98, NV_L = 12;
  const S = {
    P: null, sel: NS - 1, gat: 1, ext: 0, foc: 0, aln: 0, rec: 0, userYaw: 0, userPitch: 0,
    drag: false, key: '', P3: new Float32Array(NS * 3), near: new Uint8Array(NS), nearAngle: 0, nearCount: 0,
    lines: new LineBuf(6000), pts: new PtBuf(NS * 2 + 120), tmp: {}, spec: null, specKey: ''
  };
  // Neighbours in the normalised configuration: angles are ≥ 60° exactly.
  const pairAxis = new Float64Array(DIM);
  function neighbours(sel) {
    let c0 = -2, near = 0;
    S.near[sel] = 0;
    for (let j = 0; j < NS; j++) {
      if (j === sel) continue;
      let dt = 0; for (let k = 0; k < DIM; k++) dt += U[sel * DIM + k] * U[j * DIM + k];
      S.near[j] = dt > .4848 ? 1 : 0;
      near += S.near[j];
      if (dt > c0) { c0 = dt; S.closest = j; }
    }
    let side = 0;
    for (let k = 0; k < DIM; k++) {
      pairAxis[k] = U[S.closest * DIM + k] - c0 * U[sel * DIM + k];
      side += pairAxis[k] * BF[DIM + k];
    }
    S.side = side < 0 ? -1 : 1;
    const scale = S.side / Math.sqrt(1 - c0 * c0);
    for (let k = 0; k < DIM; k++) pairAxis[k] *= scale;
    S.nearAngle = Math.acos(Math.min(1, c0)) / DEG; S.nearCount = near;
  }
  function rebuild() {
    const key = S.sel + '|' + S.aln.toFixed(5);
    if (S.key === key) return;
    S.key = key;
    if (S.nbSel !== S.sel) { neighbours(S.sel); S.nbSel = S.sel; }
    frame(S.sel, S.aln);
    const p = S.P3;
    for (let i = 0; i < NS; i++) for (let r = 0; r < 3; r++) {
      let s = 0; for (let k = 0; k < DIM; k++) s += E[r * DIM + k] * U[i * DIM + k];
      p[i * 3 + r] = s;
    }
    // Radial display of the shadow: preserve azimuth and elevation, recover
    // the selected unit length exactly, and keep the other sparks off the heart.
    for (let i = 0; i < NS; i++) {
      const j = 3*i, r = Math.hypot(p[j], p[j+1], p[j+2]);
      const scale = (i === S.sel ? 1 : .73 + .27 * r) / r;
      p[j] *= scale; p[j+1] *= scale; p[j+2] *= scale;
    }
  }
  function sphere(u, v, o) {
    const a = PI * u, b = TAU * v, r = .5 * Math.sin(a);
    o.x = .5 * Math.cos(a); o.y = r * Math.cos(b); o.z = r * Math.sin(b); o.role = S.role;
  }
  function register(u, v, o) {
    const a = TAU * u, r = 1 + .13 * v;
    o.x = r * Math.cos(a); o.y = .86 * r * Math.sin(a); o.z = .51 * r * Math.sin(a) + .08 * Math.sin(PI * v);
    o.role = 2;
  }
  const arc = (t, keys) => { let s = 0; for (const [h, w, d] of keys) s += d * rush(t, h, w); return s; };
  const film = makeFilm(S, 13, 3.6, 9.1,
    ['I · SHELL', 'II · CONTACT', 'III · RECORD'], ['gat', 'ext', 'foc', 'aln', 'rec'],
    -30, 2, .14, 3.8, [[.4, 2.2], [3.6, 2.6], [6.3, 2.4], [9.1, 2.8], [11.6, 3]], t => {
      S.gat = 1 - rush(t, .75, .5) + rush(t, 2.35, 1.15);
      S.ext = rush(t, 4.2, .5) - rush(t, 11.2, .9);
      S.foc = rush(t, 4.6, .6) - rush(t, 10.6, .7);
      S.aln = rush(t, 5.2, 1.3) - rush(t, 11.3, 1);
      S.yaw = (1 - S.foc) * Math.sin(S.yaw) * 1.25 + S.foc * (.3 + .21 * Math.sin(S.yaw));
      S.rec = rush(t, 9.9, .6) - rush(t, 12.2, .7);
      S.pitch = DEG * (14 + arc(t, [[1.5, 1, 10], [3.6, .8, -22], [6.3, 1.4, 20], [9.1, 1.1, -12], [11.4, 1, 4]]));
      S.roll = DEG * (-5 + 10 * bank(t, 3.7, 1.2) - 10 * bank(t, 6.5, 1.7) + 8 * bank(t, 10, 1.4));
      S.zoom = .66 + .14 * (S.foc * S.aln) + .04 * bank(t, 1.8, 1.4) - .03 * bank(t, 10.5, 1.3);
      S.lens = .2 + .1 * bank(t, 3.6, 1.2) + .1 * bank(t, 5.6, 1.5);
      S.energy = .95 + .1 * S.foc + .08 * S.rec;
      S.lead = .05;
    });

  function compose(o, drift, focus) {
    const L = S.lines, pts = S.pts, p = S.P3, size = Math.min(1, G.cssW / 570);
    L.clear(); pts.clear();
    for (let i = 0; i < NS; i++) {
      const w = i === NS - 1 ? S.ext : .24 + .76 * sm((S.gat * (NS - 1) - i) / 24 + .5);
      if (!w) continue;
      const x = p[i*3], y = p[i*3+1], z = p[i*3+2];
      const sel = i === S.sel, near = S.near[i];
      const col = sel ? C.floss : near ? (i & 1 ? C.pink : C.mint) : i % 3 ? C.sky : C.ice;
      const glint = .5 + .5 * Math.cos(TAU * (x - y + .25 * drift));
      // Recede only the background fan behind the pair's measured sector.
      const inSector = !sel && i !== S.closest && x > 0 && S.side*y > -.12 && S.side*y < 2*x + .12;
      const shade = inSector ? 1 - .82 * focus * S.aln : 1;
      const al = w * (sel ? 1 : (near ? .97 : .76) * (1 - .46 * focus)) * shade;
      L.seg(.48*x, .48*y, .48*z, x, y, z, col, al * (near ? .86 : .4));
      L.a[(L.n - 2)*7 + 6] = 0;
      pts.add(x, y, z, col, 1.38 * al, size * (sel ? 14 : near ? 9 : 4 + 2 * glint));
      if (near || sel || i % 8 === 0) pts.add(x, y, z, col, 2.1 * w * shade, size * w * (sel ? 32 : (9 + glint * 10) * (1 - .34 * focus)));
      fit(o, x, y, z, .055);
    }
    // Crystal ribs follow the actual sphere mesh, not its projected outline.
    const v = S.heart, stride = 13 * (NV_S + 1);
    for (let i = 0; i <= NU_S; i++) for (let j = 0; j < NV_S; j++) {
      const l = i * stride + 13 * j;
      if (i && !(j % 8)) L.seg(v[l-stride], v[l-stride+1], v[l-stride+2], v[l], v[l+1], v[l+2], C.sky, .44);
      if (i && i < NU_S && !(i % 8)) L.seg(v[l], v[l+1], v[l+2], v[l+13], v[l+14], v[l+15], i === 32 ? C.pink : C.mint, i === 32 ? .88 : .43);
    }
    pts.add(0, 0, 0, C.mint, .36, 74 * size);
    pts.add(0, 0, 0, C.ice, 2.2, 31 * size);
    if (S.rec > 0) {
      for (let j = 0; j < 49; j++) {
        const k = (j * 2 * (NV_L + 1) + NV_L) * 13, r = S.ring;
        if (j < RANK_C) pts.add(r[k], r[k+1], r[k+2], C.ice, 1.5 * S.rec, size * 9);
        else pts.add(r[k], r[k+1], r[k+2], C.pink, .28 * S.rec, 3);
        const expand = .8 + .2 * sm(S.rec * 3);
        fit(o, expand*r[k], expand*r[k+1], expand*r[k+2], .04);
      }
    }
    if (!focus) return;
    const j = S.sel * 3, x = p[j], y = p[j+1], z = p[j+2];
    if (S.aln === 1) {
      // On the heart, the great-circle arc joins the two tangent points.
      // At full alignment the 11D -> 3D projection preserves this plane.
      const a = S.side * S.nearAngle * DEG, k = S.closest * 3;
      const light = focus * (1 - .65 * S.rec);
      let px = .5, py = 0;
      for (let i = 1; i <= 24; i++) {
        const tx = .5 * Math.cos(a*i/24), ty = .5 * Math.sin(a*i/24);
        L.seg(px, py, 0, tx, ty, 0, C.mint, 2.68 * light);
        px = tx; py = ty;
      }
      L.seg(0, 0, 0, x, y, z, C.floss, light);
      L.seg(0, 0, 0, p[k], p[k+1], p[k+2], C.foam, light);
      L.seg(x, y, z, p[k], p[k+1], p[k+2], C.ice, 1.32 * light);
      pts.add(px, py, 0, C.white, 2.1 * light, size * 13);
      pts.add(p[k], p[k+1], p[k+2], C.foam, 2.4 * light, size * 14);
    }
    const h = Math.hypot(x,z), bx = z/h, bz = -x/h;
    for (let n = 0; n < 2; n++) {
      const r = n ? .164 : .103;
      let px, py, pz;
      for (let i = 0; i <= 72; i++) {
        const a = TAU * i / 72, c = r * Math.cos(a), s = r * Math.sin(a);
        const tx = .5*x + c*bx + s*y*bz, ty = .5*y + s*h, tz = .5*z + c*bz - s*y*bx;
        if (i) L.seg(px, py, pz, tx, ty, tz, n ? C.floss : C.white, focus * (n ? 1.25 : 2.45));
        px = tx; py = ty; pz = tz;
      }
    }
    pts.add(.5*x, .5*y, .5*z, C.pink, .77 * focus, size * 58);
    pts.add(.5*x, .5*y, .5*z, C.white, 4.6 * focus, size * 72 * focus);
  }

  P.registerPlate({
    id: 'alphaevolve', title: '593 Kissing Spheres',
    subtitle: 'An eleven-dimensional kissing configuration, and a rank-48 complex ⟨4,4,4⟩ algorithm.',
    date: '2025-05-14', lab: 'DEEPMIND', system: 'AlphaEvolve (Gemini)', status: 'Explicit construction',
    accent: 'sky', discrete: true,
    paperTitle: 'AlphaEvolve: a Gemini-powered coding agent for designing advanced algorithms',
    paperUrl: 'https://arxiv.org/abs/2506.13131',
    paramMin: 1, paramMax: NS, paramDefault: NS, paramLabel: 'i',
    rulerTicks: [1, 100, 200, 300, 400, 500, 593].map((v) => ({ pos: (v - 1) / (NS - 1), label: String(v), major: v === 1 || v === 593 || v === 300 })),
    detents: [0, 1],

    init(PP) {
      S.P = PP;
      const gfx = PP.gfx;
      S.idx = gfx.buildGridIndices(NU_S, NV_S);
      S.lidx = gfx.buildGridIndices(NU_L, NV_L);
      S.heart = new Float32Array((NU_S + 1) * (NV_S + 1) * 13);
      S.orb = new Float32Array(S.heart.length);
      S.ring = new Float32Array((NU_L + 1) * (NV_L + 1) * 13);
      S.role = 0; gfx.fillGridVerts(NU_S, NV_S, sphere, S.heart, false, true);
      S.role = 1; gfx.fillGridVerts(NU_S, NV_S, sphere, S.orb, false, true);
      gfx.fillGridVerts(NU_L, NV_L, register, S.ring, true, false);
      S.spec = { c: new Float32Array(11), s: new Float32Array(11), accent: 'sky',
        voices: [tone('296 Hz · 592 / 2', 296, -.3), tone('296.5 Hz · 593 / 2', 296.5, .3), tone('240 Hz · 5 × 48', 240, 0)] };
      this.reset();
    },
    reset() { S.drag = false; film.reset(); },
    film, step: film.step,
    setParam(v) {
      S.sel = clamp(Math.round(v), 1, NS) - 1;
      S.ext = 1; S.foc = 1; S.aln = 1;
      film.take();
    },
    getParam() { return S.sel + 1; },
    getSeedU() { return S.sel / (NS - 1); },

    onPointerDown(x, y) {
      if (!S.view) return false;
      rebuild();
      let bd = 34 * 34, hit = false;
      for (let i = 0; i < NS; i++) {
        const q = project(S.view, S.P3[i * 3], S.P3[i * 3 + 1], S.P3[i * 3 + 2], S.tmp);
        const dd = (q.cssX - x) ** 2 + (q.cssY - y) ** 2;
        if (dd < bd) { bd = dd; hit = true; }
      }
      if (!hit) return false;
      S.drag = true; S.ext = 1; S.foc = Math.max(S.foc, .6);
      this.onPointerMove(x, y);
      return true;
    },
    onPointerMove(x, y) {
      if (!S.drag || !S.view) return;
      let best = -1, bd = 1e18;
      for (let i = 0; i < NS; i++) {
        const q = project(S.view, S.P3[i * 3], S.P3[i * 3 + 1], S.P3[i * 3 + 2], S.tmp);
        const dd = (q.cssX - x) ** 2 + (q.cssY - y) ** 2;
        if (dd < bd) { bd = dd; best = i; }
      }
      if (best >= 0) S.sel = best;
    },
    onPointerUp() { if (S.drag) { S.drag = false; S.ext = 1; S.foc = 1; S.aln = 1; } },
    onOrbit(dx, dy) {
      S.userYaw += dx * .006;
      S.userPitch = clamp(S.userPitch + dy * .006, -1.2, 1.2);
    },

    renderGL(PP, drift) {
      const gfx = PP.gfx;
      rebuild();
      const sel = S.sel, p = S.P3, j = sel * 3, x = p[j], y = p[j+1], z = p[j+2];
      const f = S.foc * (.35 + .65 * S.aln), centre = .32 * f;
      const o = aim(S, S.zoom * 1.4, centre*x, centre*y, centre*z, S.lead, false, 32);
      o.time = drift;
      compose(o, drift, f);
      // Bound the whole Fresnel edge against the camera planes, including at a drag.
      if (f) {
        o.center[0] -= x; o.center[1] -= y; o.center[2] -= z;
        for (let i = 0; i < S.orb.length; i += 13) fit(o, S.orb[i], S.orb[i+1], S.orb[i+2]);
        o.material = MATERIAL.glass; o.section = 0; o.energy = 1.14 * f;
        gfx.drawSilkMesh(S.orb, S.idx, S.idx.length, o);
        o.material = MATERIAL.sphere; o.section = 3; o.energy = .42 * f;
        gfx.drawSilkMesh(S.orb, S.idx, S.idx.length, o);
        o.center[0] += x; o.center[1] += y; o.center[2] += z;
      }
      o.material = MATERIAL.glass; o.energy = .89;
      gfx.drawSilkMesh(S.heart, S.idx, S.idx.length, o);
      o.material = MATERIAL.sphere; o.section = 2.8; o.energy = .87;
      gfx.drawSilkMesh(S.heart, S.idx, S.idx.length, o);
      if (S.rec > 0) {
        o.material = MATERIAL.crown; o.energy = 1.4 * S.rec;
        gfx.drawSilkMesh(S.ring, S.lidx, S.lidx.length, o);
      }
      gfx.drawLines(S.lines.a, S.lines.n, 'LINES', o);
      gfx.drawPoints(S.pts.a, S.pts.n, o);
      const t = project(o, p[sel * 3], p[sel * 3 + 1], p[sel * 3 + 2], S.tmp);
      gfx.drawTetherNDC(t.ndcX, t.ndcY, C.floss, .55 * Math.max(.3, S.ext));
    },

    drawOverlayExtra(d) {
      const count = S.ext > .5 ? NS : NS - 1, rec = S.rec;
      d.caption('K₁₁ ≥ 593 · all pair inequalities pass',
        rec > .5 ? 'ℂ  4×4: 48 products, not 49' : d.small ? '11D → 3D · overlaps are projection' : 'radial 3D shadow of 11D directions · overlaps are projection',
        rec > .5 ? foam : muted, Math.max(rec, .4));
      const x = d.x, top = Math.max(.27 * d.w, d.top), span = .2 * d.w;
      // Register 1: the shell count, 592 → 593.
      const yc = (v) => top + span * (1 - (v - 590) / 4);
      d.line(x, yc(590), x, yc(594), muted);
      for (const v of [592, 593]) { d.tick(yc(v), v === count ? ink : muted); d.row(yc(v), String(v), v === count ? ink : muted); }
      d.flush();
      d.label('d = 2', d.right, yc(590) + d.step, foam, 1, true);
      // Register 2: complex rank, 49 → 48.
      const t2 = top + span + 2.6 * d.step, s2 = .14 * d.w;
      const yr = (v) => t2 + s2 * (1 - (v - 47) / 3);
      d.line(x, yr(47), x, yr(50), muted, .6 * Math.max(.35, rec));
      for (const v of [49, 48]) {
        d.tick(yr(v), v === 48 ? foam : floss);
        d.row(yr(v), v === 49 ? '49 ℂ' : '48 ℂ', v === 48 ? foam : floss, null, Math.max(.4, rec));
      }
      d.flush();
      if (!d.small && S.view) {
        const p = S.P3, sel = S.sel, v = S.view;
        const k = S.tmp;
        k.q = k.q || new Float32Array(3);
        k.q[0] = p[sel * 3]; k.q[1] = p[sel * 3 + 1]; k.q[2] = p[sel * 3 + 2];
        const a = d.at(v, k.q, 0);
        d.row(a.cssY - 28, 'v' + (sel + 1), floss, a, 1, 'contact');
        k.q[0] = k.q[1] = k.q[2] = 0;
        const h = d.at(v, k.q, 0);
        d.row(h.cssY + 30, '||v||', ice, h, 1, 'heart');
        d.flush(d.left + 63, 38);
      }
    },

    getSpectrum() {
      const key = S.gat + '|' + S.ext + '|' + S.rec + '|' + S.foc;
      if (S.specKey === key) return S.spec;
      S.specKey = key;
      const sp = S.spec, c = sp.c;
      c[1] = .16; c[2] = .11; c[3] = .07; c[5] = .05 * (.4 + .6 * S.foc);
      sp.voices[0].c = .13 * sm(S.gat);
      sp.voices[1].c = .13 * clamp(S.ext, 0, 1);
      sp.voices[2].c = .1 * clamp(S.rec, 0, 1);
      limitSpectrum(sp);
      return sp;
    },
    getReadout(compact) {
      const n = S.sel + 1, count = S.ext > .5 ? NS : NS - 1;
      return {
        head: compact ? 'K₁₁ ≥ 593 · ℂ rank 48' : 'K₁₁ ≥ 593 · ||vᵢ − vⱼ||² ≥ max ||v||² · ℂ ⟨4,4,4⟩ rank 48',
        prod: count + ' directions shown · 175,528 pair inequalities pass · ' + S.nearCount + ' near-tangent (≤ 61°)',
        tapePre: 'R¹¹ · ', tapeCur: 'i=' + n, tapePost: compact ? ' · ' + S.nearAngle.toFixed(2) + '°' : ' · nearest neighbour ' + S.nearAngle.toFixed(2) + '°',
        markCh: ('R¹¹ · ').length - .25,
        coordName: 'DIRECTION ' + n + ' / 593',
        ariaLabel: '593 Kissing Spheres. Direction ' + n + ' of 593 selected; nearest neighbour ' + S.nearAngle.toFixed(2) + ' degrees away.'
      };
    },
    getNotesHTML() {
      return '<h3>What the paper reports</h3>' +
        '<p>AlphaEvolve (Google DeepMind, May 2025) is a Gemini-driven evolutionary coding agent. Among its reported results are a kissing configuration of 593 spheres in dimension 11, improving the previous lower bound of 592, and an algorithm multiplying 4×4 complex-valued matrices with 48 scalar multiplications, improving Strassen’s 49. Witnesses are published in the <a href="https://github.com/google-deepmind/alphaevolve_results/blob/master/mathematical_results.ipynb" target="_blank" rel="noopener">results notebook</a>.</p>' +
        '<h3>What this page computes</h3>' +
        '<p>The 593 × 11 integer centres are embedded as 48-bit integers and decoded to BigInt. The page checks 0 &lt; min ||vᵢ||² and, for all 175,528 pairs, ||vᵢ − vⱼ||² ≥ max ||vᵢ||², exactly (pair sums use split 22-bit limbs, below 2⁵³; norms and the tightest pair are cross-checked in BigInt). Together these give angles of at least 60°, so 2vᵢ/||vᵢ|| is a kissing configuration. The rank-48 witness is decoded (doubled Gaussian half-integers) and the 48 outer products are contracted exactly: the result equals 8T with zero imaginary part.</p>' +
        '<p class="mono">K₁₁ ≥ 593 · ℂ ⟨4,4,4⟩: 48 products · residual 0</p>' +
        '<p>Both are constructions, so they give lower bounds on the kissing number and an upper bound on complex rank. Neither is an optimality certificate.</p>' +
        '<h3>What the glass illustrates</h3>' +
        '<p>Directions are projected onto three orthonormal axes, then spread radially for clarity. Overlap in this view is not overlap in eleven dimensions. Mint and pink rays mark directions within 61° of the selection. The ruler or a drag selects a sphere and turns the frame to include its direction. At half scale, the two radius-½ orbs meet exactly halfway between their centres; the bright rings mark the tangent plane. In the last act a ring of 49 slots lights 48: the complex multiplication count.</p>' +
        '<h3>What you hear</h3>' +
        '<p>Harmonics of 110 Hz at weights 0.16, 0.11, 0.07, 0.05 (n = 1, 2, 3, 5). Two voices at 296 and 296.5 Hz are half the previous and new counts (592, 593); together they beat at 0.5 Hz. A 240 Hz voice (5 × 48) rises with the complex-rank record.</p>' +
        '<p>Primary sources: <a href="https://arxiv.org/abs/2506.13131" target="_blank" rel="noopener">arXiv</a>, <a href="https://github.com/google-deepmind/alphaevolve_results" target="_blank" rel="noopener">alphaevolve_results</a> (Apache-2.0).</p>';
    },
    getDebugMetrics() {
      return {
        sphereCount: NS, pairsChecked, kissCertPass: KISS, pairFails, minNorm2: minNorm2.toString(), maxNorm2: maxNorm2.toString(),
        minDist2: minDist2.toString(), tightestGap: (minDist2 - maxNorm2).toString(), tightestPair: [bi + 1, bj + 1],
        complexRank: RANK_C, complexResidual, complexImagMax, complexCertPass: CERT_C,
        selected: S.sel + 1, nearestAngleDeg: S.nearAngle, nearTangent: S.nearCount,
        gat: S.gat, ext: S.ext, foc: S.foc, aln: S.aln, rec: S.rec, ...film.metrics()
      };
    }
  });
}

/* ───────── Plate 07 · Average Five-Torsion (Gemini 4 / Aletheia 2 · 2026-12-02) ───────── */
{
  const DMAX = 4096, LIMIT = 2;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const sqfree = (n) => { for (let p = 2; p * p <= n; p++) if (n % (p * p) === 0) return false; return true; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };

  // ── exact class-group arithmetic in the quadratic order of discriminant D < 0 ──
  // An ideal is a lattice with basis (p,0), (q,s) in coordinates x + yω, ω = (D + √D)/2,
  // ω² = Dω − M, M = (D² − D)/4. Products are built from the four generator products,
  // brought to Hermite normal form, and read back as a reduced form.
  let D = 0, M = 0;
  const FA = { a: 0, b: 0, c: 0 };
  const norm = (x, y) => x * x + x * y * D + y * y * M;
  const mulE = (x1, y1, x2, y2, o) => { o[0] = x1 * x2 - y1 * y2 * M; o[1] = x1 * y2 + x2 * y1 + y1 * y2 * D; };
  const GEN = new Float64Array(8), TE = [0, 0];
  function reduceForm(a, b, c) {
    for (;;) {
      const k = Math.floor((a - b) / (2 * a));
      if (k) { b += 2 * a * k; c = (b * b - D) / (4 * a); }
      if (a > c) { const t = a; a = c; c = t; b = -b; continue; }
      break;
    }
    if (a === c && b < 0) b = -b;
    FA.a = a; FA.b = b; FA.c = c;
    return FA;
  }
  // Ideal of the form [a,b,c] is (a, (b + √D)/2) = a·Z + (ω − (D − b)/2)·Z.
  function composeForms(a1, b1, a2, b2) {
    const q1 = -(D - b1) / 2, q2 = -(D - b2) / 2;
    // generators: (a1,0)(a2,0), (a1,0)(q2,1), (q1,1)(a2,0), (q1,1)(q2,1)
    GEN[0] = a1 * a2; GEN[1] = 0;
    GEN[2] = a1 * q2; GEN[3] = a1;
    GEN[4] = q1 * a2; GEN[5] = a2;
    mulE(q1, 1, q2, 1, TE); GEN[6] = TE[0]; GEN[7] = TE[1];
    let px = 0, py = 0, gx = 0;
    for (let i = 0; i < 4; i++) {
      let ax = px, ay = py, bx = GEN[2 * i], by = GEN[2 * i + 1];
      while (by !== 0) {
        const q = Math.floor(ay / by);
        const nx = bx, ny = by; bx = ax - q * bx; by = ay - q * by; ax = nx; ay = ny;
      }
      px = ax; py = ay; gx = gcd(gx, bx);
    }
    if (py < 0) { px = -px; py = -py; }
    const p = gx; let q = px % p; if (q < 0) q += p;
    const det = p * py;
    const na = p * p, nb = norm(q, py), nab = norm(p + q, py) - na - nb;
    return reduceForm(na / det, nab / det, nb / det);
  }
  // Exact test g⁵ = 1 for the class of [a,b,c].
  function fifthIsPrincipal(a, b) {
    composeForms(a, b, a, b);
    let a2 = FA.a, b2 = FA.b;
    composeForms(a2, b2, a2, b2);
    const a4 = FA.a, b4 = FA.b;
    composeForms(a4, b4, a, b);
    return FA.a === 1;
  }
  function classStats(disc) {
    D = disc; M = (D * D - D) / 4;
    let h = 0, t5 = 0;
    const amax = Math.floor(Math.sqrt(-D / 3));
    for (let a = 1; a <= amax; a++) {
      for (let b = -a + 1; b <= a; b++) {
        if ((b - D) & 1) continue;
        const c4 = b * b - D;
        if (c4 % (4 * a)) continue;
        const c = c4 / (4 * a);
        if (c < a || (c === a && b < 0)) continue;
        if (gcd(gcd(a, b), c) !== 1) continue;
        // b ↦ −b inverts a class; the pair counts twice unless the class is its own inverse.
        const self = b === 0 || b === a || a === c;
        if (!self && b < 0) continue;
        const w = self ? 1 : 2;
        h += w;
        if (fifthIsPrincipal(a, b)) t5 += w;
      }
    }
    return [h, t5];
  }

  // ── every negative fundamental discriminant down to −4096 ──
  const DISC = [], HNUM = [], TOR = [];
  for (let m = 3; m <= DMAX; m++) {
    const d = -m;
    let ok = false;
    if (m % 4 === 3) ok = sqfree(m);
    else if (m % 4 === 0) { const q = m / 4, r = (4 - (q % 4)) % 4; ok = (r === 2 || r === 3) && sqfree(q); }
    if (!ok) continue;
    const [h, t] = classStats(d);
    DISC.push(d); HNUM.push(h); TOR.push(t);
  }
  const N = DISC.length;
  const SUM = new Int32Array(N + 1);
  for (let i = 0; i < N; i++) SUM[i + 1] = SUM[i] + TOR[i];
  const NCYC = new Int32Array(N);
  let sumCyc = 0, nontriv = 0;
  for (let i = 0; i < N; i++) { NCYC[i] = (TOR[i] - 1) / 4; sumCyc += NCYC[i]; if (TOR[i] > 1) nontriv++; }
  const idxOf = (disc) => DISC.indexOf(disc);
  const torOf = (disc) => { const i = idxOf(disc); return i < 0 ? -1 : TOR[i]; };
  const anchorM3 = torOf(-3), anchorM23 = torOf(-23), anchorM47 = torOf(-47);
  const hOf = (disc) => { const i = idxOf(disc); return i < 0 ? -1 : HNUM[i]; };
  const ANCHORS = anchorM3 === 1 && anchorM23 === 1 && anchorM47 === 5 && hOf(-3) === 1 && hOf(-23) === 3 && hOf(-47) === 5;

  // ── geometry ──
  const C = P.COLORS;
  const L_ROD = 1.55, HM = .55, DATUM = -.22;
  const NU = 144, NV = 28, RU = 192, RV = 10;
  const GOLD = [1, .88, .62], HERO = idxOf(-47);
  const S = {
    P: null, cut: 24, userYaw: 0, userPitch: 0, drag: false, dragR: 0, nR: 28,
    idx: null, rod: null, ribIdx: null, rib: null, knifeIdx: null, knife: null,
    lines: new LineBuf(4 * N + 1200), pts: new PtBuf(N + 8 * sumCyc + 32),
    hd: new Float32Array(3), tmp: {}, spec: null, specKey: '', accent: 0
  };
  const cutInt = () => clamp(Math.round(S.cut), 1, N);
  const bowY = s => .04 + .87 * (1 - s * s);
  const meanY = n => DATUM + HM * (SUM[n] / n - LIMIT);
  const spanR = () => S.drag ? S.dragR : Math.max(28, S.cut * 1.12);
  const xOfN = (n) => -L_ROD + 2 * L_ROD * n / S.nR;
  const arc = (t, keys) => { let s = 0; for (const [h, w, d] of keys) s += d * rush(t, h, w); return s; };
  const C0 = 24;
  const COUNT_END = 3.6;
  const film = makeFilm(S, 13, COUNT_END, 9, ['I · COUNT', 'II · ACCUMULATE', 'III · LIMIT'], ['cut'],
    -22, 2, .14, 3.8, [[.4, 2.4], [3.6, 2.8], [6.3, 2.2], [9, 2.8], [11.5, 2.8]], t => {
      const u = rush(t, 6.3, 2.7) - rush(t, 12.1, .9);
      S.cut = Math.exp(Math.log(C0) + (Math.log(N) - Math.log(C0)) * u);
      S.yaw = .43 * Math.sin(S.yaw);
      S.pitch = DEG * (12 + arc(t, [[1.5, 1, 7], [3.6, .8, -16], [6.3, 1.5, 14], [9, 1.2, -10], [11.5, 1, 5]]));
      S.roll = DEG * (-3 + 8 * bank(t, 3.7, 1.2) - 9 * bank(t, 6.5, 1.6) + 6 * bank(t, 10, 1.3));
      S.zoom = .72 + .05 * bank(t, 2, 1.5) + .06 * bank(t, 10, 2);
      S.lens = .18 + .1 * bank(t, 3.6, 1.2) + .08 * bank(t, 9.3, 1.5);
      S.energy = .95 + .08 * bank(t, 6.3, 2.5) + .08 * bank(t, 10.5, 1.8);
      S.lead = .05;
    });

  function rodFn(u, v, o) {
    const s = 2 * u - 1, a = TAU * v, r = .07 + .022 * Math.cos(TAU * u);
    o.x = s * L_ROD; o.y = bowY(s) + r * Math.cos(a); o.z = r * Math.sin(a); o.role = 3;
  }
  function ribFn(u, v, o) {
    const n = 1 + u * (cutInt() - 1), i = Math.floor(n), t = PI * v;
    o.x = xOfN(n - .5);
    o.y = mix(meanY(i), meanY(Math.ceil(n)), n - i) - .29 * (1 - v) * (.86 + .14 * Math.sin(3 * PI * u));
    o.z = Math.sin(t) * .22 * Math.cos(TAU * u) + .19 * (1 - v) * Math.sin(PI * 3 * u);
    o.role = 2;
  }
  function knifeFn(u, v, o) {
    const x = xOfN(cutInt() - .5), a = TAU * v, r = .07 * (.52 + .48 * Math.sin(PI * u));
    o.x = x + r * Math.cos(a); o.z = r * 1.6 * Math.sin(a);
    o.y = mix(meanY(cutInt()) - .24, bowY(x / L_ROD) + .13, u); o.role = 4;
  }
  // A cupped five-fold corolla. Each tip is the outer hem at the middle
  // of its lobe. The dense and miniature cuts share this same silhouette.
  function lotus(u, v, o) {
    const a = TAU * u + .44 * (1 - v) + PI * .3;
    const petal = Math.abs(Math.sin(PI * 5 * u));
    const r = (.12 + .88 * v) * (.13 + .87 * petal);
    o.x = r * Math.cos(a); o.y = r * Math.sin(a);
    o.z = .34 * Math.sin(PI * v) * petal + .24 * r * Math.sin(2 * a);
    o.role = S.flowerRole;
  }
  // COUNT-phase twist about the flower's own Z axis, from film time alone:
  // Δ = −47 turns 12° over the whole phase; each smaller flower echoes
  // 4–6° later, staggered, and is back at rest before ACCUMULATE.
  const TWIST = new Float32Array(9);
  function twist(hero, k) {
    if (P.REDUCED_MOTION) return 0;
    const t = film.time;
    if (t >= COUNT_END) return 0;
    const u = (t - (hero ? 0 : .45 + (k % 5) * .18)) / (hero ? COUNT_END : 2.2);
    if (u <= 0 || u >= 1) return 0;
    const s = Math.sin(PI * u);
    return DEG * (hero ? 12 : 4 + k % 3) * s * s;
  }
  function flower(o, x, y, z, r, hero, blue, al, ang) {
    const pts = S.pts, col = blue ? C.sky : C.pink;
    const mesh = hero ? S.hero : S.flowers[blue ? 1 : 0], idx = hero ? S.heroIdx : S.flowerIdx;
    // Reuse resident unit cuts at each subgroup's own position and scale.
    const scale = o.scale, c = o.center, cy = c[1];
    let cs = 1, sn = 0, rot = null;
    if (ang) {
      // View × local Z turn; the centre is carried through the inverse turn.
      cs = Math.cos(ang); sn = Math.sin(ang); rot = o.rotMat;
      const R = rot, Q = TWIST;
      Q[0] = cs * R[0] + sn * R[3]; Q[1] = cs * R[1] + sn * R[4]; Q[2] = cs * R[2] + sn * R[5];
      Q[3] = cs * R[3] - sn * R[0]; Q[4] = cs * R[4] - sn * R[1]; Q[5] = cs * R[5] - sn * R[2];
      Q[6] = R[6]; Q[7] = R[7]; Q[8] = R[8];
      o.rotMat = Q;
    }
    const dy = y - cy;
    c[0] = -(cs * x + sn * dy) / r; c[1] = (sn * x - cs * dy) / r; c[2] = -z / r; o.scale = scale * r;
    o.material = MATERIAL.petal; o.energy = al * (hero ? 1.12 : 1.04);
    o.section = -1.5 - .5 * Math.cos(PI * o.time * .5);
    G.drawSilkMesh(mesh, idx, idx.length, o);
    c[0] = c[2] = 0; c[1] = cy; o.scale = scale;
    if (rot) o.rotMat = rot;
    pts.add(x, y, z, GOLD, 1.49 * al, hero ? 16 : 7 * S.density);
    pts.add(x, y, z, C.white, 2.5 * al, hero ? 37 : 15 * S.density);
    if (r < .09) return;
    const stride = hero ? 13 * 13 : 5 * 13, steps = hero ? 24 : 8;
    for (let j = 0; j < 5; j++) {
      const k = (j + .5) * steps * stride + stride - 13;
      const mx = mesh[k], my = mesh[k+1];
      const tx = x + r * (cs * mx - sn * my), ty = y + r * (sn * mx + cs * my), tz = z + r * mesh[k+2];
      pts.add(tx, ty, tz, col, 1.46 * al, hero ? 10 : 4);
      S.lines.seg(x, y, z, tx, ty, tz, col, .68 * al);
    }
  }
  function compose(o) {
    const L = S.lines, pts = S.pts, nR = S.nR, cut = cutInt();
    L.clear(); pts.clear();
    const density = S.density = Math.min(1, Math.sqrt(95 / nR));
    const compact = Math.min(1, G.cssW / 590), silk = Math.min(1, 55 / nR) ** .36;
    const last = Math.min(N, Math.floor(nR)), shrink = Math.min(1, 32 / nR);
    // Aggregate only the hanging lines, at their actual projected spacing.
    // Reserve each occupied bin for a flowering field over a plain bead.
    const pitch = G.cssW < 540 ? 5 : 4;
    let bin = -Infinity, stem = -1, stemX = 0, stemY = 0, stemMean = 0;
    let prev = 0, prevY = 0, ordinal = 0;
    for (let i = 0; i < last; i++) {
      const x = xOfN(i + .5), y = bowY(x / L_ROD), on = i < cut ? 1 : .16;
      const mean = meanY(i + 1);
      if (i) L.seg(prev, prevY, 0, x, mean, 0, C.foam, i < cut ? 1.7 : .21);
      prev = x; prevY = mean;
      const nextBin = Math.floor(project(o, x, y, 0, S.tmp).cssX / pitch);
      if (nextBin !== bin || i === cut || i === cut - 1) {
        if (stem >= 0) L.seg(stemX, stemY, 0, stemX, stemMean, 0, NCYC[stem] ? C.floss : C.sky,
          (stem < cut ? 1 : .16) * silk * (NCYC[stem] ? .86 : .4));
        bin = nextBin; stem = -1;
      }
      if (stem < 0 || (!NCYC[stem] && NCYC[i])) {
        stem = i; stemX = x; stemY = y; stemMean = mean;
      }
      if (NCYC[i] && i < cut && nR < 70) {
        // At the same denominator, identity alone, then four new classes
        // per order-five subgroup. The last rung lands on the measured mean.
        const step = HM / (i + 1), extra = TOR[i] - 1, base = mean - extra * step;
        const dx = .31 * L_ROD / nR, light = sm((70 - nR) / 32);
        L.seg(x, base, 0, x, mean, 0, C.foam, 1.7 * light);
        for (let k = 0; k <= extra; k++) {
          const h = base + k * step;
          L.seg(x - dx, h, 0, x + dx, h, 0, k ? C.foam : C.ice, 1.58 * light);
        }
      }
      pts.add(x, y, 0, C.ice, 1.14 * on * density * density, (3 + density * 3) * compact);
      for (let j = 0; j < NCYC[i]; j++) {
        const hero = i === HERO, a = ordinal++ * 2.399963;
        const radius = hero ? .105 + .48 * shrink : (.18 + .075 * Math.cos(a)) * density;
        const fy = y + (hero ? .2 * shrink : .36 * Math.cos(a)), z = .23 + .21 * Math.sin(a);
        L.seg(x, y, 0, x, fy, z, C.floss, .84 * on * density);
        flower(o, x, fy, z, radius, hero, ordinal % 2 === 0, on * (hero ? 1 : silk * compact), twist(hero, ordinal));
      }
    }
    if (stem >= 0) L.seg(stemX, stemY, 0, stemX, stemMean, 0, NCYC[stem] ? C.floss : C.sky,
      (stem < cut ? 1 : .16) * silk * (NCYC[stem] ? .86 : .4));
    const kx = xOfN(cut - .5), ky = meanY(cut);
    L.seg(-L_ROD, DATUM, 0, L_ROD, DATUM, 0, C.white, 1.56);
    L.seg(kx, ky - .24, 0, kx, bowY(kx/L_ROD) + .13, 0, C.white, 1.85);
    S.hd[0] = kx; S.hd[1] = ky; S.hd[2] = 0;
    pts.add(kx, ky, 0, C.mint, 1.36, 16);
    pts.add(kx, ky, 0, C.mint, 3.2, 38);
    pts.add(kx, DATUM, 0, C.white, 1.48, 9);
    // Gauge the remaining separation from two on the fixed side of the knife.
    const lip = kx + .088;
    L.seg(kx, ky, 0, lip, ky, 0, C.foam, 1.55);
    L.seg(lip, ky, 0, lip, DATUM, 0, C.foam, 1.55);
    L.seg(kx, DATUM, 0, lip, DATUM, 0, C.ice, 1.55);
  }

  const dstr = (d) => '−' + (-d).toLocaleString('en-US');
  P.registerPlate({
    id: 'cohenlenstra', title: 'Average Five-Torsion',
    subtitle: 'Counting classes killed by five across imaginary quadratic fields.',
    date: '2026-12-02', lab: 'DEEPMIND', system: 'Gemini 4 / Aletheia 2', status: 'Lean release · awaiting peer review',
    accent: 'sky',
    paperTitle: 'Average 5-torsion in class groups of imaginary quadratic fields',
    paperUrl: 'https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf',
    paramMin: 1, paramMax: N, paramDefault: N,
    paramLabel: 'n',
    rulerTicks: [64, 256, 1024, DMAX].map(m => {
      let k = 0;
      while (k < N && -DISC[k] <= m) k++;
      // The first two marks are less than 5% apart. Keep 256 as a minor tick.
      return { pos: (k - 1) / (N - 1), label: m === 256 ? '' : '|Δ|≤' + m, major: m >= 1024 };
    }),
    detents: [0, 1],

    init(PP) {
      S.P = PP;
      const gfx = PP.gfx;
      S.idx = gfx.buildGridIndices(NU, NV);
      S.rod = new Float32Array((NU + 1) * (NV + 1) * 13);
      gfx.fillGridVerts(NU, NV, rodFn, S.rod, false, true);
      S.ribIdx = gfx.buildGridIndices(RU, RV);
      S.rib = new Float32Array((RU + 1) * (RV + 1) * 13);
      S.knifeIdx = gfx.buildGridIndices(12, 3);
      S.knife = new Float32Array(13 * 4 * 13);
      S.heroIdx = gfx.buildGridIndices(120, 12);
      S.hero = new Float32Array(121 * 13 * 13);
      S.flowerRole = 1; gfx.fillGridVerts(120, 12, lotus, S.hero, true, false);
      S.flowerIdx = gfx.buildGridIndices(40, 4);
      S.flowers = [1, 3].map(role => {
        const v = new Float32Array(41 * 5 * 13);
        S.flowerRole = role; gfx.fillGridVerts(40, 4, lotus, v, true, false);
        return v;
      });
      S.spec = { c: new Float32Array(11), s: new Float32Array(11), accent: 'sky',
        voices: [tone('275 Hz · 5 × 55', 275, -.32), tone('550 Hz · limit 2', 550, .32), tone('55 Hz · reference', 55, 0)] };
      this.reset();
    },
    reset() { S.drag = false; film.reset(); },
    film, step: film.step,
    setParam(v) { S.cut = clamp(Math.round(v), 1, N); film.take(); },
    getParam() { return S.cut; },
    getSeedU() { return clamp((S.cut - 1) / (N - 1), 0, 1); },

    onPointerDown(x, y) {
      if (!S.view) return false;
      const p = project(S.view, S.hd[0], S.hd[1], S.hd[2], S.tmp);
      if (Math.hypot(p.cssX - x, p.cssY - y) > 44) return false;
      S.drag = true; S.dragR = S.nR;
      return true;
    },
    onPointerMove(x, y) {
      if (!S.drag || !S.view) return;
      let best = 1, bd = 1e18;
      for (let n = 1; n <= Math.min(N, Math.floor(S.nR)); n++) {
        const xx = xOfN(n - .5), p = project(S.view, xx, meanY(n), 0, S.tmp);
        const dd = (p.cssX - x) ** 2;
        if (dd < bd) { bd = dd; best = n; }
      }
      S.cut = best;
    },
    onPointerUp() { S.drag = false; },
    onOrbit(dx, dy) {
      S.userYaw += dx * .006;
      S.userPitch = clamp(S.userPitch + dy * .006, -1.2, 1.2);
    },

    renderGL(PP, drift) {
      const gfx = PP.gfx;
      S.nR = spanR();
      const o = aim(S, S.zoom, 0, .18, 0, S.lead, false, 38);
      for (let i = 0; i <= 40; i++) {
        const s = i / 20 - 1, x = s * L_ROD;
        fit(o, x, bowY(s), 0, .17);
        fit(o, x, -1.08, 0, .15);
      }
      const shrink = Math.min(1, 32 / S.nR), x = xOfN(HERO + .5);
      fit(o, x, bowY(x / L_ROD) + .2 * shrink, .23, .13 + .5 * shrink);
      o.time = drift;
      compose(o);
      o.material = MATERIAL.tube; o.energy = 1.08; o.section = 4;
      gfx.drawSilkMesh(S.rod, S.idx, S.idx.length, o);
      gfx.fillGridVerts(RU, RV, ribFn, S.rib, false, false);
      o.material = MATERIAL.sail; o.energy = 1.4; o.section = 0;
      gfx.drawSilkMesh(S.rib, S.ribIdx, S.ribIdx.length, o);
      gfx.fillGridVerts(12, 3, knifeFn, S.knife, false, true);
      o.material = MATERIAL.glass; o.energy = 1.01;
      gfx.drawSilkMesh(S.knife, S.knifeIdx, S.knifeIdx.length, o);
      gfx.drawLines(S.lines.a, S.lines.n, 'LINES', o);
      gfx.drawPoints(S.pts.a, S.pts.n, o);
      const pr = project(o, S.hd[0], S.hd[1], S.hd[2], S.tmp);
      gfx.drawTetherNDC(pr.ndcX, pr.ndcY, C.mint, .55);
    },

    drawOverlayExtra(d) {
      const c = cutInt(), sum = SUM[c], mean = sum / c, dl = DISC[c - 1], t = TOR[c - 1];
      d.caption('Σ |Cl(Δ)[5]| / N = ' + sum + ' / ' + c,
        'mean ' + mean.toFixed(4) + ' · finite average ≠ limiting theorem', mean >= 1.9 ? foam : ice, 1);
      const x = d.x, top = Math.max(.29 * d.w, d.top), span = .32 * d.w;
      const yv = (m) => top + span * (1 - (m - 1) / 1.2);
      d.line(x, yv(1), x, yv(2.2), muted);
      d.tick(yv(1), muted); d.row(yv(1), '1', muted);
      d.tick(yv(2), ink, 7); d.row(yv(2), d.small ? 'lim 2' : 'limit 2', ink);
      d.tick(yv(mean), mint, 6); d.row(yv(mean), mean.toFixed(3), mint);
      d.flush();
      d.label('Δ = ' + dstr(dl), d.right, top + span + d.step, ice, 1, true);
      d.label(t === 1 ? 'identity only' : t + ' classes killed by 5', d.right, top + span + 2 * d.step, t > 1 ? foam : muted, 1, true);
      if (!d.small && S.view) {
        const a = d.at(S.view, S.hd, 0);
        d.row(a.cssY - 34, 'Σ/N', mint, a, 1, 'knife-edge');
        d.flush(d.left + 63, 40);
      }
    },

    getSpectrum() {
      const c = cutInt(), key = c + '|' + (S.drag ? 1 : 0) + '|' + film.time;
      if (S.specKey === key) return S.spec;
      S.specKey = key;
      const sp = S.spec, cc = sp.c, mean = SUM[c] / c, t = TOR[c - 1];
      cc[1] = .16; cc[2] = .14; cc[5] = .08 * clamp(mean - 1, 0, 1); cc[10] = .04;
      // Five evenly spaced accents per phase only while the current field has a nontrivial 5-cycle.
      const ph = (film.time / 1.3) % 1, acc = t > 1 ? .55 + .45 * (.5 + .5 * Math.cos(TAU * 5 * ph)) : .55;
      sp.voices[0].c = .14 * acc;
      sp.voices[1].c = .1;
      sp.voices[2].c = .08 * (t > 1 ? 1 : .5);
      limitSpectrum(sp);
      return sp;
    },
    getReadout(compact) {
      const c = cutInt(), sum = SUM[c], mean = sum / c, dl = DISC[c - 1];
      return {
        head: compact ? 'Σ|Cl[5]| / N · Δ < 0' : 'Σ |Cl(Δ)[5]| / N over fundamental Δ < 0 · |Δ| ≤ 4096',
        prod: sum + ' / ' + c + ' = ' + mean.toFixed(4) + ' · limit 2 · finite average ≠ limiting theorem',
        tapePre: 'N=' + c + ' · ', tapeCur: 'Δ=' + dstr(dl),
        tapePost: compact ? ' · ' + mean.toFixed(3) : ' · mean ' + mean.toFixed(4),
        markCh: ('N=' + c + ' · ').length - .25,
        coordName: 'FIELD ' + c + ' / ' + N,
        ariaLabel: 'Average Five-Torsion. ' + c + ' fields, discriminants down to ' + dstr(dl) + '. Sum of five-torsion sizes ' + sum + ', mean ' + mean.toFixed(4) + ', compared with the limiting value 2.'
      };
    },
    getNotesHTML() {
      return '<h3>What the paper reports</h3>' +
        '<p>A Google DeepMind release (2 December 2026, <a href="https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra" target="_blank" rel="noopener">google-deepmind/superhuman</a>) with a Lean formalisation and a paper on the average size of the 5-torsion subgroup Cl(K)[5] of class groups of imaginary quadratic fields. The reported limiting average is 2, the Cohen–Lenstra prediction. The release is awaiting peer review. <strong>Credit:</strong> the repository’s published attribution names Cogentic and Carlo Pagano among the collaborators in this discovery process; see it for the exact roles.</p>' +
        '<h3>What this page computes</h3>' +
        '<p>All ' + N + ' negative fundamental discriminants with |Δ| ≤ 4096 are enumerated (Δ ≡ 1 mod 4 squarefree, or Δ = 4d with d ≡ 2, 3 mod 4 squarefree). For each, every primitive reduced positive-definite form [a, b, c] with b² − 4ac = Δ, |b| ≤ a ≤ c is listed. Classes are composed as ideals in the quadratic order, with a 2×2 integer Hermite normal form and canonical reduction. A class g is counted exactly when g⁵ is the principal class; the count is not inferred from whether 5 divides the class number. Anchors: Δ = −3 → ' + anchorM3 + ', Δ = −23 → ' + anchorM23 + ', Δ = −47 → ' + anchorM47 + '.</p>' +
        '<p class="mono">Σ |Cl[5]| / N = ' + SUM[N] + ' / ' + N + ' = ' + (SUM[N] / N).toFixed(4) + '</p>' +
        '<p>This is a finite, exact mean over a prefix of fields. It is not the theorem’s limit and does not prove it.</p>' +
        '<h3>What the glass illustrates</h3>' +
        '<p>The bowed rod has one position per discriminant, rescaled to the cutoff. A bead alone marks a field with no five-torsion beyond the identity. Every cyclic subgroup of order five is a five-petal rosette tied to its field on the rod; the first blooms at Δ = −47. The mint trace and silk are the running mean; the white line is the fixed value 2. The ruler (or dragging the mint handle) moves the knife-edge.</p>' +
        '<h3>What you hear</h3>' +
        '<p>Harmonics of 110 Hz at 0.16, 0.14, 0.08·(mean − 1), 0.04 (n = 1, 2, 5, 10). Voices at 275 and 550 Hz, an octave apart, encode the limit 2, not a claim that the sample has reached it; a 55 Hz voice marks the reference. The 275 Hz voice receives five evenly spaced accents per second-and-a-bit phase only when the current field has a nontrivial 5-cycle.</p>' +
        '<p>Primary sources: <a href="https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf" target="_blank" rel="noopener">paper (PDF)</a>, <a href="https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra" target="_blank" rel="noopener">release</a>.</p>';
    },
    getDebugMetrics() {
      const c = cutInt();
      return {
        fieldCount: N, prefixSum: SUM[c], prefixDenom: c, observedMean: SUM[c] / c, totalSum: SUM[N], finalMean: SUM[N] / N,
        anchorM3, anchorM23, anchorM47, anchorsPass: ANCHORS, discriminantAtCut: DISC[c - 1], torsionAtCut: TOR[c - 1],
        classNumberAtCut: HNUM[c - 1], nontrivialFields: nontriv, cyclicSubgroups: sumCyc, limit: LIMIT, ...film.metrics()
      };
    }
  });
}

