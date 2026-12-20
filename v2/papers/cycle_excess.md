---
id: "cycle_excess"
plate: 79
title: "A Double Catch"
paper_title: "An excess of cycles in the random d-process"
paper_url: "https://arxiv.org/abs/2612.10804v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-08"
date_2: "2026-12-07"
lab: "Viktor Harangi et al."
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT"
ai_role: "Harangi and Márton report developing the proof in discussion with ChatGPT."
releases:
  - {"date":"2026-12-07","event":"arXiv:2612.10804v1 submitted at 10:39:50 UTC"}
  - {"date":"2026-12-08","event":"Public arXiv announcement in Probability (math.PR) · UTC date"}
authors:
  - "Viktor Harangi"
  - "Kristóf Márton"
venue: "arXiv preprint (math.PR), v1, 18 pages"
doi: "10.48550/arXiv.2612.10804"
arxiv: "2612.10804"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Probability"
plate_url: "https://aimath.lookmom.art/v2/#cycle_excess"
dossier_url: "https://aimath.lookmom.art/v2/papers/cycle_excess.md"
mcp_resource: "aimath://paper/cycle_excess"
source_url: "https://arxiv.org/pdf/2612.10804v1#page=1"
source_locator: "Abstract and introduction on the two probability models, Wormald’s conjecture, the cycle statistic and the authors’ AI disclosure."
---

# An excess of cycles in the random d-process (Plate 79, "A Double Catch")

One-line result: For every fixed d ≥ 31, the terminal random d-process and uniform d-regular graphs have asymptotically singular laws.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 79 of 121 |
| Plate title | A Double Catch |
| Authors | Viktor Harangi · Kristóf Márton |
| Field | Probability |
| Edition | arXiv preprint (math.PR), v1, 18 pages |
| Timeline date | 2026-12-08 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 18 pages | https://arxiv.org/pdf/2612.10804v1 |
| Edition and citation | https://arxiv.org/abs/2612.10804v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

Two graphs can have the same degree at each vertex yet reveal very different histories. Here the history is visible in how often a long chain finds its way back to its starting point.

## Formal Mathematical Statements

Compare the terminal random d-process with a uniform simple d-regular graph on the same labelled vertices, at admissible sizes. For each fixed d ≥ 31 the two laws are asymptotically singular: an event has probability tending to one for one model and to zero for the other.

## Proof & Construction Architecture

The process adds a uniformly selected permissible edge until none remains. Incident edges have positively correlated arrival times. The paper follows that dependence along paths and chooses cycle lengths for which the excess survives the fluctuations in the uniform comparison model.

## Formalization & Verification Status

Harangi and Márton report developing the proof in discussion with ChatGPT.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

The twelve arrivals are 0–1, 4–5, 1–2, 0–4, 5–6, 2–3, 1–5, 6–7, 3–7, 2–6, 3–4 and 0–7. Before each insertion the page checks the degree cap and excludes an existing edge. It also counts every legal next pair. The order is fixed so a particular event can be revisited.

A new four-cycle must use the newest edge. Before inserting it, count the three-edge paths already joining its endpoints. At step 10 the paths 2–1–5–6 and 2–3–7–6 both close. There was one four-cycle before the step and there are three after it. The twelfth edge closes one more and leaves no legal move.

The paper compares distributions as the vertex count grows, for fixed degree caps of at least 31. This eight-vertex example at cap three illustrates how arrivals contribute to a count. It does not estimate correlations or compare probabilities across models.

## Caveats & Scope Boundaries

The statement is asymptotic. One extra cycle is not a reliable classifier for a small graph, and the result does not give the same conclusion for every smaller degree.

## BibTeX

```bibtex
@misc{cycleexcess2026,
  author       = {Viktor Harangi and Kristóf Márton},
  title        = {{An excess of cycles in the random d-process}},
  year         = {2026},
  eprint       = {2612.10804v1},
  archivePrefix = {arXiv},
  primaryClass = {math.PR},
  url          = {https://arxiv.org/abs/2612.10804v1}
}
```
