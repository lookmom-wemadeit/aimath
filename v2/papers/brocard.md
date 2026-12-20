---
id: "brocard"
plate: 110
title: "One Tile Left"
paper_title: "A Lean Proof of the Brocard-Ramanujan Conjecture"
paper_url: "https://arxiv.org/abs/2612.26449v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-17"
date_2: "2026-12-16"
lab: "Florent Tariolle"
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.3 Astra and Anthropic Claude"
ai_role: "Florent Tariolle identified a possible spectral route. He credits GPT-6.3 Astra agents with adapting the argument and formalizing it, and describes Claude’s contribution to the port separately."
releases:
  - {"date":"2026-12-16","event":"arXiv:2612.26449v1 submitted at 12:12:19 UTC"}
  - {"date":"2026-12-17","event":"Public arXiv announcement in Number Theory (math.NT) · UTC date"}
authors:
  - "Florent Tariolle"
venue: "arXiv preprint (math.NT), v1, 9 pages"
doi: "10.48550/arXiv.2612.26449"
arxiv: "2612.26449"
peer_reviewed: false
formalization: "Tariolle reports that the classification is checked in Lean 4 with its three standard axioms. This is the author’s account of the kernel checks, not an independent replay or peer review by the studio."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Number Theory"
plate_url: "https://aimath.lookmom.art/v2/#brocard"
dossier_url: "https://aimath.lookmom.art/v2/papers/brocard.md"
mcp_resource: "aimath://paper/brocard"
source_url: "https://arxiv.org/pdf/2612.26449v1#page=1"
source_locator: "Theorem 1 and strategy on page 1; the paper-to-Lean correspondence, checks and AI account on pages 7–8."
---

# A Lean Proof of the Brocard-Ramanujan Conjecture (Plate 110, "One Tile Left")

One-line result: The preprint reports a Lean proof that n! + 1 is a square precisely for n = 4, 5 and 7 among the nonnegative integers.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 110 of 121 |
| Plate title | One Tile Left |
| Author | Florent Tariolle |
| Field | Number Theory |
| Edition | arXiv preprint (math.NT), v1, 9 pages |
| Timeline date | 2026-12-17 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 9 pages | https://arxiv.org/pdf/2612.26449v1 |
| Edition and citation | https://arxiv.org/abs/2612.26449v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

The three small hits are easy to check: 24 + 1, 120 + 1 and 5040 + 1 give 25, 121 and 5041. The problem is to exclude every larger factorial, not just to extend a search.

## Formal Mathematical Statements

Theorem 1 states that for a nonnegative integer n, n! + 1 = m² has an integer solution exactly at n ∈ {4, 5, 7}. The nonnegative roots are 5, 11 and 71.

## Proof & Construction Architecture

Write n! = (m − 1)(m + 1). The proof combines a spectral estimate with bounds on how prime powers can split between these neighbouring even factors. It derives n < 1,000,000. A finite modular certificate then excludes every integer from 8 to 999,999 inclusive.

## Formalization & Verification Status

Florent Tariolle identified a possible spectral route. He credits GPT-6.3 Astra agents with adapting the argument and formalizing it, and describes Claude’s contribution to the port separately.

Tariolle reports that the classification is checked in Lean 4 with its three standard axioms. This is the author’s account of the kernel checks, not an independent replay or peer review by the studio.

## In-Browser Witness & Illustration

Try the frame at 6. Each quarter of 720 supplies 180 tiles. A 13 by 14 vane needs 182, so two cells stay empty at each of four corners. With the white centre tile included, the count is 721, eight below 27².

For each integer n from 4 through 8 the page computes q = n!/4 and a = floor(√q). A square root of n! + 1 would have to be odd, say 2b + 1. Then q = b(b + 1), so b² ≤ q < (b + 1)² forces b = a. The four-vane pattern checks exactly that candidate, using (2a + 1)² = 4a(a + 1) + 1.

The ruler changes the cut at the halfway mark, rounding up. The changing folds do not interpolate the arithmetic. The five cuts give exact fits at 4, 5 and 7; the browser neither bounds larger n nor checks the general proof reported in the paper.

## Caveats & Scope Boundaries

Checking residues over a small window is not the global argument. The author explicitly distinguishes the spectral input from a proof conditional on the abc conjecture.

## BibTeX

```bibtex
@misc{brocard2026,
  author       = {Florent Tariolle},
  title        = {{A Lean Proof of the Brocard-Ramanujan Conjecture}},
  year         = {2026},
  eprint       = {2612.26449v1},
  archivePrefix = {arXiv},
  primaryClass = {math.NT},
  url          = {https://arxiv.org/abs/2612.26449v1}
}
```
