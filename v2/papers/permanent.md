---
id: "permanent"
plate: 120
title: "Counterplume"
paper_title: "Proof of the Weighted Permanent Conjecture"
paper_url: "https://arxiv.org/abs/2612.29378v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-18"
date_2: "2026-12-17"
lab: "Hehui Wu et al."
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT 6.2 Astra and GPT-6.3 Astra"
ai_role: "Wu and Yang attribute the proof to ChatGPT 6.2 Astra. They describe checking it and using the later model during revision."
releases:
  - {"date":"2026-12-17","event":"arXiv:2612.29378v1 submitted at 18:48:12 UTC"}
  - {"date":"2026-12-18","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "Hehui Wu"
  - "Ningyuan Yang"
venue: "arXiv preprint (math.CO), v1, 13 pages"
doi: "10.48550/arXiv.2612.29378"
arxiv: "2612.29378"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#permanent"
dossier_url: "https://aimath.lookmom.art/v2/papers/permanent.md"
mcp_resource: "aimath://paper/permanent"
source_url: "https://arxiv.org/pdf/2612.29378v1#page=1"
source_locator: "Abstract, §1 including the AI statement, and Theorems 5.1–5.2. The earlier statement in the introduction uses a different threshold."
---

# Proof of the Weighted Permanent Conjecture (Plate 120, "Counterplume")

One-line result: For a characteristic-zero matrix with r rows, support in at least 2k − 1 columns for every k-row subset guarantees an r by r submatrix with nonzero permanent.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 120 of 121 |
| Plate title | Counterplume |
| Authors | Hehui Wu · Ningyuan Yang |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 13 pages |
| Timeline date | 2026-12-18 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 13 pages | https://arxiv.org/pdf/2612.29378v1 |
| Edition and citation | https://arxiv.org/abs/2612.29378v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

A matching provides a product of nonzero entries, but different products can still cancel. The permanent keeps every permutation with a plus sign; signed or complex entries are why nonvanishing remains delicate.

## Formal Mathematical Statements

Let A have r rows over a field of characteristic zero. If every choice of k rows has a nonzero entry in each of at least 2k − 1 distinct columns, for all 1 ≤ k ≤ r, some r by r submatrix has nonzero permanent.

## Proof & Construction Architecture

Treat each row as a linear form in the column variables and multiply the forms. A squarefree monomial of degree r has the permanent on precisely those columns as its coefficient. The weighted result controls powers of the forms and allowed exponents of variables. The sharper bound in §5 gives the unweighted conclusion.

## Formalization & Verification Status

Wu and Yang attribute the proof to ChatGPT 6.2 Astra. They describe checking it and using the later model during revision.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Set the middle entry of the second row to **x**. The rows are `(1,1,1,0,0)`, `(1,−1,x,1,0)` and `(0,1,1,−1,1)`. Across the seven nonempty row subsets, the smallest numbers of occupied columns for sizes 1, 2 and 3 are 3, 4 and 5. These meet the thresholds 1, 3 and 5 throughout the sweep.

Each tooth fixes three columns and assigns them to the three rows in all six orders. The permanent adds all six products without permutation signs. Pink and mint measure positive and negative contributions separately. At **x = −1**, columns 135 give −1 + 1 = 0, but 145 give 1. Seven teeth survive. The source guarantees existence for every qualifying matrix over a field of characteristic zero; the count of seven belongs to this one setting.

## Caveats & Scope Boundaries

The relevant columns are the union of the row supports, not their intersection. The claim guarantees one choice of columns, not nonvanishing of every permanent.

## BibTeX

```bibtex
@misc{permanent2026,
  author       = {Hehui Wu and Ningyuan Yang},
  title        = {{Proof of the Weighted Permanent Conjecture}},
  year         = {2026},
  eprint       = {2612.29378v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.29378v1}
}
```
