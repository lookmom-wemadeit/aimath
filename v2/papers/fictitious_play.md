---
id: "fictitious_play"
plate: 63
title: "Odd Turns"
paper_title: "Polynomial Dimension Dependence for Fictitious Play Convergence"
paper_url: "https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/fictitious_play_convergence/Fictitious_Play_Convergence.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-11-24"
date_2: null
lab: "Google Research"
lab_code: "GOOGLE"
system: "Google Cogentic · Gemini 4"
ai_role: "The manuscript attributes the main result to Cogentic running with Gemini 4. Its first-page note identifies the automated contribution."
releases:
  - {"date":"2026-11-24","event":"Public repository release of the research manuscript · UTC date"}
  - {"date":"2026-12-18","event":"Google Research describes Cogentic and its programme of mathematical proof discovery"}
authors:
  - "Cogentic"
venue: "Google Research · Cogentic research manuscript, 32 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Learning in games"
plate_url: "https://aimath.lookmom.art/v2/#fictitious_play"
dossier_url: "https://aimath.lookmom.art/v2/papers/fictitious_play.md"
mcp_resource: "aimath://paper/fictitious_play"
source_url: "https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/fictitious_play_convergence/Fictitious_Play_Convergence.pdf#page=1"
source_locator: "The opening abstract and AI credit on page 1; see the linked original manuscript for the complete argument."
---

# Polynomial Dimension Dependence for Fictitious Play Convergence (Plate 63, "Odd Turns")

One-line result: The preprint constructs games of quadratic size in a parameter d where the fictitious-play gap decays no faster than order T^(−1/(d+1)) despite fixed tie-breaking.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 63 of 121 |
| Plate title | Odd Turns |
| Credited system | Cogentic |
| Field | Learning in games |
| Edition | Google Research · Cogentic research manuscript, 32 pages |
| Timeline date | 2026-11-24 · research release |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 32 pages | https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/fictitious_play_convergence/Fictitious_Play_Convergence.pdf |
| Edition and citation | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/fictitious_play_convergence/Fictitious_Play_Convergence.pdf |
| Cogentic project note | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/fictitious_play_convergence/README.md |
| Google Research · overview | https://research.google/blog/mathematical-proof-discovery-with-gemini/ |

## Abstract & Main Result

In fictitious play both players respond to the opponent’s accumulated history. The averages can move toward equilibrium while doing so exceedingly slowly. Is deliberate manipulation of ties responsible for the slowdown?

## Formal Mathematical Statements

For every integer d ≥ 1 the preprint constructs a rational skew-symmetric game of total dimension 4d² + 14d − 10. With the stated initialization and fixed lexicographic rule, the empirical gap is at least κ_d T^(−1/(d+1)) for all sufficiently large T, with no ties after the first round.

## Proof & Construction Architecture

A run-and-reset construction embeds one previous game inside the next. This keeps the total size quadratic in the depth while extending the time required to improve the averages. A lower bound on the remaining gap gives an obstruction to fast convergence.

## Formalization & Verification Status

The manuscript attributes the main result to Cogentic running with Gemini 4. Its first-page note identifies the automated contribution.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Take the half-strength rock-paper-scissors core in §2.2. Definition 3 with zero initial utilities and D = 2 adds 2 and the offsets (3,2,1)/24. Normalize by 51/24. The resulting matrix **51A** has first column (0,51,50,49), opposite first row and core entries 0, ±12.

Start both count vectors at zero. Each player takes the first best response to the other’s previous counts. Since A is skew-symmetric they choose the same action. Add its column of 51A to the running score vector. After T rounds the empirical duality gap is twice the largest score divided by **51T**. The clasp interpolates only for drawing; the readout rounds T down.

After Start, the first nine runs last 1, 3, 5, 7, 9, 11, 13, 15 and 17 rounds. At **T = 82** the counts are (1,21,27,33), Rock leads by 2 integer units and the gap is **1/17**. This finite trace shows the base game with its opening action. It does not simulate the recursive games or establish their asymptotic lower bound.

## Caveats & Scope Boundaries

A slow rate is not a proof that the process never converges. The bound is a worst-case one for simultaneous discrete-time fictitious play, not a rate for every learning rule.

## BibTeX

```bibtex
@misc{fictitiousplay2026,
  author       = {{Cogentic}},
  title        = {{Polynomial Dimension Dependence for Fictitious Play Convergence}},
  year         = {2026},
  howpublished = {Google Research · Cogentic research manuscript, 32 pages},
  url          = {https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/fictitious_play_convergence/Fictitious_Play_Convergence.pdf}
}
```
