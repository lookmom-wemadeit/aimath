---
id: "longest_paths"
plate: 103
title: "The Split Pinwheel"
paper_title: "Longest paths in graphs can be split in half"
paper_url: "https://arxiv.org/abs/2612.24047v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-16"
date_2: "2026-12-15"
lab: "Jędrzej Hodor et al."
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.2 Sol"
ai_role: "Hodor and Milanič credit GPT-6.2 Sol with finding the proof. They discuss its provenance in the AI declaration on page 7."
releases:
  - {"date":"2026-12-15","event":"arXiv:2612.24047v1 submitted at 09:02:42 UTC"}
  - {"date":"2026-12-16","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "Jędrzej Hodor"
  - "Martin Milanič"
venue: "arXiv preprint (math.CO), v1, 8 pages"
doi: "10.48550/arXiv.2612.24047"
arxiv: "2612.24047"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#longest_paths"
dossier_url: "https://aimath.lookmom.art/v2/papers/longest_paths.md"
mcp_resource: "aimath://paper/longest_paths"
source_url: "https://arxiv.org/pdf/2612.24047v1#page=1"
source_locator: "Theorems 1 and 2 and the proof overview on pages 1–2; AI declaration on page 7."
---

# Longest paths in graphs can be split in half (Plate 103, "The Split Pinwheel")

One-line result: Every graph with longest path on q vertices admits a vertex bipartition in which each side has path number at most ⌈q/2⌉.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 103 of 121 |
| Plate title | The Split Pinwheel |
| Authors | Jędrzej Hodor · Martin Milanič |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 8 pages |
| Timeline date | 2026-12-16 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 8 pages | https://arxiv.org/pdf/2612.24047v1 |
| Edition and citation | https://arxiv.org/abs/2612.24047v1 |
| CC BY-NC-SA 4.0 | https://creativecommons.org/licenses/by-nc-sa/4.0/ |

## Abstract & Main Result

Cutting one long path in half is easy. The partition here has to cut every possible path at once, even ones that take entirely different routes.

## Formal Mathematical Statements

Write pn(G) for the maximum number of vertices of a simple path in G. Theorem 2 gives a partition into A and B with pn(G[A]) ≤ a and pn(G[B]) ≤ b whenever a ≤ b ≤ a + 2 and pn(G) ≤ a + b. Set a = b = ⌈pn(G)/2⌉ for Theorem 1. A complete graph shows that the common ceiling cannot be lowered.

## Proof & Construction Architecture

The proof organizes vertices by distance from a suitable cycle, or from a single vertex when the required cycle lengths are absent. In the latter case a long path inside one layer can be detoured through a breadth-first tree. The resulting lengths constrain what the next layers can contain.

## Formalization & Verification Status

Hodor and Milanič credit GPT-6.2 Sol with finding the proof. They discuss its provenance in the AI declaration on page 7.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

The wheel has 25 spokes and 20 rim edges. Removing the hub leaves five separate chains, so a simple path can meet at most two chains. Traversing one chain, the hub and a second chain attains the upper bound of 11 vertices. The browser also finds this maximum by exhaustive search, forbidding a return to any vertex already on the path.

Feed 11 transfers three vertices of one chain and two of each other chain to the mint hub. The longest mint path uses 3 + 1 + 2 vertices; the longest pink path uses 3. At feed 12 a second mint arm reaches three, pushing the maximum to 7. Both searches retain every edge internal to the chosen colour, including shortcuts absent from the highlighted path.

This sweep tests 26 nested partitions of one graph. It illustrates the difference between bounding path orders and balancing the sizes of the parts. The general existence theorem applies well beyond this family.

## Caveats & Scope Boundaries

The parts need not have equally many vertices. A path may still be long if it is allowed to cross the partition. The unrestricted conjecture with arbitrary unequal budgets is a different claim.

## BibTeX

```bibtex
@misc{longestpaths2026,
  author       = {Jędrzej Hodor and Martin Milanič},
  title        = {{Longest paths in graphs can be split in half}},
  year         = {2026},
  eprint       = {2612.24047v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.24047v1}
}
```
