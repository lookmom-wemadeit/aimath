<samp>

# What AI Math Looks Like

Sixty-five interactive WebGL2 plates, in chronological order from February 2021 to December 2026, give a face to mathematics found, checked or advanced with AI. Each plate is a drawing of one result in light or dark art, beside a live 2D drafting commentary, and is scored live with Web Audio. Where a plate shows a finite check, the page computes it in your browser and labels what is only illustration. A plate is not a proof of the theorem around it.

[Play in the browser](https://aimath.lookmom.art/)  ·  [Read a summary directly, e.g. plate 63](https://aimath.lookmom.art/#schanuel/read)  ·  [Agent index (`llms.txt`)](https://aimath.lookmom.art/llms.txt)  ·  [Research JSON](https://aimath.lookmom.art/api/papers.json)  ·  [MCP endpoint](https://aimath.lookmom.art/mcp)  ·  [Original 13-plate edition](#original-13-plate-edition)

## The 65-plate edition

- **Light and dark.** Every plate has a dark and a light theme; the choice follows your system setting until you switch it, and is remembered.
- **Index and search.** The index lists all 65 plates by era and lab, and can be searched by title, paper, author, topic or plate number.
- **Reading jump.** Each plate has a link such as `#schanuel`, which opens the drawing, and `#schanuel/read`, which opens its research summary. Under the playback controls, one **Read summary** button (or <kbd>N</kbd>) moves between the drawing and the summary, which also links the original sources.
- **Sound.** Audio is generated live with Web Audio and starts after your first gesture, so a browser that blocks autoplay needs one press of Play. Sound can be switched off at any time and pauses when the page is hidden.
- **Requirements.** The viewer needs WebGL2.

Controls: drag a plate to orbit it and scrub the timeline. <kbd>Space</kbd> plays or pauses, <kbd>←</kbd> and <kbd>→</kbd> change plates, <kbd>S</kbd> toggles sound, <kbd>F</kbd> is fullscreen, <kbd>R</kbd> resets, <kbd>I</kbd> opens the index, <kbd>N</kbd> reads the summary or returns to the plate, and <kbd>M</kbd> shows agent access. While reading, the arrow keys and <kbd>Space</kbd> scroll the page.

### Limits and provenance

- The hosted dossiers are the studio’s own summaries and bibliographic records, written for this site. They are not the authors’ texts and not verbatim manuscripts. Each links to the original publication, repository or source; cite those, not the dossiers.
- The 65 entries begin from the public list of mathematical discoveries made with artificial intelligence, which this edition follows in date order, and add four plates from the original edition. Selection and order are ours, and the list is not an endorsement or a complete record.
- Verification status (peer-reviewed, formalised, preprint) is copied from the cited sources as we read them at the time of writing. Preprints and posted formalisations are not peer review. A browser check of a finite witness does not establish a general theorem.
- Drawings are illustrations: projections, representatives and display encodings are not part of the mathematics, and each plate says so.

## For AI agents and researchers

All 65 results are documented independently of the art: the result, the AI’s role, dated releases, primary sources, and what is and is not verified. That is 65 Markdown dossiers and 65 JSON records, plus indexes.

| Need | URL |
| --- | --- |
| Agent index | [`llms.txt`](https://aimath.lookmom.art/llms.txt) |
| All papers: results, releases, sources (JSON) | [`/api/papers.json`](https://aimath.lookmom.art/api/papers.json) |
| All plates (JSON) | [`/api/plates.json`](https://aimath.lookmom.art/api/plates.json) |
| One paper (JSON, with BibTeX and sections) | `/api/papers/{id}.json`, e.g. [`schanuel`](https://aimath.lookmom.art/api/papers/schanuel.json) |
| One dossier (Markdown) | `/papers/{id}.md`, e.g. [`schanuel`](https://aimath.lookmom.art/papers/schanuel.md) |
| Full dossier corpus | [`llms-full.txt`](https://aimath.lookmom.art/llms-full.txt) |
| MCP discovery card | [`/.well-known/mcp.json`](https://aimath.lookmom.art/.well-known/mcp.json) |
| MCP endpoint (resources `aimath://index`, `aimath://plates`, `aimath://papers`, `aimath://paper/{id}`) | [`/mcp`](https://aimath.lookmom.art/mcp) |

Example: list every result with its date, AI role, releases and primary sources.

```sh
curl -s https://aimath.lookmom.art/api/papers.json \
  | jq '.papers[] | {id, date, system, result, ai_role, releases, sources}'
```

MCP tools: `list_papers` and `list_plates` (filter by `lab`, `year`, `peer_reviewed`, `formalized`), `get_plate`, `get_paper` (Markdown, or `format: "json"`), `search_papers`, `compare_plates` and `get_citations`.

## Build and view

The site is built with the standard library only. Production, and CI from a clean checkout, runs:

```sh
python3 tools/build_site.py --site-url https://aimath.lookmom.art --out dist --write-root-index
.github/audit-site.sh dist
```

`--out` must be `dist` or a `dist-*` directory (not `dist-v2*`) directly in the repository, absent, empty or holding an earlier build; nothing is deleted, files are replaced one by one, and a directory with other files is refused, so build releases in a clean tree. `--write-root-index` also writes the production `index.html` to the repository root. The same command regenerates `functions/_data.js`, the data module that the Cloudflare Pages functions (`/mcp` and the middleware) import; do not edit it by hand.

To view the page, point any static host at the output, for example `python3 -m http.server 8000 --directory dist`, and open <http://localhost:8000/>. A plain static host serves the page, dossiers, JSON and `llms.txt`; the `/mcp` endpoint needs Pages functions.

## Original 13-plate edition

The material below belongs to the original edition of thirteen plates, 2022–2026. Its numbers 01–13, stills, film and notes are not the current numbering and are not screenshots of the 65-plate edition. The plate links still open the same results, which now stand at these numbers: alphatensor 03, funsearch 04, alphaevolve 06, cycles 11, jacobian 17, kakeya 39, isp 56, cohenlenstra 57, exotic4 59, riemann 61, abc 62, schanuel 63, tensors 64.

[Download the original film with sound](docs/film.mp4?raw=true)  ·  MP4 · 1200×1200 square viewfinder · 45.5 s  ·  [Original X sharing pack](docs/x-pack.md)

### The original film

<a href="https://aimath.lookmom.art/">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/poster.jpg">
    <img src="docs/preview.webp" alt="A glass lattice of forty-seven products turns beside a drafting rail, then the film passes through all thirteen plates: a cap set, kissing spheres, three Hamiltonian cycles, a folded polynomial map and the December 2026 preprints." width="100%">
  </picture>
</a>

A silent preview across all thirteen original plates. The download above is the whole original film with sound.

### The original thirteen plates

[![Thirteen chronological plates of AI mathematics, 2022–2026](docs/plates.jpg)](https://aimath.lookmom.art/)

[01 Forty-Seven Products](https://aimath.lookmom.art/#alphatensor) · [02 No Three on a Line](https://aimath.lookmom.art/#funsearch) · [03 593 Kissing Spheres](https://aimath.lookmom.art/#alphaevolve) · [04 Claude’s Cycles](https://aimath.lookmom.art/#cycles)<br>
[05 Three Sheets, One Point](https://aimath.lookmom.art/#jacobian) · [06 The Imaginary Searchlight](https://aimath.lookmom.art/#kakeya) · [07 Average Five-Torsion](https://aimath.lookmom.art/#cohenlenstra) · [08 No Invariant Plane](https://aimath.lookmom.art/#isp)<br>
[09 Exotic Four-Spheres](https://aimath.lookmom.art/#exotic4) · [10 Two Kinds of Zero](https://aimath.lookmom.art/#riemann) · [11 The Three Marks](https://aimath.lookmom.art/#abc) · [12 Five Paths, One Period](https://aimath.lookmom.art/#schanuel)<br>
[13 Same Rank, Different Cost](https://aimath.lookmom.art/#tensors)

### Original notes and sketches

These notes use the original numbering. Each note says what the page computes exactly in your browser, what is illustration, and which synthesiser architecture and key carry the plate. A plate shows a finite witness. It is not a proof of the theorem around it.

### 01 · AlphaTensor — Rank-47 4×4 Matrix Multiplication

Oct 2022  ·  Google DeepMind  ·  AlphaTensor  ·  [Paper](https://www.nature.com/articles/s41586-022-05172-4)  ·  [Open plate](https://aimath.lookmom.art/#alphatensor)

[![Sketch of plate 01: a glass lattice of 47 rank-one products over F₂](docs/plates/01-alphatensor.jpg)](https://aimath.lookmom.art/#alphatensor)

The 47 published rank-one terms are XOR-ed into a 4096-bit tensor and compared with the 4×4 multiplication target; the residual is 0. This checks a 47-term decomposition over F₂ and does not show 47 is minimal, and the glass lattice is a picture of parity. Voice: Yamaha DX7 4-op FM tine in A major.

### 02 · FunSearch — A 512-Point Cap Set in F₃⁸

Dec 2023  ·  Google DeepMind  ·  FunSearch  ·  [Paper](https://www.nature.com/articles/s41586-023-06924-6)  ·  [Open plate](https://aimath.lookmom.art/#funsearch)

[![Sketch of plate 02: pleated glass wings holding 512 points of a cap set](docs/plates/02-funsearch.jpg)](https://aimath.lookmom.art/#funsearch)

The page rebuilds 512 distinct points from the published generator and tests all 130,816 pairs: three distinct points of F₃⁸ are collinear exactly when they sum to zero, and none do. One example does not imply the paper’s asymptotic bound, and the silk chords are a lookup picture, not Euclidean lines. Voice: Mutable Instruments Rings modal wood bar in D minor.

### 03 · AlphaEvolve — 593 Kissing Spheres in R¹¹

May 2025  ·  Google DeepMind  ·  AlphaEvolve (Gemini)  ·  [Paper](https://arxiv.org/abs/2506.13131)  ·  [Open plate](https://aimath.lookmom.art/#alphaevolve)

[![Sketch of plate 03: 593 spheres touching a central sphere, projected from eleven dimensions](docs/plates/03-alphaevolve.jpg)](https://aimath.lookmom.art/#alphaevolve)

In exact integers, every pair of the 593 points is at least 60° apart, and a rank-48 complex ⟨4,4,4⟩ decomposition contracts to the matrix-product target with zero imaginary part. Both are constructions, not optimality proofs, and the eleven dimensions are projected to three, so overlap on screen is not overlap in R¹¹. Voice: glass harmonica beating modals and shimmer in E Lydian.

### 04 · Claude’s Cycles — Three Hamiltonian Circuits

Feb 2026  ·  Anthropic  ·  Claude Opus 4.6  ·  [Paper](https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf)  ·  [Open plate](https://aimath.lookmom.art/#cycles)

[![Sketch of plate 04: three glass circuits sharing every vertex of a torus in a cube](docs/plates/04-cycles.jpg)](https://aimath.lookmom.art/#cycles)

The stated rule is walked from the origin for five odd m: each cycle visits all m³ vertices and returns, and the three use 3m³ distinct directed arcs. That is a finite check, not a proof for every odd m, and the elbows and capillaries are a routing convention for drawing a torus in a cube. Voice: three-voice Karplus–Strong capillary canon in B Dorian — each glowing tube drives its own stereo harp line across 90° turns and external torus wraps, modulates the harmonic glass filter with its speed, and can be strummed live by dragging a bead.

### 05 · Jacobian — Three Sheets, One Point

Jul 2026  ·  Anthropic  ·  Claude Fable 5  ·  [Announcement](https://x.com/__alpoge__/status/2079028340955197566)  ·  [Isabelle AFP entry](https://www.isa-afp.org/entries/Jacobian_Counterexample.html)  ·  [Open plate](https://aimath.lookmom.art/#jacobian)

[![Sketch of plate 05: three glass horns of a polynomial map meeting at one point](docs/plates/05-jacobian.jpg)](https://aimath.lookmom.art/#jacobian)

Every non-constant coefficient of det J cancels to leave −2, and three distinct points map to the same point with zero residual. The mouths are true images of small patches; the horn bodies are interpolation and do not show a three-sheeted cover. Voice: Buchla 259 wavefolder and 292 vactrol lowpass gate in F♯ minor.

### 06 · Kakeya — The Imaginary Searchlight

Oct 2026  ·  OpenAI  ·  openai/math F079  ·  [Paper](https://github.com/openai/math/tree/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026)  ·  [Open plate](https://aimath.lookmom.art/#kakeya)

[![Sketch of plate 06: silk cones of a Gaussian directional filter](docs/plates/06-kakeya.jpg)](https://aimath.lookmom.art/#kakeya)

The directional filter G(ν) and its half-maximum cone angle are computed from exact formulas over a finite set of directions. No local-smoothing or Kakeya bound is proven or tested here, and the cones are level sets of G, not the paper’s fiber ellipsoid. Voice: Roland Juno-106 DCO with dual BBD stereo chorus in G major 9. A preprint with a posted formalisation, awaiting peer review.

### 07 · Cohen–Lenstra — Average Five-Torsion

Dec 2026  ·  Google DeepMind  ·  Gemini 4 / Aletheia 2  ·  [Paper](https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf)  ·  [Open plate](https://aimath.lookmom.art/#cohenlenstra)

[![Sketch of plate 07: a bowed rod and five-petal rosettes counting five-torsion classes](docs/plates/07-cohenlenstra.jpg)](https://aimath.lookmom.art/#cohenlenstra)

Every reduced form of each discriminant is composed in the quadratic order and g⁵ is tested against the principal class. The printed mean is an exact average over a prefix of fields, not the theorem’s limit, and the rosettes are a picture of the counts. Voice: Make Noise DPO, Optomix and Mimeophon ping-pong in C major. A Lean release, awaiting peer review.

### 08 · Invariant Subspaces — No Invariant Plane

Dec 2026  ·  Anthropic  ·  Research Claude  ·  [Paper](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf)  ·  [Open plate](https://aimath.lookmom.art/#isp)

[![Sketch of plate 08: a nilpotent chain of glass blocks leaking an invariant plane](docs/plates/08-isp.jpg)](https://aimath.lookmom.art/#isp)

One small rational instance of the published block lemma is checked in exact BigInt rationals: S² = εy, S¹⁰ = 0 and S⁹ ≠ 0. Every finite nilpotent example has invariant subspaces, so this proves nothing about Hilbert space itself. Voice: reel-to-reel tape ambient synth with wow and flutter in C♯ aeolian. Not refereed.

### 09 · Exotic Four-Spheres

Dec 2026  ·  OpenAI and Anthropic  ·  openai/math · Claude  ·  [Paper](https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf)  ·  [Outline](https://github.com/manolesc/ExoticFourSphere/blob/main/outline.pdf)  ·  [Open plate](https://aimath.lookmom.art/#exotic4)

[![Sketch of plate 09: two separate torus pictures of two smooth structures on one four-sphere](docs/plates/09-exotic4.jpg)](https://aimath.lookmom.art/#exotic4)

The signed multiplicity count, det A = 1, its integer inverse, the holonomy exponent and dim SU(2)⁴ = 12 against 8 are computed exactly. No Khovanov or monopole invariant is computed, and an exotic S⁴ cannot be drawn in 3D, so the two tori are separate shots of a local picture. Voice: Chowning antipodal FM bell in D Lydian.

### 10 · Riemann — Two Kinds of Zero

Dec 2026  ·  OpenAI  ·  openai/math F384  ·  [Paper](https://github.com/openai/math/tree/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026)  ·  [Open plate](https://aimath.lookmom.art/#riemann)

[![Sketch of plate 10: a glass spindle pinching where either factor of a Dedekind zeta product vanishes](docs/plates/10-riemann.jpg)](https://aimath.lookmom.art/#riemann)

The factorisation is exact; ζ(s) and the Hurwitz values are numerical, from a truncated Euler–Maclaurin sum. A finite sweep proves neither the extended Riemann hypothesis nor the paper’s argument, and the spindle’s radius and angle are display encodings. Voice: bowed cello and alto vowel formant choir in A minor. A Lean-checked preprint, which is not peer review.

### 11 · abc Conjecture — The Three Marks

Dec 2026  ·  OpenAI  ·  openai/math F383  ·  [Paper](https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026)  ·  [Open plate](https://aimath.lookmom.art/#abc)

[![Sketch of plate 11: three marked points and the extremal family 1 + (3^(2^j) − 1) = 3^(2^j)](docs/plates/11-abc.jpg)](https://aimath.lookmom.art/#abc)

For j = 1…5 the page checks a + b = c, gcd(a, b) = 1, the prime factorisation of b and the family bound c/rad(abc) ≥ 2^(j+1)/3, all exactly. The Hopf link of the marked points is a geometric picture, not a computation about them. Voice: East Coast Moog 24 dB resonant ladder in E minor 9. A Lean-checked preprint.

### 12 · Schanuel — Five Paths, One Period

Dec 2026  ·  OpenAI  ·  openai/math F382  ·  [Paper](https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026)  ·  [Open plate](https://aimath.lookmom.art/#schanuel)

[![Sketch of plate 12: five lifts to e, −1, e^π, π and π^e, each turn adding 2πi](docs/plates/12-schanuel.jpg)](https://aimath.lookmom.art/#schanuel)

The five arguments, their endpoints, the period 2πi and the identity ∫ du/u = z + 2πik are exact. The windings are chosen representatives, the radial log(1+|γ|) is a graphical device, and no transcendence degree or algebraic independence is computed. Voice: Sequential Prophet-5 brass with Dimension-D chorus in B major 9. A Lean-checked preprint.

### 13 · Tensors — Same Rank, Different Cost

Dec 2026  ·  OpenAI  ·  openai/math F382  ·  [Paper](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026)  ·  [Open plate](https://aimath.lookmom.art/#tensors)

[![Sketch of plate 13: a shared diagonal Y and the Coppersmith–Winograd U on the unit triangle](docs/plates/13-tensors.jpg)](https://aimath.lookmom.art/#tensors)

The triangle, supports, cut ranks and w(Y) are exact. B_U bounds P(U) from above, so the displayed gap is a lower bound, and the 3D extrusion is a visual encoding on a common scale. The finite ranks of plates 01 and 03 are not the asymptotic cost studied here. Voice: hybrid East/West modular finale (DPO fold, Rings modal and Mimeophon) in A Dorian. A preprint with no Lean coverage of its general tensor bounds, per the dossier.

## Credits and licence

Made by the studio lookmom (lookmom@lookmom.art). An independent artistic and mathematical study, not affiliated with or endorsed by Google DeepMind, Anthropic, OpenAI or any author or lab named in the records. The research results, names and papers belong to their authors and publishers, and each dossier links to its source. Third-party code, witness data and upstream attributions are listed in [THIRD_PARTY.md](THIRD_PARTY.md). To cite, see [CITATION.cff](CITATION.cff).

Code, pictures and sound made by the studio are under the [MIT licence](LICENSE).

</samp>
