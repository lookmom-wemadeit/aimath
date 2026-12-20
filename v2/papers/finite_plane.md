---
id: "finite_plane"
plate: 78
title: "The Seventh Thread"
paper_title: "A solution to the Erdős-Evans-Welsh problem"
paper_url: "https://arxiv.org/abs/2612.09330v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-08"
date_2: "2026-12-06"
lab: "G. Conant et al."
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT"
ai_role: "Conant, Freitag, Mubayi and Terry report finding the proof with ChatGPT. They identify the earlier semifield construction of Kantor and Williams as an essential ingredient."
releases:
  - {"date":"2026-12-06","event":"arXiv:2612.09330v1 submitted at 02:48:28 UTC"}
  - {"date":"2026-12-08","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "G. Conant"
  - "J. Freitag"
  - "D. Mubayi"
  - "C. Terry"
venue: "arXiv preprint (math.CO), v1, 12 pages"
doi: "10.48550/arXiv.2612.09330"
arxiv: "2612.09330"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#finite_plane"
dossier_url: "https://aimath.lookmom.art/v2/papers/finite_plane.md"
mcp_resource: "aimath://paper/finite_plane"
source_url: "https://arxiv.org/pdf/2612.09330v1#page=1"
source_locator: "Abstract and Theorem 1.2; §§2.2 and 2.4 on semifields and the construction."
---

# A solution to the Erdős-Evans-Welsh problem (Plate 78, "The Seventh Thread")

One-line result: Every finite partial plane embeds in a finite projective plane.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 78 of 121 |
| Plate title | The Seventh Thread |
| Authors | G. Conant · J. Freitag · D. Mubayi · C. Terry |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 12 pages |
| Timeline date | 2026-12-08 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 12 pages | https://arxiv.org/pdf/2612.09330v1 |
| Edition and citation | https://arxiv.org/abs/2612.09330v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Two points of a partial plane need not yet have a named line between them. Completing all such missing joins and intersections is easy if there is no size limit. The point here is that a finite host always suffices.

## Formal Mathematical Statements

Theorem 1.2 embeds every finite partial plane in an affine plane coordinatized by a finite semifield of characteristic two. Passing to its projective completion gives the stated answer to the Erdős–Evans–Welsh problem.

## Proof & Construction Architecture

The construction needs room to realize the prescribed incidences while keeping the prescribed nonincidences apart. The paper uses the Kantor–Williams family of semifields, which relaxes the associative field structure while retaining enough geometry to build an affine plane.

## Formalization & Verification Status

Conant, Freitag, Mubayi and Terry report finding the proof with ChatGPT. They identify the earlier semifield construction of Kantor and Williams as an essential ingredient.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Read each label from 1 to 7 as a nonzero three-bit vector. Over the field of two elements a line consists of a, b and their bitwise exclusive-or. The corners 4, 1, 2 and the centre 7 give four points with no three collinear. Restrict their six joining lines to these four columns to get the starting partial plane.

At the first stitch, 1 and 2 have the same bitwise sum as 4 and 7: both give 3. The next two stitches similarly supply 6 and 5. The six lines now have 18 incidences, but no two of the new points have a join. A single line through 3, 6 and 5 supplies all three joins, bringing the count to 21.

The browser checks both kinds of pairs in the incidence table. At the last stop all 21 point pairs and all 21 line pairs have a unique join or meeting point. The example preserves the original incidences and non-incidences. It covers only this four-point input.

## Caveats & Scope Boundaries

The host may contain many new points and lines. This is not a claim that every partial plane embeds in a plane over an ordinary finite field.

## BibTeX

```bibtex
@misc{finiteplane2026,
  author       = {G. Conant and J. Freitag and D. Mubayi and C. Terry},
  title        = {{A solution to the Erdős-Evans-Welsh problem}},
  year         = {2026},
  eprint       = {2612.09330v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.09330v1}
}
```
