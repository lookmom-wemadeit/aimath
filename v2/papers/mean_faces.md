---
id: "mean_faces"
plate: 73
title: "Average Shell"
paper_title: "Monotonicity of Expected Face Numbers of Random Polytopes in R3"
paper_url: "https://arxiv.org/abs/2612.05819v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-04"
date_2: "2026-12-03"
lab: "Dror Aiger"
lab_code: "ACADEMIC"
system: "Gemini 4 Carbon"
ai_role: "Dror Aiger credits an experimental harness built on Gemini 4 Carbon with finding the proof."
releases:
  - {"date":"2026-12-03","event":"arXiv:2612.05819v1 submitted at 14:37:48 UTC"}
  - {"date":"2026-12-04","event":"Public arXiv announcement in Metric Geometry (math.MG) · UTC date"}
authors:
  - "Dror Aiger"
venue: "arXiv preprint (math.MG), v1, 18 pages"
doi: "10.48550/arXiv.2612.05819"
arxiv: "2612.05819"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Metric Geometry"
plate_url: "https://aimath.lookmom.art/v2/#mean_faces"
dossier_url: "https://aimath.lookmom.art/v2/papers/mean_faces.md"
mcp_resource: "aimath://paper/mean_faces"
source_url: "https://arxiv.org/pdf/2612.05819v1#page=1"
source_locator: "Abstract and introduction on the expected increment, Efron’s identity, the cumulative moment estimate and the AI contribution."
---

# Monotonicity of Expected Face Numbers of Random Polytopes in R3 (Plate 73, "Average Shell")

One-line result: The expected numbers of vertices, edges and facets of the convex hull of n independent uniform samples in a three-dimensional convex body increase strictly for n ≥ 4.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 73 of 121 |
| Plate title | Average Shell |
| Author | Dror Aiger |
| Field | Metric Geometry |
| Edition | arXiv preprint (math.MG), v1, 18 pages |
| Timeline date | 2026-12-04 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 18 pages | https://arxiv.org/pdf/2612.05819v1 |
| Edition and citation | https://arxiv.org/abs/2612.05819v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

Adding a point can hide an entire patch of a polytope beneath new faces. That makes the question probabilistic: over all independent uniform samples, is the loss outweighed by the new extreme point?

## Formal Mathematical Statements

Let Pₙ be the convex hull of n independent uniform points in a convex body in ℝ³. For n ≥ 4 the expected vertex count increases by more than (n − 1)/2^(n−2). The expected edge and facet counts also increase strictly.

## Proof & Construction Architecture

Efron’s identity relates the probability that the next sample lies outside the hull to the expected number of vertices. The paper estimates the resulting missing-volume expression. General position gives triangular facets almost surely, so Euler’s relation transfers the vertex inequality to the other face numbers.

## Formalization & Verification Status

Dror Aiger credits an experimental harness built on Gemini 4 Carbon with finding the proof.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Use O = (0,0,0), the three axis points A, B, C at distance 10, D = (10,10,10) and E = (1,2,3). No four are coplanar. The sign of an integer determinant tells which side of a candidate face each other site occupies. The browser collects the supporting triangles, then counts their distinct edges and vertices.

Every four-site set gives a tetrahedron. Of the six five-site sets, removing A or D leaves E inside a tetrahedron. The other four give triangular bipyramids. Their combined counts are 28 vertices, 48 edges and 32 facets. With all six sites the hull has five vertices, nine edges and six facets.

These means give equal weight to subsets of one finite configuration. Adding E to OABCD leaves that particular hull unchanged. The source concerns strict growth in expectation for independent draws from a convex body; the example neither samples that law nor proves its bound.

## Caveats & Scope Boundaries

This is an expectation over random samples, not monotonicity along every individual history. It is a result in dimension three for the specified sampling law.

## BibTeX

```bibtex
@misc{meanfaces2026,
  author       = {Dror Aiger},
  title        = {{Monotonicity of Expected Face Numbers of Random Polytopes in R3}},
  year         = {2026},
  eprint       = {2612.05819v1},
  archivePrefix = {arXiv},
  primaryClass = {math.MG},
  url          = {https://arxiv.org/abs/2612.05819v1}
}
```
