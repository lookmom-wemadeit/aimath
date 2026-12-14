---
id: "riemann"
plate: 10
title: "Two Kinds of Zero"
paper_title: "The extended Riemann hypothesis for Dedekind zeta functions"
paper_url: "https://github.com/openai/math/tree/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026"
paper_title_2: null
paper_url_2: null
date: "2026-12-12"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "openai/math F384"
ai_role: "The repository attributes its results to an unnamed internal OpenAI model; the paper states that arithmetic tensor geometry was developed with AI. The independent checks cover specified Lean statements, not peer review of the manuscript."
releases:
  - {"date":"2026-12-11","event":"Preprint edition"}
  - {"date":"2026-12-12","event":"OpenAI Math release, family 384; independent audit updated"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint (repository openai/math, Family 384); edition dated 2026-12-11, released 2026-12-12; unrefereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4: 2 Comparator challenges / 5 theorems (ExtendedRiemannHypothesis.lean, HeckeArtin.lean). An outside audit page by Andrew Sutherland (MIT, checks run with Claude Code, updated 2026-12-12 21:00 UTC) reports that both challenges pass its sandboxed build, axiom check, leanchecker, lean4lean, con-leche, con-ron, nanoda, leanchecker-paranoid and lake comparator. The auditor states that whether the Lean statements say what the paper claims is a separate question. Not independently rerun here."
status: "Claimed proof of the extended Riemann hypothesis for all Dedekind zeta functions; the Lean statements are reported to pass an outside kernel and Comparator audit; unrefereed preprint"
domain: "Analytic number theory; zeta and L-functions; arithmetic tensor geometry"
plate_url: "https://aimath.lookmom.art/#riemann"
dossier_url: "https://aimath.lookmom.art/papers/riemann.md"
mcp_resource: "aimath://paper/riemann"
source_url: "https://raw.githubusercontent.com/openai/math/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf#page=1"
source_locator: "Theorem 1.1 and Corollary 1.2 on p. 1; Section 1.1 (earlier work) and 1.2 (sketch) pp. 1-3; Proposition 3.4 in Section 3; main-text figures 2.1, 2.2, 2.3, 7.1, 13.1, 15.1, 16.1, 17.1, 19.1 (pp. 10, 13, 16, 56, 87, 96, 99, 108, 124) and tables 1.1, 2.1, 2.2, 20.1 (pp. 2, 17, 18, 134) in the PDF; all figures are schematic diagrams in the paper itself. Paper-level inspection covered the front matter, outline, caption list and cited passages, not every proof."
---

# The extended Riemann hypothesis for Dedekind zeta functions (Plate 10, "Two Kinds of Zero")

One-line result: for every number field $K$, every zero of the Dedekind zeta function $\zeta_K(s)$ in the open strip $0 < \operatorname{Re}s < 1$ lies on $\operatorname{Re}s = \tfrac12$ according to the OpenAI preprint; the classical Riemann hypothesis is the case $K = \mathbb{Q}$. The result is an unrefereed claim.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 10 of 13 |
| Plate title | Two Kinds of Zero |
| Lab / system | OpenAI / openai/math, Family 384 |
| Author | OpenAI (the repository attributes the work to an unnamed internal model) |
| Dates | Edition 2026-12-11 (the paper has an empty date field; the edition date comes from the directory name and README); release history entry 2026-12-12 |
| Paper (PDF, 144 pp. of text plus references) | https://github.com/openai/math/blob/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf |
| Preprint directory | https://github.com/openai/math/tree/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026 |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf |
| Full text · TeX | https://raw.githubusercontent.com/openai/math/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex |
| Release notes | https://raw.githubusercontent.com/openai/math/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/README.md |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/384.md |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md |
| Independent audit | Andrew Sutherland (MIT), https://math.mit.edu/~drew/erh/ , updated 2026-12-12 21:00 UTC |
| Source guide | https://raw.githubusercontent.com/openai/math/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf#page=10 · Main-text figures: 2.1 (p. 10, one linear map acts at each dot), 2.2 (p. 13, the two bounds for e(T) in the proof of RH), 2.3 (p. 16, slope 1/2 forces equal horizontal components), 7.1 (p. 56), 13.1 (p. 87, digit positions, schematically), 15.1 (p. 96, one cut in the fan), 16.1 (p. 99, the case T = 3 with controls), 17.1 (p. 108, the slope test at degree 3), 19.1 (p. 124, an ideal angular clock). Tables: 1.1 (p. 2, a model for the tensor inequality using a single integer), 2.1 (p. 17, multiplicity and nonvanishing compared with Bombieri's argument), 2.2 (p. 18, recurring notation), 20.1 (p. 134, the integral circuit). Page numbers come from the PDF text; captions were matched against main.tex. The paper's figures are the authors' own schematic diagrams; this dossier does not reproduce them. |
| Related earlier OpenAI preprint | The Quasi-Riemann Hypothesis (2026-09-30): zero-free region $\operatorname{Re}s > 7/8$ for Dirichlet and finite-order Hecke $L$-functions over $\mathbb{Q}(\sqrt{-3})$ |
| Peer review | None. Unrefereed preprint. |

Repository-wide provenance and disclaimers (openai/math README): the manuscripts are described as raw research data rather than polished academic papers, and the repository defers to the mathematical community completely on credit, precedence and concurrent work. The results are attributed to an unnamed internal OpenAI model (reported average: about three hours of ChatGPT Pro thinking compute per result, across roughly 4,000 posed problems). The README reports about 42% of top-line results as formalized. No manuscript in the repository has been through journal peer review.

Concurrent work, as stated in the paper's Section 1.1: Alpöge announced a proof of the generalized Riemann hypothesis using Claude (November 2026, https://alpo.ge/remark.pdf); other parties announced AI-assisted proofs of ERH for totally real and CM fields (Axiom Math, report on Hexagon 2611.01389v1; B. Liu, arXiv:2612.00545v2, 3 Dec 2026); Alpöge later (7 Dec 2026) announced Claude proofs of ERH, which the paper says "have yet to appear", with the precise assertions in a statements-only Lean file. OpenAI states that its work was independent of those proofs, is very different in nature from the first announcement, and makes no priority claims.

## Abstract & Main Result

For a number field $K$ with ring of integers $\mathcal{O}_K$,
$$\zeta_K(s) = \sum_{\mathfrak a\ne0}(N\mathfrak a)^{-s} = \prod_{\mathfrak p}\big(1 - (N\mathfrak p)^{-s}\big)^{-1}\qquad(\operatorname{Re}s > 1),$$
which continues meromorphically to $\mathbb{C}$ with a single simple pole at $s = 1$ (Hecke, 1917). The manuscript claims the extended Riemann hypothesis for all such functions. By Proposition 3.4 and Corollary 1.2 this also places the zeros of finite-order Hecke $L$-functions and the zeros and poles of Artin $L$-functions off the line on the critical line (the latter with a stated caveat). The method, as the paper describes it, is an arithmetic analogue of Stepanov's method and Bombieri's argument for the Weil bound over finite fields, in which a single Vandermonde determinant is replaced by tensors with placements and arithmetic tensor geometry (companion OpenAI manuscripts).

Key facts:

- Claim type: full ERH for all number fields, not a zero-free-region or density result.
- Lean challenge totals reported by the outside audit: 1,081 and 1,080 modules (199,784 and 199,518 lines) for the two challenge solutions.
- Audit verdict: 2 of 2 challenges pass all listed checkers; this certifies the Lean statements, not their fidelity to the paper.
- Status: unrefereed.

## Formal Mathematical Statements

**Theorem 1.1 (Extended Riemann hypothesis).** For every number field $K$, every zero of $\zeta_K(s)$ in the strip $0 < \operatorname{Re}s < 1$ lies on the line $\operatorname{Re}s = \tfrac12$. (The case $K = \mathbb{Q}$ is the classical Riemann hypothesis.)

**Corollary 1.2.** In the strip $0 < \operatorname{Re}s < 1$, all zeros of finite-order Hecke $L$-functions and all zeros and poles of Artin $L$-functions over any number field lie on $\operatorname{Re}s = \tfrac12$. The paper states that for a fixed Galois extension the hypothesis for $\zeta_K$ suffices to locate zeros and poles of its Artin $L$-functions (Proposition 3.4), and that the argument does not exclude poles on the critical line.

**Proposition 3.4 (Orders over a fixed top field).** Let $K/k$ be finite Galois with group $G$, $\rho$ a point of the open critical strip, $n_\psi = \operatorname{ord}_\rho L(s,\psi,K/k)$, $\Theta = \sum_{\psi\in\operatorname{Irr}(G)}n_\psi\psi$ and $m_K(\rho) = \operatorname{ord}_\rho\zeta_K$. For every cyclic subgroup $U \le G$, $\Theta|_U = \sum_{\chi\in\widehat U}\big(\operatorname{ord}_\rho L(s,\chi,K/K^U)\big)\chi$ is a character of degree $m_K(\rho)$. Hence
$$\sum_{\psi\in\operatorname{Irr}(G)}n_\psi^2 \le m_K(\rho)^2,$$
so every zero or pole of an Artin $L$-function of $K/k$ in the strip is a zero of $\zeta_K$.

**Corollary A.1 (Primes in short intervals).** Let $L/F$ be finite Galois with group $G$, $C \subset G$ a conjugacy class with density $\delta_C = |C|/|G|$, $n_L = [L:\mathbb{Q}]$, $D_L = |\operatorname{disc}L|$, $H_L = \log(2D_L)$, $\mathcal{P}_C$ the degree-one primes with norm coprime to $D_L$ and Frobenius in $C$. For $x \ge 2$, $0 < \eta \le 1$ and $w \in C_c^\infty((0,1))$,
$$\frac1{\delta_C}\sum_{\mathfrak p\in\mathcal{P}_C}w\!\Big(\frac{N\mathfrak p - x}{\eta x}\Big)\log N\mathfrak p = \eta x\int_0^1w(v)\,dv + O_w\!\Big(\sqrt x\,\big(H_L + n_L\log(1/\eta)\big)\Big).$$

**Exact identity used by the studio illustration.** For $K = \mathbb{Q}(\sqrt{-3})$: $\zeta_K(s) = \zeta(s)\,L(s,\chi_{-3})$ with $\chi_{-3}$ the primitive Dirichlet character modulo 3, and $L(s,\chi_{-3}) = 3^{-s}[\zeta(s,\tfrac13) - \zeta(s,\tfrac23)]$ (Hurwitz zeta). A product vanishes when either factor vanishes.

## Proof & Construction Architecture

Paper outline: Section 1 Introduction (Theorem 1.1, Corollary 1.2, 1.1 Earlier work, 1.2 Sketch of the ideas); Section 2 Outline of the proof. Part I, from zeros to a finite comparison: 3 A persistent excess of primes (Proposition 3.4), 4 Tensor functionals and the product formula, 5 Two bounds for the excess per output. Part II, copies, powers and geometric tensor functionals: 6 Reading a finite value, 7 Pressure and masks for symmetric algebras, 8 Radial probes for finite tensors. Part III, multiplicity and the product formula: 9 Frobenius and the pressure of a product, 10 From spectral cuts to finite certificates, 11 The activation inequality for powers, 12 From prime excess to exact copies. Part IV, construction from independent digits: 13 Multiplicity and the contribution of one digit, 14 Combining the digits. Part V, reflection and the construction of a digit: 15 Splitting an integer signal by direction, 16 Reflection by a controlled permutation, 17 A filtered power of one signal, 18 A lower bound for the increment from the filtered power. Part VI, the high digits: 19 Ordered factorization by angular displacement, 20 An integral circuit for the high digits (20.8 Proof of the main theorem). Appendix A: primes in short intervals. References begin on p. 144.

The argument, in the paper's own sketch (Sections 1.2 and 2):

1. **Stepanov-Bombieri model.** On a curve over $\mathbb{F}_Q$, a nonzero function vanishing to order at least $r$ at each of the $N$ rational points other than $P_\infty$, with pole degree at most $D$, gives $rN \le D$. For genus $g$ and $Q = r^2$ with $r > (g+1)^2$ Bombieri's construction yields $r(N+1) \le rQ + (2g+1)Q$ (the paper's equation 1.3).
2. **Integer analogue.** For a nonzero integer $n$ with $p^r \mid n$ for every prime $p \le M$ and $\log|n| \le D$, one has $r\sum_{p\le M}\log p \le \log|n| \le D$ (equation 1.4; Table 1.1). A single Vandermonde determinant gives such an $n$ but only a bound worse than trivial; the proof replaces it by a tensor.
3. **Excess from an off-line zero.** The paper assumes a zero off $\operatorname{Re}s=\tfrac12$, passes to a Galois extension and uses Deuring's reduction to cyclic extensions (via Lagarias-Odlyzko) together with Artin $L$-functions to obtain a persistent excess of primes in short logarithmic intervals (Section 3).
4. **Multiplicity and tensor comparison.** Frobenius digits at an auxiliary prime give multiplicity, and the adelic comparison theorem for tensors and the arithmetic tensor geometry papers supply the upper and lower bounds on a geometric tensor functional, leading to a contradiction (Sections 4 to 20). This dossier did not check these sections line by line.

