---
id: "bsd_rank"
plate: 122
title: "The Order of Silence"
paper_title: "On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ"
paper_url: "https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf"
paper_title_2: "Lean guide for the Birch and Swinnerton-Dyer rank conjecture and Tate–Shafarevich groups"
paper_url_2: "https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/docs/386.md"
date: "2026-12-20"
date_2: "2026-12-19"
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "OpenAI attributes the manuscripts and supporting proof artifacts in this release to an unnamed internal model. The manuscript credits OpenAI. No particular model version or per-paper compute budget is given."
releases:
  - {"date":"2026-12-19","event":"Edition date on the OpenAI Math release and submission date listed by alphaXiv"}
  - {"date":"2026-12-20","event":"OpenAI merged the four manuscripts of family 386, with Lean sources and six statements in five Comparator files, at 01:19:36 UTC"}
  - {"date":"2026-12-20","event":"Jack McCarthy and Andrew Sutherland independently reported successful mechanical checks of the rank statement at the merged revision"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint, family 386, 896 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Jack McCarthy and Andrew Sutherland report independent checks of OpenAI’s Lean proof against BSD.lean at revision 25d68c071b48. Sutherland also compared the statement with Formal Conjectures. The target is rank equality for elliptic curves over ℚ."
status: "Preprint. Independent mechanical checks of the rank statement passed. They do not constitute peer review or cover the general leading-coefficient formula over ℚ."
domain: "Number theory"
plate_url: "https://aimath.lookmom.art/#bsd_rank"
dossier_url: "https://aimath.lookmom.art/papers/bsd_rank.md"
mcp_resource: "aimath://paper/bsd_rank"
source_url: "https://raw.githubusercontent.com/openai/math/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf#page=1"
source_locator: "19 December edition: abstract and Theorems 1.1–1.3 in Chapter 1; the distinction between the rank and the leading coefficient immediately precedes Theorem 1.1. Part I, Chapters 2–7, and Part II, Chapters 8–15, treat the two directions. Chapter 16 gives applications. The accompanying Lean guide identifies the rank statement for ℚ."
---

# On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ (Plate 122, "The Order of Silence")

One-line result: OpenAI reports a proof that for every elliptic curve over the rational numbers, the rank of its rational points equals the order of vanishing of its L-function at 1. The preprint does not give the general leading-coefficient formula over the rationals.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 122 of 125 |
| Plate title | The Order of Silence |
| Author | OpenAI |
| Field | Number theory |
| Edition | 19 December 2026 · OpenAI Math Release · family 386 · 896 pages |
| Timeline date | 20 December 2026 · 01:19:36 UTC · public repository merge |
| Status | Preprint · independent checks of the Lean rank statement · no peer review claimed |
| Full text · PDF, 896 pages | https://raw.githubusercontent.com/openai/math/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf |
| Edition and citation | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/README.md |
| Typeset source, including figures | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex |
| Publisher attribution | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/README.md |
| Release and chronology | https://github.com/openai/math/pull/10 |
| Companion manuscripts | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/CONTENTS.md#family-386 |
| Formalization guide | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/docs/386.md |
| Comparator challenge | https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/lean/ComparatorChallenges/BSD.lean |
| Independent checks and statement comparison · Andrew Sutherland | https://math.mit.edu/~drew/openai-bsd/ |
| Independent build and comparison · Jack McCarthy | https://jackmccarthy.org/bsd-check |
| alphaXiv record | https://www.alphaxiv.org/abs/2612.birch-and-swinnerton-dyer-rank-conjecture |

## Abstract & Main Result

How many rational points does an elliptic curve have? Often the answer is infinitely many. A sharper question is how many independent points you need to generate them, once you set aside the finite torsion subgroup. That number is called the rank.

The Birch and Swinnerton-Dyer rank conjecture says you can read this integer in a very different place: the beginning of a Taylor expansion. Count the zero coefficients before the first nonzero one. The claim is that the two counts always agree.

The earlier study Third Intersection records lower bounds of 30 and 31 for two particular curves. This preprint concerns every elliptic curve over the rational numbers. The distinction matters: even a striking example cannot settle a universal statement.

## Formal Mathematical Statements

**Algebraic rank.** Write $E$ for an elliptic curve over $\mathbb{Q}$. By the Mordell–Weil theorem, the group of rational points has a decomposition

$$
E(\mathbb{Q}) \simeq E(\mathbb{Q})_{\mathrm{tors}} \oplus \mathbb{Z}^{r}.
$$

The torsion subgroup consists of the points of finite order. The integer $r$ is the rank of the free part. It is not the total number of points.

**Analytic rank.** Expand the associated L-function about $s=1$:

$$
L(E,s)=c_0+c_1(s-1)+c_2(s-1)^2+\cdots.
$$

The analytic rank is the smallest index $j$ with $c_j\ne 0$. In particular, if the constant term is nonzero, this order is zero. The first three coefficients could all vanish without the fourth vanishing: that would give order three, not four.

**Theorem 1.1, as claimed in the preprint.** For every such $E$,

$$
\operatorname{rank} E(\mathbb{Q})=\operatorname{ord}_{s=1} L(E,s).
$$

The refined formula asks for the value of the first nonzero coefficient itself. The manuscript distinguishes that question from its position just before Theorem 1.1.

## Proof & Construction Architecture

The introduction separates the argument into two implications. For a nonnegative integer $m$, Theorem 1.2 says that $m$ points independent modulo torsion force the first $m$ coefficients to vanish. Theorem 1.3 asserts the converse. Together they would pin down the same integer from both sides.

Part I ends at Chapter 7 with the upper bound on the algebraic rank. The converse occupies Chapters 8–15 of Part II. Chapter 16 treats applications. The publisher identifies dependencies on two companion manuscripts. This is a guide to the structure of the argument, not a verification of those dependencies.

The original manuscript, including its diagrams and tables, appears in the reader. For example, Figures 1 and 2 in the introduction concern intersections. Neither is a diagram of the three voices in this study.

## Formalization & Verification Status

The publisher lists a Lean formalization under the statement `WeierstrassCurve.Affine.Rat.weakBSD`. The accompanying Comparator challenge concerns the rank equality for elliptic curves over the rational numbers. It does not certify the leading coefficient in this setting.

The release pull request describes comparing theorem headers. Two later reports go further. Jack McCarthy reports building the solutions and checking all five published challenge files. Andrew Sutherland reports 48 successful checks across those five files and a sixth challenge he extracted from the rank proof for the elliptic Riemann hypothesis. The count is of checks, not of theorems.

Both reports concern the merged revision `25d68c071b48`. For the rank claim, Sutherland also compared the statement with the one in Formal Conjectures. These are independent checks of formal statements and proofs, not peer review of the 896-page manuscript. The studio has not rerun Lean.

## In-Browser Witness & Illustration

Try step 12 on the ruler. After three one-second spaces the first nonzero coefficient arrives and three bowed lines sound together. Hold the drawing or press H. The height of the coefficient mark doubles but no fourth line appears. Release to compare the two magnitudes at the same instant.

The two examples are $p(x)=x^3$ and $p(x)=2x^3$. They are local polynomial models, not data from an elliptic curve. The three musical voices are chosen to illustrate the second count, not to measure it.

## Caveats & Scope Boundaries

- The rank claim is for elliptic curves over $\mathbb{Q}$. It does not determine the first nonzero Taylor coefficient in general over $\mathbb{Q}$.
- Finiteness of Tate–Shafarevich groups and a full formula over global function fields belong to other manuscripts in the release. They are not part of the rank statement displayed here.
- The paper is attributed to OpenAI, not to the person who announced it. The alphaXiv entry is not an arXiv identifier. The release does not establish peer review or a prize award.

## BibTeX

```bibtex
@misc{OpenAI2026BSDRank,
  author       = {{OpenAI}},
  title        = {{On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over $\mathbb{Q}$}},
  howpublished = {OpenAI Math Release preprint, family 386},
  year         = {2026},
  note         = {19 December 2026 edition},
  url          = {https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf}
}
```
