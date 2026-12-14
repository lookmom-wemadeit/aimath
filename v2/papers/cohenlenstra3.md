---
id: "cohenlenstra3"
plate: 58
title: "Three-Torsion Second Moment"
paper_title: "The second moment of the 3-torsion in class groups of quadratic fields is bounded"
paper_url: "https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/second_moment_3_torsion.pdf"
paper_title_2: "Cohen–Lenstra Heuristics (repository README with Lean 4 archives)"
paper_url_2: "https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra"
date: "2026-12-03"
date_2: null
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "Internal Gemini 4 (Cogentic harness; Aletheia 2)"
ai_role: "The paper states that the core argument came from the Cogentic harness running an internal version of Gemini 4, steered by the author, who also used the Aletheia 2 harness; the Lean formalization was produced by the Cogentic harness."
releases:
  - {"date":"2026-12-03","event":"Working paper dated and uploaded to the repository"}
authors:
  - "Carlo Pagano"
venue: "Working paper (Part II of a series) in the google-deepmind/superhuman repository, cohen_lenstra/second_moment_3_torsion.pdf"
doi: null
arxiv: null
peer_reviewed: false
formalization: "A Lean 4 formalization of the imaginary-quadratic linear upper bound is distributed as an archive in the repository; the README states the real quadratic case is outside the Lean scope."
status: "Working paper; no journal peer review reported. Part II of a series whose Part I treats 5-torsion."
domain: "Algebraic number theory"
plate_url: "https://aimath.lookmom.art/v2/#cohenlenstra3"
dossier_url: "https://aimath.lookmom.art/v2/papers/cohenlenstra3.md"
mcp_resource: "aimath://paper/cohenlenstra3"
source_url: "https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/second_moment_3_torsion.pdf#page=2"
source_locator: "PDF: abstract p. 1; Theorem 1.1 p. 2; Corollaries 1.2 and 1.3 pp. 2 to 3; method of proof and identity (1.2) pp. 3 to 4; future directions p. 5 to 6; Section 1.5 (human-AI collaboration) p. 6. No figure captions appear in the extracted text and the contents lists none, but the page images were not inspected."
---

# The second moment of the 3-torsion in class groups of quadratic fields is bounded (Plate 58, "Three-Torsion Second Moment")

