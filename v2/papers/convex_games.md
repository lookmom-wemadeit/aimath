---
id: "convex_games"
plate: 49
title: "After the Signal"
paper_title: "Intractability of Approximate Correlated Equilibria in Two-Player Convex Games"
paper_url: "https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/ce_convex_games/CE_in_Convex_Games.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-10-30"
date_2: null
lab: "Google Research"
lab_code: "GOOGLE"
system: "Google Cogentic"
ai_role: "Google Research’s release note identifies Cogentic as the generator of the manuscript. This entry attributes the automated result to the system and does not infer an individual model version from the repository."
releases:
  - {"date":"2026-10-30","event":"Date in the Cogentic research index for this manuscript"}
  - {"date":"2026-12-18","event":"Google Research describes Cogentic and its programme of mathematical proof discovery"}
authors:
  - "Cogentic"
venue: "Google Research · Cogentic research manuscript, 17 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Algorithmic game theory"
plate_url: "https://aimath.lookmom.art/v2/#convex_games"
dossier_url: "https://aimath.lookmom.art/v2/papers/convex_games.md"
mcp_resource: "aimath://paper/convex_games"
source_url: "https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/ce_convex_games/CE_in_Convex_Games.pdf#page=1"
source_locator: "Abstract and introduction on the oracle model and the lower bound; the repository note identifies the generating system."
---

# Intractability of Approximate Correlated Equilibria in Two-Player Convex Games (Plate 49, "After the Signal")

One-line result: The paper rules out a fully polynomial approximation scheme for normal-form correlated equilibrium in the stated first-order oracle model for two-player convex games.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 49 of 121 |
| Plate title | After the Signal |
| Credited system | Cogentic |
| Field | Algorithmic game theory |
| Edition | Google Research · Cogentic research manuscript, 17 pages |
| Timeline date | 2026-10-30 · research release |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 17 pages | https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/ce_convex_games/CE_in_Convex_Games.pdf |
| Edition and citation | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/ce_convex_games/CE_in_Convex_Games.pdf |
| Cogentic project note | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/ce_convex_games/README.md |
| Google Research · overview | https://research.google/blog/mathematical-proof-discovery-with-gemini/ |

## Abstract & Main Result

A mediator recommends a move to each player. A recommendation may reveal something about the other move. In a correlated equilibrium one must test whether a player can improve by reacting to that information, rather than merely choosing a different constant action.

## Formal Mathematical Statements

In the first-order black-box setting of the paper, two-player games on Euclidean balls with bounded strongly convex quadratic costs can require more than polynomially many queries to find the stated approximate normal-form correlated equilibrium. The authors rule out a fully polynomial approximation scheme in this oracle model.

## Proof & Construction Architecture

The construction encodes a long traversal of a recursive tree in a family of local responses. This separates what can be learned from a limited set of queries from the information needed to certify conditional incentives. The distinction from a fixed deviation matters even in small examples.

## Formalization & Verification Status

Google Research’s release note identifies Cogentic as the generator of the manuscript. This entry attributes the automated result to the system and does not infer an individual model version from the repository.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Give each equal-sign outcome probability (1 − q)/2 and each opposite-sign outcome probability q/2. The action interval is continuous even though the recommendations are binary. Both players minimize (x − y)²/4. For any fixed action a the expected cost against the fair opposing sign is (1 + a²)/4, minimized at zero.

After a signal s, the other sign has conditional mean s(1 − 2q). Under squared loss the conditional mean minimizes cost. Moving from s to that mean saves (2q)²/4 = q² for either signal. At q = 1/4, following and always choosing zero each cost 1/4. Responding with −1/2 or 1/2 costs 3/16, a saving of 1/16.

No fixed deviation is profitable for q ≤ 1/4, so these distributions are coarse correlated equilibria. Only q = 0 also rules out every signal-dependent deviation in this family. The example isolates the incentive test. It does not reproduce the paper's high-dimensional construction or its oracle lower bound.

## Caveats & Scope Boundaries

The result concerns a particular information model and approximation requirement. It is not a claim that equilibria fail to exist, or that every game specified by an explicit small matrix is difficult.

## BibTeX

```bibtex
@misc{convexgames2026,
  author       = {{Cogentic}},
  title        = {{Intractability of Approximate Correlated Equilibria in Two-Player Convex Games}},
  year         = {2026},
  howpublished = {Google Research · Cogentic research manuscript, 17 pages},
  url          = {https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/ce_convex_games/CE_in_Convex_Games.pdf}
}
```
