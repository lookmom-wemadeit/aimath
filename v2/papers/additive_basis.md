---
id: "additive_basis"
plate: 118
title: "Nine Landings"
paper_title: "A proof of the Additive Basis Conjecture"
paper_url: "https://arxiv.org/abs/2612.28575v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-18"
date_2: "2026-12-17"
lab: "Peter Keevash"
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT"
ai_role: "Peter Keevash describes a collaboration with several versions of ChatGPT. His chronology separates the ideas he contributed from the steps supplied by the models."
releases:
  - {"date":"2026-12-17","event":"arXiv:2612.28575v1 submitted at 12:50:10 UTC"}
  - {"date":"2026-12-18","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "Peter Keevash"
venue: "arXiv preprint (math.CO), v1, 21 pages"
doi: "10.48550/arXiv.2612.28575"
arxiv: "2612.28575"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#additive_basis"
dossier_url: "https://aimath.lookmom.art/v2/papers/additive_basis.md"
mcp_resource: "aimath://paper/additive_basis"
source_url: "https://arxiv.org/pdf/2612.28575v1#page=1"
source_locator: "Theorem 1.1, §§1.2–1.5 and the declaration on chronology and AI use on page 4."
---

# A proof of the Additive Basis Conjecture (Plate 118, "Nine Landings")

One-line result: For prime p, any 2(p − 1) labelled bases of 𝔽ₚⁿ contain (p − 1)n labelled vectors whose subset sums cover the space.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 118 of 121 |
| Plate title | Nine Landings |
| Author | Peter Keevash |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 21 pages |
| Timeline date | 2026-12-18 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 21 pages | https://arxiv.org/pdf/2612.28575v1 |
| Edition and citation | https://arxiv.org/abs/2612.28575v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

A basis lets you choose arbitrary field coefficients. Here a vector can be chosen only once or not at all. Several labelled bases supply enough options to recover the entire space even under that restriction.

## Formal Mathematical Statements

Let p be prime and V = 𝔽ₚⁿ. From the labelled union E of 2(p − 1) bases of V, Theorem 1.1 selects S of size (p − 1)n with {∑ᵥ∈T v : T ⊆ S} = V. The empty sum gives zero.

## Proof & Construction Architecture

The paper translates coverage by subset sums into an algebraic nonvanishing problem. A result about permanents links the chosen columns to additive coverage. The key algebraic work is organized around the annihilator theorem and its auxiliary system of equations.

## Formalization & Verification Status

Peter Keevash describes a collaboration with several versions of ChatGPT. His chronology separates the ideas he contributed from the steps supplied by the models.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

In the plane over the field of three elements, take four ordered bases: [(1,0),(1,2)], [(0,1),(2,1)], [(1,1),(0,2)] and [(2,0),(2,2)]. Their determinants reduce to 2, 1, 2 and 2. Keep the first vector of each pair. This gives four selected vectors from four bases, the counts (p − 1)n and 2(p − 1) at p = 3 and n = 2.

The blue wing enumerates the eight subsets of the first three vectors. They reach seven sites because (1,0) + (0,1) and (1,1) coincide. The mint wing adds (2,0) to each sum, wrapping coordinates modulo 3. Its first ribbon lands at (2,0). Its seventh, mask 1110, lands at (0,1) + (1,1) + (2,0) = (0,2) modulo 3. These were the two holes.

At shuttle 7 all nine sites are occupied. The eighth ribbon lands at (1,2), which already has a visitor. With all sixteen subsets counted, the rows from y = 0 to y = 2 read 2,1,1 / 3,3,2 / 1,2,1. This is a complete enumeration for the displayed selection only, not a procedure for finding one in arbitrary input bases.

## Caveats & Scope Boundaries

Two copies of the same vector with different labels are separate choices. The statement uses a prime field; it does not settle the stronger proposed bound of p bases for all odd primes.

## BibTeX

```bibtex
@misc{additivebasis2026,
  author       = {Peter Keevash},
  title        = {{A proof of the Additive Basis Conjecture}},
  year         = {2026},
  eprint       = {2612.28575v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.28575v1}
}
```
