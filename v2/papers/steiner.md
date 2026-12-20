---
id: "steiner"
plate: 96
title: "Paid Once"
paper_title: "Almost Tight Approximation Algorithm for Group Steiner Tree"
paper_url: "https://arxiv.org/abs/2612.22755v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-15"
date_2: "2026-12-14"
lab: "Qingyun Chen et al."
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.3 Astra"
ai_role: "Qingyun Chen and Weihao Zhu credit GPT-6.3 Astra with discovering the proof of the improved approximation guarantee."
releases:
  - {"date":"2026-12-14","event":"arXiv:2612.22755v1 submitted at 17:31:47 UTC"}
  - {"date":"2026-12-15","event":"Public arXiv announcement in Data Structures and Algorithms (cs.DS) · UTC date"}
authors:
  - "Qingyun Chen"
  - "Weihao Zhu"
venue: "arXiv preprint (cs.DS), v1, 31 pages"
doi: "10.48550/arXiv.2612.22755"
arxiv: "2612.22755"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Data Structures and Algorithms"
plate_url: "https://aimath.lookmom.art/v2/#steiner"
dossier_url: "https://aimath.lookmom.art/v2/papers/steiner.md"
mcp_resource: "aimath://paper/steiner"
source_url: "https://arxiv.org/pdf/2612.22755v1#page=1"
source_locator: "Abstract, problem definition and main theorem; §§5–6 on the auxiliary graph and certifying path."
---

# Almost Tight Approximation Algorithm for Group Steiner Tree (Plate 96, "Paid Once")

One-line result: The paper gives a tighter polynomial-time approximation guarantee for Group Steiner Tree with nonnegative edge costs.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 96 of 121 |
| Plate title | Paid Once |
| Authors | Qingyun Chen · Weihao Zhu |
| Field | Data Structures and Algorithms |
| Edition | arXiv preprint (cs.DS), v1, 31 pages |
| Timeline date | 2026-12-15 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 31 pages | https://arxiv.org/pdf/2612.22755v1 |
| Edition and citation | https://arxiv.org/abs/2612.22755v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

A route to the nearest member of each group can waste money if the chosen routes share very little. A tree can pay for a common trunk just once and reach more distant representatives at a lower total cost.

## Formal Mathematical Statements

For n vertices, q groups and nonnegative edge costs, the paper gives a deterministic O((log n)^(1+ε) log q / (ε log log n)) approximation for each fixed 0 < ε ≤ 1. The running time is n^O(1/ε) times a polynomial in q.

## Proof & Construction Architecture

The proof builds an auxiliary directed acyclic graph of choices. A decomposition of a tour of an optimal solution provides a low-cost certifying path. Controlling how charges accumulate across scales is essential to the approximation ratio.

## Formalization & Verification Status

Qingyun Chen and Weihao Zhu credit GPT-6.3 Astra with discovering the proof of the improved approximation guarantee.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

For each of the three leaf groups choose left or right. The fourth group forces the root, so the unique paths from the root to the chosen leaves must all be present. Their union is feasible. With nonnegative costs there is no benefit in adding more edges. This reduces the example to eight choices.

All left costs x + 10 and all right costs 17 − x. Using both stems costs 8 before the twigs. The cheapest mixed choice is LRR, with twig costs 1, 2 and 1, giving 12. There are two optimal choices at x = 2 and again at x = 5.

At x = 3 the cheapest individual paths pick LLR. Their union costs 13. Moving B to the right increases its own route cost from 6 to 7 but saves one unit on the tree because C already uses the right stem. This exact comparison on a tree does not measure an approximation ratio on general graphs.

## Caveats & Scope Boundaries

At least one vertex from each group must be included, not every member. The small drawing can enumerate candidate trees; the paper is about an efficient approximation for large instances.

## BibTeX

```bibtex
@misc{steiner2026,
  author       = {Qingyun Chen and Weihao Zhu},
  title        = {{Almost Tight Approximation Algorithm for Group Steiner Tree}},
  year         = {2026},
  eprint       = {2612.22755v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.DS},
  url          = {https://arxiv.org/abs/2612.22755v1}
}
```
