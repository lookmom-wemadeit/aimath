---
id: "denjoy"
plate: 94
title: "Two Ends, One Edge"
paper_title: "The Denjoy-Wolff Theorem for Hilbert Geometries"
paper_url: "https://arxiv.org/abs/2612.21224v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-15"
date_2: "2026-12-13"
lab: "Bas Lemmens et al."
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT 6 Astra and 6.1 Sol"
ai_role: "Lemmens and Walsh credit ChatGPT 6 Astra and 6.1 Sol with the main argument. They explicitly describe correcting the initial sketch, filling in details and checking the cited literature."
releases:
  - {"date":"2026-12-13","event":"arXiv:2612.21224v1 submitted at 23:01:30 UTC"}
  - {"date":"2026-12-15","event":"Public arXiv announcement in Metric Geometry (math.MG) · UTC date"}
authors:
  - "Bas Lemmens"
  - "Cormac Walsh"
venue: "arXiv preprint (math.MG), v1, 13 pages"
doi: "10.48550/arXiv.2612.21224"
arxiv: "2612.21224"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Metric Geometry"
plate_url: "https://aimath.lookmom.art/v2/#denjoy"
dossier_url: "https://aimath.lookmom.art/v2/papers/denjoy.md"
mcp_resource: "aimath://paper/denjoy"
source_url: "https://arxiv.org/pdf/2612.21224v1#page=1"
source_locator: "Abstract, equation (1.1), the main theorem and the AI statement following the introduction."
---

# The Denjoy-Wolff Theorem for Hilbert Geometries (Plate 94, "Two Ends, One Edge")

One-line result: All accumulation points of all orbits of a fixed-point-free nonexpansive map in a finite-dimensional Hilbert geometry lie in one convex subset of the boundary.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 94 of 121 |
| Plate title | Two Ends, One Edge |
| Authors | Bas Lemmens · Cormac Walsh |
| Field | Metric Geometry |
| Edition | arXiv preprint (math.MG), v1, 13 pages |
| Timeline date | 2026-12-15 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 13 pages | https://arxiv.org/pdf/2612.21224v1 |
| Edition and citation | https://arxiv.org/abs/2612.21224v1 |
| CC BY-NC-ND 4.0 | https://creativecommons.org/licenses/by-nc-nd/4.0/ |

## Abstract & Main Result

Iteration never increases Hilbert distance. With no fixed point inside the domain, orbits can accumulate only on its boundary. Could different starting points nevertheless be drawn to incompatible sides?

## Formal Mathematical Statements

For a fixed-point-free nonexpansive self-map of a finite-dimensional Hilbert geometry D, the authors obtain a convex subset of ∂D containing the accumulation points of every forward orbit. This answers a question posed independently by Karlsson and Nussbaum.

## Proof & Construction Architecture

Hilbert distance is defined by the cross-ratio of the two interior points and the ends of their chord. The argument exploits boundary geometry to constrain all accumulation points together. Importantly, the containing convex set must stay on the boundary, not pass through the interior.

## Formalization & Verification Status

Lemmens and Walsh credit ChatGPT 6 Astra and 6.1 Sol with the main argument. They explicitly describe correcting the initial sketch, filling in details and checking the cited literature.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Start with positive coordinates summing to one. Swap x and y, double both and divide all three coordinates by the new sum. In the triangle the Hilbert distance is the largest log coordinate ratio minus the smallest, up to a conventional scale. Swapping permutes the ratios, and normalising adds a common offset to their logarithms. The distance stays fixed even as z/(x+y) halves.

The mint centre strand starts at (3,1,32)/36. Its even steps approach (3/4,1/4,0) and its odd steps approach (1/4,3/4,0). At step 4 its height is 1/3; at step 8 it is 1/33. No finite step lands on the edge. The lifted arcs are visual joins between discrete visits.

Other starting shares give other pairs, all on the same convex edge. A share of one half gives just one limit. This is a single fixed-point-free isometry, not a proof for arbitrary Hilbert geometries.

## Caveats & Scope Boundaries

A flat part of the boundary may contain many points. The conclusion is not convergence to a single universal point for an arbitrary convex domain, nor is the metric ordinary Euclidean distance.

## BibTeX

```bibtex
@misc{denjoy2026,
  author       = {Bas Lemmens and Cormac Walsh},
  title        = {{The Denjoy-Wolff Theorem for Hilbert Geometries}},
  year         = {2026},
  eprint       = {2612.21224v1},
  archivePrefix = {arXiv},
  primaryClass = {math.MG},
  url          = {https://arxiv.org/abs/2612.21224v1}
}
```
