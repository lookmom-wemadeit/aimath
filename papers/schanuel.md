---
id: "schanuel"
plate: 12
title: "Five Paths, One Period"
paper_title: "Schanuel’s conjecture"
paper_url: "https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026"
paper_title_2: null
paper_url_2: null
date: "2026-12-12"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "openai/math F382"
ai_role: "OpenAI attributes the result to an unnamed internal model. The independent Lean audit covers specific statements and excludes the decidability consequence."
releases:
  - {"date":"2026-12-09","event":"Manuscript date"}
  - {"date":"2026-12-11","event":"Preprint edition"}
  - {"date":"2026-12-12","event":"OpenAI Math release, family 382; independent audit updated"}
  - {"date":"2026-12-14","event":"Andrew Sutherland reports that all nine challenges passed their individual checks. One separate replay of the full dependency tree ran out of memory."}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint (repository openai/math, Family 382); manuscript dated 2026-12-09, edition 2026-12-11, released 2026-12-12; unrefereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "On 14 December 2026, Andrew Sutherland (MIT) reported that all nine Lean challenges passed every per-challenge check. For the full dependency tree, lean4lean passed; leanchecker ran out of memory without rejecting a declaration. The challenges exclude decidability of the real exponential field."
status: "Unrefereed preprint claiming a proof of Schanuel’s conjecture over C. All nine formal challenges passed their individual checks. One separate full replay ended without a verdict."
domain: "Transcendental number theory; exponential field; arithmetic monodromy and periods"
plate_url: "https://aimath.lookmom.art/#schanuel"
dossier_url: "https://aimath.lookmom.art/papers/schanuel.md"
mcp_resource: "aimath://paper/schanuel"
---

# Schanuel's conjecture (Plate 12, "Five Paths, One Period")

One-line result: for every $z \in \mathbb{C}^m$, $\operatorname{trdeg}_\mathbb{Q}\mathbb{Q}(z, e^z) \ge \operatorname{rk}_\mathbb{Q}z$; consequently $e, \pi, \log\pi, e^\pi, \pi^e$ are algebraically independent over $\mathbb{Q}$ and the real exponential field $(\mathbb{R},<,+,\cdot,\exp)$ has a decidable first-order theory.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 12 of 13 |
| Plate title | Five Paths, One Period |
| Plate subtitle | Five lifts to $e, -1, e^\pi, \pi$ and $\pi^e$. One turn adds $2\pi i$ |
| Plate date | 2026-12-12 (release to `openai/math`); `main.tex` `\date` 2026-12-09; directory/README edition 2026-12-11 |
| Lab / system | OpenAI / `openai/math F382` (Family 382, *Arithmetic tensor geometry, periods and transcendence*, 8 manuscripts) |
| Author | `OpenAI` (unnamed internal model) |
| Preprint directory | `preprints/Schanuels-conjecture-December-11-2026/` (`README.md`, `paper.pdf`, `build/main.tex`, 1,877 lines) |
| Preprint URL | https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026 |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf |
| TeX entry point | https://raw.githubusercontent.com/openai/math/main/preprints/Schanuels-conjecture-December-11-2026/build/main.tex |
| Release notes | https://raw.githubusercontent.com/openai/math/main/preprints/Schanuels-conjecture-December-11-2026/README.md |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/382.md |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md |
| Dependencies | Family 382: *Monodromy and algebraic relations among periods*, *Adelic comparison for tensors and Hodge filtrations*, *Arithmetic tensor geometry* |
| Lean documentation | `lean/docs/382.md` |
| Independent audit | Andrew Sutherland (MIT), https://math.mit.edu/~drew/schanuel/ , updated 2026-12-14 01:05 UTC |
| Peer review | None. Unrefereed preprint. |

Repository-wide provenance and disclaimers: The `openai/math` repository states that its manuscripts are best understood as raw research data rather than polished academic papers, and that it defers to the mathematical community completely on matters of credit, precedence and concurrent work. The results were produced by an unnamed internal OpenAI model (reported average: about three hours of ChatGPT Pro thinking compute per result, across roughly 4,000 posed problems). Not every manuscript has a Lean formalization, and `history.md` records withdrawn and revised manuscripts. No manuscript in the repository has been through journal peer review.

## Abstract & Main Result

