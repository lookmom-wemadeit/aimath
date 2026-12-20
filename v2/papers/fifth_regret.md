---
id: "fifth_regret"
plate: 68
title: "The Fifth Fold"
paper_title: "An Exact Polynomial-Time Algorithm for 1/5-Approximate Nash Equilibria in Bimatrix Games"
paper_url: "https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/bimatrix_nash_equilibrium/paper.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-11-25"
date_2: null
lab: "Google Research"
lab_code: "GOOGLE"
system: "Google Cogentic · Gemini 4"
ai_role: "The opening disclosure credits the Cogentic system with producing the proof using Gemini 4 after an initial prompt from the researchers."
releases:
  - {"date":"2026-11-25","event":"Public repository release of the research manuscript · UTC date"}
  - {"date":"2026-12-18","event":"Google Research describes Cogentic and its programme of mathematical proof discovery"}
authors:
  - "Cogentic"
venue: "Google Research · Cogentic research manuscript, 41 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "The release reports a Lean 4 formalization. The studio has not independently replayed it. The displayed source is the natural-language manuscript."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Algorithmic game theory"
plate_url: "https://aimath.lookmom.art/v2/#fifth_regret"
dossier_url: "https://aimath.lookmom.art/v2/papers/fifth_regret.md"
mcp_resource: "aimath://paper/fifth_regret"
source_url: "https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/bimatrix_nash_equilibrium/paper.pdf#page=1"
source_locator: "The opening abstract and AI credit on page 1; see the linked original manuscript for the complete argument."
---

# An Exact Polynomial-Time Algorithm for 1/5-Approximate Nash Equilibria in Bimatrix Games (Plate 68, "The Fifth Fold")

One-line result: The preprint gives an exact polynomial-time algorithm for a 1/5-approximate Nash equilibrium of rational bimatrix games with payoffs in [0,1].

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 68 of 121 |
| Plate title | The Fifth Fold |
| Credited system | Cogentic |
| Field | Algorithmic game theory |
| Edition | Google Research · Cogentic research manuscript, 41 pages |
| Timeline date | 2026-11-25 · research release |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 41 pages | https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/bimatrix_nash_equilibrium/paper.pdf |
| Edition and citation | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/bimatrix_nash_equilibrium/paper.pdf |
| Cogentic project note | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/bimatrix_nash_equilibrium/README.md |
| Google Research · overview | https://research.google/blog/mathematical-proof-discovery-with-gemini/ |

## Abstract & Main Result

At an exact Nash equilibrium nobody can improve by switching alone. An approximate equilibrium puts a ceiling on the extra payoff one player might claim. It is the ceiling, not the equilibrium, that is exact here.

## Formal Mathematical Statements

For two rational payoff matrices with entries in [0,1], the preprint gives a deterministic algorithm polynomial in total encoding length. It outputs rational mixed strategies of polynomial encoding length with both unilateral regrets at most 1/5.

## Proof & Construction Architecture

For fixed play by the opponent, compare the expected payoff of a mixture to that of the best pure reply. The maximum of the two players’ gains is the error to control. The manuscript constructs a pair of mixtures at the stated bound without an added tolerance.

## Formalization & Verification Status

The opening disclosure credits the Cogentic system with producing the proof using Gemini 4 after an initial prompt from the researchers.

The release reports a Lean 4 formalization. The studio has not independently replayed it. The displayed source is the natural-language manuscript.

## In-Browser Witness & Illustration

Use row payoffs `[[5,3],[0,4]]/5` and column payoffs `[[4,0],[0,2]]/5`. The nearest rib k sets Top probability k/30. Left starts at 1/2. For each player subtract the mixed payoff from the best pure payoff against the opponent. The two gains r and c are computed with integer numerators over a common denominator.

The mint sockets are exactly the profiles satisfying **4r + c ≤ 1** and **r + 4c ≤ 1**. If the larger regret f exceeds 1/5 inside this kite, move that player a fraction `1 − 1/(5f)` toward a best pure response. Outside the kite the fan reports the original pair only.

At **k = 12** the pair (6/25, 1/25) sits on the first edge. Mixing 1/6 toward Top changes its probability from 2/5 to 1/2. The new regrets are (1/5, 1/10). This is one conversion on a finite slice of a game, not an implementation of MaximinKiteNE or a runtime experiment.

## Caveats & Scope Boundaries

The approximation is additive in normalized payoffs. It is not an algorithm for exact Nash equilibrium or a statement that either player receives a fifth of the total reward.

## BibTeX

```bibtex
@misc{fifthregret2026,
  author       = {{Cogentic}},
  title        = {{An Exact Polynomial-Time Algorithm for 1/5-Approximate Nash Equilibria in Bimatrix Games}},
  year         = {2026},
  howpublished = {Google Research · Cogentic research manuscript, 41 pages},
  url          = {https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/bimatrix_nash_equilibrium/paper.pdf}
}
```
