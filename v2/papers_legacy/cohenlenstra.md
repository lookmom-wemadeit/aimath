---
id: "cohenlenstra"
plate: 7
title: "Average Five-Torsion"
paper_title: "The average 5-torsion in class groups of imaginary quadratic fields"
paper_url: "https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-12-03"
date_2: null
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "Internal Gemini 4 with the Cogentic harness; Aletheia2"
ai_role: "The paper reports that the Cogentic harness with an internal Gemini 4 obtained the main breakthroughs and the Lean formalization semi-autonomously, steered by the author, who reformulated the strategy via index-l sublattices. The 7-torsion bound was obtained by Aletheia2, which the author also used to digest output and rewrite the text."
releases:
  - {"date":"2026-12-02","event":"Listed in the Cogentic research papers index"}
  - {"date":"2026-12-03","event":"Manuscript dated and added to google-deepmind/superhuman"}
  - {"date":"2026-12-12","event":"Lean tarballs and checksums committed"}
authors:
  - "Carlo Pagano"
venue: "Preprint and Lean 4 release, google-deepmind/superhuman (cohen_lenstra); 191-page PDF dated 2026-12-03"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 (v4.33.1) formalization of Theorem 1.1 and eq. (1.1) as described in the repository README: 4,534 .lean files, about 3.87M lines, no custom axioms beyond propext, Classical.choice and Quot.sound. Corollary 1.2 is formalized only as a rescaled limit. Not rebuilt here."
status: "Unrefereed preprint; the paper says the author will improve the exposition before uploading to arXiv. No DOI or arXiv identifier located."
domain: "Analytic number theory; Cohen-Lenstra heuristics; class groups of imaginary quadratic fields; Bhargava cubes; ergodic theory and measure rigidity"
source_url: "https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/average_5_torsion.pdf#page=4"
source_locator: "Theorem 1.1 on p. 4; Section 1.5 (human-AI collaboration) on p. 7; Fig. 1 on p. 32 (residue class of admissible y, at most one point per window); Table 1 on p. 45 (regions of the count and methods). Only Fig. 1 and Table 1 appeared in the extracted text; page images were not checked. Appendices were not read."
plate_url: "https://aimath.lookmom.art/v2/#cohenlenstra"
dossier_url: "https://aimath.lookmom.art/v2/papers/cohenlenstra.md"
mcp_resource: "aimath://paper/cohenlenstra"
---

# Average 5-torsion in class groups of imaginary quadratic fields ("Average Five-Torsion")

One-line result: the average size of the 5-torsion subgroup $\mathrm{Cl}(K)[5]$ over imaginary quadratic fields $K$, ordered by discriminant, tends to 2, as predicted by the Cohen-Lenstra heuristics; the paper says this was obtained semi-autonomously with AI systems and formalized in Lean 4.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 7 of 13 |
| Plate title | Average Five-Torsion |
| Dates | Index listing 2026-12-02; PDF title page 2026-12-03; first commit 2026-12-03; Lean tarballs committed 2026-12-12 |
| Lab / system | Google DeepMind / internal Gemini 4 with the Cogentic harness; Aletheia2 |
| Author | Carlo Pagano (Google DeepMind and Concordia University), sole listed author |
| Peer review | None (unrefereed preprint) |
| DOI / arXiv | none located; §1.4 says the author will improve the exposition before uploading to arXiv |
| Paper | https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf |
| Full text · PDF | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/average_5_torsion.pdf |
| Source guide | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/average_5_torsion.pdf#page=4 · Theorem 1.1 on p. 4; Section 1.5 on p. 7; Fig. 1 on p. 32; Table 1 on p. 45. Only one figure and one table were seen in the extracted text; page images were not examined |
| Release notes | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/README.md |
| Index entry | https://github.com/google-research/google-research/blob/master/cogentic_research_papers/README.md |
| Release directory | https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra |
| Commit history | https://github.com/google-deepmind/superhuman/commits/main/cohen_lenstra (2026-12-03 initial commit; 2026-12-12 Lean tarballs) |
| Companion | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/second_moment_3_torsion.pdf (second moment of the 3-torsion; not read) |
| Not inspected | Appendices of the 191-page PDF; the Lean tarballs and their checksums; the companion PDF |

