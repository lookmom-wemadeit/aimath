---
id: "elliptic_rh"
plate: 124
title: "Its Own Reflection"
paper_title: "The Riemann hypothesis for elliptic curves over ℚ and their symmetric powers"
paper_url: "https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/paper.pdf"
paper_title_2: "Lean guide for the Birch and Swinnerton-Dyer rank conjecture and Tate–Shafarevich groups"
paper_url_2: "https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/docs/386.md"
date: "2026-12-20"
date_2: "2026-12-19"
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "The author credit is OpenAI. The publisher attributes its manuscripts and supporting proof artifacts to an internal model, without naming a specific model version for this paper."
releases:
  - {"date":"2026-12-19","event":"Edition date of the 988-page preprint"}
  - {"date":"2026-12-20","event":"OpenAI merged family 386 at 01:19:36 UTC, including the elliptic case in the Lean rank argument"}
  - {"date":"2026-12-20","event":"Andrew Sutherland reported successful checks of an elliptic RH challenge extracted from the rank proof"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint, family 386, 988 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "The Lean development covers only the elliptic case m = 1. Andrew Sutherland extracted this target from the rank proof and checked it separately. The release guide explicitly excludes higher symmetric powers."
status: "Preprint. Independent mechanical checks of an extracted m = 1 statement, not of the general symmetric-power claim. No peer review claimed."
domain: "Analytic number theory"
plate_url: "https://aimath.lookmom.art/#elliptic_rh"
dossier_url: "https://aimath.lookmom.art/papers/elliptic_rh.md"
mcp_resource: "aimath://paper/elliptic_rh"
source_url: "https://raw.githubusercontent.com/openai/math/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/paper.pdf#page=1"
source_locator: "19 December edition: abstract, arithmetic normalization, Theorem 1.1 and reference to Theorem 1.3 on p. 1. Parts I, II and III begin on pp. 17, 546 and 932. For the independent m = 1 challenge see the elliptic RH section of Sutherland’s report."
---

# The Riemann hypothesis for elliptic curves over ℚ and their symmetric powers (Plate 124, "Its Own Reflection")

One-line result: OpenAI reports that for every elliptic curve over ℚ and every integer m ≥ 1, all zeros of the completed symmetric-power L-function have real part (m + 1)/2. The released formalization covers m = 1 only.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 124 of 125 |
| Plate title | Its Own Reflection |
| Author | OpenAI |
| Field | Analytic number theory |
| Edition | 19 December 2026 · OpenAI Math Release · family 386 |
| Timeline date | 20 December 2026 · repository merge |
| Full text · PDF, 988 pages | https://raw.githubusercontent.com/openai/math/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/paper.pdf |
| PDF SHA-256 | 295c550cb8050dfc14c0258b193fe875fe3b8213bd3c93cbdebc8d090cd56b6d |
| Edition, dependencies and citation | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/README.md |
| Publisher attribution | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/README.md |
| Public release | https://github.com/openai/math/pull/10 |
| Formal scope and exclusions | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/docs/386.md |
| Independent checks · Andrew Sutherland | https://math.mit.edu/~drew/openai-bsd/ |
| Extracted challenge · elliptic case only | https://math.mit.edu/~drew/openai-bsd/challenge/EllipticRH.lean |

## Abstract & Main Result

The functional equation for an elliptic curve relates the values of its completed L-function at $s$ and $2-s$. This symmetry allows zeros on either side of the central line, provided they have reflected partners. The Riemann hypothesis for the curve makes the stronger claim that every zero lies on the line.

The manuscript also treats a family of L-functions attached to the symmetric powers of the curve. Its choice of normalization matters: the predicted line moves with the power.

## Formal Mathematical Statements

Let $E$ be an elliptic curve over $\mathbb{Q}$. Write $\Lambda(E,s)$ for the completed L-function in the paper’s arithmetic normalization.

**Theorem 1.1.** The preprint claims that $\Lambda(E,s)=0$ implies $\operatorname{Re}(s)=1$.

**Theorem 1.3.** For each integer $m\ge 1$, write $\Lambda_m(s)$ for the completed L-function associated to $\operatorname{Sym}^m E$. The manuscript claims

$$
\Lambda_m(s)=0\quad\Longrightarrow\quad\operatorname{Re}(s)=\frac{m+1}{2}.
$$

For $m=1$ the two statements agree. For $m=2$ the stated real part is $3/2$, not 1.

## Proof & Construction Architecture

The introduction starts with intersections of graphs of Frobenius over a finite field. Parts I and II develop an arithmetic counterpart. The manuscript compares a lower bound from a global height inequality with upper bounds from local intersection estimates at primes. Both bounds concern the same arithmetic degree.

Part III uses the resulting estimates on weighted sums of Frobenius traces to exclude zeros off the predicted line. The comparison of bounds is the substantive step; the functional equation by itself supplies only symmetry.

## Formalization & Verification Status

OpenAI’s guide says that the elliptic case occurs inside the Birch and Swinnerton-Dyer rank argument. None of its five published Comparator files states elliptic RH separately. Andrew Sutherland constructed a sixth challenge using `OAI.NumberTheory.EllipticRank.arithmetic` from the rank proof at revision `25d68c071b48`. He reports that the checks of this extracted challenge passed.

The elliptic assertion is about zeros of a function meeting the formal completion conditions. Checking this target and establishing that such a completion exists are distinct matters. The higher symmetric powers are explicitly outside the scope of the released formalization. The studio did not rerun the proof.

## In-Browser Witness & Illustration

The expression $(m+1)/2$ specifies a real coordinate, not a list of zeros. Evaluating it, or checking the symmetry of a finite collection of points, cannot establish that the L-function has a zero at any particular height or exclude zeros elsewhere.

## Caveats & Scope Boundaries

The theorem concerns completed L-functions in the stated normalization. It is not a statement that every such function vanishes at its centre. It also does not determine the order of a central zero. The classical Riemann zeta function is not one of the cases $m\ge 1$ of this claim.

## BibTeX

```bibtex
@misc{OpenAI2026EllipticRH,
  author = {{OpenAI}},
  title = {The {Riemann} hypothesis for elliptic curves over $\mathbb{Q}$ and their symmetric powers},
  howpublished = {OpenAI Math Release preprint, family 386},
  year = {2026},
  note = {19 December 2026 edition},
  url = {https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/paper.pdf}
}
```
