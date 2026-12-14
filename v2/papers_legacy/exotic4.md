---
id: "exotic4"
plate: 9
title: "Exotic Four-Spheres"
paper_title: "Exotic four-spheres detected by Khovanov homology"
paper_url: "https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf"
paper_title_2: "An exotic 4-sphere (outline)"
paper_url_2: "https://github.com/manolesc/ExoticFourSphere/blob/main/outline.pdf"
date: "2026-12-04"
date_2: "2026-12-06"
lab: "OpenAI · Anthropic"
lab_code: "OPENAI · ANTHROPIC"
system: "openai/math · Claude / Alpöge"
ai_role: "Route A: OpenAI attributes the Family 381 manuscripts to an unnamed internal model. Route B: Levent Alpöge produced the Lean code at Anthropic using an internal Claude model, and both PDFs were produced using Claude; Ciprian Manolescu posted the repository on behalf of a group of topologists who say they do not yet claim to understand the documents."
releases:
  - {"date":"2026-12-04","event":"OpenAI Math release, family 381"}
  - {"date":"2026-12-06","event":"Independent gauge-theoretic outline dated"}
  - {"date":"2026-12-07","event":"Independent repository posted"}
  - {"date":"2026-12-08","event":"Outside Lean audit page updated"}
authors:
  - "OpenAI"
  - "Levent Alpöge"
  - "Claude (Anthropic)"
venue: "Route A: OpenAI Math Release preprints, Family 381 (2026-12-04, unrefereed). Route B: GitHub repository manolesc/ExoticFourSphere (outline dated 2026-12-06; repository posted 2026-12-07, unrefereed)."
doi: null
arxiv: null
peer_reviewed: false
formalization: "Two Lean 4 developments, reported by an outside audit (Andrew Sutherland, MIT, checks run with Claude Code, updated 2026-12-08) to pass standard-axiom, kernel and lake comparator checks: statements (O)/(H) in OpenAI's code (Lean v4.34.1, 2,545 modules) and (A) in the Alpöge/Claude code (Lean v4.33.1, 6,421 modules), with no shared code. The broader papers (infinite families, Yamabe value, Khovanov detection) are not formalized. Not independently rerun here."
status: "Two independent claimed routes to a smooth exotic S^4; the existence statements are reported to be machine-checked in Lean; the manuscripts (including infinite families) are unrefereed and, per Nature (2026-12-05), the OpenAI results were yet to be independently verified."
domain: "Low-dimensional topology; smooth 4-manifolds; Khovanov skein lasagna modules; monopole / gauge theory; Yamabe invariant"
plate_url: "https://aimath.lookmom.art/#exotic4"
dossier_url: "https://aimath.lookmom.art/papers/exotic4.md"
mcp_resource: "aimath://paper/exotic4"
source_url: "https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf#page=2"
source_locator: "Route A: Theorem 1.1 on p. 2 and Theorem 1.2 on p. 6 of the 177-page paper [X]; figures 1 to 8 on pp. 11, 12, 15, 20, 35, 93, 149, 151; tables 1 and 2 on p. 13. Route B: outline.pdf (35 pp., figures 1 to 5 on pp. 6, 8, 9, 10, 11) and exotic4sphere.pdf (259 pp., 23 figures; only Figure 1 on p. 3 was page-mapped). Limits: companion papers [D], [E] and the Route B write-up were read at abstract, theorem and figure-list level, not proof by proof."
---

# Exotic four-spheres (Plate 9, dual plate): two independent routes

One-line result: two independent groups of AI-assisted manuscripts, 4 and 6-7 December 2026, each claim a smooth 4-manifold homeomorphic (equivalently homotopy equivalent, by Freedman) to $S^4$ but not diffeomorphic to it, which would disprove the smooth 4-dimensional Poincare conjecture. Both existence statements are reported to have independent Lean 4 proofs; the papers are unrefereed.

