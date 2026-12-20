---
id: "patternboost"
plate: 9
title: "Six Stitches"
paper_title: "PatternBoost: Constructions in Mathematics with a Little Help from AI"
paper_url: "https://arxiv.org/abs/2411.00566v1"
paper_title_2: null
paper_url_2: null
date: "2024-11-04"
date_2: "2024-11-01"
lab: "François Charton et al."
lab_code: "ACADEMIC"
system: "PatternBoost · learned proposals with local search"
ai_role: "Charton, Ellenberg, Wagner and Williamson combine a trained transformer with repeated classical local search. They report which constructions improved and which problems resisted the method."
releases:
  - {"date":"2024-11-01","event":"arXiv:2411.00566v1 submitted at 13:23:58 UTC"}
  - {"date":"2024-11-04","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "François Charton"
  - "Jordan S. Ellenberg"
  - "Adam Zsolt Wagner"
  - "Geordie Williamson"
venue: "arXiv preprint (math.CO), v1, 32 pages"
doi: "10.48550/arXiv.2411.00566"
arxiv: "2411.00566"
peer_reviewed: false
formalization: "The v1 paper records a finite example that can be checked directly by counting edges and measuring distances. The studio has not repeated the authors’ training experiment."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#patternboost"
dossier_url: "https://aimath.lookmom.art/v2/papers/patternboost.md"
mcp_resource: "aimath://paper/patternboost"
source_url: "https://arxiv.org/pdf/2411.00566v1#page=1"
source_locator: "§2 on the alternating procedure; Figure 10 and Appendix F on the six-cube."
---

# PatternBoost: Constructions in Mathematics with a Little Help from AI (Plate 9, "Six Stitches")

One-line result: A learned proposal and local-search method found a spanning subgraph of the six-cube with only 81 edges and diameter six.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 9 of 121 |
| Plate title | Six Stitches |
| Authors | François Charton · Jordan S. Ellenberg · Adam Zsolt Wagner · Geordie Williamson |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 32 pages |
| Timeline date | 2024-11-04 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 32 pages | https://arxiv.org/pdf/2411.00566v1 |
| Edition and citation | https://arxiv.org/abs/2411.00566v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Local search makes good small changes but can become trapped. A transformer trained on successful constructions can start another search far away while retaining some of what made the earlier attempts effective.

## Formal Mathematical Statements

The paper gives, among other examples, a spanning subgraph of the six-dimensional cube with diameter six and 81 edges, below the proposed 82-edge construction. It retains all 64 vertices and every two are still connected by at most six steps.

## Proof & Construction Architecture

A classical search produces a population of constructions. The best become training sequences. New samples are decoded into starting points, then edited by local search and scored again. Figure 10 shows the counterexample; Appendix F gives the edge list.

## Formalization & Verification Status

Charton, Ellenberg, Wagner and Williamson combine a trained transformer with repeated classical local search. They report which constructions improved and which problems resisted the method.

The v1 paper records a finite example that can be checked directly by counting edges and measuring distances. The studio has not repeated the authors’ training experiment.

## In-Browser Witness & Illustration

The weave uses the 81 edges in [Appendix F](https://arxiv.org/abs/2411.00566v1), with one pin for each six-bit word. Starting at 000000, the layers contain 1, 6, 14, 18, 16, 8 and 1 pins. Each edge joins successive layers. Every pin after the first has an edge back to the preceding layer, so its layer number is exactly its distance from the start.

The pink route reads 000000 → 000100 → 000110 → 001110 → 011110 → 111110 → 111111. It changes each bit once. At radius three, 39 vertices and 39 edges lie inside the ball. The first count includes the root and the second excludes every thread leading onward to layer four.

The paper reports diameter six. This view establishes the distances from one root, not an upper bound for every pair. It neither replays the search nor claims that 81 is optimal.

## Caveats & Scope Boundaries

The construction disproves the proposed optimum. It does not certify that 81 is the true minimum, or that the learned proposals always improve on ordinary local search.

## BibTeX

```bibtex
@misc{patternboost2024,
  author       = {François Charton and Jordan S. Ellenberg and Adam Zsolt Wagner and Geordie Williamson},
  title        = {{PatternBoost: Constructions in Mathematics with a Little Help from AI}},
  year         = {2024},
  eprint       = {2411.00566v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2411.00566v1}
}
```
