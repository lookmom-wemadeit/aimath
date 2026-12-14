---
id: "strongly_poly_lp"
plate: 51
title: "Central Path Geodesic"
source_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/paper.pdf#page=1"
source_locator: "Theorem 1 (p. 1); algorithm overview Sec. 1 and Sec. 2 (pp. 2-9); Fig. 1 (p. 6), Fig. 2 (p. 7), Fig. 3 (p. 26), Fig. 4 (p. 28), Fig. 5 (p. 47). 58-page PDF; Secs. 4-6 and 9 proofs read only in outline."
paper_title: "Strongly polynomial linear programming"
paper_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/paper.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-11-24"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "The OpenAI repository README states the manuscripts were produced by an unnamed internal OpenAI model, with a few hours of compute per result, and presents them as raw research data rather than polished papers."
releases:
  - {"date":"2026-11-24","event":"58-page preprint dated 24 November 2026, released in the openai/math repository with a Lean scope note for it and its companion paper"}
authors:
  - "OpenAI"
venue: "58-page OpenAI working paper (openai/math repository)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Partial Lean, per the repository's scope note (not re-run here): fixed rational RAM programs for feasibility and optimization of Ax <= b with instruction counts polynomial in m+d and polynomially bounded rational bit length; the note's statement concerns rational data."
status: "Unrefereed preprint; Lean scope stated for the rational case."
domain: "Linear programming"
plate_url: "https://aimath.lookmom.art/v2/#strongly_poly_lp"
dossier_url: "https://aimath.lookmom.art/v2/papers/strongly_poly_lp.md"
mcp_resource: "aimath://paper/strongly_poly_lp"
---

# Strongly polynomial linear programming (Plate 51, "Central Path Geodesic")

One-line result: The preprint reports a deterministic strongly polynomial algorithm for linear programming with arbitrary real data, answering the question that Smale listed as his ninth problem.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 51 of 65 (v2 catalog) |
| Plate title | Central Path Geodesic |
| Plate date | 2026-11-24 |
| Lab / system | OpenAI / internal model |
| Field | Linear programming, optimization |
| Venue / form | Working paper, 58 pages |
| DOI | none |
| arXiv | none |
| Peer review | none |
| Paper | https://raw.githubusercontent.com/openai/math/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/paper.pdf |
| Full text · primary link | https://raw.githubusercontent.com/openai/math/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/paper.pdf |
| Further source 1 | https://github.com/openai/math/tree/main/preprints/Strongly-polynomial-linear-programming-November-24-2026 |
| Further source 2 | https://github.com/openai/math/blob/main/README.md |
| Authors (credited) | OpenAI |
| Source guide | https://raw.githubusercontent.com/openai/math/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/paper.pdf#page=1 (Thm 1 on p. 1; Sec. 2 on pp. 5-9); Lean scope: https://github.com/openai/math/blob/main/lean/docs/380.md |
| Figures | Fig. 1 (p. 6) making a small witness coordinate visible by rescaling; Fig. 2 (p. 7) how a price query is answered (flow between calibration, compression and price search); Fig. 3 (p. 26) a heavy probe; Fig. 4 (p. 28) wealth and prices in one probe; Fig. 5 (p. 47) clipped updates for a two-state game. Figures are in the PDF only; none reproduced here. |

Status: an unrefereed preprint; the repository's Lean scope note states the rational case. The Lean code was not inspected.

## Abstract & Main Result

Theorem 1 of the paper: for arbitrary real $A$, $b$, $c$ a deterministic algorithm in the uniform sequential model (scalar addition, subtraction, multiplication, division and comparison) runs in a number of operations bounded by a polynomial in the dimensions only, and returns one of:

- a strictly complementary primal-dual optimal pair;
- a feasible point together with an improving ray (so the program is unbounded);
- an infeasibility certificate $y\ge0$ with $A^{\top}y=0$ and $b^{\top}y<0$, supported on at most $1+\operatorname{rank}A$ coordinates.

