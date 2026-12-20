---
id: "four_spheres"
plate: 107
title: "Four Equators"
paper_title: "Existence of four embedded minimal spheres in S³ with an arbitrary metric"
paper_url: "https://arxiv.org/abs/2612.25007v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-16"
date_2: "2026-12-15"
lab: "Zhichao Wang et al."
lab_code: "ACADEMIC"
system: "OpenAI GPT 6.3 Astra"
ai_role: "Wang and Zhou describe GPT 6.3 Astra working on their unfinished two-to-three step, obtaining a key identification and continuing the remaining constructions. The iterative min-max scheme builds on their earlier work."
releases:
  - {"date":"2026-12-15","event":"arXiv:2612.25007v1 submitted at 18:07:12 UTC"}
  - {"date":"2026-12-16","event":"Public arXiv announcement in Differential Geometry (math.DG) · UTC date"}
authors:
  - "Zhichao Wang"
  - "Xin Zhou"
venue: "arXiv preprint (math.DG), v1, 9 pages"
doi: "10.48550/arXiv.2612.25007"
arxiv: "2612.25007"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Differential Geometry"
plate_url: "https://aimath.lookmom.art/v2/#four_spheres"
dossier_url: "https://aimath.lookmom.art/v2/papers/four_spheres.md"
mcp_resource: "aimath://paper/four_spheres"
source_url: "https://arxiv.org/pdf/2612.25007v1#page=1"
source_locator: "Pages 1–2 for the statement and min-max setup; the AI usage and repository paragraphs before §2."
---

# Existence of four embedded minimal spheres in S³ with an arbitrary metric (Plate 107, "Four Equators")

One-line result: The authors report at least four distinct embedded minimal two-spheres for every Riemannian metric on the three-sphere.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 107 of 121 |
| Plate title | Four Equators |
| Authors | Zhichao Wang · Xin Zhou |
| Field | Differential Geometry |
| Edition | arXiv preprint (math.DG), v1, 9 pages |
| Timeline date | 2026-12-16 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 9 pages | https://arxiv.org/pdf/2612.25007v1 |
| Edition and citation | https://arxiv.org/abs/2612.25007v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |
| Authors’ extended exposition | https://github.com/xinzhou02/FourSphere |

## Abstract & Main Result

A minimal sphere is a surface at which area is stationary under small variations. It need not be the smallest surface in sight. The question asks how many geometrically distinct such surfaces must exist on a curved three-sphere.

## Formal Mathematical Statements

For every Riemannian metric g on S³, the authors report at least four distinct embedded minimal two-spheres in (S³,g), addressing Yau’s four minimal spheres conjecture.

## Proof & Construction Architecture

The paper uses successive relative min-max constructions. Varying a family of surfaces produces a critical surface; the issue at later stages is to identify the limit well enough to prove that it adds a different sphere. The short report links a fuller exposition.

## Formalization & Verification Status

Wang and Zhou describe GPT 6.3 Astra working on their unfinished two-to-three step, obtaining a key identification and continuing the remaining constructions. The iterative min-max scheme builds on their earlier work.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

For the unit round metric, choose four hyperplanes through the origin in four dimensions. Their equations are w = dx, w = dy, w = −dx and w = −dy. Intersecting each with the unit three-sphere gives an embedded equator. Reflection fixes the equator and reverses its normal. Its second fundamental form must therefore be zero, a stronger condition than zero mean curvature.

In stereographic coordinates (X,Y,Z) = (x,y,z)/(1 − w) each image has radius √(1 + d²) and centre d units along one of the four horizontal directions. At d = 3/4 the radius is 5/4 and the farthest tips are 2 units from the origin. Subtract two image equations to obtain the plane of their shared circle. The six circles all meet at Z = ±1 on the vertical axis.

The four equators are distinct as long as d is positive. Their round areas are equal even though their images grow as the ruler moves. The round metric admits infinitely many such equators. The paper concerns at least four embedded minimal spheres for every metric; the drawing does not perform its min-max construction.

## Caveats & Scope Boundaries

At least four is not exactly four. The claim does not require disjointness, roundness or stability, and the four surfaces are not four copies of the ambient three-sphere.

## BibTeX

```bibtex
@misc{fourspheres2026,
  author       = {Zhichao Wang and Xin Zhou},
  title        = {{Existence of four embedded minimal spheres in S³ with an arbitrary metric}},
  year         = {2026},
  eprint       = {2612.25007v1},
  archivePrefix = {arXiv},
  primaryClass = {math.DG},
  url          = {https://arxiv.org/abs/2612.25007v1}
}
```