One-line result: The sum of $\big(\#\mathrm{Cl}(K)[3]\big)^2$ over imaginary quadratic fields of discriminant at most $X$ in absolute value is $O(X)$, the same bound follows for real quadratic fields, and a positive proportion of quadratic fields of each signature have class number divisible by $3$; the Cohen–Lenstra predictions for the second moment are $6$ (imaginary) and $22/9$ (real).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 58 of 65 |
| Plate title | Three-Torsion Second Moment |
| Plate date | 2026-12-03 (date on the paper and on the repository listing) |
| Lab / system | Google DeepMind / internal Gemini 4 with the Cogentic harness |
| Field | Algebraic number theory |
| Venue / form | Working paper; Part II of a series whose Part I proves the average of $\#\mathrm{Cl}[5]$ for imaginary quadratic fields |
| DOI | none |
| arXiv | none; the paper says the author will keep improving a companion 7-torsion bound until everything lands on the arXiv |
| Peer review | No journal peer review reported |
| Paper | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/second_moment_3_torsion.pdf |
| Full text · primary link | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/second_moment_3_torsion.pdf |
| Repository README and Lean archives | https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra |
| Source guide | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/second_moment_3_torsion.pdf#page=2 : abstract p. 1; Theorem 1.1 p. 2; Corollaries 1.2 and 1.3 pp. 2 to 3; Section 1.2 (method) and identity (1.2) pp. 3 to 4; Section 1.4 pp. 5 to 6; Section 1.5 (human-AI collaboration) p. 6. No figure captions or figure list were found in the extracted text; page images were not inspected, so the absence of figures is not asserted. The Lean archives were not opened. |
| Authors (credited) | Carlo Pagano (Google DeepMind; Concordia University) |

Status sources: the paper itself and the repository README.

## Abstract & Main Result

From the abstract: the average of $(\#\mathrm{Cl}(K)[3])^2$ is proved bounded as $K$ varies over imaginary quadratic fields ordered by absolute value of the discriminant; by Scholz's reflection theorem the same upper bound follows for real quadratic fields; combined with the theorem of Davenport and Heilbronn this implies that a positive proportion of imaginary quadratic fields, and likewise of real quadratic fields, have class number divisible by $3$.

The paper states the Cohen–Lenstra heuristics predict an average of $6$ over imaginary and $22/9$ over real quadratic fields, and that even finiteness of the upper limit of the second moment had remained open. The result is an upper bound of the right order; it does not identify the limit.

## Formal Mathematical Statements

Let $F^-(X)$ and $F^+(X)$ be the sets of negative and positive fundamental discriminants of absolute value at most $X$. Davenport–Heilbronn (first moment):

$$\lim_{X\to\infty}\frac{1}{\#F^-(X)}\sum_{-D\in F^-(X)}\#\mathrm{Cl}(K_{-D})[3]=2,\qquad \lim_{X\to\infty}\frac{1}{\#F^+(X)}\sum_{D\in F^+(X)}\#\mathrm{Cl}(K_{D})[3]=\tfrac43.$$

Theorem 1.1 of the paper: for all real $X\ge1$,

$$\sum_{-D\in F^-(X)}\big(\#\mathrm{Cl}(K_{-D})[3]\big)^2=O(X)$$

with an absolute implied constant. Corollary 1.2 gives the same bound for $\sum_{D\in F^+(X)}(\#\mathrm{Cl}(K_D)[3])^2$, using Scholz's reflection theorem and the injectivity of $D\mapsto$ the discriminant of $\mathbb{Q}(\sqrt{-3D})$ into $F^-(3X)$. Corollary 1.3: both $\liminf$ proportions of fields with $3\mid\#\mathrm{Cl}$ are positive, by Cauchy–Schwarz against the first moment.

The paper states the Cohen–Lenstra predictions $6$ (imaginary) and $22/9$ (real) for the second moment, citing the heuristics.

The counting identity that drives the proof (equation (1.2) of the paper): for a finite elementary abelian $3$-group $G$, partitioning ordered pairs in $G^2$ according to whether the subgroup they generate has rank at most $1$ or rank $2$ gives

$$(\#G)^2=(4\,\#G-3)+48\,\#\{H\le G:\ H\cong(\mathbb{Z}/3\mathbb{Z})^2\}.$$

## Proof & Construction Architecture

From the paper's method section (not an independent verification):

- By (1.2) and the Davenport–Heilbronn first moment, the linear term is $O(X)$, so it suffices to bound, for each dyadic range $D\in[B^4,2B^4)$, the number of pairs $(-D,H)$ with $H\le\mathrm{Cl}(K_{-D})[3]$, $H\cong(\mathbb{Z}/3)^2$, by $O(B^4)$.
- Part I parametrized cyclic subgroups of order $\ell$ by relation lattices in $\mathbb{Z}^N$; Part II extends this to $(\mathbb{Z}/3)^2$. The four cyclic subgroups of $H$ are represented by four reduced primitive ideals, ordered so the first has maximal norm; products of three are principal, giving three cube generators with a single cubic syzygy. Taking imaginary parts gives four primary integer parameters of size $O(B)$ and three auxiliary coordinates of size $O(B^2)$ linked by a symmetric system of three quadratic equations whose right-hand sides share a common cubic factor.
- The count splits into four strata (according to vanishing of the primary imaginary part, the cubic factor, or an auxiliary coordinate). Three degenerate strata are bounded with an explicit power saving by elementary factorization, congruence lattices and root bounds. The non-degenerate stratum is handled by local classification of valuations at bad primes, geometry-of-numbers bounds on congruence lattices with dyadic decay, and Shiu's Brun–Titchmarsh bound for multiplicative weights from cubic residues, with an exponential-moment bound for cubic character sums to remove a logarithmic loss.
- The paper notes the proof only gives upper bounds: Shiu's bound discards multiplicative oscillations and the lattice error terms are comparable to the main term, so an asymptotic formula would need a different mechanism.

## Formalization & Verification Status

- The paper's human–AI section states that the result is of type [A] in the taxonomy of its reference [13]; that the Cogentic harness established boundedness of the second moment after being directed toward the relation-lattice parametrization; that the author used Aletheia 2 while digesting and rewriting; that all work used an internal version of Gemini 4; and that the Cogentic Lean harness formalized the result in Lean 4.
- The repository README distributes a Lean package (Lean v4.33.0, Mathlib commit as pinned there, 279 Lean files, about 151 thousand lines) with SHA-256 checksums. It states that the package proves the unconditional linear upper bound on the second moment of 3-torsion in imaginary quadratic class groups with only the standard kernel axioms, that it was checked with the Comparator tool, and that the formalization covers imaginary quadratic fields only: the real quadratic case from the PDF is outside the Lean scope. The build and checker output are as reported there; this dossier does not report an independent build or proof check.
- No journal peer review is reported.

## In-Browser Witness & Illustration

The mathematical distinction the witness must respect: the plate can show exact finite quantities, but the theorem is an asymptotic upper bound that no finite table proves. What is exact and checkable is the counting identity $(\#G)^2=(4\#G-3)+48\,\#\{H\cong(\mathbb{Z}/3)^2\}$ for any elementary abelian $3$-group; for instance $G=\mathbb{Z}/3$ gives $9=9+0$ and $G=(\mathbb{Z}/3)^2$ gives $81=33+48$, a studio check and not a figure of the paper. What is not shown by any finite picture: that the sum over discriminants up to $X$ is $O(X)$ uniformly, or that the limit equals $6$ or $22/9$ (the paper does not prove the latter).

Drawing the distribution of $\#\mathrm{Cl}[3]$ over a finite window of discriminants illustrates the heuristic's shape; class groups computed in a small window are finite data, and the second-moment average over such a window has no force as evidence for the limit. The visual must not suggest the paper determines the second moment: it proves a bound of the correct order, and Davenport–Heilbronn gives the first moment exactly ($2$ imaginary, $4/3$ real).

## Caveats & Scope Boundaries

- The theorem is an upper bound of the correct order $O(X)$; the Cohen–Lenstra values $6$ and $22/9$ remain conjectural for the second moment.
- Only $3$-torsion and the second moment are covered; the companion 5-torsion paper proves the average of $\#\mathrm{Cl}[5]$ for imaginary quadratic fields.
- The Lean formalization covers the imaginary quadratic bound only, per the repository README.
- The result is a working paper with no journal peer review or arXiv posting reported. The paper itself states that it is a result of type [A] in the taxonomy of its reference [13], and describes the human role as directing the agents and rewriting.

## BibTeX

```bibtex
@misc{Pagano2026SecondMoment3Torsion,
  author = {Pagano, Carlo},
  title  = {The second moment of the 3-torsion in class groups of quadratic fields is bounded},
  year   = {2026},
  month  = dec,
  note   = {Working paper dated 3 December 2026, Google DeepMind superhuman repository; produced with an internal Gemini 4 and the Cogentic harness},
  url    = {https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/second_moment_3_torsion.pdf}
}
```
