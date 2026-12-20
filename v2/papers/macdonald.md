---
id: "macdonald"
plate: 83
title: "A Hinge for Ten"
paper_title: "An Outrageous Bijective Proof of the q,t-Symmetry Property of Macdonald Polynomials"
paper_url: "https://arxiv.org/abs/2612.15693v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-11"
date_2: "2026-12-09"
lab: "Nicholas A. Loehr"
lab_code: "ACADEMIC"
system: "OpenAI frontier model · qtBench"
ai_role: "Nicholas Loehr reports that the model’s proposed solution had gaps. He credits it with two useful ideas and describes his correction, simplification and completion of the argument."
releases:
  - {"date":"2026-12-09","event":"arXiv:2612.15693v1 submitted at 19:10:12 UTC"}
  - {"date":"2026-12-11","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "Nicholas A. Loehr"
venue: "arXiv preprint (math.CO), v1, 35 pages"
doi: "10.48550/arXiv.2612.15693"
arxiv: "2612.15693"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The author completed and corrected an incomplete AI proposal."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#macdonald"
dossier_url: "https://aimath.lookmom.art/v2/papers/macdonald.md"
mcp_resource: "aimath://paper/macdonald"
source_url: "https://arxiv.org/pdf/2612.15693v1#page=1"
source_locator: "Abstract and §1 on the incomplete proposal and the author’s corrections; §§2–3 for the definitions of fillings and statistics."
---

# An Outrageous Bijective Proof of the q,t-Symmetry Property of Macdonald Polynomials (Plate 83, "A Hinge for Ten")

One-line result: The author supplies a bijective proof of q,t-symmetry of the modified Macdonald polynomials, correcting and completing an incomplete AI proposal.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 83 of 121 |
| Plate title | A Hinge for Ten |
| Author | Nicholas A. Loehr |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 35 pages |
| Timeline date | 2026-12-11 · UTC arXiv announcement |
| Status | Preprint. The author completed and corrected an incomplete AI proposal. |
| Full text · PDF, 35 pages | https://arxiv.org/pdf/2612.15693v1 |
| Edition and citation | https://arxiv.org/abs/2612.15693v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

The polynomial identity was already known. The open task was to match the objects counted by the two sides, preserving their entries while swapping the two weights that determine the powers of q and t.

## Formal Mathematical Statements

For a partition μ and its transpose μ′, the modified Macdonald polynomials satisfy H̃μ(x;q,t) = H̃μ′(x;t,q). The desired bijection sends fillings of μ to fillings of μ′ with the same content and exchanges the inversion and major-index statistics in Haglund’s formula.

## Proof & Construction Architecture

An algebraic cancellation can prove equal totals but does not specify which filling goes where. The paper replaces those missing correspondences with explicit bijective steps and develops the involution-based approach, including a procedure for bijective division.

## Formalization & Verification Status

Nicholas Loehr reports that the model’s proposed solution had gaps. He credits it with two useful ideas and describes his correction, simplification and completion of the argument.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

For each diagram the browser puts the two ones in every pair of the five cells and fills the rest with twos. Rows are left aligned, longest at the bottom. The reading word goes across from the top. Count inverted pairs within a row and from an upper cell to a strictly leftward cell one row below. A descent is a cell larger than its lower neighbour. Subtract its rightward arm length for **inv** and add one plus its upward leg length for **maj**.

Scan the ten words in lexicographic order. Each takes the first unused target with the reversed pair of statistics. At **4**, `12/221` maps to `1/22/12`: the scores change from (2,0) to (0,2). The target’s one inverted attacking pair is cancelled by one arm cell. This is a finite pairing for a single content, not the general bijective proof of Macdonald symmetry.

## Caveats & Scope Boundaries

The AI draft did not supply a complete bijection. Simply transposing the diagram need not exchange the statistics. The contribution concerns a combinatorial proof, not the first discovery of the symmetry identity.

## BibTeX

```bibtex
@misc{macdonald2026,
  author       = {Nicholas A. Loehr},
  title        = {{An Outrageous Bijective Proof of the q,t-Symmetry Property of Macdonald Polynomials}},
  year         = {2026},
  eprint       = {2612.15693v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.15693v1}
}
```
