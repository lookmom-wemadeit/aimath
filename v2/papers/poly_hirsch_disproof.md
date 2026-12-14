---
id: "poly_hirsch_disproof"
plate: 52
title: "Superpolynomial Diameter"
source_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf#page=3"
source_locator: "Theorem 1.1 (p. 1), Theorem 1.2 (p. 2), construction overview Sec. 1.2 and Fig. 1 (p. 3); Corollaries 14.1-14.3 (Sec. 14, pp. 53-57). 57-page PDF; figures indexed only through p. 45 of the extracted text (Figs. 1-5); proof sections not checked in detail."
paper_title: "Superpolynomial graph diameter of simple polytopes"
paper_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-11-24"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "The OpenAI repository README states the manuscripts were produced by an unnamed internal OpenAI model, with a few hours of compute per result, and presents them as raw research data rather than polished papers."
releases:
  - {"date":"2026-11-24","event":"57-page preprint and Lean documentation posted in the openai/math repository"}
authors:
  - "OpenAI"
venue: "57-page OpenAI working paper with Lean documentation (openai/math repository)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean covers the refutation, the face-move bound, the objective-gap bound and the prescribed dimension and facet-excess bound."
status: "Unrefereed preprint with a Lean formalization."
domain: "Polytopes and linear programming"
plate_url: "https://aimath.lookmom.art/v2/#poly_hirsch_disproof"
dossier_url: "https://aimath.lookmom.art/v2/papers/poly_hirsch_disproof.md"
mcp_resource: "aimath://paper/poly_hirsch_disproof"
---

# Superpolynomial graph diameter of simple polytopes (Plate 52, "Superpolynomial Diameter")

One-line result: The preprint constructs simple polytopes with $n$ facets and dimension $n^{o(1)}$ whose graph diameter is superpolynomial in $n$, which refutes the polynomial Hirsch conjecture.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 52 of 65 (v2 catalog) |
| Plate title | Superpolynomial Diameter |
| Plate date | 2026-11-24 |
| Lab / system | OpenAI / internal model |
| Field | Polytopes, linear programming |
| Venue / form | Working paper, 57 pages |
| DOI | none |
| arXiv | none |
| Peer review | none |
| Paper | https://raw.githubusercontent.com/openai/math/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf |
| Full text · primary link | https://raw.githubusercontent.com/openai/math/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf |
| Further source 1 | https://github.com/openai/math/tree/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026 |
| Further source 2 | https://github.com/openai/math/blob/main/README.md |
| Authors (credited) | OpenAI |
| Source guide | https://raw.githubusercontent.com/openai/math/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf#page=3 (Thm 1.1 p. 1, Thm 1.2 p. 2, overview Sec. 1.2 and Fig. 1 p. 3, Cor. 14.1-14.3 pp. 53-57); Lean scope notes: https://github.com/openai/math/blob/main/lean/docs/380.md |
| Figures | Fig. 1 (p. 3) the bend at x = a (a coordinate attaining its lower bound at x = a cannot be affine through the crossing); Fig. 2 (p. 17) one bucket and an ordered triple of work windows; Fig. 3 (p. 19) two visits to the same physical interval; Fig. 4 (p. 24) choosing an address bit at each of two levels; Fig. 5 (p. 33) transferring an endpoint. Pages from the converted PDF; pages after about 45 were not indexed, so later figures may exist. Figures are in the PDF only; none reproduced here. |

Status: an unrefereed preprint with Lean documentation in the repository. The README warns that the manuscripts are raw research data.

## Abstract & Main Result

Theorem 1.1: for each integer-valued $s(n)=n^{o(1)}$ there are bounded simple rational polytopes $P_n$ with exactly $n$ facets, dimension $n^{o(1)}$ and $s(n)$-move diameter $n^{\omega(1)}$. Taking $s=1$ refutes the polynomial Hirsch conjecture. A linear functional gives the same for vertices separated by at least $n^{-\alpha}$ of the objective range.

Theorem 1.2 (prescribed dimension $d$ and facet excess $E$): for any $a,b>0$ there are $c,\delta>0$ such that for $m=\min\{d,E\}$ large there is a rational simple $d$-polytope with $d+E$ facets having two vertices that need at least $cE\cdot\min\{E^{a},d^{b}\}$ moves across faces of dimension at most $\lfloor m^{\delta}\rfloor$.

Corollary 14.3 gives packing linear programs where an optimum is found in polynomial time, but every edge path between the relevant endpoints has superpolynomial length.

## Formal Mathematical Statements

A polytope $P\subset\mathbb{R}^d$ with $n$ facets is simple if each vertex lies on exactly $d$ facets. Its graph has the vertices and edges of $P$, and the diameter is the maximum graph distance. The Hirsch conjecture claimed diameter at most $n-d$; it was disproved by Santos (dimension $43$, $86$ facets, diameter at least $44$), and Matschke, Santos and Weibel gave a counterexample in dimension $20$. The polynomial Hirsch conjecture asks whether the diameter is at most a polynomial in $n$. Known upper bounds: Larman's $n\,2^{O(d)}$ and the Kalai-Kleitman quasi-polynomial bound. The $s$-move diameter generalizes edge paths to paths through faces of dimension at most $s$.

## Proof & Construction Architecture

As described in section 1.2 of the paper: a linear coordinate $x$ acts as "time"; auxiliary coordinates $z_i\ge|x-a|$ force bends; the construction proceeds in episodes with auxiliary pairs; shared "clocks" keep the facet cost from multiplying; a "scheduler" system of inequalities coordinates the episodes; and Theorem 7.1 supplies the states used. See the paper for the exact construction and parameter choices.

## Formalization & Verification Status

- The repository's Lean scope notes (`lean/docs/380.md`) list statements for the negation of the polynomial Hirsch conjecture, superpolynomial edge diameter, the objective-gap bound, the low-dimensional-face move bound and the prescribed dimension and facet-excess bound. These notes were read here; the Lean code was not inspected or re-run.
- The preprint is not refereed; no independent expert verification is reported in the sources read.

## In-Browser Witness & Illustration

Hirsch-type statements bound the graph distance between vertices in terms of $n$ and $d$. A finite exhibit can show the objects: for a small simple polytope (a cube is simple, with $2d$ facets and diameter $d$) the graph and its diameter can be computed exactly. The distinction is between fixed small examples, where distances are small, and the asymptotic question of how diameter grows with $n$: superpolynomial growth cannot be seen from a small $n$. The paper's construction has dimension $n^{o(1)}$, which is large compared with any drawable example.

## Caveats & Scope Boundaries

- The result is for simple polytopes and concerns edge-path (and face-path) diameter. It gives no polynomial-time lower bound for simplex pivoting rules in general, and the implication to LP algorithms is limited to the paper's stated corollary on packing programs.
- The lower bound is for the graph diameter, not for LP solvability: LPs in the corollary are solved in polynomial time by other means.
- Unrefereed, with a repository-level caveat.

## BibTeX

```bibtex
@misc{OpenAI2026Hirsch,
  author = {{OpenAI}},
  title  = {Superpolynomial graph diameter of simple polytopes},
  year   = {2026},
  month  = nov,
  note   = {Preprint dated 24 November 2026},
  url    = {https://github.com/openai/math/tree/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026}
}
```
