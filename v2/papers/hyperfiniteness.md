---
id: "hyperfiniteness"
plate: 101
title: "Frostwheel"
paper_title: "Measure hyperfiniteness and lossless expansion"
paper_url: "https://arxiv.org/abs/2612.23305v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-16"
date_2: "2026-12-14"
lab: "Jan Grebík et al."
lab_code: "ACADEMIC"
system: "OpenAI GPT Astra 6.2"
ai_role: "Grebík and Lutz separate a human reduction from a second step they attribute to GPT Astra 6.2: obtaining the required expanding action through a sequence of random lifts."
releases:
  - {"date":"2026-12-14","event":"arXiv:2612.23305v1 submitted at 20:49:05 UTC"}
  - {"date":"2026-12-16","event":"Public arXiv announcement in Logic (math.LO) · UTC date"}
authors:
  - "Jan Grebík"
  - "Patrick Lutz"
venue: "arXiv preprint (math.LO), v1, 37 pages"
doi: "10.48550/arXiv.2612.23305"
arxiv: "2612.23305"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Logic"
plate_url: "https://aimath.lookmom.art/v2/#hyperfiniteness"
dossier_url: "https://aimath.lookmom.art/v2/papers/hyperfiniteness.md"
mcp_resource: "aimath://paper/hyperfiniteness"
source_url: "https://arxiv.org/pdf/2612.23305v1#page=1"
source_locator: "Abstract and introduction, especially the division into the reduction and the lossless-expansion argument."
---

# Measure hyperfiniteness and lossless expansion (Plate 101, "Frostwheel")

One-line result: The authors construct an immediate successor of eventual equality for measure reducibility of countable Borel equivalence relations.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 101 of 121 |
| Plate title | Frostwheel |
| Authors | Jan Grebík · Patrick Lutz |
| Field | Logic |
| Edition | arXiv preprint (math.LO), v1, 37 pages |
| Timeline date | 2026-12-16 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 37 pages | https://arxiv.org/pdf/2612.23305v1 |
| Edition and citation | https://arxiv.org/abs/2612.23305v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

Eventual equality E₀ identifies two infinite binary sequences if they disagree only finitely often. The question is whether one can go strictly beyond this baseline without putting an intermediate degree of complexity in between.

## Formal Mathematical Statements

The paper constructs a countable Borel equivalence relation E with E₀ <ₘ E. Every countable Borel relation F with F ≤ₘ E either has the same measure-reducibility degree as E or satisfies F ≤ₘ E₀. Thus E fails measure hyperfiniteness while every strictly lower relation is measure hyperfinite.

## Proof & Construction Architecture

The first step translates the question into a property of a group action and its Schreier graph. The second builds the action from successive random lifts of a finite graph, controlling the expansion needed for the reduction.

## Formalization & Verification Status

Grebík and Lutz separate a human reduction from a second step they attribute to GPT Astra 6.2: obtaining the required expanding action through a sequence of random lifts.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Number the pins clockwise from 0 to 9. The base vertex is the residue modulo 5 and the sheet is the parity. Each edge of K₅ lifts to a crossed matching. The resulting graph has every even–odd edge except the five opposite pairs. The browser lists each undirected edge once by stepping forward one or three places modulo 10.

For k selected pins, the product of the two sheet counts is at most ⌊k²/4⌋. At least max(0, k − 5) opposite pairs must be subtracted because there are only five base vertices. Consecutive pins balance the sheet counts and realize exactly that many opposite pairs. Counting their edges therefore gives the maximum, not just a sample. At k = 5 it is 6; at k = 6 it is 8, above 7.2.

The test covers every size up to the whole part of the ruler, with ε fixed at 1/5. The paper needs a suitable small-set fraction for each positive ε across all sufficiently late levels of a tower. This single deterministic lift has no such limiting quantifier and says nothing by itself about a successor of E₀.

## Caveats & Scope Boundaries

The ordering is measure reducibility, not an unrestricted claim about Borel reducibility. One expanding finite graph alone is not the infinite relation in the theorem.

## BibTeX

```bibtex
@misc{hyperfiniteness2026,
  author       = {Jan Grebík and Patrick Lutz},
  title        = {{Measure hyperfiniteness and lossless expansion}},
  year         = {2026},
  eprint       = {2612.23305v1},
  archivePrefix = {arXiv},
  primaryClass = {math.LO},
  url          = {https://arxiv.org/abs/2612.23305v1}
}
```
