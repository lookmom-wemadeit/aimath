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
ai_role: "The repository attributes its results to an unnamed internal OpenAI model; the paper states that arithmetic tensor geometry was developed with AI. The outside Lean audit covers specific statements and excludes the decidability consequence."
releases:
  - {"date":"2026-12-09","event":"Manuscript date"}
  - {"date":"2026-12-11","event":"Preprint edition"}
  - {"date":"2026-12-12","event":"OpenAI Math release, family 382; independent audit updated"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint (repository openai/math, Family 382); manuscript dated 2026-12-09, edition 2026-12-11, released 2026-12-12; unrefereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 Comparator challenges for complex Schanuel and consequences (Schanuel, SchanuelDiscrepancies, FourExponentials and others). An outside audit page by Andrew Sutherland (MIT, checks run with Claude Code, last updated 2026-12-12 22:01 UTC) lists 9 challenges that each pass every check run so far; its whole-closure leanchecker --fresh replay was still running at that update. Decidability of the real exponential field is not among the Comparator statements. Not independently rerun here."
status: "Claimed proof of Schanuel’s conjecture over C; the Lean statements for the main consequences are reported to pass an outside audit (9 challenges, one whole-closure check still running at last update); unrefereed preprint"
domain: "Transcendental number theory; exponential field; arithmetic monodromy and periods"
plate_url: "https://aimath.lookmom.art/#schanuel"
dossier_url: "https://aimath.lookmom.art/papers/schanuel.md"
mcp_resource: "aimath://paper/schanuel"
source_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf#page=1"
source_locator: "Theorem 1.1 and Corollaries 1.2 to 1.4 on pp. 1-4; Theorem 1.5 on p. 4; outline Section 1.2 pp. 5-6. The paper has one numbered figure, Figure 1 on p. 20 (a commutative square for transport between packets, Section 6). Inspected: introduction, contents, Section 2 opening, figure caption, not all proofs."
---

# Schanuel's conjecture (Plate 12, "Five Paths, One Period")

One-line result: for every $z \in \mathbb{C}^m$, $\operatorname{trdeg}_\mathbb{Q}\mathbb{Q}(z, e^z) \ge \operatorname{rk}_\mathbb{Q}z$ is claimed in an unrefereed OpenAI preprint; consequently $e, \pi, \log\pi, e^\pi, \pi^e$ are algebraically independent over $\mathbb{Q}$ and the real exponential field $(\mathbb{R},<,+,\cdot,\exp)$ has a decidable first-order theory.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 12 of 13 |
| Plate title | Five Paths, One Period |
| Lab / system | OpenAI / openai/math, Family 382 (arithmetic tensor geometry, periods and transcendence) |
| Author | OpenAI (the repository attributes the work to an unnamed internal model) |
| Dates | Manuscript date December 9, 2026 (title page); directory edition 2026-12-11; release history entry 2026-12-12 |
| Paper (PDF) | https://github.com/openai/math/blob/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf |
| Preprint directory | https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026 |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf |
| Full text · TeX | https://raw.githubusercontent.com/openai/math/main/preprints/Schanuels-conjecture-December-11-2026/build/main.tex |
| Release notes | https://raw.githubusercontent.com/openai/math/main/preprints/Schanuels-conjecture-December-11-2026/README.md |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/382.md |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md |
| Independent audit | Andrew Sutherland (MIT), https://math.mit.edu/~drew/schanuel/ , updated 2026-12-12 22:01 UTC |
| Source guide | https://raw.githubusercontent.com/openai/math/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf#page=20 · The only numbered figure is Figure 1 on p. 20 (Section 6): a commutative square of maps on the quotient modulo $2^l$ showing transport from packet zero to packet $i$, for $l \le m$, specializing a proof in the companion monodromy paper. No tables. The theorems themselves are on pp. 1-4. The figure is the authors' own diagram and is not reproduced here. The page number comes from the PDF text and the caption from main.tex. |
| Dependencies cited by the paper | Companion OpenAI manuscripts: Monodromy and algebraic relations among periods; Adelic comparison for tensors and Hodge filtrations; Arithmetic tensor geometry |
| Peer review | None. Unrefereed preprint. |

Repository-wide provenance and disclaimers (openai/math README): the manuscripts are described as raw research data rather than polished academic papers, and the repository defers to the mathematical community completely on credit, precedence and concurrent work. The results are attributed to an unnamed internal OpenAI model (reported average: about three hours of ChatGPT Pro thinking compute per result, across roughly 4,000 posed problems). The README reports about 42% of top-line results as formalized. No manuscript in the repository has been through journal peer review.

## Abstract & Main Result

Schanuel's conjecture is a central open problem in transcendental number theory. It implies the algebraic independence of $e$ and $\pi$, the four exponentials conjecture, and (via Macintyre-Wilkie and Berarducci-Gallinaro) the decidability of the real exponential field. The manuscript claims a proof of the full complex form. The proof treats each $z_j$ as an integral of $du/u$ along a path from $1$ to $e^{z_j}$, proves a differential-independence theorem on the exponential graph, and uses arithmetic estimates for periods from the companion monodromy manuscript: the 2-adic Galois action on relative homology of the paths, and a comparison of two bounds on the mean order of vanishing of polynomials along an intersection of an arithmetic group germ with a local image.

Key facts:

- Claim type: Schanuel's conjecture for all $m$ and all $z\in\mathbb{C}^m$ (full complex form), together with the four exponentials conjecture and its strong form, algebraic independence of logarithms, and decidability of the real exponential field.
- Audit: 9 challenges each pass every per-challenge check reported at the last update; the whole-closure leanchecker --fresh replay was still running.
- Not covered by Comparator: decidability of $(\mathbb{R},<,+,\cdot,\exp)$.
- Status: unrefereed.

## Formal Mathematical Statements

**Theorem 1.1 (Schanuel's conjecture).** For every $z = (z_1,\dots,z_m) \in \mathbb{C}^m$,
$$\operatorname{trdeg}_\mathbb{Q}\mathbb{Q}(z_1,\dots,z_m,e^{z_1},\dots,e^{z_m}) \ge \operatorname{rk}_\mathbb{Q}z,$$
where $\operatorname{rk}_\mathbb{Q}z$ is the dimension of the $\mathbb{Q}$-span of $z_1,\dots,z_m$.

**Corollary 1.2 (Five constants).** The numbers $e, \pi, \log\pi, e^\pi, \pi^e$ are algebraically independent over $\mathbb{Q}$ ($\log\pi$ real, $\pi^e = \exp(e\log\pi)$). The paper's proof first obtains the independence of $e, \pi$ from the arguments $1, i\pi$, then the transcendence of $\log\pi$ over $\mathbb{Q}(e,\pi)$, and finally applies Theorem 1.1 to the five rationally independent arguments $(1,\ i\pi,\ \pi,\ \log\pi,\ e\log\pi)$ with exponentials $(e,\ -1,\ e^\pi,\ \pi,\ \pi^e)$, getting transcendence degree at least five (unchanged by adjoining $i$). The paper also states that $\pi, \log2, 2^\pi$ are algebraically independent, and so are $e, e^e$.

**Corollary 1.3 (Logarithms and four exponentials).**
- Rationally independent logarithms of nonzero algebraic numbers are algebraically independent; in particular $\pi$ and the real logarithms of all primes are algebraically independent.
- Four exponentials: if each of the pairs $x_1,x_2$ and $y_1,y_2$ is linearly independent over $\mathbb{Q}$, some $e^{x_iy_j}$ is transcendental.
- Strong four exponentials: with the corresponding independence hypothesis, some $x_iy_j$ lies outside the span of $1$ and all logarithms of algebraic numbers (see the paper for the exact coefficient field).

**Corollary 1.4 (The real exponential field).** The first-order theory of $(\mathbb{R},<,+,\cdot,\exp)$ is decidable. It is axiomatized by the ordered field axioms, definable completeness, $\exp' = \exp$ and $\exp(0) = 1$. The paper's proof applies Theorem 1.1 to rationally independent real tuples to obtain real Schanuel, then cites Berarducci and Gallinaro (Theorem 14.4) for completeness of these axioms under that hypothesis; Macintyre and Wilkie reduced Tarski's problem to real Schanuel.

**Theorem 1.5 (Differential independence).** Define $w(z) = dz - \frac{d(e^z)}{e^z} \in \Omega^1_{\mathbb{C}/\mathbb{Q}}$. For any finite tuple $z$ the complex span of the $w(z_j)$ has dimension $\operatorname{rk}_\mathbb{Q}z$. Equivalently, for every additive map $f:\mathbb{C}\to\mathbb{C}$ there is a field derivation $\delta$ of $\mathbb{C}$ with $\delta z - \delta(e^z)/e^z = f(z)$ for all $z$.

Deduction of Theorem 1.1 (paper, Section 1.1): with $K = \mathbb{Q}(z,e^z)$, $\operatorname{trdeg}_\mathbb{Q}K$ is the dimension of the complex span of $dK$ in $\Omega^1_{\mathbb{C}/\mathbb{Q}}$, which contains every $w(z_j)$, so it is at least $\operatorname{rk}_\mathbb{Q}z$ by Theorem 1.5.

Equality discussion (paper, Section 1.1): at the generic point $(z,e^z)$ of its locus $V$ over $\mathbb{Q}$, the intersection of $V$ with the exponential graph is smooth of dimension $\dim V - \operatorname{rk}_\mathbb{Q}z$; equality in Schanuel's bound is equivalent to $(z,e^z)$ being isolated in this intersection.

## Proof & Construction Architecture

Sections: 1 Introduction (1.1 Differential independence on the exponential graph; 1.2 Outline of the proof); 2 The residue argument and the affine group; 3 The arithmetic action on loops and paths (3.1 Periods of the loop and the marked paths; 3.2 The Galois action on roots of the endpoints; 3.3 Translation on polynomials and the fixed line test); 4 The image of a branch in the arithmetic monodromy group (4.1 Galois conjugates on the fine and coarse sheets; 4.2 From approximate relations to equations on the branch); 5 Jets on the intersection of the subgroup and the image germ (5.1 A transverse filtration by order of vanishing); 6 An arithmetic upper bound for the mean order of vanishing (6.1, 6.2); 7 Proof of the subgroup inclusion at the original point.

1. Adjoin $\theta = 2\pi i$ and take a shortest counterexample among rationally independent tuples (Section 2).
2. Algebraic endpoints: the Galois action on paths and the fixed-line test of the companion monodromy paper (Corollary 7.2 there) rule out polynomial relations (Section 3).
3. Transcendental endpoints: pass to local affine coordinates on the locus of the original point, form the map to the affine group $\mathbb{G}_m \ltimes \mathbb{G}_a^s$, and approximate by analytic branches with algebraic points and Galois conjugates on specified sheets (Sections 2 and 4).
4. Compare two bounds on the mean truncated order of vanishing of polynomials on the intersection of the arithmetic group germ with the local image. If the group germ were not contained in the image, Section 5 forces a lower bound on the mean order that contradicts the arithmetic upper bound from Section 6 (Section 1.2).
5. Taking residues along a zero or pole divisor on a projective model yields a forbidden integral vector, which proves Theorem 1.5 (Sections 2 and 7).

## Formalization & Verification Status

**OpenAI Lean scope (lean/docs/382.md).** Complex Schanuel; Kähler differential rank and derivation realization (SchanuelDiscrepancies); algebraic independence of $e,\pi$; $e^\beta,\pi$ and $e+\pi, e\pi$; transcendence of $e^e$; $2^e$ and $(e^e)^m(2^e)^n$; ordinary and strong four exponentials (FourExponentials, ComplexFourExponentials); complex logarithms and $\pi$ with prime logarithms (ComplexLogarithms). The family's Lean documentation lists 24 Comparator links in total, including $p$-adic Schanuel, Leopoldt, Gross-Kuz'min, odd zeta values and the Hoffman basis from companion papers.

**Explicit scope omissions (lean/docs/382.md).** The Comparator statements do not cover the papers' general tensor bounds, the adelic comparison, the monodromy theorem for period relations, the Mumford-Tate conjecture, decidability of the real exponential field, Gross's leading-term formula, or the local dimension formula for the $p$-adic exponential graph.

**Outside audit by Andrew Sutherland (MIT, checks run with Claude Code), page last updated 2026-12-12 22:01 UTC.** Commit 0a7d702ba75d, Lean v4.34.1, Mathlib d13f23b7; 5,993 modules and 1,410,020 lines of Lean across the audited challenges.

- Reported: all 9 listed challenges (Schanuel, SchanuelDiscrepancies, AlgebraicIndependenceEPi, AlgebraicIndependenceExpPi, TranscendentalExpExp, ExponentialPowers, FourExponentials, ComplexFourExponentials, ComplexLogarithms) show "every check passes". Sandboxed build (4,891 s, 0 errors, 0 panics); axiom check (14 of 14 theorems depend only on propext, Classical.choice, Quot.sound); con-leche, con-ron, nanoda, leanchecker and leanchecker-paranoid replays; lake comparator; and whole-closure lean4lean --fresh (passed, 1 h 5 min).
- Still running at that update: the whole-closure replay with Lean's kernel (leanchecker --fresh); its final outcome was not posted when this dossier was prepared. The page's overall state was "running".
- Auditor's stated limit: the statements checked are those in OpenAI's challenge files; whether they say what the papers claim is a separate question.
- This dossier did not rerun these checks.

## In-Browser Witness & Illustration

This section describes a studio example and is not taken from the paper's figure (the paper's one figure is a commutative square, listed in the source guide).

**Exact (stated by the page):**

- The five arguments $1, i\pi, \pi, \log\pi, e\log\pi$ and their exponentials $e, -1, e^\pi, \pi, \pi^e$.
- Paths $\gamma_j(\tau) = \exp(\tau w_j + B)$ with $w_j = z_j + 2\pi ik_j$ so that $\int_{\gamma_j}du/u = z_j + 2\pi ik_j$; every winding $k_j$ ends at the same point $\exp(z_j)$. The radial breath $B = 1.08\sin(\pi\tau)\sin[2\pi(1.5\tau - 4f + (j-1)/5)]$ vanishes at both ends, the exponential never crosses zero, and the added integral of $dB$ is zero. At $s = 1$ the endpoint shadow is identical for every $k \in [-2,2]$; only the lift differs, by whole multiples of $2\pi i$.
- The period $2\pi i$ and the integral identity.

**Chosen / illustrative:**

- The windings $k_j$ are chosen representatives; the radial compression $R = 0.34\log(1+|\gamma|)$ and the height $(0.42 + 0.16\sin6\pi f)\arg\gamma/2\pi$ are graphical devices; the folded ribbon only adds visible width.
- Sound: path $j$ uses harmonics $2j-1$ and $2j$; a third voice has pitch $220x/2^{\lfloor\log_2x\rfloor}$ Hz for $x = e, \pi, e^\pi, \log\pi, \pi^e$. Pitch order of the ascending ring: $\log\pi, e, \pi^e, e^\pi, \pi$. The page notes that whole turns change none of the weights at $s = 1$, so this illustrates periodicity, not algebraic independence.
- The page does not compute transcendence degree, algebraic independence, the 2-adic Galois action or Kähler differentials (Theorem 1.5).

## Caveats & Scope Boundaries

- Unrefereed raw research data; formal checking is not journal peer review, and the repository defers on credit and precedence.
- Lean covers complex Schanuel and the listed consequences; it does not cover Corollary 1.4 (decidability of the real exponential field). That corollary also relies on the external Macintyre-Wilkie and Berarducci-Gallinaro results, which are not part of the Comparator challenge.
- The proof depends on companion OpenAI manuscripts (monodromy of periods, adelic comparison, arithmetic tensor geometry), whose general theorems are outside the Comparator statements (see the tensors dossier).
- The manuscript's date (2026-12-09) differs from the directory edition (2026-12-11) and release (2026-12-12).
- The five exponentials in Corollary 1.2 are $e, -1, e^\pi, \pi, \pi^e$; the number $-1$ is algebraic, so the algebraic independence claim concerns $e, \pi, \log\pi, e^\pi, \pi^e$.
- The whole-closure leanchecker --fresh replay was incomplete at the last audit update seen.
- The paper's one figure was checked by caption and TeX source only; the image itself was not inspected.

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
