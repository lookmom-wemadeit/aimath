---
id: "jacobson"
plate: 88
title: "The Unbroken Spoke"
paper_title: "A counterexample to Jacobson's conjecture"
paper_url: "https://arxiv.org/abs/2612.17947v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-14"
date_2: "2026-12-11"
lab: "Jason Fang et al."
lab_code: "ACADEMIC"
system: "Anthropic Claude Fable 5.2 and OpenAI ChatGPT-6 Astra"
ai_role: "Fang and Bell credit Claude Fable 5.2 with discovering the construction and proof using research notes developed with ChatGPT-6 Astra."
releases:
  - {"date":"2026-12-11","event":"arXiv:2612.17947v1 submitted at 04:02:26 UTC"}
  - {"date":"2026-12-14","event":"Public arXiv announcement in Rings and Algebras (math.RA) · UTC date"}
authors:
  - "Jason Fang"
  - "Jason Bell"
venue: "arXiv preprint (math.RA), v1, 15 pages"
doi: "10.48550/arXiv.2612.17947"
arxiv: "2612.17947"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Rings and Algebras"
plate_url: "https://aimath.lookmom.art/v2/#jacobson"
dossier_url: "https://aimath.lookmom.art/v2/papers/jacobson.md"
mcp_resource: "aimath://paper/jacobson"
source_url: "https://arxiv.org/pdf/2612.17947v1#page=1"
source_locator: "Abstract and §1 on Jacobson’s conjecture and the antecedents of the construction; see the body for the noetherian and radical arguments."
---

# A counterexample to Jacobson's conjecture (Plate 88, "The Unbroken Spoke")

One-line result: A two-sided noetherian complex algebra can have a nonzero element in every power of its Jacobson radical.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 88 of 121 |
| Plate title | The Unbroken Spoke |
| Authors | Jason Fang · Jason Bell |
| Field | Rings and Algebras |
| Edition | arXiv preprint (math.RA), v1, 15 pages |
| Timeline date | 2026-12-14 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 15 pages | https://arxiv.org/pdf/2612.17947v1 |
| Edition and citation | https://arxiv.org/abs/2612.17947v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Taking higher powers of an ideal requires longer and longer products. One might expect anything that survives every stage to be zero. This preprint builds a setting where that expectation fails.

## Formal Mathematical Statements

There exists a complex algebra R that is noetherian on both the left and the right but for which the intersection of J(R)ⁿ over all n ≥ 1 contains a nonzero element. Here J(R) is the Jacobson radical.

## Proof & Construction Architecture

The construction develops ideas from triangular rings and module actions. The crucial checks are separate: the ambient algebra satisfies both chain conditions, and a persistent element belongs to every radical power. Showing each power individually nonzero would not suffice.

## Formalization & Verification Status

Fang and Bell credit Claude Fable 5.2 with discovering the construction and proof using research notes developed with ChatGPT-6 Astra.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

The shell uses **G** from Section 7, with terms `−4ⁿ n! tⁿ⁺¹` starting at n = 1. Write w = 4z. Its Borel transform is `w/(w−1)`. Cut m whole terms and a fraction f of the next. The browser evaluates `(w−1) Bor(tail) = w^(m+1)(1−f+fw)` directly, so the highlighted value 1 at w = 1 never requires division by zero. At cut four the tail starts at degree six and its Borel transform at z = 1/8 is −1/16.

In the source, each difference multiplies the transform by `exp(√j z) − exp(√j/4)` for j = 1, 2, 3, cancelling the pole. The source proves that the tensor represented by G is nonzero and unchanged by subtracting a polynomial with no constant or linear term. Its use of tails of arbitrarily high order leads to a nonzero element in every radical power of a left and right noetherian complex algebra. The finite shell does not verify those algebraic steps.

The inner wheel is a **different ring**, `C[t]/(t⁸)`. In that ring J⁶ has basis t⁶, t⁷ and J⁸ is zero. Its vanishing intersection is precisely the contrast with the source.

## Caveats & Scope Boundaries

The same element must work for all powers. A finite descending chain alone is not such a certificate. The question concerns noncommutative noetherian rings.

## BibTeX

```bibtex
@misc{jacobson2026,
  author       = {Jason Fang and Jason Bell},
  title        = {{A counterexample to Jacobson's conjecture}},
  year         = {2026},
  eprint       = {2612.17947v1},
  archivePrefix = {arXiv},
  primaryClass = {math.RA},
  url          = {https://arxiv.org/abs/2612.17947v1}
}
```
