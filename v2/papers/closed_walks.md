---
id: "closed_walks"
plate: 80
title: "The Divided Eye"
paper_title: "Closed-walk criteria for equations and inequalities on graphs"
paper_url: "https://arxiv.org/abs/2612.11522v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-08"
date_2: "2026-12-07"
lab: "Elazar Gershuni"
lab_code: "ACADEMIC"
system: "AI assistance; model not specified in the abstract"
ai_role: "Elazar Gershuni reports extensive AI assistance in developing the theorems and a Lean 4 formalization."
releases:
  - {"date":"2026-12-07","event":"arXiv:2612.11522v1 submitted at 17:18:07 UTC"}
  - {"date":"2026-12-08","event":"Public arXiv announcement in Discrete Mathematics (cs.DM) · UTC date"}
authors:
  - "Elazar Gershuni"
venue: "arXiv preprint (cs.DM), v1, 22 pages"
doi: "10.48550/arXiv.2612.11522"
arxiv: "2612.11522"
peer_reviewed: false
formalization: "The paper reports formalization in Lean 4. The studio has not replayed the proof assistant."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Discrete Mathematics"
plate_url: "https://aimath.lookmom.art/v2/#closed_walks"
dossier_url: "https://aimath.lookmom.art/v2/papers/closed_walks.md"
mcp_resource: "aimath://paper/closed_walks"
source_url: "https://arxiv.org/pdf/2612.11522v1#page=1"
source_locator: "Abstract and opening affine-loop example; the sections on inequalities and on recovering solutions by propagation."
---

# Closed-walk criteria for equations and inequalities on graphs (Plate 80, "The Divided Eye")

One-line result: The paper identifies when bounds and closed-walk values suffice to recover solutions on a graph with monotone edge maps.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 80 of 121 |
| Plate title | The Divided Eye |
| Author | Elazar Gershuni |
| Field | Discrete Mathematics |
| Edition | arXiv preprint (cs.DM), v1, 22 pages |
| Timeline date | 2026-12-08 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 22 pages | https://arxiv.org/pdf/2612.11522v1 |
| Edition and citation | https://arxiv.org/abs/2612.11522v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

Imagine that every arrow changes a number before handing it to the next vertex. Going around one loop may constrain the starting number. Two loops can each work on their own yet demand incompatible starting numbers.

## Formal Mathematical Statements

For the finite-edge system of the main result, each value is the maximum of a given lower bound and all arriving values. For monotone maps of totally ordered sets, the data at lower bounds and on nonempty closed walks recover a solution in at most as many propagation rounds as there are edges.

## Proof & Construction Architecture

Trace a maximum backward. Either a lower bound explains it or an incoming edge attains it. Tracing farther must eventually revisit part of a finite graph unless a bound is reached. This is why joint cycle information, not a fresh choice of value for each test, is central.

## Formalization & Verification Status

Elazar Gershuni reports extensive AI assistance in developing the theorems and a Lean 4 formalization.

The paper reports formalization in Lean 4. The studio has not replayed the proof assistant.

## In-Browser Witness & Illustration

On a single vertex the loops are **R(x) = 10** and **D(x) = 2x**. Each pin on the outer rim represents a nonempty word of at most five letters, grouped by its last operation. The browser composes the maps in traversal order and checks both the word’s own fixed point and the shared trial value.

The distinction continues beyond the 62 pins. Pure doublings fix zero. A word with a reset is constant at 10 times a power of two, counting only the doublings after its last reset. It fixes that constant. Yet the two one-letter inequalities already need **x ≥ 10 and x ≤ 0** at once. This is Example 5.2, not a procedure for recovering solutions of the paper’s max-equations.

## Caveats & Scope Boundaries

The recovery theorem has order and monotonicity hypotheses. It is not a universal test saying that individually feasible cycles imply a global solution for arbitrary maps.

## BibTeX

```bibtex
@misc{closedwalks2026,
  author       = {Elazar Gershuni},
  title        = {{Closed-walk criteria for equations and inequalities on graphs}},
  year         = {2026},
  eprint       = {2612.11522v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.DM},
  url          = {https://arxiv.org/abs/2612.11522v1}
}
```
