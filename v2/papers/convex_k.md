---
id: "convex_k"
plate: 93
title: "Crossing Leaves"
paper_title: "New Computational Bounds for Convex k-gons: AI-Assisted Search and Flag Algebras"
paper_url: "https://arxiv.org/abs/2612.20719v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-15"
date_2: "2026-12-13"
lab: "Ilkyoo Choi et al."
lab_code: "ACADEMIC"
system: "AlphaEvolve, OpenEvolve and Fable 5.1 Extra"
ai_role: "Choi and colleagues used evolutionary coding agents to search for explicit planar configurations. They separately credit Fable 5.1 Extra for help with the six-gon construction and distinguish the flag-algebra lower bounds."
releases:
  - {"date":"2026-12-13","event":"arXiv:2612.20719v1 submitted at 12:52:35 UTC"}
  - {"date":"2026-12-15","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "Ilkyoo Choi"
  - "Bernard Lidický"
  - "Jeong Han Kim"
  - "Weonyoung Joo"
venue: "arXiv preprint (math.CO), v1, 28 pages"
doi: "10.48550/arXiv.2612.20719"
arxiv: "2612.20719"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#convex_k"
dossier_url: "https://aimath.lookmom.art/v2/papers/convex_k.md"
mcp_resource: "aimath://paper/convex_k"
source_url: "https://arxiv.org/pdf/2612.20719v1#page=1"
source_locator: "Abstract, Theorems 1.1–1.4 and the configuration summary in Table 3; the authors distinguish the two methods in the introduction."
---

# New Computational Bounds for Convex k-gons: AI-Assisted Search and Flag Algebras (Plate 93, "Crossing Leaves")

One-line result: The authors improve upper bounds on the minimum number of convex quadrilaterals for 55 point counts up to 100 and give additional polygon-density bounds.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 93 of 121 |
| Plate title | Crossing Leaves |
| Authors | Ilkyoo Choi · Bernard Lidický · Jeong Han Kim · Weonyoung Joo |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 28 pages |
| Timeline date | 2026-12-15 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 28 pages | https://arxiv.org/pdf/2612.20719v1 |
| Edition and citation | https://arxiv.org/abs/2612.20719v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

Put points in the plane with no three on a line. Every four either form a convex quadrilateral or have one point inside the triangle of the other three. How rarely can the first case occur?

## Formal Mathematical Statements

Write μₖ(n) for the minimum number of convex k-subsets of n points in general position. For k = 4 the count equals the number of crossings in the straight-line complete graph. Among 72 undetermined cases up to n = 100, the authors report improved upper bounds for 55 and match the previous best for 11 more.

## Proof & Construction Architecture

An explicit configuration provides an upper bound by direct counting. The search evolves code that generates and modifies those configurations. A different method, flag algebras, constrains the possible densities of smaller patterns to obtain asymptotic lower bounds for larger polygons.

## Formalization & Verification Status

Choi and colleagues used evolutionary coding agents to search for explicit planar configurations. They separately credit Fable 5.1 Extra for help with the six-gon construction and distinguish the flag-algebra lower bounds.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Call the five points on the parabola A through E from left to right and put P at (1/2, h). The five four-point sets without P are always convex. At h = 2, six of the ten sets containing P are convex as well. On the leaf ABCP the diagonals AC and BP cross at (−5/8, 5/4).

For a proper crossing, the endpoints of each segment must lie strictly on opposite sides of the other segment's line. The browser tests the signs of oriented areas. A chord through the sites at i and j has height (i + j)/2 − ij on the slider. Exact contact can therefore be distinguished from a crossing without a distance threshold.

At contact the full configuration is outside general position. The readout separates the affected four-point sets. Elsewhere the number of lifted leaves is the number of crossing edge pairs in this drawing of the complete graph. The experiment varies one site only; it supplies neither a minimum nor an asymptotic estimate.

## Caveats & Scope Boundaries

An improved construction need not be optimal. The finite four-point search is not a proof of the asymptotic lower bounds, and no emptiness condition is imposed on the polygons.

## BibTeX

```bibtex
@misc{convexk2026,
  author       = {Ilkyoo Choi and Bernard Lidický and Jeong Han Kim and Weonyoung Joo},
  title        = {{New Computational Bounds for Convex k-gons: AI-Assisted Search and Flag Algebras}},
  year         = {2026},
  eprint       = {2612.20719v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.20719v1}
}
```
