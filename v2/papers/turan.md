---
id: "turan"
plate: 119
title: "A Margin of Ice"
paper_title: "Turán's conjecture for complete 3-uniform hypergraphs is false"
paper_url: "https://arxiv.org/abs/2612.29241v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-18"
date_2: "2026-12-17"
lab: "Jie Ma et al."
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.3 Astra"
ai_role: "Ma and Zhao credit GPT-6.3 Astra with finding the proof. They describe directing the search and independently checking the mathematics."
releases:
  - {"date":"2026-12-17","event":"arXiv:2612.29241v1 submitted at 17:46:01 UTC"}
  - {"date":"2026-12-18","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "Jie Ma"
  - "Ziyuan Zhao"
venue: "arXiv preprint (math.CO), v1, 10 pages"
doi: "10.48550/arXiv.2612.29241"
arxiv: "2612.29241"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#turan"
dossier_url: "https://aimath.lookmom.art/v2/papers/turan.md"
mcp_resource: "aimath://paper/turan"
source_url: "https://arxiv.org/pdf/2612.29241v1#page=1"
source_locator: "Theorem 1.1, the pair-colouring constructions on pages 2–3, subsequent cases and the AI disclosure on page 9."
---

# Turán's conjecture for complete 3-uniform hypergraphs is false (Plate 119, "A Margin of Ice")

One-line result: The authors construct complete-k-free triple systems with limiting density strictly above 1 − 4/(k − 1)² for every k ≥ 5.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 119 of 121 |
| Plate title | A Margin of Ice |
| Authors | Jie Ma · Ziyuan Zhao |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 10 pages |
| Timeline date | 2026-12-18 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 10 pages | https://arxiv.org/pdf/2612.29241v1 |
| Edition and citation | https://arxiv.org/abs/2612.29241v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Here an edge joins three vertices. The old prediction was that forbidding every triple on the same k points would force a specific ceiling on edge density. One denser family is enough to break such a ceiling.

## Formal Mathematical Statements

For the complete 3-uniform hypergraph on k vertices the preprint establishes π(Kₖ³) > 1 − 4/(k − 1)² for each integer k ≥ 5. In particular the five-vertex density exceeds 3/4.

## Proof & Construction Architecture

The authors use colourings of pairs to control which triples survive. An exceptional collection of mixed triples adds a gain of cubic order while the compensating loss is of quartic order in a small parameter. The larger constructions treat the six-vertex case separately.

## Formalization & Verification Status

Ma and Zhao credit GPT-6.3 Astra with finding the proof. They describe directing the search and independently checking the mathematics.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

The source proves **π(Kₖ³) > 1 − 4/(k−1)² for every integer k ≥ 5**. This is a strict lower bound on the limiting maximum edge fraction for 3-uniform hypergraphs with no complete k-vertex subgraph. It is not an exact density. The case k = 4 remains open.

The lantern evaluates the **k = 5** correction in equation (3). In the source’s thirteen-class construction, triples with mixed pair colours are joined by triples taking one vertex from each of X₁, X₂ and X₃. Their six orders give the gain `G = 6(3ε)³`. Write `q = 152ε` and `s = 1/2 − 316ε` for the weights of Q and S. Lowering the red probability on QS from 1/2 by `η = 389ε/(2s)` leaves the loss `L = 3s(ηq)²`.

At **20**, ε = 20 × 10⁻⁹ and `G − L ≈ 4.5692 × 10⁻²²`. The browser keeps this difference separate because ordinary floating-point addition would round the expected fraction back to 3/4. Past the crossing near 30.89 this particular correction is negative. The source uses sufficiently small ε and proves clique exclusion for every outcome; the drawing checks the probability balance, not the exclusion proof or the limit.

## Caveats & Scope Boundaries

This is a strict lower bound, not the exact extremal density. The four-vertex question remains outside the result.

## BibTeX

```bibtex
@misc{turan2026,
  author       = {Jie Ma and Ziyuan Zhao},
  title        = {{Turán's conjecture for complete 3-uniform hypergraphs is false}},
  year         = {2026},
  eprint       = {2612.29241v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.29241v1}
}
```