Route A = OpenAI (Khovanov homology / skein lasagna modules; companions on polynomial monopole degrees and the Yamabe invariant). Route B = Alpöge, Manolescu-posted, with Claude (gauge-theoretic outline, write-up and Lean proof).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 9 of 13 |
| Plate title | Exotic Four-Spheres |
| Dates | Route A 2026-12-04 (edition; the paper's date field is empty); Route B outline dated December 6, 2026, repository posted 2026-12-07 |
| Lab / system | OpenAI (openai/math) and Anthropic (Claude, with Levent Alpöge) |
| Peer review | None; all manuscripts unrefereed |
| A1 paper [X] (177 pp.) | https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf |
| Full text · TeX | https://raw.githubusercontent.com/openai/math/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/build/main.tex |
| Release notes | https://raw.githubusercontent.com/openai/math/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/README.md |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/381.md |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md |
| Full text · route B outline (PDF) | https://raw.githubusercontent.com/manolesc/ExoticFourSphere/main/outline.pdf |
| Full text · route B write-up (PDF) | https://raw.githubusercontent.com/manolesc/ExoticFourSphere/main/exotic4sphere.pdf |
| A2 companion [D] (57 pp.) | https://github.com/openai/math/blob/main/preprints/Polynomial-monopole-degrees-and-infinitely-many-exotic-four-spheres-December-4-2026/paper.pdf |
| A3 Yamabe companion [E] | https://github.com/openai/math/blob/main/preprints/The-exact-Yamabe-invariant-of-an-exotic-four-sphere-December-4-2026/paper.pdf |
| B outline (35 pp.) | https://github.com/manolesc/ExoticFourSphere/blob/main/outline.pdf |
| B write-up (259 pp.) | https://github.com/manolesc/ExoticFourSphere/blob/main/exotic4sphere.pdf |
| B repository (README, Lean) | https://github.com/manolesc/ExoticFourSphere |
| Independent audit | https://math.mit.edu/~drew/exotic4sphere/ (Andrew Sutherland, MIT, checks run with Claude Code, updated 2026-12-08) |
| News | https://www.nature.com/articles/d41586-026-03994-0 (Nature, 2026-12-05) |
| Source guide | https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf#page=11 · Route A paper [X] main-text figures: Figure 1 p. 11, Figure 2 p. 12, Figure 3 p. 15, Figure 4 p. 20, Figure 5 p. 35, Figure 6 p. 93, Figure 7 p. 149, Figure 8 p. 151; Tables 1 and 2 p. 13. Companion [D]: one figure (Figure 1, p. 16, a tree at the infinite end of a stretch between P and Q). Companion [E]: five figures. Route B outline: Figure 1 p. 6, 2 p. 8, 3 p. 9, 4 p. 10, 5 p. 11; the outline says Figures 1 to 3 illustrate step (1), Figure 4 step (2) and Figure 5 step (3) of its construction, and that pictures in its Section 2 and several remarks are interpretations added for the reader's convenience. Route B write-up: 23 figures (Figure 1 on p. 3; the other pages were not mapped). Figures are the authors' own; none is reproduced here. |

Route A: Family 381 has six preprints, all dated 4 December 2026: [X] Khovanov detection; [D] polynomial monopole degrees; [E] exact Yamabe invariant of an exotic four-sphere; [F] gluing, sweep operators and skein width in dimension four; [K] a smoothly knotted two-sphere with infinite cyclic knot group; [M] the connected-sum monoid of smooth homotopy four-spheres. Authorship is attributed institutionally to OpenAI; the repository attributes results to an unnamed internal model. Paper [X] cites the companions [F], [D], [E], [K], [M] and does not itself formalize the Khovanov detection.

Route B: the repository README says the Lean code was produced by Levent Alpöge at Anthropic using an internal version of Claude, and both PDFs were produced using Claude with no individual author line. Ciprian Manolescu posted the repository on behalf of a group of topologists with Alpöge's permission, stating "We do not claim to understand these documents yet". The README also notes that its gauge group differs from the SU(2)^4 gauge group of OpenAI's Airy monopole equations. The Nature news article reports that Alpöge chose not to post his own results. The outline describes itself as an expository account, not a complete proof and not an independent verification; its Sections 5 and 6 omit proofs, marked by red boxes.

## Abstract & Main Result

Smooth 4-dimensional Poincare conjecture: every smooth 4-manifold homeomorphic to $S^4$ is diffeomorphic to $S^4$. Both routes claim to disprove it.

Route A, paper [X] (Theorems 1.1 and 1.2): from knots $K_0, K_1$ form "knot bars" (exterior of two parallel strands of a long knot, times $S^1$) and assemble closed homotopy 4-spheres $X(K_0,K_1)$ (Proposition 2.3). With satellites $K(p)$ having $(2,p)$-torus-knot companions and prime pairs $(p_{i1}, p_{i2})$ (Proposition 3.3), put $X_i = X(K(p_{i1}), K(p_{i2}))$. The paper states that for every $X_i$:

1. A normally framed oriented torus in $X_i$ gives, for each $j \ge 0$, surfaces of $j$ oppositely oriented parallel pairs that are linearly independent in the rational $\mathfrak{gl}_2$ skein lasagna module of $X_i$. In standard $S^4$ the empty surface spans that module. The paper notes that it does not know that the surface classes remain independent after arbitrary connected sum.
2. For every oriented smooth homotopy 4-sphere $S$, $X_i \# S$ is homeomorphic but not diffeomorphic to $S^4$, and every handle decomposition of $X_i \# S$ needs both a 1-handle and a 3-handle (negative answer to Kirby Problem 4.18).
3. Puncturing gives an exotic compact 4-ball admitting no smooth embedding in standard $S^4$.

Route A, paper [D] (Theorem 1.1): infinitely many pairwise non-diffeomorphic smoothings $X$ of $S^4$ (and of the spin of $L(n,1)$, $n$ positive odd) with

$$Y(X) \le -8\sqrt{2}\,\pi, \qquad \|R_g^-\|_{L^2} \ge 8\sqrt{2}\,\pi \quad \text{for every Riemannian metric } g,$$

where $Y$ is the Yamabe invariant, the supremum over conformal classes of the infimum of the Yamabe quotient. Paper [E] (Theorem 1.1): there is a smooth homotopy 4-sphere $X$ with $Y(X) = -8\sqrt{2}\,\pi$ and $Y(X,[g]) < -8\sqrt{2}\,\pi$ for every conformal class.

Route B (outline Section 1.1; Lean statement (A) in the repository): there exists a compact, Hausdorff, second-countable smooth 4-manifold $X$ homotopy equivalent to $S^4$ but not diffeomorphic to it. Homeomorphism to $S^4$ follows from Freedman's theorem and is outside Route B's Lean statement. The write-up's abstract describes the manifold as obtained from $S^4$ by one surgery on a knotted torus and the nonvanishing count as twice an odd number.

## Formal Mathematical Statements

### Route A (OpenAI)

Squared-trace mechanism (paper [X], Section 1.2). On a 3D cut $S^1 \times U$, an oppositely oriented pair of copies of $S^1 \times \gamma$ evaluates on the $\mathrm{PGL}_2$-character variety of $\pi_1(U)$ to

$$t(\gamma) = \mathrm{tr}(G)\,\mathrm{tr}(G^{-1}) = \frac{\mathrm{tr}(G)^2}{\det G}.$$

An annular Khovanov tensor category is identified with graded representations of the arc group of $\mathrm{PGL}_2$; gluing preserves linear independence of $1, t, t^2, \dots$ (as stated in the paper's Part III summary; not checked line by line here).

Airy monopole equations (paper [D], Section 2). Gauge group $G = SU(2)_A \times SU(2)_B \times SU(2)_C \times SU(2)_D$ ($\dim G = 12$) acting on a representation built from three defining doublets and one adjoint:

$$D_A \psi = 0, \qquad F_A^+ = \mu(\psi).$$

Index and moment inequality (paper [D], Section 2.2 and Theorem 3.1, as summarized by this dossier). The Fredholm index vanishes at second Chern numbers $q_* = (-1,-1,-1,0)$, and a sharp lower bound $|\mu(\psi)|^2 \ge \tfrac{1}{24}|\psi|^4$ holds for the case $r = 3$.

Polynomiality (paper [D], Theorem 4.1, Corollary 4.2). A rational oriented-diffeomorphism invariant $\nu$ agrees with the signed clean-endpoint monopole count and is polynomial in stabilization multiplicities. With $\nu(E) \ne 0$ from [E] and $\nu(S^4) = 0$, $r \mapsto \nu(\#^r E)$ is a nonconstant polynomial, so there are infinitely many pairwise non-diffeomorphic smoothings. A Lichnerowicz-Chern-Weil identity gives the $L^2$ bound above.

### Route B (Alpöge / Manolescu-posted / Claude)

Construction as stated in the outline (Section 2):
1. Open complex surface $U = \{(u_1,u_2) \in \mathbb{C}^2 : u_1 \ne 0,\ u_2 \ne 1,\ u_1 u_2 \ne 1,\ (1+u_1) u_2 \ne 1\}$ (partial compactification of the complete quadrilateral complement; $\mathbb{Z}/4$ biholomorphism $\sigma$; 8 tube ends; 12 corners).
2. Glue two truncated copies along pairs and folds (Stages 1-2); cap four corner cycles with four copies of $T^2 \times D^2$ (Stage 3) to get a closed smooth 4-manifold $Y$ with $\chi(Y) = 4$.
3. An exchange involution $\iota$ fixes a single smooth torus in $Y$; $Q = Y / \iota$ is a closed 4-manifold.
4. Multiplicity-3 torus surgery on $Q$ (outline, Definition 2.8) with gluing matrix $A = \begin{pmatrix} 0 & -1 \\ 1 & 3 \end{pmatrix}$, $\det A = 1$, $A^{-1} = \begin{pmatrix} 3 & 1 \\ -1 & 0 \end{pmatrix}$, sending the new meridian to $t_2^{-1}\mu^3$.
5. Outline Theorem 2.10: for $A \in GL_2(\mathbb{Z})$ with $A_{11} + 4A_{01} = \pm 1$, $X_A$ is a homotopy 4-sphere; for this $A$, $3 - 4 = -1$.

Presentation differs between the two Route B documents. The write-up's introduction describes the quotient $Y/\iota$ as $S^4$ (its Theorem G.1, noted as not used) and the filling along $3z - \delta$ as "one surgery of multiplicity one" on a torus $F$; this dossier states the outline's formulation and has not reconciled the two descriptions.

Gauge theory (outline Sections 3 to 6; the write-up's abstract states the gauge group as $SU(2)^2 \times U(1)^2$): $G = Sp(1)_1 \times Sp(1)_2 \times U(1)_1 \times U(1)_2$, $\dim_{\mathbb{R}} G = 8$ (compare dimension 12 in Route A), acting on $\mathbb{H}^6 \oplus \mathbb{H}^2$ in two variants $\rho_1, \rho_2$. Equations (outline Definition 3.5): $D_A \Phi = 0$ and $F_A^+ = t \cdot \mu(\Phi) + \eta$. Outline Proposition 3.3 gives explicit quartic lower bounds for $|\mu_{\rho_i}|^2$ at a chosen parameter, and Proposition 4.1(d) an energy identity ruling out solutions on positive-scalar-curvature metrics when all charges $\kappa_f > 0$, in particular on the round $S^4$.

## Proof & Construction Architecture

Route A (OpenAI).
1. Topology: build $X_i$ from knot bars of satellite knots with $(2,p)$-torus companions; they are homotopy (hence, by Freedman, homeomorphic) 4-spheres.
2. Detection in [X]: the torus in $X_i$ and its $j$ oppositely oriented parallel pairs produce linearly independent classes in the rational $\mathfrak{gl}_2$ skein lasagna module via the squared-trace evaluation; on $S^4$ all these classes would be multiples of the empty surface, so $X_i$ is not diffeomorphic to $S^4$.
3. Infinite families in [D], [E]: Airy $SU(2)^4$ monopole count with polynomial dependence on stabilization multiplicities and the Yamabe value from [E].
4. OpenAI's Lean documentation (lean/docs/381.md) states that the formalized proof differs from the arguments in the accompanying papers: it uses torus fillings and a nonabelian monopole count to get an exotic $S^4$, and does not formalize the Khovanov detection or compute the Yamabe invariant.

Route B (Alpöge / Claude), following the outline.
1. Topology: construct $Y$ from two quadrilateral-complement pieces, quotient by the exchange involution, do the torus surgery above to obtain a homotopy 4-sphere $X_A$.
2. Obstruction: monopole-type equations with gauge group $Sp(1)^2 \times U(1)^2$. Outline Theorem 6.2 embeds the two representations into a larger theory to show every comparison path on a manifold diffeomorphic to $S^4$ has equation degree 0. Theorems 6.4 and 6.5 analyze solutions near a thin tube end around the core torus (cone angle $3\pi$ reflecting multiplicity 3), obtaining two classes each with an odd count, so the total is twice an odd integer and nonzero. Contradiction: $X$ cannot be diffeomorphic to $S^4$.
3. Outline Remark 6.6: the non-vanishing is established under the hypothesis $X \simeq S^4$, so the argument is by contradiction and does not produce a standalone diffeomorphism invariant of $X$. The outline omits proofs in Sections 5 and 6 and says it is not a complete proof.

## Formalization & Verification Status

Outside audit by Andrew Sutherland (MIT, checks run with Claude Code; https://math.mit.edu/~drew/exotic4sphere/, updated 2026-12-08). Reported: both developments pass sandboxed build, axiom check (propext, Classical.choice, Quot.sound only), Lean kernel replay, lean4lean, con-leche, con-ron, nanoda and lake comparator (v4.36.0, "Your solution is okay!"). This dossier did not rerun these checks.

- OpenAI development: commit 231fff3d (4 Dec), Lean v4.34.1, Mathlib commit d13f23b7, 2,545 modules, 417,326 lines. Statements (O) OAI.Geometry.SmoothPoincare.smooth_dimension_four_false (the smooth Poincare conjecture in dimension 4 is false) and (H) OAI.Yamabe.exotic_four_sphere_exists (an exotic smooth $S^4$: homeomorphic to $S^4$ and not diffeomorphic). lean4lean skipped duplicate auto-theorems on 47 modules.
- Alpöge/Claude development: commit 5845c7a2 (7 Dec), Lean v4.33.1, Mathlib commit 0df444a3 (21 Aug 2026), 6,421 modules, 722,721 lines; shares no code with OpenAI's. Statement (A) MonopoleEquations.existsExoticFourSphere: a compact Hausdorff second-countable smooth 4-manifold homotopy equivalent to $S^4$ with no diffeomorphism to $S^4$.
- Cross-relations added by the auditor on 8 Dec 2026 (Mathlib-only proofs): (O) and (A) are equivalent in Lean; (H) implies (A). Both developments therefore establish (O) and (A); OpenAI's also establishes homeomorphism (H).
- Not formalized: the Khovanov skein lasagna detection, the Yamabe invariant value, the infinite-family and connected-sum monoid theorems (OpenAI); the full text of the 259-page write-up and the outline's omitted proofs (Route B).
- Peer review: none of the manuscripts. Nature (2026-12-05) reports the OpenAI results as yet to be independently verified. The auditor states that whether the Lean statements say what the papers claim is a separate question.

## In-Browser Witness & Illustration

This section describes a studio example and is not taken from the papers' figures.

What the page computes (exact arithmetic, bookkeeping only):

- Left register (Route A): for $j$ pairs of parallel oriented torus copies ($j = 1,\dots,8$) it generates $2j$ components and sums signed homology multiplicities, $+j - j = 0$. The page says this cancellation illustrates bookkeeping and is not a proof; independence in the skein module is a result of the OpenAI paper.
- Right register (Route B): with $A = \begin{pmatrix} 0 & -1 \\ 1 & 3 \end{pmatrix}$ (outline Definition 2.8) it computes $\det A = 1$, the integer inverse $\begin{pmatrix} 3 & 1 \\ -1 & 0 \end{pmatrix}$, the new meridian $A(0,1) = (-1, 3)$, and the holonomy exponent $3 + 4(-1) = -1$. It counts real dimensions $\dim SU(2)^4 = 12$ and $\dim SU(2)^2 \times U(1)^2 = 8$.
- The page states that no monopole or Khovanov invariant is computed. It is not a witness of exoticness.

Illustration only (not a proof object):

- Act I stacks razor-thin toroidal wafers in oppositely oriented pairs; a bright seam marks one oriented meridian.
- Act II is a separate shot of a heavier torus with the curve winding once negatively in longitude and three times positively in meridian; the two shots are never morphed together.
- This is a local torus construction. It is not an embedding of an exotic 4-sphere in three dimensions, which cannot exist as a picture. Dragging the seam runs the winding parameter theta from $0$ to $2\pi$.

Sonification (illustration): voices at 660 and 440 Hz are 55 Hz times the two gauge-group dimensions (12 and 8); a 165 Hz voice joins at alignment; the quadrature sine part of the two upper voices flips sign while the seam crosses a negatively oriented sheet, magnitude unchanged.

## Caveats & Scope Boundaries

- Two unrefereed manuscript families. The machine-checked content is the existence statement; the full papers (Khovanov detection, infinite families, Yamabe value, knotted $S^2$, connected-sum monoid) are not Lean-verified.
- OpenAI's Lean documentation states that the formalized proof differs from the arguments in the accompanying papers.
- The Alpöge/Claude documents carry the poster's disclaimer that the group does not yet claim to understand them; the outline says it is not a complete proof and not an independent verification, and its non-vanishing argument is by contradiction assuming $X$ is diffeomorphic to $S^4$ (Remark 6.6). The outline and the write-up describe parts of the construction differently (see Route B above).
- Lean statement (A) gives homotopy equivalence plus non-diffeomorphism; homeomorphism comes from Freedman's theorem (formalized in OpenAI's code, outside Route B's Lean statement).
- Dates: Route A 2026-12-04; Route B outline 2026-12-06, repository posted 2026-12-07. The two routes are reported to share no code.
- The studio cancellation, determinant and dimension counts are bookkeeping checks only and are not evidence for exoticness.
- Figures were located by caption and page in the PDF text; images were not inspected pixel by pixel, and only part of the 259-page write-up's figure list was page-mapped.

## BibTeX

```bibtex
@misc{OAI:Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026,
  author       = {{OpenAI}},
  title        = {{Exotic four-spheres detected by Khovanov homology}},
  howpublished = {OpenAI Math Release preprint (Family 381)},
  year         = {2026},
  month        = dec,
  note         = {Dated 4 December 2026, 177 pp.; unrefereed},
  url          = {https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf}
}

@misc{AlpogeClaudeManolescu2026ExoticFourSphere,
  author       = {Levent Alp{\"o}ge and {Claude (Anthropic)}},
  title        = {{An exotic 4-sphere (outline and write-up)}},
  howpublished = {GitHub repository \texttt{manolesc/ExoticFourSphere} (posted by Ciprian Manolescu)},
  year         = {2026},
  month        = dec,
  note         = {Outline dated 6 December 2026 (35 pp.), full write-up (259 pp.) and Lean 4 proof posted 7 December 2026; unrefereed},
  url          = {https://github.com/manolesc/ExoticFourSphere}
}
```
