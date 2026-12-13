# What AI Math Looks Like

[Open in the browser](https://aimath.lookmom.art/) · Five interactive volumetric WebGL2 plates with live drafting commentary and harmonic synthesis.

An independent Lookmom visual and acoustic study of five mathematical preprints from [`openai/math`](https://github.com/openai/math) ([`history.md`](https://github.com/openai/math/blob/main/history.md), Oct–Dec 2026).

## The Five Plates

1. **Two Kinds of Zero** (`#riemann`) — Dedekind zeta factorization $\zeta_{\mathbb{Q}(\sqrt{-3})}(s) = \zeta(s)\,L(s,\chi_{-3})$ · [Family 384](https://github.com/openai/math/tree/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026)
2. **The Imaginary Searchlight** (`#kakeya`) — Half-wave propagator $U(T) = e^{-iT|D|}$ and imaginary light-ray filter $G(\nu) = e^{-\ell N(1-\omega\cdot\nu)}$ · [Family 079](https://github.com/openai/math/tree/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026)
3. **The Three Marks** (`#abc`) — Hopf link of $XY(X+Y)$ marked points and the extremal family $1 + (3^{2^j}-1) = 3^{2^j}$ · [Family 383](https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026)
4. **Five Paths, One Period** (`#schanuel`) — Five exponential lifts $(1, i\pi, \pi, \log\pi, e\log\pi) \mapsto (e, -1, e^\pi, \pi, \pi^e)$ with period $2\pi i$ · [Family 382](https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026)
5. **Same Rank, Different Cost** (`#tensors`) — Shared diagonal $Y$ vs little Coppersmith–Winograd $U$ on the unit triangle · [Family 382](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026)

## Controls

- **Play (`Space` or center triangle):** Starts the 65-second 5-plate suite with harmonic sound and legato transitions.
- **`←` / `→` (buttons or keyboard):** Step plates manually; stays on the chosen plate for 3 full cycles before rejoining the suite.
- **Stage drag:** Orbit in 3D or drag plate handles directly (`σ`, `ω`/`ℓ`, `μ`, `kⱼ`, `j`).
- **Ruler:** Drag or focus and use `←` / `→` to step parameters; `S` toggles sound; `R` or double-click resets.

## Notes & Independence

Each plate renders established mathematics beside clearly labelled conjecture, upper bounds, or visual/acoustic interpretations. Nothing rendered here proves any theorem, and this independent study is not affiliated with or endorsed by OpenAI.

## Build locally

```bash
python3 tools/build_site.py --site-url https://aimath.lookmom.art --out dist
```

## License

MIT License — see [`LICENSE`](LICENSE).
