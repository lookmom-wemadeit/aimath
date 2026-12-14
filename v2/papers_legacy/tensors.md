---
id: "tensors"
plate: 13
title: "Same Rank, Different Cost"
paper_title: "Arithmetic tensor geometry"
paper_url: "https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026"
paper_title_2: null
paper_url_2: null
date: "2026-12-12"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "openai/math F382"
ai_role: "The repository attributes its results to an unnamed internal OpenAI model; the paper says the theory was built with AI. The Lean targets for other papers in the family do not cover these general tensor bounds."
releases:
  - {"date":"2026-12-09","event":"Manuscript date"}
  - {"date":"2026-12-11","event":"Preprint edition"}
  - {"date":"2026-12-12","event":"OpenAI Math release, family 382"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint (repository openai/math, Family 382); manuscript dated 2026-12-09, edition 2026-12-11, released 2026-12-12; unrefereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "None for the paper's general tensor bounds: lean/docs/382.md states the Comparator statements do not cover them; no outside audit page for this paper was found."
status: "Foundational unrefereed preprint on geometric spectral functionals and two-error rigidity for tensors; no direct Lean/Comparator coverage"
domain: "Algebraic complexity; asymptotic spectrum of tensors; arithmetic geometry"
plate_url: "https://aimath.lookmom.art/#tensors"
dossier_url: "https://aimath.lookmom.art/papers/tensors.md"
mcp_resource: "aimath://paper/tensors"
source_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf#page=2"
source_locator: "Theorem 1.1 on pp. 2-3, Corollary 1.2 and the unit-triangle comparison in Section 1.2 on p. 3, Theorem 8.1 in Section 8, Definition 16.1 and Theorems 16.4 and 16.7 in Section 16. Numbered figures 1 to 6 on pp. 29, 54, 67, 69, 88, 95; an unnumbered display of two sums on p. 1. Inspected: introduction, contents, figure list and cited statements, not every proof."
---

# Arithmetic tensor geometry (Plate 13, "Same Rank, Different Cost")

One-line result: a planar spectral cost $w(Y) = \sum_\nu\Delta(I_\nu)\log_2d_\nu$ for products of shared-index diagonals is stable under approximation with two kinds of error (a small Frobenius error plus a $2^q$-divisible error), and it separates tensors that every cut rank fails to separate, e.g. the diagonal $Y$ and the little Coppersmith-Winograd tensor $U$ on a unit triangle.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 13 of 13 |
| Plate title | Same Rank, Different Cost |
| Lab / system | OpenAI / openai/math, Family 382 (arithmetic tensor geometry, periods and transcendence) |
| Author | OpenAI (the repository attributes the work to an unnamed internal model) |
| Dates | Manuscript date December 9, 2026 (title page); README edition December 11, 2026; release history entry 2026-12-12 |
| Paper (PDF) | https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf |
| Preprint directory | https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026 |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf |
| Full text · TeX | https://raw.githubusercontent.com/openai/math/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex |
| Release notes | https://raw.githubusercontent.com/openai/math/main/preprints/Arithmetic-tensor-geometry-December-11-2026/README.md |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/382.md |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md |
| Source guide | https://raw.githubusercontent.com/openai/math/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf#page=3 · The unit-triangle comparison of Y and U is in running text in Section 1.2 on p. 3 (an unnumbered two-sum display with points x, y, w is on p. 1). Numbered figures: Figure 1 p. 29 (an interior check before relabeling and division by R, for one label); Figure 2 p. 54 (one coordinate direction with selected links); Figure 3 p. 67 (a dashed segment from -L e_j to L e_j of length 2L); Figure 4 p. 69 (controller programs u and Z(u)); Figure 5 p. 88 (routes from O to T); Figure 6 p. 95 (schematic view of a support increase). No numbered tables were found. The paper's figures are the authors' own diagrams and are not reproduced here. Page numbers come from the PDF text and captions were matched against main.tex. |
| Role in the batch | The paper says its adelic comparison companion and later manuscripts use this geometry; the ERH, abc and Schanuel manuscripts cite the arithmetic tensor geometry papers for their tensor bounds. It adapts parts of the exposition of the Euclidean-geometry-in-the-asymptotic-spectrum manuscript (Family 379, 2026-11-24). |
| Independent audit | None specific to this paper. The MIT pages (Andrew Sutherland) cover Schanuel, abc and ERH challenge statements, not this paper's tensor theorems |
| Peer review | None. Unrefereed preprint. |

Repository-wide provenance and disclaimers (openai/math README): the manuscripts are described as raw research data rather than polished academic papers, and the repository defers to the mathematical community completely on credit, precedence and concurrent work. The results are attributed to an unnamed internal OpenAI model (reported average: about three hours of ChatGPT Pro thinking compute per result, across roughly 4,000 posed problems). The README reports about 42% of top-line results as formalized. No manuscript in the repository has been through journal peer review.

## Abstract & Main Result

The paper studies how accurately an algebraic tensor can reproduce shared indices at one embedding of a number field when it admits simple approximations at other places. Tensor factors are placed at points of a plane; the cost of a shared index is half the perimeter of the convex hull of its points times the binary logarithm of the number of values; a wire shares an index between two points; costs add under tensor product. If $Y^{\otimes n}$ is approximated by a dyadic tensor that is a sum of subexponentially many images of wire products, with two errors (one tending to zero in relative Euclidean norm, one with entries divisible by $2^q$), then some wire product costs at least $nw - o(n)$. Sharing $n$ bits among the vertices of a unit equilateral triangle thus requires at least $3n/2 - o(n)$ bits of wire capacity in some summand. The paper applies the bound to limit simultaneous approximations at archimedean places and at places above a fixed prime, via a field-trace argument (Part IV).

Key facts:

- Claim type: a foundational technical paper; the paper presents these results as inputs to Diophantine arguments in companion manuscripts.
- Lean/Comparator coverage of the general tensor bounds: none, per lean/docs/382.md.
- Example numbers: for $d = 2^m$ the certified gap $w(Y) - B_U$ grows like $\tfrac12\log_2d$ asymptotically.
- Status: unrefereed.

## Formal Mathematical Statements

**Setup (Section 1.1 and 1.2).** Let $S$ be a nonempty finite set of points in the Euclidean plane. For $\varnothing\ne I\subseteq S$, $\Delta(I)$ is half the perimeter of the convex hull of $I$ (segment length when $|I| = 2$, $0$ for a point). The shared-index diagonal is $D_I(d) = \sum_{j=1}^d\bigotimes_{x\in I}e_j$, called a wire when $|I| = 2$. For $Y = \bigotimes_\nu D_{I_\nu}(d_\nu)$ the weighted wire length (binary logarithms) is
$$w(Y) = \sum_\nu\Delta(I_\nu)\log_2d_\nu.$$

**Theorem 1.1 (Planar spectral functionals and the two-error bound).**
- There exist compatible ordinary spectral functionals $H$ on complex tensors at nonempty finite sets $S$ of points in the plane with $H(D_I(d)) = \Delta(I)\log d$. For $\Delta(S) > 0$, $H = \Delta(S)\log\varphi_S$, where $\varphi_S$ equals one on nonzero simple tensors and zero on the zero tensor, is monotone under tensor restrictions, multiplicative under tensor products and additive on direct sums in which each point uses separate blocks.
- Let $P = P_2$ be the pointwise supremum of $H$ over all such systems on the whole plane. For every product $Y$ of shared indices, every such $H$ has the value $H(Y) = w(Y)$.
- For a decomposition $Y = Z + G + L$ with $Z\in2^{-b}\mathbb{Z}$ and $G\in2^q\mathbb{Z}$ entrywise ($b\ge0$, $q\ge1$), put $\alpha = \log_2(1 + 3\|L\|_F/\|Y\|_F)$ and $\beta = b/(b+q)$. Whenever $\alpha+\beta<1$,
$$(1-\alpha-\beta)\big(P(Y) - P(Z)\big) \le (\alpha+\beta)\operatorname{diam}(S)\log D_Y + \Delta(S)\log 3,$$
where $D_Y$ counts all entries of $Y$, including zeros.

**Corollary 1.2 (Lower bound per copy).** If $Y^{\otimes n} = Z_n + G_n + L_n$ as in Theorem 1.1 with $b_n/q_n\to0$ and $\|L_n\|_F/\|Y\|_F^n\to0$, then $\liminf_nP(Z_n)/n \ge w(Y)$. If $Z_n$ is a sum of $2^{o(n)}$ tensor restrictions of products of wires on $S$, the largest weighted wire length among the products is at least $nw(Y) - o(n)$.

**Unit-triangle comparison (Section 1.2, p. 3).** On the unit equilateral triangle $\{x,w,y\}$ (half-perimeter $3/2$, every wire of length 1), for $d\ge2$ take
$$Y = D_{\{x,w,y\}}(d) = \sum_{j=1}^de_j^{\otimes3},\qquad U = \sum_{j=2}^d\big(e_1\otimes e_j\otimes e_j + e_j\otimes e_1\otimes e_j + e_j\otimes e_j\otimes e_1\big).$$
For $d\ge3$, $U$ is the little Coppersmith-Winograd tensor ($k=3$, $q=d-1$ in the paper's citation). Both tensors have rank $d$ across every nontrivial cut. $U$ is a sum of three wires, each with a fixed vector at its third point, and the paper obtains
$$w(Y) = \tfrac32\log_2d,\qquad P(U) \le \log_2(d-1) + \tfrac32\log_23,$$
so the gap tends to infinity with $d$ although all three cut ranks agree. (Arithmetic check by this dossier: for $d = 2^m$ the lower bound $\tfrac32\log_2d - \log_2(d-1) - \tfrac32\log_23$ is about 0.168 at $m=5$, 1.629 at $m=8$ and 2.624 at $m=10$.)

**Theorem 8.1 (Modular approximation of shared labels).** The theorem assumes that a modular spectral $k$-flat exists (see Section 5 for the hypotheses). For $Y = Z + L + G$ with $Z$ in $D^{-B}\mathbb{Z}$ and $G$ in $D^Q\mathbb{Z}$ for an even integer $D\ge2$ it bounds $w - P(Z)$ by contributions of the two errors separately, in any finite Euclidean dimension; in particular it gives the lower bound $w(Y)$ for integral approximations modulo two with no norm error (see the paper for the exact inequality).

**Part IV transfer theorems (Section 16).**
- Definition 16.1 (polynomial certificate with bound $u$): $V = \Phi(z)$ for a polynomial tensor $\Phi$ over $\mathbb{Z}$ with an assignment $z$ of its parameters, such that the spectral bound is at most $u$ at every assignment of the parameters.
- Theorem 16.4 (Archimedean transfer): rules out a sequence of tensors over a number field of bounded size, with certificate bound $w+1$ at all conjugates and approximations with certificate bound $w-g$ at selected places of total weight $\rho$, when $\rho Q \ge H/g^4$, under the paper's size, accuracy and growth conditions.
- Theorem 16.7 (transfer through a finite prime): the analogous statement when the approximation at a finite place is a polynomial evaluated at a local point.

## Proof & Construction Architecture

Sections: 1 Introduction (1.1 Copying an index in the plane; 1.2 Two simultaneous errors; 1.3 Diophantine approximation and the field trace). Part I, spectral functionals and shared indices: 2 A rank bound with two errors; 3 Spectral points and distances between points; 4 Copying an index within a Euclidean region. Part II, comparing tensors with two kinds of error: 5 Modular comparison and Euclidean flats; 6 A lower bound for shared indices at high precision; 7 Recovering a lower bound from boundary data; 8 The two-error bound for products of shared indices. Part III, existence of modular spectral flats: 9 Induction on the dimension of a flat; 10 Compressing the internal wires of a replicated network; 11 Reducing compression to exact permutation calls; 12 Local distance tests for permutation routing; 13 Routing tagged permutations with shorter calls; 14 Iterating the compression step; 15 Recovering the identity on the original rails. Part IV, tensor approximation over number fields: 16 Spectral bounds and approximation across places; 17 Spectral bounds for matrix products. Appendix A: the Gaussian cut formula for abelian codes. Appendix B: spectral values of scored exterior powers. References begin on p. 103.

The paper's outline (Section 1.3):

1. Section 2 treats a single flattening, using divisibility to bound a minor from below and singular values to bound it from above (Theorem 2.1). Integrating rank bounds over cuts does not give the sum rule needed for the trace, so Part I recalls spectral functionals that do.
2. Part II changes the comparison of tensors to admit both errors: copies are arranged in a lattice box and contracted to its boundary, so error bounds improve with the number of tiles while the number of external bits grows only as the size of the boundary (Sections 6 to 8).
3. Part III constructs the needed spaces by induction on dimension, adapting the construction and parts of the exposition of the Euclidean-geometry manuscript.
4. Part IV returns to field traces: Section 16 proves the two transfer theorems and Section 17 constructs polynomial certificates for matrix products.

## Formalization & Verification Status

- Explicit gap in Comparator coverage. lean/docs/382.md states that the Comparator statements do not cover the papers' general tensor bounds (also the adelic comparison of Hodge filtrations, the monodromy theorem for period relations and the Mumford-Tate conjecture for abelian varieties).
- This paper therefore has no standalone Comparator target and no outside audit page. Whether and how its machinery is used inside the Lean libraries behind the Family 382, 383 and 384 theorems is not confirmed from the public pages inspected; downstream Comparator results concern the stated downstream conclusions, not the tensor bounds as such.
- Peer review: none; unrefereed preprint.

## In-Browser Witness & Illustration

This section describes a studio example and is not taken from the paper. Parameter $m\in\{5,\dots,10\}$ sets $d = 2^m$.

**Exact (page states):**

1. The planar unit triangle, the supports of $Y$ and $U$, the cut ranks ($=d$ for both) and the cost $w(Y) = \tfrac32\log_2d$.
2. Squared singular values of a one-versus-two flattening: $d$ ones for $Y$; $(d-1,2,\dots,2)$ for $U$. The first row carries power fraction $f = 1/d$ (for $Y$) or $1/3$ (for $U$).

**Bound, not value:** $B_U = \log_2(d-1) + \tfrac32\log_23$ is an upper bound on $P(U)$, not its computed value. Hence $w(Y) - B_U$ is a lower bound on the gap; displayed digits are rounded outward. The pink upper bound above the base and the bright mint interval show the certified gap, not the unknown exact gap.

**Illustration / encoding:**

- The 3D extrusion is a visual encoding: the upper crown rises to $w(Y)$ and three pink wire-sails hang to $-B_U$ on a common vertical scale. The ruler sets $d$; dragging selects an index level $j = \operatorname{round}(2^{hm})$ (with $h$ the dragged height) and its section $h_j = \log_2(j)/m$. A travelling bow changes only intermediate cross-sections, never the base or the two cost planes.
- Sound: one bit equals one semitone. Two cosines at $220\cdot2^{C/12}$ Hz with $C = w(Y)$ and $C = B_U$ (not the unknown exact cost of $U$), weights $0.9\sqrt y$ and $0.9\sqrt u$ ($y = (1+v)/2$, $u = 1-y$), pans $\mp0.18$. A 55 Hz cosine and a harmonic bank use the first-row power fraction $f$ and a tail with $r_n = \exp(-(n-q)^2/2)$ (on $Y$, $q = 2+8x$) or $\exp(-(n-q)^2)$ (on $U$, $q = 2+x$), $x = (\log_2j-1)/(m-1)$. Pitch position encodes the index, not a tensor cost.
- The page does not simulate the two-error modular theorem (Theorem 1.1), and it cautions against equating finite matrix-multiplication ranks with the asymptotic arithmetic tensor cost studied in the paper.

## Caveats & Scope Boundaries

- Unrefereed raw research data; the repository defers on credit and precedence.
- The paper's general tensor bounds (Theorems 1.1, 8.1, 16.4, 16.7), the adelic comparison of Hodge filtrations, the monodromy theorem for period relations and the Mumford-Tate result are explicitly outside OpenAI's Comparator statements. Nothing here has Lean/Comparator coverage or an outside audit.
- The cost gap in the unit-triangle example is a lower bound derived from an upper bound on $P(U)$; the exact value of $P(U)$ is not quoted here.
- Equal cut ranks with different spectral cost is specific to this geometric functional; it does not by itself yield new matrix-multiplication exponents.
- The statements above follow the manuscript's definitions; consult the paper for the hypotheses on modular spectral flats (Section 5) before applying Theorem 8.1, and for the exact inequality.
- Downstream manuscripts (ERH, abc, Schanuel) inherit this paper's verification status for any step that uses these bounds.
- Figures were located by caption and page in the PDF text; images were not inspected pixel by pixel.

## BibTeX

```bibtex
@misc{OAI:Arithmetic-tensor-geometry-December-11-2026,
  author       = {{OpenAI}},
  title        = {{Arithmetic tensor geometry}},
  howpublished = {OpenAI Math Release preprint, \url{https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf}},
  month        = dec,
  year         = {2026},
  note         = {Unrefereed preprint; repository https://github.com/openai/math}
}
```