For rational data, the intermediate bit lengths are polynomial in the input length, and the result extends to every ordered field. Corollaries stated include convex quadratic programming, monotone linear complementarity problems, contraction fixed points, and turn-based mean-payoff games (strongly polynomial for deterministic games; polynomial bit time for stochastic games with binary rational data). The paper cites Megiddo and Tarjan for earlier special cases.

## Formal Mathematical Statements

The linear program is $\max\{c^{\top}x:\ Ax\le b\}$ with dual $\min\{b^{\top}y:\ A^{\top}y=c,\ y\ge0\}$. An algorithm is strongly polynomial if the number of arithmetic operations is bounded by a polynomial in $m$ and $d$ (the numbers of constraints and variables) alone, independent of the magnitudes of the data, and, for rational input, the numbers produced have bit length polynomial in the input length. Strictly complementary pair: primal and dual optimal points $x^{*},y^{*}$ such that for each $i$ exactly one of $y^{*}_i$ and the slack $b_i-A_ix^{*}$ is positive.

## Proof & Construction Architecture

As summarized in the paper's Secs. 1-2 (Fig. 2 on p. 7 is the paper's own flow chart): feasibility is posed as deciding which of two orthogonal subspaces contains a nonnegative witness; rescaling a coordinate by a "price" brings a small witness entry into view, and each price vector is a query whose answer is a set of sign labels (Theorem 2 gives the search over prices, with an expert-and-wealth argument). Labels at a query are computed by ordinary bit-polynomial linear programming on a calibrated rational basis (Theorem 3, Sec. 4), where short substitutes stand in for logarithms of subdeterminants, extending Frank-Tardos rounding (Sec. 5). A recursive search (Sec. 6) learns the demands, and once all signs are known coordinates are set to zero one at a time until linear algebra recovers a witness of minimal support. Secs. 7-9 give quadratic programming and monotone complementarity, contraction fixed points and mean-payoff games. Sections 4-6 and 9 were not read in detail here.

## Formalization & Verification Status

- The repository's Lean scope note (lean/docs/380.md) states that fixed rational RAM programs solve feasibility and optimization for $Ax\le b$ with $m,d\ge1$, with instruction count polynomial in $m+d$ and stored rationals of polynomial bit length. Optimization returns an infeasibility certificate, an equal-value primal-dual pair, or a feasible point plus a ray; feasibility returns a point or a Farkas certificate with at most $r+1$ nonzero entries.
- The note's statement is for rational data; it does not state a formalization of the arbitrary-real-coefficient form of Theorem 1, and the paper's extension to convex quadratic programming, complementarity and games is not listed there. This is the repository's own statement and was not re-run here.
- The preprint is not refereed.

## In-Browser Witness & Illustration

A strongly polynomial bound is a statement about all inputs, so it cannot be tested by one run. The mathematical distinction worth showing is between the number of arithmetic operations as a function of the dimension and the number of operations as a function of the numerical size of the data: a simplex pivot path or an interior-point path on one small example has a length that depends on that example, while a strongly polynomial algorithm must be bounded by a polynomial in $m$ and $d$ for every example. A small linear program can be solved exactly by enumerating vertices, which illustrates optimal and dual-certificate objects. It does not illustrate the paper's algorithm.

## Caveats & Scope Boundaries

- Answers a question about the real-number (or ordered-field) model; for rational data it is a bit-complexity statement with polynomial bit length.
- The Lean scope note concerns rational data; the real-coefficient statement is not described there as formalized.
- Unrefereed, with a repository-level caveat from its own README.
- The mechanism described above is taken from the paper's introduction; the plate title is the visual theme only.

## BibTeX

```bibtex
@misc{OpenAI2026StronglyPolyLP,
  author = {{OpenAI}},
  title  = {Strongly polynomial linear programming},
  year   = {2026},
  month  = nov,
  note   = {Preprint dated 24 November 2026},
  url    = {https://github.com/openai/math/tree/main/preprints/Strongly-polynomial-linear-programming-November-24-2026}
}
```
