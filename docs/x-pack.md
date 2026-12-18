# What AI Math Looks Like — X sharing pack

Studio: lookmom (lookmom@lookmom.art). Live: https://aimath.lookmom.art/

Sketches are `docs/plates/NN-<id>.jpg` (1280×800); the contact sheet is `docs/plates.jpg`; `docs/film.mp4` is a 1200×1200 square viewfinder-only showcase (30 fps H.264 High + 48 kHz AAC stereo, no page chrome or play bar). Every post carries one deep link `https://aimath.lookmom.art/#<id>`, and every plate's agent-friendly Markdown paper lives at `https://aimath.lookmom.art/papers/<id>.md` (plus MCP at `https://aimath.lookmom.art/mcp`).

## Post 0 — Main launch post

Attach: `docs/film.mp4`

**Short post (250 chars):**

```
Thirteen plates on what AI math looks like, 2022–2026. Each draws an exact finite witness (rank 47, a 512-point cap set, 593 kissing spheres, det J = −2) in glass and sound. In the browser, no libraries. Independent study.
https://aimath.lookmom.art/
```

**Long post:**

```
**What AI Math Looks Like — thirteen plates, 2022–2026**

Thirteen interactive WebGL2 plates trace published AI mathematics from Google DeepMind, Anthropic and OpenAI: AlphaTensor's 47 products, a 512-point cap set, 593 kissing spheres, three Hamiltonian cycles, a Jacobian counterexample with det J = −2, and the December 2026 preprints.

Each plate does two things and keeps them apart. It computes an exact finite witness in your browser: a residual of 0, 130,816 pair checks, a symbolic determinant, a class-group count. Beside it, clearly labelled, it draws an illustration: blown glass, a drafting rail, a waveform floor.

The sound is pure just intonation across thirteen Web Audio synthesiser architectures — DX7 FM, Rings modal, glass harmonica, Karplus–Strong harp, Buchla wavefolder, Juno-106 BBD, Make Noise DPO + Mimeophon, tape ambient, Chowning bell, bowed formant choir, Moog ladder, Prophet-5 brass, and a modular finale. Each note locks 1-to-1 to a single particle. Peer-reviewed results, preprints and conjectures are labelled as such.

An independent study, not affiliated with or endorsed by any lab. https://aimath.lookmom.art/
```

## Plate 01 — Forty-Seven Products (2022-10-05 · Google DeepMind · AlphaTensor)

Attach: `docs/plates/01-alphatensor.jpg`

**Post (267 chars):**

```
47 products, not 49. AlphaTensor's 4×4 matrix-multiplication witness over F₂: 47 rank-one terms XOR-ed into a 4096-bit tensor, residual 0 in the browser. Yamaha DX7 4-op FM tine in A major. A rank, not a proof of minimality.
https://aimath.lookmom.art/#alphatensor
```