Collaboration as stated in the paper (§1.5) and README: the Cogentic harness, built by Yang Cai, Vineet Gupta, Yanchen Jiang, Christopher Liaw, Aranyak Mehta, Grigoris Velegkas and Di Wang, obtained the successive breakthroughs with an internal Gemini 4; the paper classifies the work as type [A] in the taxonomy of its reference [25] (the Aletheia paper). The author reformulated the strategy as parametrizing $\ell$-torsion by index-$\ell$ sublattices of $\mathbb{Z}^N$, used Aletheia2 (a sequel to the harness of [25]) for digestion and rewriting, and credits Aletheia2 with the 7-torsion bound. The work is part of the Discovery Strike effort sponsored by Thang Luong, and the Cogentic team did the Lean formalization.

## Abstract & Main Result

Cohen and Lenstra (1984) predicted that the average size of $\mathrm{Cl}(K)[\ell]$ over imaginary quadratic fields is 2 for odd primes $\ell$. Davenport and Heilbronn proved the case $\ell = 3$. For $\ell = 5$ the best bound before this work, as cited in the paper, was $X^{5/4+\varepsilon}$ for the sum over discriminants up to $X$ (Soundararajan). Notation: $\mathcal{F}^-(X)$ is the set of negative fundamental discriminants $-D$ with $0 < D \le X$ and $K_{-D} = \mathbb{Q}(\sqrt{-D})$.

