---
id: "four_ranks"
plate: 114
title: "The Fourth Fold"
paper_title: "Four ranks suffice for optimal additive distortion"
paper_url: "https://arxiv.org/abs/2612.27412v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-18"
date_2: "2026-12-16"
lab: "Joshua Nunley"
lab_code: "ACADEMIC"
system: "OpenAI Codex"
ai_role: "Joshua Nunley attributes proof development and manuscript drafting to OpenAI Codex. Section 8 distinguishes that work from the computational checks and describes the supporting files."
releases:
  - {"date":"2026-12-16","event":"arXiv:2612.27412v1 submitted at 19:07:58 UTC"}
  - {"date":"2026-12-18","event":"Public arXiv announcement in Computer Science and Game Theory (cs.GT) · UTC date"}
authors:
  - "Joshua Nunley"
venue: "arXiv preprint (cs.GT), v1, 21 pages"
doi: "10.48550/arXiv.2612.27412"
arxiv: "2612.27412"
peer_reviewed: false
formalization: "The author provides verification code, a voting algorithm and exact results for specified electorate sizes. The studio has not rerun those computations."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Computer Science and Game Theory"
plate_url: "https://aimath.lookmom.art/v2/#four_ranks"
dossier_url: "https://aimath.lookmom.art/v2/papers/four_ranks.md"
mcp_resource: "aimath://paper/four_ranks"
source_url: "https://arxiv.org/pdf/2612.27412v1#page=1"
source_locator: "Abstract and introduction; §8 for AI use, verification code and exact finite checks."
---

# Four ranks suffice for optimal additive distortion (Plate 114, "The Fourth Fold")

One-line result: A rule using the top four ranks attains the optimal uniform additive welfare-loss bound; rules restricted to three ranks cannot.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 114 of 121 |
| Plate title | The Fourth Fold |
| Author | Joshua Nunley |
| Field | Computer Science and Game Theory |
| Edition | arXiv preprint (cs.GT), v1, 21 pages |
| Timeline date | 2026-12-18 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 21 pages | https://arxiv.org/pdf/2612.27412v1 |
| Edition and citation | https://arxiv.org/abs/2612.27412v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

The first choice on a ballot might beat the second by almost nothing or by almost everything. A lottery over candidates has to perform well without knowing which of these readings is correct.

## Formal Mathematical Statements

With nonnegative utilities summing to at most one per voter, the paper gives a rule using the first four ranks with worst-case loss in mean utility at most 0.2783015936… . No rule can improve that uniform bound even with complete rankings. Three ranks force loss at least 2/7 on some instance.

## Proof & Construction Architecture

A linear program computes a lottery. The upper bound controls its loss over utilities compatible with the ballots. The matching lower bound uses elections approaching the extremal loss, including profiles with only three candidates.

## Formalization & Verification Status

Joshua Nunley attributes proof development and manuscript drafting to OpenAI Codex. Section 8 distinguishes that work from the computational checks and describes the supporting files.

The author provides verification code, a voting algorithm and exact results for specified electorate sizes. The studio has not rerun those computations.

## In-Browser Witness & Illustration

Start with the three prefixes ADE, BDE and CDE from Section 2.3. For the second fan add the fourth choices B, C and A in that order. With five candidates the fourth choice also identifies the last. The page evaluates both reports at the same lottery, giving D probability t = x/35, A, B and C equal shares of the remainder, and E zero.

For each reported rival at rank j, divide the probability of electing someone below it by j. Splitting a unit of utility equally through that rank attains the value. With s ranks known, an omitted rival can be next, so its contribution is the probability of the other omitted names divided by s + 1. Average each rival's contributions over the three ballots, then take the maximum.

The A, B and C blades have length proportional to (5 + t)/18 with three ranks and (3 + t)/12 with four. D gives (1 − t)/3 and E gives 2(1 − t)/9 in both. The increasing and decreasing terms balance at t = 1/7 and t = 1/5 respectively. These are minima along the displayed family for these reports, not the universal four-rank guarantee.

## Caveats & Scope Boundaries

This is additive welfare loss, not a ratio or an election prediction. The separate fixed-electorate equality in the paper has a condition of at least 35 voters; it should not be conflated with the uniform bound.

## BibTeX

```bibtex
@misc{fourranks2026,
  author       = {Joshua Nunley},
  title        = {{Four ranks suffice for optimal additive distortion}},
  year         = {2026},
  eprint       = {2612.27412v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.GT},
  url          = {https://arxiv.org/abs/2612.27412v1}
}
```