**Paper:** [Nature, 5 Oct 2022](https://www.nature.com/articles/s41586-022-05172-4)

**Sketch note:** Computed exactly: the 47 published (u, v, w) mask triples are XOR-ed into a 4096-bit tensor and every coefficient is compared with the 4×4 multiplication target (64 ones); the residual is 0. This verifies a 47-term decomposition over F₂ and does not show 47 is minimal. Illustration: the 16×16×16 glass lattice and its mint, ice and pink points are a rendering of parity, not interpolated counts.

## Plate 02 — No Three on a Line (2023-12-14 · Google DeepMind · FunSearch)

Attach: `docs/plates/02-funsearch.jpg`

**Post (261 chars):**

```
512 points in F₃⁸ with no three on a line. The page rebuilds the cap set from the published generator and tests all 130,816 pairs: the third point −x−y mod 3 never lands in the set. Rings modal wood resonator in D minor.
https://aimath.lookmom.art/#funsearch
```

**Paper:** [Nature, 14 Dec 2023](https://www.nature.com/articles/s41586-023-06924-6)

**Sketch note:** Computed exactly: 512 distinct points, 130,816 unordered pairs, 0 forbidden hits; three distinct points of F₃⁸ are collinear exactly when they sum to zero. The 512 example alone does not imply the paper's asymptotic 2.2202 bound. Illustration: the pleated wings and silk chords are a lookup picture, not Euclidean collinearity.

## Plate 03 — 593 Kissing Spheres (2025-05-14 · Google DeepMind · AlphaEvolve (Gemini))

Attach: `docs/plates/03-alphaevolve.jpg`

**Post (264 chars):**

```
593 spheres can touch one sphere in 11 dimensions (previous bound 592). The page checks all 175,528 pairs in exact integers, plus a rank-48 complex 4×4 matrix-product witness, residual 0. Glass harmonica & shimmer in E Lydian.
https://aimath.lookmom.art/#alphaevolve
```

**Paper:** [arXiv:2506.13131](https://arxiv.org/abs/2506.13131) · [alphaevolve_results](https://github.com/google-deepmind/alphaevolve_results)

**Sketch note:** Computed exactly: min norm > 0 and every pair distance at least the maximum norm, giving angles of at least 60°; the 48 outer products contract to 8T with zero imaginary part. Both are constructions (a lower bound and an upper bound), not optimality certificates. Illustration: the 11D directions are projected to three axes and spread radially, so overlap on screen is not overlap in 11D.

## Plate 04 — Claude's Cycles (2026-02-28 · Anthropic · Claude Opus 4.6)

Attach: `docs/plates/04-cycles.jpg`

**Post (252 chars):**

```
Three Hamiltonian cycles share every vertex of (ℤ/mℤ)³ and no directed arc. Checked for m = 3..11: m³ vertices each, 3m³ arcs, zero duplicates. Each glowing tube drives its own Karplus–Strong harp voice in B Dorian.
https://aimath.lookmom.art/#cycles
```

**Paper:** [Knuth, “Claude's Cycles”](https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf)

**Sketch note:** Computed exactly: the stated rule is walked from the origin for five odd m; each cycle visits m³ distinct vertices and returns, and the three use 3m³ distinct directed arcs. That is a finite check, not a proof for all odd m; the general argument is in the note. Illustration: the B-spline capillaries and external elbows are a routing convention for drawing a torus in a cube.

## Plate 05 — Three Sheets, One Point (2026-07-19 · Anthropic · Claude Fable 5)

Attach: `docs/plates/05-jacobian.jpg`

**Post (275 chars):**

```
A polynomial map ℂ³→ℂ³ of degrees (7, 6, 4) with Jacobian determinant identically −2 sends three points to one. The page expands det J symbolically and checks the witnesses in exact rationals. Buchla 259 wavefolder & 292 LPG in F♯ minor.
https://aimath.lookmom.art/#jacobian
```

**Paper:** [Announcement](https://x.com/__alpoge__/status/2079028340955197566) · [Isabelle AFP entry](https://www.isa-afp.org/entries/Jacobian_Counterexample.html)

**Sketch note:** Computed exactly: every non-constant coefficient of det J cancels, leaving −2, and p₀, p₊, p₋ map to the same point with zero residual for t = k/32, k = 16…64. This re-checks the stated identity and witness family, not the surrounding claims. Illustration: the mouths are true images of small patches, but the horn bodies are interpolation and do not show a three-sheeted cover. The plate's 19 July date is the discovery date; the AFP entry is dated 20 July.

## Plate 06 — The Imaginary Searchlight (2026-10-26 · OpenAI · openai/math F079)

Attach: `docs/plates/06-kakeya.jpg`

**Post (261 chars):**

```
Frequencies travelling near the steering axis survive; others are damped by G(ν)=exp(−ℓN(1−ω·ν)), N=48, into a Gaussian cone. A half-wave propagator in 3D, focused at T=1.5. Juno-106 BBD chorus in G major 9. Preprint.
https://aimath.lookmom.art/#kakeya
```

**Paper:** [openai/math F079 · Local smoothing for the Euclidean wave equation](https://github.com/openai/math/tree/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026)

**Sketch note:** Computed: the directional filter G(ν) and its half-maximum cone angle, applied to a finite set of directions with exact formulas. No local-smoothing or Kakeya bound is proven or tested numerically here. Illustration: the three silk cones are level sets of G, not the paper's higher-dimensional fiber ellipsoid. Status: formalisation posted, preprint awaiting independent peer review.

## Plate 07 — Average Five-Torsion (2026-12-02 · Google DeepMind · Gemini 4 / Aletheia 2)

Attach: `docs/plates/07-cohenlenstra.jpg`

**Post (275 chars):**

```
5-torsion in class groups of all 1,246 negative fundamental discriminants |Δ| ≤ 4096, counted by exact ideal composition (g⁵ principal). The running mean heads toward the Cohen–Lenstra value 2. Make Noise DPO + Mimeophon in C major.
https://aimath.lookmom.art/#cohenlenstra
```

**Paper:** [Paper (PDF)](https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf) · [google-deepmind/superhuman](https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra)

**Sketch note:** Computed exactly: every reduced form of each discriminant is composed in the quadratic order and g⁵ is tested against the principal class; the printed mean is a finite exact average over a prefix of fields, not the theorem's limit. Illustration: the bowed rod and five-petal rosettes are a picture of the counts. Status: Lean release, awaiting peer review.

## Plate 08 — No Invariant Plane (2026-12-02 · Anthropic · Research Claude)

Attach: `docs/plates/08-isp.jpg`

**Post (271 chars):**

```
An exact rational 10×10 nilpotent block S = x + εR with S² = εy, S¹⁰ = 0, S⁹ ≠ 0, and a plane that leaks under S. A finite block cannot settle the invariant subspace problem; the result lives in ℓ². Tape-warped ambient in C♯ aeolian.
https://aimath.lookmom.art/#isp
```

**Paper:** [anthropics/formal-math · paper (PDF)](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf)

**Sketch note:** Computed exactly: one small rational instance of the published block lemma (d=2, D=5, τ=1/2) in BigInt rationals; S² = εy, S¹⁰ = 0, S⁹ ≠ 0, and h S is proportional to h only at r = 0. Every finite nilpotent example has invariant subspaces, so this proves nothing about Hilbert space itself. Status: Anthropic-internal checks, not refereed.

## Plate 09 — Exotic Four-Spheres (2026-12-04 / 07 · OpenAI & Anthropic · openai/math · Claude / Alpöge)

Attach: `docs/plates/09-exotic4.jpg`

**Post (278 chars):**

```
Two routes to an exotic smooth 4-sphere. Left: oriented torus wafers whose multiplicities cancel, +j −j = 0. Right: gluing matrix [[0,−1],[1,3]], det 1, new meridian (−1,3). A bookkeeping picture, not an embedding. Chowning FM bell in D Lydian.
https://aimath.lookmom.art/#exotic4
```

**Paper:** [OpenAI · Khovanov homology, 4 Dec 2026](https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf) · [Outline, 7 Dec 2026](https://github.com/manolesc/ExoticFourSphere/blob/main/outline.pdf)

**Sketch note:** Computed exactly: the signed multiplicity count +j − j = 0, det A = 1, the integer inverse, A(0,1) = (−1, 3), holonomy exponent −1, and dim SU(2)⁴ = 12 vs 8. No Khovanov or monopole invariant is computed here, and the cancellation is bookkeeping, not a proof. Illustration: two separate torus shots; an exotic S⁴ cannot be drawn in 3D.

## Plate 10 — Two Kinds of Zero (2026-12-12 · OpenAI · openai/math F384)

Attach: `docs/plates/10-riemann.jpg`

**Post (274 chars):**

```
ζ for ℚ(√−3) factors exactly as ζ(s)·L(s,χ₋₃), so the product vanishes when either factor does: Riemann zeros at 14.135, 21.022; L zeros at 8.040, 11.249, 15.705… Off σ=½ the pinches open. Bowed formant choir in A minor.
https://aimath.lookmom.art/#riemann
```

**Paper:** [openai/math F384 · Extended Riemann hypothesis for Dedekind zeta functions](https://github.com/openai/math/tree/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026)

**Sketch note:** Exact: the factorisation. Numerical: ζ(s) and the Hurwitz values are evaluated by a truncated N = 14 Euler–Maclaurin sum. A finite sweep proves neither the extended Riemann hypothesis nor the paper's argument. Illustration: spindle radius b·asinh|F| and angle arg F are display encodings. Status: Lean checked preprint; formal checking is not peer review.

## Plate 11 — The Three Marks (2026-12-12 · OpenAI · openai/math F383)

Attach: `docs/plates/11-abc.jpg`

**Post (232 chars):**

```
1 + (3^(2^j) − 1) = 3^(2^j): at j=3, 1 + 6560 = 6561, radical 1230, c/rad ≈ 5.3341 ≥ 16/3. Three linked rings mark 0, −1, ∞ of XY(X+Y). Moog 24 dB resonant ladder in E minor 9. Preprint.
https://aimath.lookmom.art/#abc
```

**Paper:** [openai/math F383 · The abc conjecture](https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026)

**Sketch note:** Computed exactly (j = 1…5): a + b = c, gcd(a, b) = 1, the prime factorisation of b, and the family bound c/rad(abc) ≥ 2^(j+1)/3. Illustration: the Hopf link of the marked points is a geometric picture, not a computation about them, and only μ = 0 and μ = 1 of the multiplicity blend are exact endpoints. Status: unrefereed preprint. All four formal challenges passed the [15 December audit](https://math.mit.edu/~drew/abc/).

## Plate 12 — Five Paths, One Period (2026-12-12 · OpenAI · openai/math F382)

Attach: `docs/plates/12-schanuel.jpg`

**Post (253 chars):**

```
Five lifts: 1, iπ, π, log π, e·log π become e, −1, e^π, π, π^e. One full turn adds 2πi and lands on the same exponential. Prophet-5 brass & Dimension-D in B major 9. This is periodicity, not algebraic independence.
https://aimath.lookmom.art/#schanuel
```

**Paper:** [openai/math F382 · Schanuel's conjecture](https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026)

**Sketch note:** Exact: the five arguments, their endpoints, the period 2πi and the integral identity ∫ du/u = z + 2πik. The windings are chosen representatives and the radial log(1+|γ|) is a graphical device. The plate does not compute transcendence degree or algebraic independence. Status: unrefereed preprint. All nine formal challenges passed their individual checks; one separate replay ran out of memory in the [14 December audit](https://math.mit.edu/~drew/schanuel/).

## Plate 13 — Same Rank, Different Cost (2026-12-12 · OpenAI · openai/math F382)

Attach: `docs/plates/13-tensors.jpg`

**Post (278 chars):**

```
Two tensors, same rank d across every cut: diagonal Y with w(Y) = (3/2)log₂d, and little Coppersmith–Winograd U with P(U) ≤ log₂(d−1)+(3/2)log₂3. The mint gap is a certified lower bound, not the exact gap. Hybrid East/West modular in A Dorian.
https://aimath.lookmom.art/#tensors
```

**Paper:** [openai/math F382 · Arithmetic tensor geometry](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026)

**Sketch note:** Exact: the triangle, supports, cut ranks and w(Y). B_U is an upper bound on P(U), so the displayed gap is a lower bound. Illustration: the 3D extrusion (crown to C_Y, pink sails to −B_U) is a visual encoding on a common scale. Finite ranks like plates 01 and 03 are not the asymptotic cost studied here. Status: preprint, partial Lean.

## Closing post

Attach: `docs/plates.jpg`

```
Thirteen plates, one study. Open it: https://aimath.lookmom.art/
Source, MIT licensed, zero third-party runtime libraries: https://github.com/lookmom-wemadeit/aimath
Independent; not affiliated with or endorsed by any lab. Nothing drawn here proves a theorem.
```
