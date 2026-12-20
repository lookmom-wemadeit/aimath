---
id: "approx_groups"
plate: 90
title: "Five Broken Combs"
paper_title: "An effective local structure theorem for approximate groups"
paper_url: "https://arxiv.org/abs/2612.19666v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-15"
date_2: "2026-12-12"
lab: "Anish Gupta"
lab_code: "ACADEMIC"
system: "Large language models under author direction"
ai_role: "Anish Gupta reports that language models generated much of the strategy, exposition and accompanying Lean work within a verification workflow he directed. The original paper specifies what the formal statements cover."
releases:
  - {"date":"2026-12-12","event":"arXiv:2612.19666v1 submitted at 05:30:28 UTC"}
  - {"date":"2026-12-15","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
  - {"date":"2026-12-15","event":"Authors submit a revised manuscript to arXiv; v1 remains the displayed source"}
authors:
  - "Anish Gupta"
venue: "arXiv preprint (math.CO), v1, 31 pages"
doi: "10.48550/arXiv.2612.19666"
arxiv: "2612.19666"
peer_reviewed: false
formalization: "The author reports verification of four specified Lean 4 statements in the original work, with differences in numerical slack between exposition and formal statements. The studio has not replayed those checks."
status: "Original preprint, before a quantitative revision. The author reports formal verification of specified results."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#approx_groups"
dossier_url: "https://aimath.lookmom.art/v2/papers/approx_groups.md"
mcp_resource: "aimath://paper/approx_groups"
source_url: "https://arxiv.org/pdf/2612.19666v1#page=1"
source_locator: "Original abstract, §1 and the note on AI assistance and formal statements. See also the revised article, The quantitative structure of approximate groups."
---

# An effective local structure theorem for approximate groups (Plate 90, "Five Broken Combs")

One-line result: The preprint gives explicit quantitative bounds for a coset nilprogression contained in the fourth power of an approximate group.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 90 of 121 |
| Plate title | Five Broken Combs |
| Author | Anish Gupta |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 31 pages |
| Timeline date | 2026-12-15 · UTC arXiv announcement |
| Status | Original preprint, before a quantitative revision. The author reports formal verification of specified results. |
| Full text · PDF, 31 pages | https://arxiv.org/pdf/2612.19666v1 |
| Edition and citation | https://arxiv.org/abs/2612.19666v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |
| The quantitative structure of approximate groups · v2 | https://arxiv.org/abs/2612.19666v2 |

## Abstract & Main Result

An approximate group is a finite set whose products can be covered by relatively few translates of itself. The question is whether those few translates force a large and organized pattern of products nearby.

## Formal Mathematical Statements

In v1 let A be a K-approximate group and k = max(2,⌈K⌉). The paper locates a coset nilprogression inside A⁴ with rank and step at most k^97000 and with both the normal-form constant and inverse relative size bounded by 2^(k^291011). These are the original bounds, not the later revision.

## Proof & Construction Architecture

Two spectral projections of weighted averaging operators control escape from a neighbourhood of the identity. Their coefficients give coordinates that organize the products. The argument turns local control into a progression with explicit rank, step and size estimates.

## Formalization & Verification Status

Anish Gupta reports that language models generated much of the strategy, exposition and accompanying Lean work within a verification workflow he directed. The original paper specifies what the formal statements cover.

The author reports verification of four specified Lean 4 statements in the original work, with differences in numerical slack between exposition and formal statements. The studio has not replayed those checks.

## In-Browser Witness & Illustration

Use **A** = {−8,…,8} with ±1 deleted and **X** = {−8,−2,0,2,8}. Form sets of pairwise sums, discarding duplicates. This small variant of the paper’s punctured interval has |A| = 15, |2A| = 33, |3A| = 49 and |4A| = 65. All five shifts belong to 3A and their translates cover 2A. Five is a valid covering bound, not a claim of minimality.

At the nearest integer s the fan lights one tooth for each h in X with s − h in A. A separate count uses every ordered pair in A × A with sum s. At **s = 1**, the two cover witnesses are −2 + 3 and 8 + (−7), out of twelve ordered pairs. In this example 4A is the entire integer interval [−32,32], a progression of rank one. The general local structure theorem is not inferred from these counts.

## Caveats & Scope Boundaries

A⁴ consists of fourfold products; it is not the original set A. Version 2 has a different title and improved bounds. It is linked separately so that its numbers are not mistaken for statements in v1.

## BibTeX

```bibtex
@misc{approxgroups2026,
  author       = {Anish Gupta},
  title        = {{An effective local structure theorem for approximate groups}},
  year         = {2026},
  eprint       = {2612.19666v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.19666v1}
}
```
