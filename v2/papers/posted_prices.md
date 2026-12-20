---
id: "posted_prices"
plate: 64
title: "The Price Comb"
paper_title: "Nearly Tight O(log log log m) Prophet Inequalities for Subadditive Combinatorial Auctions"
paper_url: "https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/subadditive_prophet_inequalities/Subadditive_Prophet_Inequalities.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-11-24"
date_2: null
lab: "Google Research"
lab_code: "GOOGLE"
system: "Google Cogentic · Gemini 4"
ai_role: "Cai and coauthors credit Cogentic with the main results. The paper lists the researchers and the model contribution separately."
releases:
  - {"date":"2026-11-24","event":"Public repository release of the research manuscript · UTC date"}
  - {"date":"2026-12-18","event":"Google Research describes Cogentic and its programme of mathematical proof discovery"}
authors:
  - "Yang Cai"
  - "Vineet Gupta"
  - "Yanchen Jiang"
  - "Christopher Liaw"
  - "Aranyak Mehta"
  - "Grigoris Velegkas"
  - "Di Wang"
  - "Mingfei Zhao"
venue: "Google Research · Cogentic research manuscript, 36 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Algorithmic mechanism design"
plate_url: "https://aimath.lookmom.art/v2/#posted_prices"
dossier_url: "https://aimath.lookmom.art/v2/papers/posted_prices.md"
mcp_resource: "aimath://paper/posted_prices"
source_url: "https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/subadditive_prophet_inequalities/Subadditive_Prophet_Inequalities.pdf#page=1"
source_locator: "The opening abstract and AI credit on page 1; see the linked original manuscript for the complete argument."
---

# Nearly Tight O(log log log m) Prophet Inequalities for Subadditive Combinatorial Auctions (Plate 64, "The Price Comb")

One-line result: The preprint gives nearly matching welfare-approximation bounds for static anonymous prices and independent subadditive buyers.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 64 of 121 |
| Plate title | The Price Comb |
| Authors | Yang Cai · Vineet Gupta · Yanchen Jiang · Christopher Liaw · Aranyak Mehta · Grigoris Velegkas · Di Wang · Mingfei Zhao |
| Field | Algorithmic mechanism design |
| Edition | Google Research · Cogentic research manuscript, 36 pages |
| Timeline date | 2026-11-24 · research release |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 36 pages | https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/subadditive_prophet_inequalities/Subadditive_Prophet_Inequalities.pdf |
| Edition and citation | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/subadditive_prophet_inequalities/Subadditive_Prophet_Inequalities.pdf |
| Cogentic project note | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/subadditive_prophet_inequalities/README.md |
| Google Research · overview | https://research.google/blog/mathematical-proof-discovery-with-gemini/ |

## Abstract & Main Result

Buyers arrive sequentially. Each chooses a bundle from what is left. A seller must fix item prices without seeing the realized values; an offline benchmark sees every valuation before allocating anything.

## Formal Mathematical Statements

For m indivisible items and independent monotone subadditive buyer valuations, the paper gives a welfare approximation factor O(log log log m) with static anonymous prices. A two-buyer example forces Ω(log log log m / log log log log m), even for randomized prices.

## Proof & Construction Architecture

The upper result selects prices by using distributional information rather than the future realization. The lower construction shows why a single posted price per item cannot guarantee a constant fraction of optimal expected welfare for every instance in this class.

## Formalization & Verification Status

Cai and coauthors credit Cogentic with the main results. The paper lists the researchers and the model contribution separately.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

The first buyer values every nonempty proper bundle at 4 and the full set at 8. The value is monotone and subadditive: two nonempty bundles already have combined value at least 8. The three pairs also expose a distinction from additive pricing. Giving each pair half weight covers every good once at a total value of only 6, below the full bundle's 8.

At price 2.5 the first buyer's net utilities by bundle size are 0, 1.5, −1 and 0.5. The tie between singletons goes to A. Both late types buy BC, producing welfare 4 + 14 = 18 on the left and 4 + 10 = 14 on the right. The mean is 16.

The offline comparison tries all eight first bundles and gives the remainder to the late buyer. The best splits are A | BC and C | AB, worth 18 and 21. Their mean is 19.5. The ruler explores equal item prices on one three-good instance. The paper allows distinct posted prices for different items and studies guarantees over whole classes of instances.

## Caveats & Scope Boundaries

The comparison concerns expected social welfare, not the seller’s revenue. The upper and lower bounds are nearly matching, not identical. Prices here are anonymous and fixed before the arrivals.

## BibTeX

```bibtex
@misc{postedprices2026,
  author       = {Yang Cai and Vineet Gupta and Yanchen Jiang and Christopher Liaw and Aranyak Mehta and Grigoris Velegkas and Di Wang and Mingfei Zhao},
  title        = {{Nearly Tight O(log log log m) Prophet Inequalities for Subadditive Combinatorial Auctions}},
  year         = {2026},
  howpublished = {Google Research · Cogentic research manuscript, 36 pages},
  url          = {https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/subadditive_prophet_inequalities/Subadditive_Prophet_Inequalities.pdf}
}
```