- Theorem 1.1: $\lim_{X\to\infty} \frac{1}{\#\mathcal{F}^-(X)}\sum_{-D\in\mathcal{F}^-(X)} \#\mathrm{Cl}(K_{-D})[5] = 2$.
- Equivalent count (eq. 1.1): the number $N_5(X)$ of pairs $(-D, G)$ with $G$ a subgroup of order 5 in $\mathrm{Cl}(K_{-D})$ satisfies $N_5(X) = \frac{3}{4\pi^2}X + o(X)$, since each such subgroup has four non-identity elements.
- Corollary 1.2: the number of quintic fields with dihedral Galois closure of order 10, imaginary quadratic subfield and unramified over it, with discriminant up to $Y$, is $\frac{3}{4\pi^2}Y^{1/2} + o(Y^{1/2})$, in agreement with Malle's exponent.
- Theorem 1.3 (stated in §1.4 as part II, "we extend this method"): (a) the mean of $\#\mathrm{Cl}[3]^2$ over imaginary quadratic fields has finite limsup; (b) 3 divides the class number for a positive proportion of imaginary quadratic fields; (c) $\sum \#\mathrm{Cl}(K_{-D})[7] = O(X^{6379/5000})$.

## Formal Mathematical Statements

Theorem 1.1 and eq. (1.1) above are the main statements; Corollary 1.2 is derived in Section 6.7.

Why the answer is 2 (Section 1.2, Section 4): the expected number of non-trivial classes of order dividing 5 equals 1 for every discriminant, independently of its arithmetic, and $2 = 1 + 1$ counts the trivial class as well.

Parametrization (Sections 2 and 3): instead of one degree-5 relation $\mathfrak{a}^5 = (\alpha)$, the paper records a class $c$ together with $c^2$, using an index-5 sublattice of $\mathbb{Z}^2$ generated by two relations of degree 3. Integral points of a 7-dimensional variety $V$ in affine 12-space, built from two doubly symmetric Bhargava cubes glued along binary quadratic forms, parametrize such pairs with an explicit finite multiplicity (Theorem 2.17).

## Proof & Construction Architecture

Structure of the argument (§1.2, Table 1 on p. 45):

1. Parametrize 5-torsion classes by integral points of $V$ (Sections 2 to 3).
2. Replace congruence counts by expected densities to obtain the main term (Section 4; the integral points in a region form residue classes whose modulus is comparable to the region's size, so each window has at most one point and only the average is predictable, Fig. 1).
3. Bound the error in four regions (Section 5): a cusp region handled by incomplete Eisenstein series; thin sets, handled by elementary counting and an a priori linear upper bound proved first; atypical shapes, handled by exponential sums and a lattice-point count on average over a family of four-dimensional lattices, with an Erdős-type divisor device; and the generic bulk.
4. For the bulk, iterated Poisson summation and quadratic reciprocity convert the error to theta sums, interpreted as integrals against a measure on a homogeneous space; the measure has a hidden Hecke symmetry, and a measure-rigidity theorem (the paper cites Lindenstrauss, Ratner and Margulis-Tomanov) forces the integral to vanish (Appendix E).

The appendices (A elementary methods, B algebraic geometry and local densities, C exponential sums and geometry of numbers, D automorphic forms, E ergodic theory) were not read for this guide.

## Formalization & Verification Status

- The paper says (§1.4) that the main theorem has been formalized end-to-end in Lean by the Cogentic team.
- The repository README (2026-12-12 release) describes Lean 4 packages built only on Mathlib and distributed as tarballs with SHA-256 checksums:
  - Average 5-torsion: Lean v4.33.1, a stated Mathlib commit, 4,534 `.lean` files, about 3.87M lines; it states that Theorem 1.1 and eq. (1.1) are proved unconditionally (`Cl5ExactAsymptotic.thm_main_asymptotic`), and that `cor_d5_quintic_asymptotic` proves a rescaled limit rather than the classical class-field-theory bijection.
  - Second moment of 3-torsion: Lean v4.33.0, 279 files, about 151k lines; it covers imaginary quadratic fields only.
  - Axioms: only propext, Classical.choice and Quot.sound, per the README.
- This guide did not rebuild or audit the Lean packages and does not claim that the Lean statements match every informal claim.
- Peer review: none; the manuscript is an unrefereed preprint. This is separate from the formalization status.

## In-Browser Witness & Illustration

This section describes the studio plate, not the paper.

Witness (computed by the page, exact and finite; not the theorem):

- The page enumerates negative fundamental discriminants up to a fixed bound, lists the reduced positive-definite binary quadratic forms of each discriminant, composes classes exactly, and counts classes $g$ with $g^5$ principal.
- It shows the finite mean of $|\mathrm{Cl}[5]|$ over the chosen prefix. This is a finite average and does not prove the limit.

Illustration only (not a proof object):

- A rod with one bead per discriminant; a five-petal rosette marks each subgroup of order 5.
- Sonification: voices tied to 110 Hz harmonics encode the target value 2. This is decoration, not data.

## Caveats & Scope Boundaries

- Unrefereed preprint without DOI or arXiv number; do not cite as a published theorem.
- The error term is $o(X)$ with no effective power saving; the paper notes that the input from Ratner's theorem does not easily allow a level of distribution (§1.4).
- Lean covers Theorem 1.1 and eq. (1.1); Corollary 1.2 is formalized in rescaled-limit form only.
- Theorem 1.3 is announced as part II; for 7-torsion only an upper bound is stated.
- Finite averages computed by the studio plate are not evidence for the limit.
- The sole listed author is human; the roles of Cogentic, Aletheia2 and Gemini 4 are stated in the paper and should be cited together with it.
- The date differs by source: index listing 2026-12-02, PDF 2026-12-03, Lean tarballs 2026-12-12.

## BibTeX

```bibtex
@misc{Pagano2026Average5Torsion,
  author       = {Pagano, Carlo},
  title        = {The average 5-torsion in class groups of imaginary quadratic fields},
  year         = {2026},
  month        = dec,
  howpublished = {Preprint and Lean 4 formalization, Google DeepMind (\texttt{google-deepmind/superhuman})},
  note         = {Obtained semi-autonomously and formalized in Lean 4 using an internal version of Gemini 4 with the Cogentic harness},
  url          = {https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf}
}
```
