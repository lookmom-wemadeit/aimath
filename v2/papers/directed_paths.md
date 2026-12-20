---
id: "directed_paths"
plate: 75
title: "One Way Out"
paper_title: "A proof of Thomassé's conjecture on long directed paths"
paper_url: "https://arxiv.org/abs/2612.21328v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-05"
date_2: "2026-12-14"
lab: "Yangyang Cheng et al."
lab_code: "ACADEMIC"
system: "OpenAI GPT-6 and Anthropic Claude Opus 5.5"
ai_role: "Cheng and Folz describe GPT-6 generating and checking the argument, with Claude Opus 5.5 involved in earlier investigations. They reorganized the proof and checked the details themselves."
releases:
  - {"date":"2026-12-05","event":"Original Lean sources and manuscript released on GitHub, according to the authors"}
  - {"date":"2026-12-14","event":"arXiv:2612.21328v1 submitted at 01:55:01 UTC"}
  - {"date":"2026-12-15","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "Yangyang Cheng"
  - "Frederic Folz"
venue: "arXiv preprint (math.CO), v1, 9 pages"
doi: "10.48550/arXiv.2612.21328"
arxiv: "2612.21328"
peer_reviewed: false
formalization: "The authors date the original Lean verification to 27 November and the repository release to 5 December 2026. The later paper reorganizes the proof. The studio has not independently compiled the Lean project."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#directed_paths"
dossier_url: "https://aimath.lookmom.art/v2/papers/directed_paths.md"
mcp_resource: "aimath://paper/directed_paths"
source_url: "https://arxiv.org/pdf/2612.21328v1#page=1"
source_locator: "Abstract, the path-packing setup in §2 and the closing AI and chronology statement."
---

# A proof of Thomassé's conjecture on long directed paths (Plate 75, "One Way Out")

One-line result: An oriented graph of minimum outdegree at least d contains a directed path of length 2d + 1, except for disjoint unions of regular tournaments of order 2d + 1.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 75 of 121 |
| Plate title | One Way Out |
| Authors | Yangyang Cheng · Frederic Folz |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 9 pages |
| Timeline date | 2026-12-05 · research release |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 9 pages | https://arxiv.org/pdf/2612.21328v1 |
| Edition and citation | https://arxiv.org/abs/2612.21328v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |
| Original manuscript and Lean project | https://github.com/Altifina-Dev/thomasse-lean |

## Abstract & Main Result

Follow arrows without visiting any vertex twice. Knowing how many arrows leave each vertex seems like local information. This result turns it into a nearly doubled guarantee for the length of one path.

## Formal Mathematical Statements

For an integer d ≥ 0, every nonempty oriented graph with minimum outdegree at least d contains a directed path of length 2d + 1, unless it is a disjoint union of regular tournaments on 2d + 1 vertices. Length counts edges. An oriented graph has no directed two-cycle.

## Proof & Construction Architecture

A regular tournament of that size has d exits per vertex but only enough vertices for a path of 2d edges. The proof analyzes a packing of paths and the possibilities for extending or reorganizing them; the article explains how that framework differs from the original formal argument.

## Formalization & Verification Status

Cheng and Folz describe GPT-6 generating and checking the argument, with Claude Opus 5.5 involved in earlier investigations. They reorganized the proof and checked the details themselves.

The authors date the original Lean verification to 27 November and the repository release to 5 December 2026. The later paper reorganizes the proof. The studio has not independently compiled the Lean project.

## In-Browser Witness & Illustration

Number the wheels 0 through 4 and 5 through 9. Local increments of one and two modulo five give exactly one direction to each pair on a wheel. The browser extends a path along each available outgoing arc, rejecting any destination already in the path. It retains one longest route and counts the routes of that length.

With no bridge, a path can visit at most the five vertices of one tournament. The route 0 → 1 → 2 → 3 → 4 attains that limit. Insert 4 → 5 and the route continues through 6, 7, 8 and 9. Nine arcs are maximal because there are only ten vertices.

The first graph realizes the exception at d = 2. The second contains a path of the required five arcs as a prefix of a longer one. Nine is specific to this construction, not the general guarantee.

## Caveats & Scope Boundaries

A lower bound on outdegree is essential, and the absence of opposite pairs of arrows matters. The exception is a precise family, not all tournaments.

## BibTeX

```bibtex
@misc{directedpaths2026,
  author       = {Yangyang Cheng and Frederic Folz},
  title        = {{A proof of Thomassé's conjecture on long directed paths}},
  year         = {2026},
  eprint       = {2612.21328v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.21328v1}
}
```
