---
id: "ribbons"
plate: 6
title: "Two False Kisses"
paper_title: "Searching for ribbons with machine learning"
paper_url: "https://arxiv.org/abs/2304.09304v1"
paper_title_2: null
paper_url_2: null
date: "2023-04-20"
date_2: "2023-04-18"
lab: "Sergei Gukov et al."
lab_code: "ACADEMIC"
system: "Bayesian optimization and reinforcement learning"
ai_role: "Gukov, Halverson, Manolescu and Ruehle use Bayesian optimization and reinforcement learning to search for ribbon presentations. Successful move sequences give concrete topological evidence."
releases:
  - {"date":"2023-04-18","event":"arXiv:2304.09304v1 submitted at 21:12:56 UTC"}
  - {"date":"2023-04-20","event":"Public arXiv announcement in Geometric Topology (math.GT) · UTC date"}
authors:
  - "Sergei Gukov"
  - "James Halverson"
  - "Ciprian Manolescu"
  - "Fabian Ruehle"
venue: "arXiv preprint (math.GT), v1, 23 pages"
doi: "10.48550/arXiv.2304.09304"
arxiv: "2304.09304"
peer_reviewed: false
formalization: "The source is the original April 2023 manuscript. This entry distinguishes a successful construction from a statistical prediction. It does not report a new census."
status: "Original preprint. The paper reports explicit ribbon presentations, not a resolution of the smooth four-dimensional Poincaré conjecture."
domain: "Geometric Topology"
plate_url: "https://aimath.lookmom.art/v2/#ribbons"
dossier_url: "https://aimath.lookmom.art/v2/papers/ribbons.md"
mcp_resource: "aimath://paper/ribbons"
source_url: "https://arxiv.org/pdf/2304.09304v1#page=1"
source_locator: "Abstract and introduction for the small-knot count, independent results and the scope of the experiments; the method and results sections for band search."
---

# Searching for ribbons with machine learning (Plate 6, "Two False Kisses")

One-line result: Bayesian optimization and reinforcement learning found ribbon presentations for knots and eliminated candidates in a proposed approach to the smooth four-dimensional Poincaré problem.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 6 of 121 |
| Plate title | Two False Kisses |
| Authors | Sergei Gukov · James Halverson · Ciprian Manolescu · Fabian Ruehle |
| Field | Geometric Topology |
| Edition | arXiv preprint (math.GT), v1, 23 pages |
| Timeline date | 2023-04-20 · UTC arXiv announcement |
| Status | Original preprint. The paper reports explicit ribbon presentations, not a resolution of the smooth four-dimensional Poincaré conjecture. |
| Full text · PDF, 23 pages | https://arxiv.org/pdf/2304.09304v1 |
| Edition and citation | https://arxiv.org/abs/2304.09304v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

A knot can look tangled in a projection even when a short sequence of band operations exposes a very simple collection of circles. The challenge is to find the right bands rather than to assign a label to the picture.

## Formal Mathematical Statements

The authors report ribbon presentations for 1,705 knots with at most 14 crossings and experiments on diagrams with up to 70 crossings. They acknowledge independent results for the small-knot census. Their search also eliminates candidates in a proposed route to the smooth four-dimensional Poincaré problem.

## Proof & Construction Architecture

Choose bands, update the diagram and simplify. Reaching an unlink by a valid ribbon construction gives a witness that can be checked independently of the search policy. The two learning techniques guide which sequences to try.

## Formalization & Verification Status

Gukov, Halverson, Manolescu and Ruehle use Bayesian optimization and reinforcement learning to search for ribbon presentations. Successful move sequences give concrete topological evidence.

The source is the original April 2023 manuscript. This entry distinguishes a successful construction from a statistical prediction. It does not report a new census.

## In-Browser Witness & Illustration

The simplest band move in [the ribbon study](https://arxiv.org/abs/2304.09304v1) joins two components of an unlink. Here the disks have flat facing chords. One strip fills the gap between them. Trace its two free edges and the remaining arcs of the disks: they make one boundary. The glued chords are interior seams.

At station t the strip has horizontal coordinate 0.91(2t−1). Its other coordinates are (c(t) + v cos θ, v sin θ), where c(t) = 0.51 sin(2πt) sin²(πt), −w ≤ v ≤ w and θ = 2πh sin²(πt). The two hems have v = ±w. Dropping depth makes them coincide wherever cos θ vanishes. At h = 1/2 that happens at t = 1/4 and 3/4. Their separation in space is still 2w.

Distinct stations have distinct horizontal coordinates, and the disks lie outside the open strip. Reducing h to zero flattens the surface without an intersection. This example bounds an embedded disk throughout. It demonstrates the attachment and a projection effect, not the discovery of a nontrivial ribbon knot.

## Caveats & Scope Boundaries

A search that stops without a witness does not establish that a knot is not ribbon. Neither the smooth four-dimensional Poincaré conjecture nor the general slice–ribbon problem is decided by these experiments.

## BibTeX

```bibtex
@misc{ribbons2023,
  author       = {Sergei Gukov and James Halverson and Ciprian Manolescu and Fabian Ruehle},
  title        = {{Searching for ribbons with machine learning}},
  year         = {2023},
  eprint       = {2304.09304v1},
  archivePrefix = {arXiv},
  primaryClass = {math.GT},
  url          = {https://arxiv.org/abs/2304.09304v1}
}
```
