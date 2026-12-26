---
id: "sha_av"
plate: 123
title: "Back by Twelve"
paper_title: "Finiteness of Tate–Shafarevich groups of abelian varieties over number fields"
paper_url: "https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/paper.pdf"
paper_title_2: "Lean guide for the Birch and Swinnerton-Dyer rank conjecture and Tate–Shafarevich groups"
paper_url_2: "https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/docs/386.md"
date: "2026-12-20"
date_2: "2026-12-19"
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "OpenAI attributes the manuscripts and supporting proof artifacts in its repository to an internal model. The manuscript credits OpenAI. The release does not name a model version for this work."
releases:
  - {"date":"2026-12-19","event":"Edition date of the 606-page preprint"}
  - {"date":"2026-12-20","event":"OpenAI merged family 386 and its Lean sources at 01:19:36 UTC"}
  - {"date":"2026-12-20","event":"Andrew Sutherland and Jack McCarthy reported successful independent checks of both finiteness challenges"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint, family 386, 606 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "The general number-field statement is the target of ShaAV.lean. ShaFiniteness.lean separately treats elliptic curves over ℚ. Both targets appear in the independent check reports for revision 25d68c071b48."
status: "Preprint. Independent mechanical checks cover the formal finiteness claim. They are not peer review of the manuscript or an audit of every definition and corollary."
domain: "Arithmetic geometry"
plate_url: "https://aimath.lookmom.art/#sha_av"
dossier_url: "https://aimath.lookmom.art/papers/sha_av.md"
mcp_resource: "aimath://paper/sha_av"
source_url: "https://raw.githubusercontent.com/openai/math/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/paper.pdf#page=1"
source_locator: "19 December edition, p. 1: definition, Theorem 1.1 and the reduction to bounding orders. Section 1.3 explains the comparison of multiples. Parts I–IV begin on pp. 16, 72, 166 and 516. The formalization guide distinguishes the two finiteness challenges."
---

# Finiteness of Tate–Shafarevich groups of abelian varieties over number fields (Plate 123, "Back by Twelve")

One-line result: OpenAI reports that the Tate–Shafarevich group is finite for every abelian variety over every number field.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 123 of 125 |
| Plate title | Back by Twelve |
| Author | OpenAI |
| Field | Arithmetic geometry |
| Edition | 19 December 2026 · OpenAI Math Release · family 386 |
| Timeline date | 20 December 2026 · repository merge |
| Full text · PDF, 606 pages | https://raw.githubusercontent.com/openai/math/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/paper.pdf |
| PDF SHA-256 | 37b8295c9791446bcef53fa201846a115a2c92cab465f51270330e49e1c9a8ee |
| Edition, dependencies and citation | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/README.md |
| Publisher attribution | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/README.md |
| Public release | https://github.com/openai/math/pull/10 |
| Formal scope | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/docs/386.md |
| Abelian varieties over number fields | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/ComparatorChallenges/ShaAV.lean |
| Elliptic curves over the rationals | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/ComparatorChallenges/ShaFiniteness.lean |
| Independent checks · Andrew Sutherland | https://math.mit.edu/~drew/openai-bsd/ |
| Independent build and comparison · Jack McCarthy | https://jackmccarthy.org/bsd-check |

## Abstract & Main Result

An equation can have solutions in every completion of a number field and still have no solution in the number field itself. For a fixed abelian variety, the Tate–Shafarevich group records locally soluble torsors, up to equivalence. A nonzero class represents a failure of this local-to-global principle.

Finiteness says there are only finitely many such classes for the given variety and field. It does not say that the group is zero.

## Formal Mathematical Statements

Let $A$ be an abelian variety over a number field $k$. For each place $v$ write $k_v$ for the completion. The group denoted by Ш is the kernel of the localization map

$$
H^1(k,A)\longrightarrow\prod_v H^1(k_v,A).
$$

**Theorem 1.1 (p. 1).** The preprint asserts that this kernel is finite. Elliptic curves over the rational numbers are a special case, not the boundary of the claim.

## Proof & Construction Architecture

For each fixed positive integer $n$, finite descent already gives finiteness of the subgroup killed by $n$. The missing step is to bound the orders of the classes for a fixed pair $A,k$. A bound $M$ would put every class in the finite subgroup killed by the least common multiple of the integers from 1 to $M$.

The paper studies the distinct multiples of a single class of order $n$. Part I compares these multiples. Parts II and III construct the filtrations and arithmetic square used in the comparison. Part IV uses a packing argument to bound the order. The edition notes identify inputs from the symmetric-powers manuscript and the earlier work on Dedekind zeta functions.

## Formalization & Verification Status

The release separates `SAV.AbVar.finite_tateShafarevich` in `ShaAV.lean` from the elliptic-curve statement in `ShaFiniteness.lean`. Andrew Sutherland and Jack McCarthy report successful mechanical checks for both files at the merged revision `25d68c071b48`.

The guide also mentions an equality of Selmer corank and Mordell–Weil rank. It is not a separate target in the guide’s list of Comparator statements. The studio has not rerun Lean or independently checked the correspondence between all formal definitions and the manuscript.

## In-Browser Witness & Illustration

For a class of order $n$, the multiples from zero through $(n-1)$ times the class are distinct; the next multiple is zero. Counting one such finite orbit does not bound the orders of all classes. The order of a single element need not be the size of the entire group.

## Caveats & Scope Boundaries

The statement does not give one size bound valid for every field and variety. Finiteness over global function fields belongs to the companion paper on divisors. Neither statement by itself gives the general Birch and Swinnerton-Dyer leading-coefficient formula over the rationals.

## BibTeX

```bibtex
@misc{OpenAI2026ShaAV,
  author = {{OpenAI}},
  title = {Finiteness of {Tate--Shafarevich} groups of abelian varieties over number fields},
  howpublished = {OpenAI Math Release preprint, family 386},
  year = {2026},
  note = {19 December 2026 edition},
  url = {https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/paper.pdf}
}
```
