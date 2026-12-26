---
id: "tate_divisors"
plate: 125
title: "The Fixed Pair"
paper_title: "The Tate conjecture for divisors in positive characteristic"
paper_url: "https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf"
paper_title_2: "Lean guide for the Birch and Swinnerton-Dyer rank conjecture and Tate–Shafarevich groups"
paper_url_2: "https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/docs/386.md"
date: "2026-12-20"
date_2: "2026-12-19"
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "OpenAI credits an internal model with the manuscripts and supporting proof artifacts in the release. The author credit is OpenAI. No model version is specified for this paper."
releases:
  - {"date":"2026-12-19","event":"Edition date of the 79-page preprint"}
  - {"date":"2026-12-20","event":"OpenAI merged family 386 and its Lean sources at 01:19:36 UTC"}
  - {"date":"2026-12-20","event":"Andrew Sutherland and Jack McCarthy reported successful checks of the finite-field and global function-field challenge files"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint, family 386, 79 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "TateDivisorsSurface.lean treats smooth projective schemes of dimension at most two over finite fields, with rational and integral ℓ-adic coefficients for ℓ different from the characteristic. FunctionFieldBSD.lean separately covers the full BSD formula and finiteness of the Tate–Shafarevich group for abelian varieties over global function fields."
status: "Preprint. Independent mechanical checks cover the stated Lean targets, not the general divisor claim in arbitrary dimension over finitely generated fields. No peer review claimed."
domain: "Algebraic geometry"
plate_url: "https://aimath.lookmom.art/#tate_divisors"
dossier_url: "https://aimath.lookmom.art/papers/tate_divisors.md"
mcp_resource: "aimath://paper/tate_divisors"
source_url: "https://raw.githubusercontent.com/openai/math/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf#page=1"
source_locator: "19 December edition, p. 1: Main Theorem, Theorem 1.1 for surfaces and the function-field consequence. Section 1.2 treats the leading coefficient. Parts I–III begin on pp. 8, 40 and 62. The Lean guide specifies the smaller scope of the divisor challenges."
---

# The Tate conjecture for divisors in positive characteristic (Plate 125, "The Fixed Pair")

One-line result: OpenAI claims the Tate conjecture for divisors on smooth proper varieties over finitely generated fields of positive characteristic and the full Birch and Swinnerton-Dyer formula for abelian varieties over global function fields.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 125 of 125 |
| Plate title | The Fixed Pair |
| Author | OpenAI |
| Field | Algebraic geometry |
| Edition | 19 December 2026 · OpenAI Math Release · family 386 |
| Timeline date | 20 December 2026 · repository merge |
| Full text · PDF, 79 pages | https://raw.githubusercontent.com/openai/math/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf |
| PDF SHA-256 | 554975cf84b7c4b76d1f65b3b6efff0ea379d4cdd36c28679829feac8d5cc831 |
| Edition, dependencies and citation | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/README.md |
| Publisher attribution | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/README.md |
| Public release | https://github.com/openai/math/pull/10 |
| Formal scope and exclusions | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/docs/386.md |
| Finite fields · rational and integral statements | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/ComparatorChallenges/TateDivisorsSurface.lean |
| Global function fields · full BSD and finiteness | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/ComparatorChallenges/FunctionFieldBSD.lean |
| Independent checks · Andrew Sutherland | https://math.mit.edu/~drew/openai-bsd/ |
| Independent build and comparison · Jack McCarthy | https://jackmccarthy.org/bsd-check |

## Abstract & Main Result

A divisor defined over the base field gives a cohomology class fixed by the action of the field’s Galois group. The hard question goes in the other direction. Do divisors account for every fixed class of the appropriate degree, with the specified coefficients?

The preprint answers yes for divisors under its hypotheses. It also reports a consequence for abelian varieties over global function fields. This second result includes a claim about the value of a leading coefficient, not just its position in an expansion.

## Formal Mathematical Statements

**Main Theorem (p. 1).** Let $Y$ be smooth and proper over a finitely generated field $K$ of characteristic $p>0$. For each prime $\ell\ne p$ the paper asserts surjectivity of the divisor cycle map

$$
c_1:\operatorname{Pic}(Y)\otimes_{\mathbb{Z}}\mathbb{Q}_{\ell}
\longrightarrow H^2_{\mathrm{et}}(Y_{\overline{K}},\mathbb{Q}_{\ell}(1))^{\operatorname{Gal}(\overline{K}/K)}.
$$

The target is the invariant part of degree-two étale cohomology with Tate twist one. For finite $K$ the manuscript also claims surjectivity with $\mathbb{Z}_{\ell}$ coefficients. The integral assertion is stronger: it need not follow just from spanning after denominators are allowed.

**Global function fields.** For an abelian variety $A$ over a global function field $K$, the paper asserts finiteness of its Tate–Shafarevich group and

$$
\operatorname{ord}_{s=1} L(A,s)=\operatorname{rank} A(K),
$$

together with the leading-coefficient formula described in §1.2.

## Proof & Construction Architecture

Theorem 1.1 isolates the case of a smooth projective surface over a finite field. Here the invariants are the classes fixed by geometric Frobenius. The theorem also relates the pole order of the surface’s zeta function at 1 to a divisor rank.

Part I develops a rank bound for a problem about sums. Part II connects it to the geometry of a surface: the authors argue that a counterexample would permit two messages to be exchanged with less communication than their lower bound allows. Part III derives the function-field formula and the general divisor claim from the surface result. Those deductions have different formal coverage.

## Formalization & Verification Status

`TateDivisorsSurface.lean` gives two targets, with rational and integral coefficients. They concern smooth projective schemes of dimension at most two over a finite field, for primes other than the characteristic. They do not include the paper’s passage to arbitrary dimension and finitely generated base fields.

`FunctionFieldBSD.lean` is a separate target. It includes the leading coefficient and finiteness of the Tate–Shafarevich group, including its $p$-primary part in characteristic $p$. Andrew Sutherland and Jack McCarthy report successful mechanical checks of both files at revision `25d68c071b48`. The studio did not rerun Lean.

## In-Browser Witness & Illustration

Containment and equality are distinct tests. Checking that a list of classes is fixed only gives containment of its span in the fixed space. Even equality of dimensions over a field would not by itself check the integral assertion.

## Caveats & Scope Boundaries

The divisor statement concerns codimension one, not all algebraic cycles. The restriction $\ell\ne p$ applies to the divisor coefficients. It does not discard the $p$-primary part of the function-field finiteness claim. The full formula over global function fields does not settle the general leading-coefficient problem for elliptic curves over the rational numbers.

## BibTeX

```bibtex
@misc{OpenAI2026TateDivisors,
  author = {{OpenAI}},
  title = {The {Tate} conjecture for divisors in positive characteristic},
  howpublished = {OpenAI Math Release preprint, family 386},
  year = {2026},
  note = {19 December 2026 edition},
  url = {https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf}
}
```
