---
id: "cubic_growth"
plate: 81
title: "The Fourth Cube"
paper_title: "The dimension growth conjecture in degree three"
paper_url: "https://arxiv.org/abs/2612.12301v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-09"
date_2: "2026-12-08"
lab: "Junbin Huang et al."
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT 6.2"
ai_role: "Huang and Liu disclose the use of ChatGPT 6.2 in developing the proof. The first version explicitly says that edition was not intended for submission to a journal."
releases:
  - {"date":"2026-12-08","event":"arXiv:2612.12301v1 submitted at 01:34:01 UTC"}
  - {"date":"2026-12-09","event":"Public arXiv announcement in Number Theory (math.NT) · UTC date"}
  - {"date":"2026-12-10","event":"Authors submit a revised manuscript to arXiv; v1 remains the displayed source"}
authors:
  - "Junbin Huang"
  - "Chunhui Liu"
venue: "arXiv preprint (math.NT), v1, 169 pages"
doi: "10.48550/arXiv.2612.12301"
arxiv: "2612.12301"
peer_reviewed: false
formalization: "The authors of v2 report verification of the main results in Lean 4. This reader preserves v1 as the original edition. The studio has not independently replayed the formal sources."
status: "Original preprint. The authors report Lean verification of the main results in a later revision."
domain: "Number Theory"
plate_url: "https://aimath.lookmom.art/v2/#cubic_growth"
dossier_url: "https://aimath.lookmom.art/v2/papers/cubic_growth.md"
mcp_resource: "aimath://paper/cubic_growth"
source_url: "https://arxiv.org/pdf/2612.12301v1#page=1"
source_locator: "v1, Theorem 1.1, equation (1.1), §1.1 and §14. The version history and comments on v2 report the additional check."
---

# The dimension growth conjecture in degree three (Plate 81, "The Fourth Cube")

One-line result: The authors prove the dimension-growth bound for integral projective cubics over a fixed number field.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 81 of 121 |
| Plate title | The Fourth Cube |
| Authors | Junbin Huang · Chunhui Liu |
| Field | Number Theory |
| Edition | arXiv preprint (math.NT), v1, 169 pages |
| Timeline date | 2026-12-09 · UTC arXiv announcement |
| Status | Original preprint. The authors report Lean verification of the main results in a later revision. |
| Full text · PDF, 169 pages | https://arxiv.org/pdf/2612.12301v1 |
| Edition and citation | https://arxiv.org/abs/2612.12301v1 |
| CC0 1.0 | https://creativecommons.org/publicdomain/zero/1.0/ |
| Revised edition with Lean verification report | https://arxiv.org/abs/2612.12301v2 |

## Abstract & Main Result

Height measures the arithmetic size of a point, not its position on a plotted surface. The aim is to count all points up to a height limit with an exponent governed by dimension.

## Formal Mathematical Statements

In the cubic case, fix a number field K, an ambient projective dimension and ε > 0. For an integral projective variety X of dimension d and degree three the paper gives N_K(X,B) ≤ C B^(d+ε) for B ≥ 2, in its height normalization. The constant is uniform in the defining equations.

## Proof & Construction Architecture

The proof reduces to hypersurfaces and uses sections whose defining coefficients are controlled by height. It separates proper intersections from subspaces contained in the cubic, and treats cones separately. Section 14 assembles these estimates into the uniform statement.

## Formalization & Verification Status

Huang and Liu disclose the use of ChatGPT 6.2 in developing the proof. The first version explicitly says that edition was not intended for submission to a journal.

The authors of v2 report verification of the main results in Lean 4. This reader preserves v1 as the original edition. The studio has not independently replayed the formal sources.

## In-Browser Witness & Illustration

This finite count uses the smooth cubic **a³ + b³ + c³ + d³ = 0** in projective three-space over the rationals. Remove common factors and fix the first nonzero coordinate positive. For each triple the browser looks up the missing cube and sorts the primitive solutions by their maximum absolute coordinate H.

The three differences of pair sums give a direction. Both signs are drawn at radius H/16 but counted once. On the cubic, equality of two pair sums forces that common sum to vanish: the sum of the cubes in a pair has the sign of its sum. The three coordinate planes therefore pick out exactly the three opposite-pair lines.

At **H ≤ 6** there are 165 points. The 24 off the lines come from 3³ + 4³ + 5³ = 6³. This single surface and the cutoff at 16 illustrate the counting question, not the source’s general dimension growth result.

## Caveats & Scope Boundaries

The exponent is an upper bound, not an asymptotic formula for each cubic. The displayed manuscript is the original v1; the substantially longer formalization update is linked separately.

## BibTeX

```bibtex
@misc{cubicgrowth2026,
  author       = {Junbin Huang and Chunhui Liu},
  title        = {{The dimension growth conjecture in degree three}},
  year         = {2026},
  eprint       = {2612.12301v1},
  archivePrefix = {arXiv},
  primaryClass = {math.NT},
  url          = {https://arxiv.org/abs/2612.12301v1}
}
```
