# What AI Math Looks Like

[Open in the browser](https://aimath.lookmom.art/) · Thirteen interactive volumetric WebGL2 plates with live drafting commentary and harmonic synthesis.

An independent Lookmom visual and acoustic folio tracing published AI mathematics breakthroughs from **2022 to 2026** across **Google DeepMind**, **Anthropic**, and **OpenAI**.

## The Thirteen Plates (2022–2026)

1. **Forty-Seven Products** (`#alphatensor`) · 2022-10-05 · Google DeepMind — Exact $\mathbb{F}_2$ rank-47 decomposition of $\langle 4,4,4\rangle$ matrix multiplication, beating Strassen's 1969 bound of 49 ([Nature](https://www.nature.com/articles/s41586-022-05172-4))
2. **No Three on a Line** (`#funsearch`) · 2023-12-14 · Google DeepMind — Exact 512-point cap set in $\mathbb{F}_3^8$ verified across all $130{,}816$ unordered pairs ([Nature](https://www.nature.com/articles/s41586-023-06924-6))
3. **593 Kissing Spheres** (`#alphaevolve`) · 2025-05-14 · Google DeepMind — Exact 593-sphere kissing configuration in $\mathbb{R}^{11}$ and rank-48 complex $\langle 4,4,4\rangle$ tensor decomposition ([arXiv:2506.13131](https://arxiv.org/abs/2506.13131))
4. **Claude's Cycles** (`#cycles`) · 2026-02-28 · Anthropic — Knuth's exact 3-line decomposition of $(\mathbb{Z}/m\mathbb{Z})^3$ into three edge-disjoint directed Hamiltonian cycles for odd $m \ge 3$ ([Knuth note](https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf))
5. **Three Sheets, One Point** (`#jacobian`) · 2026-07-19 · Anthropic — Exact degree-(7, 6, 4) counterexample $F:\mathbb{C}^3\to\mathbb{C}^3$ with symbolic $\det J(F)\equiv -2$ and 3-to-1 fiber $F(p_0)=F(p_+)=F(p_-)$ ([Alpöge announcement](https://x.com/__alpoge__/status/2079028340955197566) · [Isabelle AFP](https://www.isa-afp.org/entries/Jacobian_Counterexample.html))
6. **The Imaginary Searchlight** (`#kakeya`) · 2026-10-26 · OpenAI — Half-wave propagator $U(T) = e^{-iT|D|}$ and imaginary light-ray filter $G(\nu) = e^{-\ell N(1-\omega\cdot\nu)}$ ([openai/math F079](https://github.com/openai/math/tree/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026))
7. **Average Five-Torsion** (`#cohenlenstra`) · 2026-12-02 · Google DeepMind — Exact 5-torsion class-group counts $|\mathrm{Cl}(\Delta)[5]|$ across 1,246 negative fundamental discriminants ($|\Delta| \le 4096$) approaching the Cohen–Lenstra mean $2$ ([google-deepmind/superhuman](https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf))
8. **No Invariant Plane** (`#isp`) · 2026-12-02 · Anthropic — Exact rational $10\times 10$ finite nilpotent block perturbation $S = x + \varepsilon R$ with $S^2 = \varepsilon y$, $S^{10}=0$, $S^9\neq 0$, leaking an invariant plane ([anthropics/formal-math](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf))
9. **Exotic Four-Spheres** (`#exotic4`) · 2026-12-04 / 07 · OpenAI & Anthropic — Dual study of skein-lasagna oriented torus wafers (04 Dec) and the $(-1, 3)$ logarithmic-transform gluing matrix $A = \bigl[\begin{smallmatrix}0&-1\\1&3\end{smallmatrix}\bigr]$ (07 Dec) ([openai/math F381](https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf) · [Manolescu outline](https://github.com/manolesc/ExoticFourSphere/blob/main/outline.pdf))
10. **Two Kinds of Zero** (`#riemann`) · 2026-12-12 · OpenAI — Dedekind zeta factorization $\zeta_{\mathbb{Q}(\sqrt{-3})}(s) = \zeta(s)\,L(s,\chi_{-3})$ ([openai/math F384](https://github.com/openai/math/tree/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026))
11. **The Three Marks** (`#abc`) · 2026-12-12 · OpenAI — Hopf link of $XY(X+Y)$ marked points and the extremal family $1 + (3^{2^j}-1) = 3^{2^j}$ ([openai/math F383](https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026))
12. **Five Paths, One Period** (`#schanuel`) · 2026-12-12 · OpenAI — Five exponential lifts $(1, i\pi, \pi, \log\pi, e\log\pi) \mapsto (e, -1, e^\pi, \pi, \pi^e)$ with period $2\pi i$ ([openai/math F382](https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026))
13. **Same Rank, Different Cost** (`#tensors`) · 2026-12-12 · OpenAI — Shared diagonal $Y$ vs little Coppersmith–Winograd $U$ on the unit triangle ([openai/math F382](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026))

## Controls

- **Play (`Space` or center triangle):** Starts the 165-second 13-plate chronological suite with harmonic sound and legato transitions.
- **Chronological Index (`2022 — 2026`):** Click, scroll, or use `←` / `→` / `↑` / `↓` to jump to any plate; stays on the chosen plate for 3 full cycles before rejoining the suite.
- **Stage drag:** Orbit in 3D or drag plate handles directly.
- **Ruler:** Drag or focus and use `←` / `→` to step parameters; `S` toggles sound; `R` or double-click resets.

## Notes & Independence

Each plate computes exact finite witnesses in the browser beside clearly labelled peer-reviewed breakthroughs, unrefereed preprints, conjectures, or visual/acoustic interpretations. Nothing rendered here proves any theorem, and this independent study is not affiliated with or endorsed by Google DeepMind, Anthropic, or OpenAI.

## Build locally

```bash
python3 tools/build_site.py --site-url https://aimath.lookmom.art --out dist --write-root-index
```

## License

MIT License — see [`LICENSE`](LICENSE). Third-party witness attributions are listed in `dist/THIRD-PARTY-NOTICES.txt`.
