---
id: "beal"
plate: 67
title: "A Common Prime"
paper_title: "Beal’s conjecture and primes of order three"
paper_url: "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf"
paper_title_2: "Lean proof guide for Beal’s conjecture and Fermat’s Last Theorem"
paper_url_2: "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/385.md"
date: "2026-12-15"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unreleased internal OpenAI model (unnamed)"
ai_role: "OpenAI describes the manuscripts as raw research outputs and attributes the usual research procedure to an unreleased internal model. The release does not identify a model version for this paper. The author credit is OpenAI."
releases:
  - {"date":"2026-12-14","event":"Manuscript edition dated 14 December, part of OpenAI Math family 385"}
  - {"date":"2026-12-15","event":"Public repository release merged at 07:46:09 UTC, including the preprint, computational supplement and Lean proofs"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint, family 385, 45 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "OpenAI’s Lean proof of Beal’s conjecture differs from the printed argument. Andrew Sutherland (MIT) reports that the proofs passed independent checks against the Beal and Fermat challenge statements at revision d8a83e95f278, including replay of all 925 modules by both leanchecker and lean4lean."
status: "Unrefereed AI research preprint. On 15 December 2026, Andrew Sutherland (MIT) reported that all independent checks passed for the two Lean statements. This was not peer review of the manuscript or verification of the other family results."
domain: "Number theory"
plate_url: "https://aimath.lookmom.art/v2/#beal"
dossier_url: "https://aimath.lookmom.art/v2/papers/beal.md"
mcp_resource: "aimath://paper/beal"
source_url: "https://raw.githubusercontent.com/openai/math/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf#page=1"
source_locator: "14 December edition: Theorems 1.1 and 1.2, p. 1; Theorem 1.3 and proof outline, p. 3; finite search, p. 4; two cubes and conclusion, pp. 4–8; covers and Figure 3.1, pp. 8–9; local estimates and height bounds, Sections 4–7; Corollary 7.3, p. 35; Corollary 8.2 and Theorem 9.1, p. 40. The separate Lean guide specifies proof coverage."
---

# Beal’s conjecture and primes of order three (Plate 67, "A Common Prime")

One-line result: OpenAI reports that whenever three positive integers satisfy $A^x+B^y=C^z$ with integer exponents $x,y,z\ge 3$, at least one prime divides all three bases.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 67 of 68 |
| Plate title | A Common Prime |
| Author | OpenAI |
| Field | Number theory |
| Edition | 2026-12-14 · OpenAI Math Release, family 385 · 45 pages |
| Public release | 2026-12-15, 07:46:09 UTC · repository merge |
| Status | Unrefereed preprint · independent checks passed for the two Lean statements |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf |
| Pinned manuscript | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf |
| Edition notes and citation | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/README.md |
| Computational supplement | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/verification/README.md |
| Release and model description | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/README.md |
| Family catalogue | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/CONTENTS.md#family-385 |
| Release merge | https://github.com/openai/math/pull/9 |
| Spectral height inequality | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/paper.pdf |
| Product formula on frequency intervals | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/paper.pdf |
| Lean scope and comparison statements | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/385.md |
| Beal · common prime | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean#L31-L44 |
| Beal · greatest common divisor | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/GCD.lean#L33-L47 |
| Fermat’s Last Theorem | https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/FermatLastTheorem.lean#L32-L38 |
| Independent Lean checks · Andrew Sutherland (MIT) | https://math.mit.edu/~drew/beal/ |

## Abstract & Main Result

Beal’s conjecture allows a different exponent on each of the three bases. It does not rule out solutions. It rules out a solution whose bases have greatest common divisor one. The preprint presents a proof by bounding how large a hypothetical counterexample could be, then treating two cases according to how many exponents equal three.

When $x=y=z=n$, dividing each base by their greatest common divisor divides every term by the same $n$th power. A solution would therefore give another with no common prime, contradicting Theorem 1.1. This recovers Fermat’s Last Theorem for $n\ge 3$ (p. 8). The same cancellation generally fails for unequal exponents.

## Formal Mathematical Statements

**Theorem 1.1 (p. 1).** Write $A,B,C$ for the positive integer bases and $x,y,z$ for the integer exponents. If $x,y,z\ge 3$ and $A^x+B^y=C^z$, then $\gcd(A,B,C)>1$. Equivalently, some prime $p$ satisfies $p\mid A$, $p\mid B$ and $p\mid C$.

**Prime orders (pp. 1–3).** The order $v_p(T)$ counts the factors of $p$ in $|T|$. Order three means $p^3\mid T$ but $p^4\nmid T$; it need not mean $p=3$. An integer is $r$-full if every prime in its factorization has order at least $r$. A primitive sum consists of three pairwise coprime nonzero terms adding to zero. Let $M$ be their largest absolute value.

- Theorem 1.2 bounds $M$ for primitive sums of 3-full integers using products of primes $p\ge 5$ of order exactly three. In particular, if in at least two terms every prime factor other than 3 has order at least four, then $M<2^{57}$ (see also pp. 4 and 34).
- Theorem 1.3 gives $\log M<37.54$ for primitive sums of 4-full Eisenstein integers. Here orders are taken at prime ideals and size is complex modulus (pp. 3 and 31–32).

## Proof & Construction Architecture

1. **Reduce to a primitive sum.** A prime dividing any two bases must divide the third by the equation. Without a common prime, the signed terms $A^x,B^y,-C^z$ would thus be pairwise coprime. All three are 3-full.
2. **Obtain the bounds.** In Sections 3–7 the paper writes a primitive sum as $R=S+T$ and studies the points above $-S/T$ on two covers of the projective line of degrees 6 and 12. Divisibility becomes proximity to six target points (Figure 3.1, p. 9). A spectral height inequality limits the combined local contributions. The lower estimates depend on prime orders; primes of order three can weaken them. Comparing these estimates with mean heights whose leading terms are $(\log M)/6$ and $(\log M)/12$ yields the bounds above. The edition notes identify the two companion inputs. The argument does not assume the separate abc estimate discussed on p. 2.
3. **At most one exponent is three.** Two terms must be 4-full. Theorem 1.2 puts all values below $2^{57}$. Lemma 2.1 (p. 4) pairs values expressible as powers with exponent at least four and tests sums and differences against powers with exponent at least three. The paper reports 271,433,350 pairs, including equal pairs, and no coprime hit.
4. **At least two exponents are three.** Moving a cube across the equation changes its base’s sign. Write the result as $u^3+v^3=w^k$ with $w>0$. For $k\ge 4$ the three linear factors in the Eisenstein integers can be multiplied by units to sum to zero. After removing a possible common factor above 3, Lemma 2.2 obtains a primitive 4-full sum and uses Theorem 1.3 to give $k\le 38$. Section 2 reduces $k$ to an odd prime divisor or to 4 if it is a power of two. Descent treats 3, earlier results of Bruin treat 4 and 5, and Lemma 2.4 uses a trace bound and congruences for primes at least 7 (pp. 5–8).

## Formalization & Verification Status

OpenAI’s family 385 guide links the Lean proof of the common-prime statement, its gcd consequence and Fermat’s Last Theorem. The challenge files specify the targets; the proof files are separate. The Lean argument for Beal differs from the printed one.

**Independent verification.** In a report updated on 15 December 2026 at 15:21 UTC, Andrew Sutherland (MIT) reports that all checks passed for the two challenge statements at revision `d8a83e95f278`: Beal’s conjecture in gcd form and Fermat’s Last Theorem. Both `leanchecker` and `lean4lean` accepted all 925 modules in the two solutions and their repository dependencies. These checks did not peer review the printed argument or verify the other results in family 385.

The computational supplement covers the searches in Sections 2 and 7 and additional checks for the bounded two-cube case. These are distinct from the Lean proofs. Neither the computations nor the Lean build were independently run for this dossier.

## In-Browser Witness & Illustration

**Read the braid.** The opening identity is $3^3+6^3=3^5$, or $27+216=243$. The three standing waves have 3, 6 and 3 lobes, one count for each base. The exponents belong to the equation. Where the threads of a wave narrow to a point on the axis, the wave has a node. The six-lobed wave has an extra node halfway between each pair of shared nodes.

**Why three shared notes?** At position $u$ along the braid, the wave for base $n$ has a node when $\sin(\pi n u)=0$, or equivalently when $nu$ is an integer. For all three waves to meet, the reduced denominator of $u$ must divide every base. Thus for $g=\gcd(A,B,C)$ the shared nodes are at $u=j/g$ for $j=0,\ldots,g-1$ in one sweep. The first example sounds all three waves together at $0,1/3,2/3$. The endpoint $u=1$ begins the next sweep and is not counted twice.

**From a count to a prime.** In example four, $3^6+18^3=9^4$ has distinct bases but three shared nodes. In example seven, $15^4+15^5=30^4$ has 15 shared nodes. Both 3 and 5 divide all three bases. The drawing picks out the smaller prime, 3, by emphasising every fifth shared node starting at zero. Counting shared nodes gives the gcd for any three positive integers, whether or not they satisfy a power equation. It cannot prove that every solution has a common prime.

## Caveats & Scope Boundaries

- The exponents must all be at least three. For instance, $1^3+2^3=3^2$ has no common prime.
- Fullness is weaker than being a power: $2^3\cdot 3^4$ is 3-full but is not a perfect power. The prime orders in the manuscript are different from the greatest common divisor measured by counting shared nodes.
- The paper also reports a classification of positive Nagell–Ljunggren solutions (Corollary 8.2) and of signed powers of nonzero rationals summing to one for exponents at least two, not both two (Theorem 9.1, p. 40). The Lean guide does not claim these applications as formalized results.
- This is a summary of a dated preprint, not an independent assessment of the proof or a report of peer review.

## BibTeX

```bibtex
@misc{OAI:Beals-conjecture-and-primes-of-order-three-December-14-2026,
  author       = {{OpenAI}},
  title        = {{Beal's conjecture and primes of order three}},
  howpublished = {OpenAI Math Release preprint, \url{https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf}},
  year         = {2026},
  month        = dec,
  note         = {December 14 edition, released December 15, 2026}
}
```