## Formalization & Verification Status

**OpenAI Lean scope (lean/docs/384.md): 2 Comparator challenges, 5 theorems.**

1. ExtendedRiemannHypothesis.lean (solution: 1,081 modules, 199,784 lines): Mathlib's RiemannHypothesis for the Riemann zeta function; the generalized Riemann hypothesis for primitive Dirichlet characters; and the extended Riemann hypothesis for Dedekind zeta functions, quantified over analytic continuations of $\zeta_K$ (a predicate is used because Mathlib's dedekindZeta takes a junk value outside $\operatorname{Re}s>1$).
2. HeckeArtin.lean (solution: 1,080 modules, 199,518 lines): existence of continuations of finite-order Hecke $L$-functions and of Artin $L$-functions of finite-dimensional complex Galois representations, with an arbitrary finite set of Euler factors omitted, whose zeros and poles lie on the critical line where the paper claims (the poles-on-the-line case is excluded from the conclusion).

**Outside audit by Andrew Sutherland (MIT, checks run with Claude Code), updated 2026-12-12 21:00 UTC.** Commit 0a7d702ba75d, Lean v4.34.1, Mathlib d13f23b7 (reported byte-identical to a pristine copy).

- Reported: both challenges pass every check. Sandboxed build (0 errors, 0 panics); axiom check for 5 of 5 theorems shows only propext, Classical.choice, Quot.sound; leanchecker; lean4lean; con-leche; con-ron; nanoda (OpenAI's configuration disables nanoda; the auditor ran it anyway); leanchecker-paranoid; lake comparator (Lean v4.36.0: "Your solution is okay!").
- Auditor's stated limit: the checks validate the statements in OpenAI's challenge files; whether they say what the papers claim is a separate question not settled by the checks.
- This dossier did not rerun these checks.

## In-Browser Witness & Illustration

The only mathematics exhibited is the exact factorisation $\zeta_{\mathbb{Q}(\sqrt{-3})}(s) = \zeta(s)\,L(s,\chi_{-3})$ and numerically refined critical-line zeros of its two factors. This is a studio example and is not drawn from the paper.

Witness (computed in the page):

- $\zeta(s)$ and the Hurwitz values $\zeta(s,\tfrac13)$, $\zeta(s,\tfrac23)$ are evaluated by a truncated Euler-Maclaurin sum with $N = 14$: $\zeta(s,a) = \sum_{n<14}(n+a)^{-s} + \tfrac12(14+a)^{-s} + \frac{(14+a)^{1-s}}{s-1} + \sum_{k\le4}\frac{B_{2k}}{(2k)!}s(s+1)\cdots(s+2k-2)(14+a)^{-s-2k+1}$, and $L(s,\chi_{-3}) = 3^{-s}[\zeta(s,\tfrac13) - \zeta(s,\tfrac23)]$.
- Marked zeros on $\sigma = \tfrac12$: two $\zeta$ zeros on the ruler (heights 14.135, 21.022) and five $L$ zeros (8.040, 11.249, 15.705, 18.262, 20.456), each refined at load by minimising $|F(\tfrac12+it)|^2$. On the line the product spindle pinches shut at every marked zero; at a refined zero only the other factor stays open.
- The film samples $\sigma = \tfrac12 \to 0.78 \to \tfrac12 \to 0.28 \to \tfrac12$ directly, on both sides of the critical line. Dragging $\sigma$ off $\tfrac12$ opens the pinches, because the displayed zeros are zeros on the critical line only.

Illustration (display encodings, not mathematics and not the paper's figures):

- Axial position $=$ height $\tau$, radius $= b\operatorname{asinh}|F|$, angle $=$ continuously unwrapped $\arg F$. Three sheets: the wide iridescent product $\zeta_K$, the narrow sky ghost $\zeta(s)$, the narrow pink $L(s,\chi_{-3})$. Window half-width $W$ varies between 2.2 (close-ups) and 5.4 (chain of pinches).
- Sound design: $\zeta$ at 110 Hz left, $L$ at 165 Hz right (pan $\mp0.44$), product at 55 Hz; with $H(F) = F/(1+|F|)$, the 55 and 165 Hz weights are $0.72H(\zeta_K)$ and $0.64H(L)$. The fifth between 110 and 165 Hz is a listening cue for modulus 3, not a consequence of $3^{-s}$. Bells strike at zeros: 880 Hz for $\zeta$, 1320 Hz for $L$.
- Stated limits: the factorisation is exact but the numerical values are truncated approximations; a finite sweep is neither a proof of the extended Riemann hypothesis nor the paper's tensor multiplicity argument. It gives no evidence on the truth of ERH beyond that exact factorisation.

## Caveats & Scope Boundaries

- Unrefereed raw research data; openai/math defers on credit and precedence. Formal checking verifies Lean statements; independent peer-review consensus is a separate matter.
- The Lean statements cover the Riemann zeta function, primitive Dirichlet characters, Dedekind zeta functions (through a continuation predicate) and existence of Hecke and Artin $L$-functions with zeros and poles confined to the critical line or the omitted Euler factors, as scoped in lean/docs/384.md. The general tensor bounds, adelic comparison and other results the proof depends on are not covered by these Comparator statements.
- Corollary 1.2 does not rule out poles of Artin $L$-functions exactly on $\operatorname{Re}s = \tfrac12$.
- Concurrent announcements (Alpöge, Axiom Math, Liu) are listed above; the paper claims no priority and says the proofs of the later Alpöge announcements had not appeared.
- The proof depends on companion OpenAI manuscripts (Arithmetic tensor geometry; Adelic comparison for tensors and Hodge filtrations), whose general tensor bounds are explicitly not covered by Comparator statements (see the tensors dossier).
- The paper's figures were checked by caption only against the extracted PDF text and the TeX source; images were not inspected pixel by pixel.

## BibTeX

```bibtex
@misc{OAI:The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026,
  author       = {{OpenAI}},
  title        = {{The extended Riemann hypothesis for Dedekind zeta functions}},
  howpublished = {OpenAI Math Release preprint, \url{https://github.com/openai/math/blob/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf}},
  month        = dec,
  year         = {2026},
  note         = {Unrefereed preprint; repository https://github.com/openai/math}
}
```
