---
id: "kakeya"
plate: 6
title: "The Imaginary Searchlight"
paper_title: "Local smoothing for the Euclidean wave equation"
paper_url: "https://github.com/openai/math/tree/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026"
paper_title_2: null
paper_url_2: null
date: "2026-10-26"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "openai/math F079"
ai_role: "OpenAI attributes the result to an unnamed internal model. The repository separately supplies six Lean targets."
releases:
  - {"date":"2026-10-25","event":"Manuscript date"}
  - {"date":"2026-10-26","event":"OpenAI Math release, family 079"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint (repository openai/math, Family 079); manuscript dated 2026-10-25, released 2026-10-26; unrefereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Six Lean 4 Comparator targets in lean/ComparatorChallenges/LocalSmoothing.lean (euclidean_local_smoothing, bochner_riesz, spherical_restriction, kakeya_maximal, kakeya, stein_square); no independent third-party replay located"
status: "Claimed proof of sharp Euclidean local smoothing in all dimensions n >= 2 and the Kakeya set conjecture; Lean statements posted by the author; unrefereed preprint"
domain: "Harmonic analysis; wave equation; Kakeya and Bochner-Riesz problems"
plate_url: "https://aimath.lookmom.art/#kakeya"
dossier_url: "https://aimath.lookmom.art/papers/kakeya.md"
mcp_resource: "aimath://paper/kakeya"
---

# Local smoothing for the Euclidean wave equation (Plate 6, "The Imaginary Searchlight")

One-line result: for the half-wave propagator on $\mathbb{R}^n$ ($n \ge 2$) the sharp $\varepsilon$-loss local smoothing estimate $\|U(T)f\|_{L^p(\mathbb{R}^n\times[1,2])} \lesssim \|J^{s_+(p)+\varepsilon}f\|_{L^p}$ holds for every $2 \le p < \infty$, and consequently every Kakeya set in $\mathbb{R}^n$ has Hausdorff dimension $n$.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 6 of 13 |
| Plate title | The Imaginary Searchlight |
| Plate subtitle | Imaginary light-ray translation filters directions into a Gaussian cone |
| Plate date | 2026-10-26 (release to `openai/math`); manuscript dated 2026-10-25 |
| Lab / system | OpenAI / `openai/math F079` (Family 079) |
| Author | `OpenAI` (unnamed internal model; no individual human authors listed) |
| Preprint directory | `preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/` (contains `README.md`, `paper.pdf`, `build/paper.tex`, `build/sections/*.tex`, `build/bibliography.bib`, `build/figures/`) |
| Preprint URL | https://github.com/openai/math/tree/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026 |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf |
| TeX entry point | https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/build/paper.tex |
| Release notes | https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/README.md |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/079.md |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md |
| Companion preprint (same family) | *Critical local smoothing for the three-dimensional wave equation* (2026-09-24) |
| Lean statements | `lean/ComparatorChallenges/LocalSmoothing.lean` (143 lines, 6 targets); prose summary in `lean/docs/079.md` |
| Release record | `history.md`, 2026-10-26 |
| Independent Lean replay | None published; no independent kernel/Comparator audit page comparable to the MIT pages for Families 382-384 has been located. |
| Peer review | None. Unrefereed preprint. |

Repository-wide provenance and disclaimers: The `openai/math` repository states that its manuscripts are best understood as raw research data rather than polished academic papers, and that it defers to the mathematical community completely on matters of credit, precedence and concurrent work. The results were produced by an unnamed internal OpenAI model (reported average: about three hours of ChatGPT Pro thinking compute per result, across roughly 4,000 posed problems). Not every manuscript has a Lean formalization, and `history.md` records withdrawn and revised manuscripts. No manuscript in the repository has been through journal peer review.

## Abstract & Main Result

Local smoothing asks how much regularity of $f$ in $L^p$ is needed so that the free wave $U(T)f = e^{-iT|D|}f$, with $|D| = \sqrt{-\Delta}$, is controlled in $L^p$ of *spacetime* on a bounded time interval $I = [1,2]$, as opposed to the fixed-time sharp-Sobolev (Peral/Miyachi) loss. Sogge's local smoothing conjecture asserts that the loss $s_+(p) = \max\{0, \frac{n-1}{2} - \frac np\}$ suffices up to $\varepsilon$ for $p \ge p_c = \frac{2n}{n-1}$. The manuscript proves this in every dimension $n \ge 2$ by a new route that avoids the decoupling/Kakeya-geometry machinery: it constructs a *conserved current* attached to a superposition of waves, filters directions with an *imaginary translation* in null-adapted coordinates, and closes the argument with a determinant (Monge-Ampere-type) energy on periodic fibers.

Conventions (paper, Section 1): $U(T) = e^{-iT|D|}$, $I = [1,2]$, Bessel potential $J = (1-\Delta)^{1/2}$, $p_c = \frac{2n}{n-1}$, Fourier transform $\widehat f(\xi) = \int_{\mathbb{R}^n} e^{-iX\cdot\xi}f(X)\,dX$.

Main consequences recorded in the paper:

- Sharp local smoothing in $\mathbb{R}^n$, all $n \ge 2$ (Theorem 1.1).
- A critical annular estimate with a $[\log(2+N)]^{2/p_c}$ loss at $p = p_c$ (Theorem 1.2).
- A logarithmic Sobolev refinement at the exact threshold $s_+(p)$ (Corollary 7.1).
- Spherical Fourier extension $L^{p_c}$ bounds with logarithmic loss, a Kakeya maximal inequality, and the Kakeya set conjecture (Hausdorff dimension $n$) in all dimensions (Corollary 9.1); global extension estimates for the sphere and truncated cone (Corollary 9.3).
- Bochner-Riesz means (Theorem 10.1), Stein's square function (Theorem 11.1), and paraboloid extension plus Schrödinger local smoothing (Corollary 12.1).

## Formal Mathematical Statements

**Sobolev threshold.** $s_+(p) = \max\left\{0,\ \frac{n-1}{2} - \frac{n}{p}\right\}$.

**Theorem 1.1 (Euclidean local smoothing, eq. (1.1)).** For $n \ge 2$, $2 \le p < \infty$ and $\varepsilon > 0$ (with $\varepsilon = 0$ permitted at $p = 2$),
$$\|U(T)f\|_{L^p(\mathbb{R}^n\times I)} \le C_{n,p,\varepsilon}\,\|J^{s_+(p)+\varepsilon}f\|_{L^p(\mathbb{R}^n)}.$$

**Theorem 1.2 (Critical annular estimate, eq. (1.2)).** For $n \ge 2$, $p = p_c = \frac{2n}{n-1}$, $\varphi \in C_c^\infty(\mathbb{R}^n\setminus\{0\})$ and $P_N = \varphi(D/N)$ with $N \ge 2$,
$$\|U(T)P_Nf\|_{L^p(\mathbb{R}^n\times I)} \le C_{n,\varphi}\,[\log(2+N)]^{2/p}\,\|f\|_{L^p(\mathbb{R}^n)}.$$
The optimal logarithmic power for unrestricted annular data lies between $1/p_c$ and $2/p_c$. Proposition 8.1 (radial focusing) gives the $1/p_c$ lower bound; Appendix B (Theorem B.1) attains $1/p_c$ under angular regularity.

**Corollary 7.1 (Logarithmic Sobolev estimate).** At the exact threshold, $\|U(T)f\|_{L^p(I\times\mathbb{R}^n)} \lesssim \|J^{s_+(p)}\ell_1(J)^B\ell_2(J)^Cf\|_{L^p}$, where $\ell_1,\ell_2$ are logarithmic weights, whenever $B > B_*(p)$ (or $B = B_*(p)$ and $C > \frac12 - \frac1p$), with $B_*(p_c) = \frac12 + \frac1{p_c}$.

**Corollary 9.1 (Spherical extension and Kakeya).** For $n \ge 2$, $R \ge 2$, $0 < \delta \le 1$,
$$\|Eg\|_{L^{p_c}(B(z,R))} \le C_n[\log(2+R)]^{2/p_c}\|g\|_{L^{p_c}(S^{n-1})},\qquad \|K_\delta f\|_{L^n(S^{n-1})} \le C_n[\log(2/\delta)]^{4/p_c}\|f\|_{L^n(\mathbb{R}^n)},$$
and every Kakeya set in $\mathbb{R}^n$ has Hausdorff dimension $n$.

**Corollary 9.3 (Global Fourier extension).** For $1 < a \le \infty$, $b < \infty$, $b > p_c$ and $b > \frac{n+1}{n-1}a'$, strong $L^a \to L^b$ extension bounds hold for the sphere $S^{n-1}$ and for the truncated cone $\Sigma \subset \mathbb{R}^{n+1}$.

**Theorem 10.1 (Bochner-Riesz).** Uniform $L^p$ bounds for $1 \le p \le \infty$ and $\alpha > \max\{0,\ n|\tfrac1p - \tfrac12| - \tfrac12\}$; the maximal bound $\|B_*^\alpha f\|_p \le C\|f\|_p$ and almost-everywhere convergence for $2 \le p < \infty$, $\alpha > s_+(p)$.

**Theorem 11.1 (Stein's square function).** $\|\mathcal{G}_\alpha f\|_p \le C_{n,p,\alpha}\|f\|_p$ for $n \ge 2$, $2 \le p < \infty$, $\alpha > \max\{\tfrac12,\ n(\tfrac12 - \tfrac1p)\}$.

**Corollary 12.1 (Paraboloid and Schrödinger).** Full interior $L^a(B_d) \to L^b(\mathbb{R}^{d+1})$ extension for the paraboloid when $b > p_c = \frac{2(d+1)}{d}$ and $b > \frac{d+2}{d}a'$; critical $L^{p_c}$ Schrödinger local smoothing with loss $[\log(2+N)]^{2/p_c}$; exact Sobolev order $s = d(1 - 2/p) - 2/r$ for $p > p_c$, $p \le r \le \infty$.

**Imaginary-translation directional filter (Sections 1.4 and 2.1).** Translating $(T,X)$ by $-i\ell(1,\omega)$, $|\omega| = 1$, $\ell > 0$, multiplies a plane-wave mode of frequency $\xi$ (direction $\nu = \xi/|\xi|$) by
$$\exp\big(\ell(\xi\cdot\omega - |\xi|)\big) = \exp\big(-\ell|\xi|(1 - \omega\cdot\nu)\big) = \exp\Big(-\tfrac{\ell|\xi|}{2}|\omega - \nu|^2\Big),$$
a Gaussian of angular width $\sim (N\ell)^{-1/2}$ for $|\xi| \asymp N$, $N\ell \gg 1$.

## Proof & Construction Architecture

Paper structure (`build/paper.tex`): Section 1 Introduction (1.1 Consequences, 1.2 Development of the local smoothing problem, 1.3 An estimate on one frequency annulus, 1.4 A conserved current and two circles); 2 Conserved current for a superposition of waves; 3 The determinant and integration by parts; 4 The determinant energy and its boundary flux; 5 Estimating the energy on a fixed fiber; 6 Propagation across a thin cylinder; 7 Passage to Euclidean space and Sobolev estimates; 8 Two obstructions to endpoint smoothing; 9 Spherical extension and Kakeya tubes; 10 Bochner-Riesz means; 11 Stein's square function; 12 The paraboloid and Schrödinger evolution; Appendices A-E (A: Dirichlet problem on a periodic fiber, Theorem A.1; B: sharp logarithm with angular regularity, Theorem B.1; C: disjoint packets and the weak spacetime norm; D: linear Dirichlet problem for the planar wave; E: curved characteristic sheets of symmetric systems, Theorem E.1).

Mechanism, in order (as summarised from the source):

1. **Conserved current (Sections 1.4, 2).** Pass to null coordinates $t = (T+b)/\sqrt2$, $s_0 = (b-T)/\sqrt2$ with $X = (x,b) \in \mathbb{R}^{n-1}\times\mathbb{R}$. A first-order symmetric hyperbolic system $\mathscr{P} = \sum_\mu C^\mu\partial_{\mathsf X^\mu}$ is built from two real states $w_1,w_2 \in \mathbb{R}^n$. Lemma 2.1 produces a displacement $q^\mu = \tfrac12\sum_{\ell=1}^2 w_\ell^{\mathsf t}C^\mu w_\ell$ and a positive semidefinite, column-divergence-free tensor $B = \operatorname{Re}\sum_{\ell=1}^2\mathcal{Z}_\ell\otimes\overline{\mathcal{Z}_\ell}$.
2. **Directional filter.** The imaginary translation above restricts frequency directions to a Gaussian cone around $\omega$, so that the current is essentially supported on two "circles" (the two auxiliary time coordinates $\tau \in \mathbb{R}^2$ sweep out circular means).
3. **Determinant energy (Sections 3-5).** On each periodic fiber solve a quaternionic Monge-Ampere-type Dirichlet problem for an $n\times n$ quaternionic Hermitian Hessian $H_{\mathrm{fib}}$:
$$\det H_{\mathrm{fib}}(\lambda|\Phi|^2 + u) = \lambda\mu,\qquad u|_{\partial} = 0,$$
where $\mu > 0$ is a regularized time density and the scalar $\Phi$ is constant along the current (Appendix A, Theorem A.1, for solvability). An Aubin-Mabuchi-type energy $\mathcal{F}(T,\tau)$ then satisfies (Proposition 5.1)
$$\Delta_{T,\tau}\mathcal{F} \le C s^{-2}e^{-cs/h}\mathcal{F},\qquad 2a \le s = |\tau| \le 3,\ h = N^{-1},\ a = Kh.$$
4. **Propagation across a thin cylinder (Section 6).** Comparing circular means $H(T,s)$ at $|\tau| = 2a \to 1 \to 4a$ loses one factor of $\log(2/h)$ per annulus passage, i.e. two in total, giving $\int_1^2\|U(T)f\|_{p_c}^{p_c}\,dT \lesssim [\log(2/h)]^2\|f\|_{p_c}^{p_c}$, which is Theorem 1.2 after taking $p_c$-th roots.
5. **Transfer (Section 7).** The annular estimate is passed to Euclidean space and converted to Sobolev form, giving Theorem 1.1 and Corollary 7.1.
6. **Sharpness (Section 8).** Two obstructions to endpoint smoothing are given, including the radial-focusing lower bound $1/p_c$ of Proposition 8.1.
7. **Applications (Sections 9-12).** The wave estimate is applied to spherical extension and Kakeya tubes, Bochner-Riesz means, Stein's square function, and the paraboloid/Schrödinger evolution.

## Formalization & Verification Status

- **Lean statements.** `lean/ComparatorChallenges/LocalSmoothing.lean` (143 lines) defines six standalone Comparator targets under `OAI.Analysis.Fourier.LocalSmoothing.Comparator`: `euclidean_local_smoothing`, `bochner_riesz`, `spherical_restriction`, `kakeya_maximal`, `kakeya` (states `dimH F = n` with no measurability assumption), and `stein_square` (about `literalSteinSquareFunction`).
- **Additional Lean content.** `lean/docs/079.md` also records a proved 3D tube-volume lower bound $c/(1+\log(1/\delta))^{66}$ for at least $\delta^{-2}$ $\delta$-separated unit $\delta$-tubes.
- **Independent audit.** No Sutherland-style (MIT) audit page for Family 079 has been published, and no independent kernel replay has been confirmed publicly. The MIT pages cover only Families 382, 383, 384.
- **Caveat that applies to all Lean checks in this repository.** Passing Lean/Comparator establishes that the posted solution proves the challenge statement; whether the challenge statement says what the paper claims is a separate question.
- **Peer review.** None. Plate status line: formalization posted, preprint awaiting independent peer review.

## In-Browser Witness & Illustration

The plate's `getNotesHTML()` states the exact boundary. It is a **finite illustration of directional filtering and wave focusing**; *no local-smoothing or Kakeya bound is numerically proven here*.

What the page *computes/uses exactly*:

- Dimension $n = 3$, $p_c = 2n/(n-1) = 3$, time window $T \in [1,2]$ with focus at $T = 1.5$ ($\Delta T = T - 1.5$), carrier frequency $N = 48$.
- The directional weight $G(\nu) = \exp(-\ell N(1 - \omega\cdot\nu))$ from the paper's imaginary-translation filter, with half-maximum angle $\alpha_{1/2} = \arccos(1 - \ln 2/(\ell N))$. The user steers $\omega$ on the sphere and the aperture $\ell$ via two handles.
- Mist tracers (6,912) sample the forward cap through $q = 4$ with weight $G$; each follows the unit group velocity $\nu$ of $|D|$: $X = (\Delta T + b)\nu$. 96 faint rays are Fibonacci-sphere directions weighted by $G$.
- Sound: harmonics $n = 1..10$ of 110 Hz with paired frequencies $\rho = 48 \pm n$, amplitudes $A_n = 0.064\sum_{\rho\in\{48-n,48+n\}}e^{-\ell\rho(1-\omega\cdot\nu_n)}e^{-i\rho(T-1.5)}$; at $T = 1.5$ every imaginary part vanishes and the tonal crests align.

What the page *only illustrates*:

- The three silk double-cones are directional level sets $G = e^{-q}$ ($q = 0.5, 1.5, 3$); they are **not** the paper's higher-dimensional $(W,Q)$ fiber ellipsoid.
- Tracer highlights show propagation, not measured intensity; the moving shell is a relief map of the same plane waves as the sound (signed radius $\Delta T[1 + 0.6x^2(3-2x)H]$, $x = \min(1,|\Delta T|/0.14)$), contracting to a point at $T = 1.5$ and emerging inverted.
- The sound is a design for the aperture, not an acoustic model of the tracers.
- The determinant energy, conserved current, Monge-Ampere problem, logarithmic loss and Kakeya conclusion are **not** simulated.

## Caveats & Scope Boundaries

- Unrefereed raw research data; the repository defers on credit and precedence.
- Resolving the sharp local smoothing and Kakeya set conjectures in all dimensions would be a landmark claim. Treat it as claimed-and-formally-stated, not community-accepted, until independent review. Replay beyond OpenAI's own Lean challenge file was not found.
- The six Lean targets are smoothing, Bochner-Riesz, spherical restriction, Kakeya maximal, Kakeya dimension and Stein square function. None of the listed targets names the Schrödinger/paraboloid corollary (12.1), the logarithmic Sobolev refinement (7.1) or the sharpness propositions.
- The plate numbering note: the plate notes cite `sections/introduction.tex` Section 1.3; in the compiled source the imaginary-translation idea is labelled Section 1.4 (`sec:idea`), with 1.3 being the single-annulus estimate.
- The logarithm exponent in Theorem 1.2 ($2/p_c$) is not claimed optimal; the true optimum lies in $[1/p_c, 2/p_c]$.
- Nothing on this page, including the plate, is a proof; it is a visual and auditory illustration of one ingredient.

## BibTeX

```bibtex
@misc{OAI:Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026,
  author       = {{OpenAI}},
  title        = {{Local smoothing for the Euclidean wave equation}},
  howpublished = {OpenAI Math Release preprint, \url{https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf}},
  month        = oct,
  year         = {2026},
  note         = {Unrefereed preprint; repository https://github.com/openai/math}
}
```