Schanuel's conjecture is a central open problem in transcendental number theory: it implies the algebraic independence of $e$ and $\pi$, the four exponentials conjecture, the algebraic independence of $e$ and $\pi$, and the decidability of the real exponential field (via Macintyre-Wilkie). The manuscript proves it in full complex form via a differential-independence theorem on the exponential graph. The proof studies the 2-adic Galois action on relative homology of paths from $1$ to $e^{z_j}$ and compares two bounds on the mean order of vanishing of polynomials along the intersection of an arithmetic monodromy group germ with a local image, the input being the period-monodromy theorem of the companion manuscript (`Est`, *Monodromy and algebraic relations among periods*).

Key facts for agents:

- Claim type: Schanuel's conjecture for all $m$ and all $z\in\mathbb{C}^m$ (full complex form), with $p$-adic variants in companion Family 382 papers.
- Audit: all nine challenges passed their individual checks. Of the two full replays, `lean4lean` passed and `leanchecker` ran out of memory.
- Not covered by Comparator: decidability of $(\mathbb{R},<,+,\cdot,\exp)$.
- Status: unrefereed; the plate shows only the exact period identity for five lifted paths.

## Formal Mathematical Statements

**Theorem 1.1 (Schanuel's conjecture; `sc`).** For every $z = (z_1,\dots,z_m) \in \mathbb{C}^m$,
$$\operatorname{trdeg}_\mathbb{Q}\mathbb{Q}(z_1,\dots,z_m,e^{z_1},\dots,e^{z_m}) \ge \operatorname{rk}_\mathbb{Q}z,$$
where $\operatorname{rk}_\mathbb{Q}z$ is the dimension of the $\mathbb{Q}$-span of $z_1,\dots,z_m$.

**Corollary 1.2 (Five constants; `five`).** The numbers $e, \pi, \log\pi, e^\pi, \pi^e$ are algebraically independent over $\mathbb{Q}$ ($\log\pi$ real, $\pi^e = \exp(e\log\pi)$). Witness: the five $\mathbb{Q}$-linearly independent arguments $z = (1,\ i\pi,\ \pi,\ \log\pi,\ e\log\pi)$ have exponentials $(e,\ -1,\ e^\pi,\ \pi,\ \pi^e)$; the field $\mathbb{Q}(z,e^z)$ is generated over $\mathbb{Q}(i)$ by $e,\pi,\log\pi,e^\pi,\pi^e$ (note $i\pi/\pi = i$ and $-1$ is rational), so Theorem 1.1 gives $\operatorname{trdeg}\ge5$ and these five generators must be independent. Each argument is a path integral $z_j = \int_1^{e^{z_j}}du/u$ along $u(\tau) = \exp(\tau z_j)$, $0\le\tau\le1$, with loop period $\theta = 2\pi i$: adding $k_j$ turns shifts the integral by $2\pi ik_j$ and fixes the endpoint. The paper also deduces that $\pi, \log2, 2^\pi$ are algebraically independent, and so are $e, e^e$.

**Corollary 1.3 (Logarithms and four exponentials; `four`).**
- Rationally independent logarithms of nonzero algebraic numbers are algebraically independent; in particular $\pi$ and the real logarithms of all primes are algebraically independent.
- *Four exponentials:* if $x_1,x_2$ and $y_1,y_2$ are each $\mathbb{Q}$-linearly independent pairs in $\mathbb{C}$, some $e^{x_iy_j}$ is transcendental.
- *Strong four exponentials:* if each pair is $\overline{\mathbb{Q}}$-linearly independent, some $x_iy_j$ lies outside the $\overline{\mathbb{Q}}$-span of $1$ and all logarithms of algebraic numbers.

**Corollary 1.4 (Real exponential field; `real`).** The first-order theory of $(\mathbb{R},<,+,\cdot,\exp)$ is decidable; it is axiomatised by the ordered-field axioms, definable completeness, $\exp' = \exp$ and $\exp(0) = 1$. This resolves Tarski's exponential field problem by supplying real Schanuel to the Macintyre-Wilkie and Berarducci-Gallinaro theorems.

**Theorem 1.5 (Differential independence; `diff`).** Define the Kähler differential discrepancy $w(z) = dz - \frac{d(e^z)}{e^z} \in \Omega^1_{\mathbb{C}/\mathbb{Q}}$. For any finite tuple $z \in \mathbb{C}^m$ the complex span of $w(z_1),\dots,w(z_m)$ has dimension $\operatorname{rk}_\mathbb{Q}z$. Equivalently, for every additive map $f:\mathbb{C}\to\mathbb{C}$ there is a field derivation $\delta$ of $\mathbb{C}$ with $\delta z - \delta(e^z)/e^z = f(z)$ for all $z$.

*Deduction of Theorem 1.1:* with $K = \mathbb{Q}(z,e^z)$, $\operatorname{trdeg}_\mathbb{Q}K = \dim_\mathbb{C}\operatorname{span}_\mathbb{C}(dK) \ge \dim_\mathbb{C}\operatorname{span}_\mathbb{C}\{w(z_j)\} = \operatorname{rk}_\mathbb{Q}z$.

*Geometric meaning of equality:* on the $\overline{\mathbb{Q}}$-locus $V$ of $(z,e^z)$ in $\mathbb{C}^m\times(\mathbb{C}^\times)^m$, its intersection with the exponential graph is smooth of dimension $\dim V - \operatorname{rk}_\mathbb{Q}z$; equality in Schanuel holds iff $(z,e^z)$ is isolated.

## Proof & Construction Architecture

Sections: 1 Introduction (1.1 Differential independence on the exponential graph, Theorem 1.5; 1.2 Outline); 2 The residue argument and the affine group (`sec:residue`); 3 The arithmetic action on loops and paths (`sec:kummer`); 4 The image of a branch in the arithmetic monodromy group (`sec:sheets`); 5 Jets on the intersection of the subgroup and the image germ (`sec:jets`); 6 An arithmetic upper bound for the mean order of vanishing (`sec:size`); 7 Proof of the subgroup inclusion at the original point (`sec:finish`).

1. Adjoin $\theta = 2\pi i$. Study the 2-adic Galois action on relative homology of paths from $1$ to $e^{z_j}$, which scales the loop and adds multiples of it to basis paths (Section 3).
2. *Algebraic endpoints:* the fixed-line test (`Est`, Corollary 7.2) rules out any polynomial relation over $\overline{\mathbb{Q}}$.
3. *Transcendental endpoints (Sections 2, 4-7):* pass to local affine coordinates $(a,b) = (t/\theta,\ (z-\log y)/\theta)$ on the locus $W$; approximate by analytic branches with algebraic points and Galois conjugates on specified sheets (Section 4).
4. Compare two bounds on the mean truncated order of vanishing (truncation $Ld$) of polynomials of degree $\le d$ on the intersection of the arithmetic monodromy group germ with the local image. If the group germ were not contained in the image, Section 5 forces mean order $\ge Ld - O_L(1)$, contradicting the arithmetic upper bound $\le Cd$ ($C$ independent of $d, L$) from Section 6.
5. Taking residues along a zero/pole divisor on a projective model (Section 2) yields a forbidden integral vector, which proves Theorem 1.5.

## Formalization & Verification Status

**OpenAI Lean scope (`lean/docs/382.md`).** Complex Schanuel (`Schanuel.lean`); Kähler differential rank and derivation realisation (`SchanuelDiscrepancies.lean`); algebraic independence of $e,\pi$ (`AlgebraicIndependenceEPi.lean`); $e^\beta,\pi$ and $e+\pi, e\pi$ (`AlgebraicIndependenceExpPi.lean`); transcendence of $e^e$ (`TranscendentalExpExp.lean`); $2^e$ and $(e^e)^m(2^e)^n$ (`ExponentialPowers.lean`); ordinary and strong four exponentials (`FourExponentials.lean`, `ComplexFourExponentials.lean`); complex logarithms and $\pi$ with prime logarithms (`ComplexLogarithms.lean`). The family's Lean documentation lists 24 links in total, including $p$-adic Schanuel, Leopoldt, Gross-Kuz'min, odd zeta values and the Hoffman basis from companion papers.

**Explicit scope omissions (`lean/docs/382.md`).** The Comparator statements do not state decidability of the real exponential field (Corollary 1.4), Gross's leading-term formula, or the local dimension formula for the $p$-adic exponential graph.

**Independent audit by Andrew Sutherland (MIT), updated 2026-12-14 01:05 UTC.** Commit `0a7d702ba75d`, Lean v4.34.1, Mathlib `d13f23b7`; 5,993 modules, 1,410,020 lines across the 9 audited Schanuel/exponential/logarithm challenges.

- **9 of 9 challenges pass:** sandboxed build (4,891 s, 0 errors, 0 panics); `#print axioms` (14 of 14 theorems use only `propext`, `Classical.choice`, `Quot.sound`); `con-leche`; `con-ron`; `nanoda`; `leanchecker --from-export`; `leanchecker-paranoid`; `lake comparator` (v4.36.0, "Your solution is okay!" on all 9); whole-closure `lean4lean --fresh` (passed in 1 h 5 min).
- The separate `leanchecker --fresh` replay of the entire dependency tree ran out of memory and stopped after 24 hours and 35 minutes. It did not reject a declaration or reach a verdict.
- Auditor's stated limit: the statements checked are those in OpenAI's challenge files; whether they say what the papers claim is a separate question.

## In-Browser Witness & Illustration

From the plate's `getNotesHTML()` (source: Corollary 1.2 and the path integrals of lines 167-252).

**Exact (stated by the page):**

- The five arguments $1, i\pi, \pi, \log\pi, e\log\pi$ and their exponentials $e, -1, e^\pi, \pi, \pi^e$.
- Paths $\gamma_j(\tau) = \exp(\tau w_j + B)$ with $w_j = z_j + 2\pi ik_j$ so that $\int_{\gamma_j}du/u = z_j + 2\pi ik_j$; every winding $k_j$ ends at the same point $\exp(z_j)$. The radial breath $B = 1.08\sin(\pi\tau)\sin[2\pi(1.5\tau - 4f + (j-1)/5)]$ vanishes at both ends, the exponential never crosses zero, and the added integral of $dB$ is zero. At $s = 1$ the endpoint shadow is identical for every $k \in [-2,2]$; only the lift differs, by whole multiples of $2\pi i$.
- The period $2\pi i$ and the integral identity.

**Chosen / illustrative:**

- The windings $k_j$ are chosen representatives; the radial compression $R = 0.34\log(1+|\gamma|)$ and the height $(0.42 + 0.16\sin6\pi f)\arg\gamma/2\pi$ are graphical devices; the folded ribbon only adds visible width.
- Sound: path $j$ uses harmonics $2j-1$ and $2j$; a third voice has pitch $220x/2^{\lfloor\log_2x\rfloor}$ Hz for $x = e, \pi, e^\pi, \log\pi, \pi^e$. Pitch order of the ascending ring: $\log\pi, e, \pi^e, e^\pi, \pi$. The page notes that whole turns change none of the weights at $s = 1$, so this illustrates periodicity, *not* algebraic independence.
- The plate does **not** compute transcendence degree, algebraic independence, the 2-adic Galois action or Kähler differentials (Theorem 1.5).

## Caveats & Scope Boundaries

- Unrefereed raw research data; formal checking is not journal peer review, and the repository defers on credit and precedence.
- Lean covers complex Schanuel and listed consequences; it does **not** cover Corollary 1.4 (decidability of the real exponential field). That corollary also relies on the external Macintyre-Wilkie and Berarducci-Gallinaro results, which are not part of the Comparator challenge.
- The proof depends on the Family 382 monodromy and adelic-comparison manuscripts, whose general tensor, Hodge-filtration and monodromy theorems are outside the Comparator statements (see `tensors`).
- The manuscript's internal date (2026-12-09) differs from the directory edition (2026-12-11) and release (2026-12-12).
- The five exponentials in Corollary 1.2 are $e, -1, e^\pi, \pi, \pi^e$; the number $-1$ is algebraic, so the algebraic independence claim concerns $e, \pi, \log\pi, e^\pi, \pi^e$ (not five endpoint values).
- The incomplete `leanchecker` replay is neither a pass nor a rejection.

## BibTeX

```bibtex
@misc{OAI:Schanuels-conjecture-December-11-2026,
  author       = {{OpenAI}},
  title        = {{Schanuel’s conjecture}},
  howpublished = {OpenAI Math Release preprint, \url{https://github.com/openai/math/blob/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf}},
  month        = dec,
  year         = {2026},
  note         = {Unrefereed preprint; repository https://github.com/openai/math}
}
```
