---
id: "eth_disproof"
plate: 41
title: "Subexponential Escape"
paper_title: "The Exponential Time Hypothesis is False (OpenAI)"
paper_url: "https://raw.githubusercontent.com/openai/math/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf"
source_url: "https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf#page=2"
source_locator: "OpenAI paper: abstract and Theorem 1.1 (p. 2); consequences in Section 1 (pp. 2-5); Section 6.4 and Appendix D for the two bounds. No figure or table captions were found in the extracted text of the 67-page PDF. Anthropic paper.pdf and Appendix E were not read; its README was."
paper_title_2: "A 2^{o(n)} Time Algorithm for 3-SAT (Anthropic, Lean 4)"
paper_url_2: "https://github.com/anthropics/formal-math/tree/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth"
date: "2026-10-26"
date_2: "2026-10-26"
lab: "OpenAI & Anthropic"
lab_code: "DUAL"
system: "Internal OpenAI model; internal Anthropic Claude model"
ai_role: "Two separate internal models announced subexponential-time algorithms for 3-SAT/#k-SAT. OpenAI reports its model found the natural-language disproof on 16 October 2026 and a Lean formalization followed on 17 October; Anthropic reports that its internal research model discovered its result and that the paper and Lean code were written by AI models."
releases:
  - {"date":"2026-10-17","event":"OpenAI paper dated 17 October 2026; Lean formalization completed (per OpenAI)"}
  - {"date":"2026-10-25","event":"OpenAI paper revised"}
  - {"date":"2026-10-26","event":"OpenAI and Anthropic announce their disproofs; Lean sources released"}
  - {"date":"2026-11-19","event":"University of California San Diego reports that an independent review group is examining the claims"}
authors:
  - "OpenAI"
  - "Anthropic (Claude)"
venue: "OpenAI working paper (67 pages in the PDF) in openai/math; Anthropic paper and Lean 4 sources in anthropics/formal-math"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Both labs released Lean 4 formalizations: OpenAI's under the family-378 scope document and Anthropic's with a main statement ETHIsFalse (Lean 4.33.1, three standard axioms, comparator and second-kernel checks in CI)."
status: "Two released claims, each with a Lean formalization; an independent human review group led by Impagliazzo, Paturi and Williams was still examining the claims as of the cited November 2026 report; no verdict published."
domain: "Complexity theory"
plate_url: "https://aimath.lookmom.art/v2/#eth_disproof"
dossier_url: "https://aimath.lookmom.art/v2/papers/eth_disproof.md"
mcp_resource: "aimath://paper/eth_disproof"
---

# Claimed disproofs of the Exponential Time Hypothesis (Plate 41, "Subexponential Escape")

One-line result: Two AI-produced papers, one from OpenAI and one from Anthropic, each claim a $2^{o(n)}$-time algorithm for $k$-SAT, which would refute the Exponential Time Hypothesis; both come with Lean formalizations and an independent review is ongoing.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 41 of 65 |
| Plate title | Subexponential Escape |
| Plate date | 2026-10-26 (joint announcement; OpenAI paper dated 17 October, revised 25 October) |
| Lab / system | OpenAI internal model; Anthropic internal Claude model |
| Field | Complexity theory |
| Venue / form | Two working papers with Lean 4 sources |
| DOI | none |
| arXiv | none for the two original papers |
| Peer review | none completed; independent group examination under way |
| Paper | https://raw.githubusercontent.com/openai/math/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf |
| Full text · primary link | https://raw.githubusercontent.com/openai/math/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf |
| Anthropic paper and Lean sources | https://github.com/anthropics/formal-math/tree/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth |
| OpenAI Lean scope document | https://github.com/openai/math/blob/main/lean/docs/378.md |
| OpenAI announcement | https://openai.com/index/building-scientific-understanding-with-academic-communities/ |
| Source guide | https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf#page=2 — Theorem 1.1 and corollaries 1.2-1.4 (pp. 2-3), technique overview (Section 2, from p. 7), Section 6.4 and Appendix D (p. 53) for the two exponents. No figures or table captions were found in the extracted text. Anthropic: https://github.com/anthropics/formal-math/tree/main/eth/README.md for the claim, the Lean statements (MainResults.lean) and the paper.pdf in that folder, which was not read. |
| Review group report | https://today.ucsd.edu/story/computer-scientists-facilitating-an-independent-review-of-a-high-profile-open-ai-and-anthropic-resul |
| Independent analysis of constants | https://arxiv.org/abs/2611.00517 |
| Authors (credited) | OpenAI; Anthropic (Claude) |

Status sources: the OpenAI paper, the Anthropic folder README, OpenAI's announcement, and the review group report of 19 November 2026. The Lean code was not re-run. These are two distinct papers from two labs and are not merged here.

## Abstract & Main Result

The Exponential Time Hypothesis (Impagliazzo–Paturi) says 3-SAT requires $2^{\delta n}$ time for some $\delta>0$. OpenAI's paper (Theorem 1.1) claims, for every fixed $k\ge2$, a deterministic algorithm counting the satisfying assignments of a $k$-CNF with $n$ variables and $m$ clauses in time

$$(n+m)^{O_k(1)}\,2^{O_k\left(n\log\log n/\sqrt{\log n}\right)}$$

and polynomial space; for clause density at most $D$ the time is $(n+m)^{O_{k,D}(1)}2^{O_{k,D}(n/\sqrt{\log n})}$. The abstract writes the bound as $2^{n/(\log n)^{1/2+o(1)}}$. The paper is dated 17 October 2026, revised 25 October.

The paper reports that this refutes ETH, SETH, Gap-ETH, NSETH, #ETH and their bounded-error randomized versions. It says the result does not imply subexponential algorithms for general NP problems, and notes that some lower bounds follow from weaker hypotheses such as the Orthogonal Vectors Conjecture that may still hold. Further consequences listed include subexponential counting of independent sets, colorings and perfect matchings, a circuit lower bound for $\mathsf{E}^{\mathsf{NP}}$ and Max-$k$-SAT approximation.

Anthropic's folder README, "A $2^{o(n)}$ Time Algorithm for 3-SAT", states the result was discovered by an internal research Claude model, that the Lean formalization was written by AI models, and that the algorithm counts satisfying assignments in time $2^{O(n\log\log n/\sqrt{\log n})}$; the paper is listed as by Claude (Anthropic).

## Formal Mathematical Statements

ETH. There is $\delta>0$ such that no algorithm decides satisfiability of $3$-CNF formulas on $n$ variables in time $O(2^{\delta n})$; equivalently, $3$-SAT has no $2^{o(n)}$-time algorithm.

Claimed refutation. A $k$-CNF can be counted or decided in time $2^{o(n)}$ in the sense of the bounds above.

Note: the bounds are asymptotic. A separate note by Dias and Lima (arXiv 2611.00517, 31 October 2026, "Limits and Constants of OpenAI's Claimed ETH Refutation") treats the hidden constant as a parameter and finds that the general bound beats $2^n$ only beyond $n\approx10^{32}$ for $C=2$, and proves limits for the clause-product interpolation scheme. It is an unreviewed preprint.

## Proof & Construction Architecture

OpenAI's technique is algebraic. A bounded-occurrence $k$-CNF is handled by polynomial interpolation and linear substitutions that depend on an interpolation parameter, with Hasse-derivative and Hermite recovery, sparsification (Impagliazzo–Paturi–Zane) and parity tests from Tanner or expander codes; the paper reduces $\#k$-SAT to counting common zeros of sparse polynomial equations via shared linear summaries and low-degree replacement forms. A weaker exponent $O_k(n(\log\log n)^2/\sqrt{\log n})$ is proved by interpolation in Section 6.4, and the headline bound by tensor contraction in Appendix D.

Anthropic's README gives a condensed description of its idea: tensor-network contraction on complete graphs, with a recursion $e(9K^{16})\le0.9\,e(K)+O(1/K)$ for the contraction exponent and a decomposition of SWAP into the identity minus twice a singlet projector; it says that this description rederives only that 3-SAT is decidable in time $O(2^{\delta n})$ for every $\delta>0$, not the sharper bounds.

## Formalization & Verification Status

- Anthropic's folder states Lean 4.33.1 with Mathlib; its `MainResults.lean` states `ETHIsFalse` and `MainTheorem` on Mathlib's Turing machines; only the three standard axioms are used; its CI runs Comparator with the `nanoda` kernel. The README notes that no machine checks that the statement file says what the paper says, and that the Lean form differs in places from the printed statements (Appendix E of its paper, not read here).
- OpenAI reports its Lean formalization was finished on 17 October 2026, the day after the natural-language disproof; the repository's Lean scope document for family 378 records the formal statements.
- The University of California San Diego report (19 November 2026) says an independent group led by Russell Impagliazzo, Ramamohan Paturi and Ryan Williams is examining the claims and that the natural-language proof and Lean formalization have been made public. As of that report no verdict is published.
- No journal peer review is recorded.

## In-Browser Witness & Illustration

A small formula such as $(x_1\vee x_2)\wedge(\neg x_1\vee x_3)$ has eight assignments that can be listed, but this says nothing about the asymptotic scaling the hypothesis concerns: a bound of the form $2^{n/(\log n)^{1/2+o(1)}}$ is below every $2^{\delta n}$ eventually, which no finite computation can witness.

## Caveats & Scope Boundaries

- These are claims under independent examination, not established theorems; both come with Lean sources whose statements, not the prose, are the checked objects.
- The OpenAI and Anthropic papers are separate and do not rely on each other.
- The result does not give practical algorithms; the savings appear only at astronomically large $n$ according to the independent analysis cited.
- The claim does not imply subexponential algorithms for arbitrary NP problems.
- The review status is that of 19 November 2026; later developments are not covered here.
- The UC San Diego report says the group also launched a community blog and plans one or more academic conferences; it does not report a verdict.

## BibTeX

```bibtex
@misc{OpenAI2026ETH,
  author = {{OpenAI}},
  title  = {The Exponential Time Hypothesis is False},
  year   = {2026},
  month  = oct,
  howpublished = {Working paper, openai/math repository},
  url    = {https://raw.githubusercontent.com/openai/math/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf}
}

@misc{Anthropic2026ETH,
  author = {{Anthropic}},
  title  = {A $2^{o(n)}$ Time Algorithm for 3-{SAT}},
  year   = {2026},
  howpublished = {Paper and Lean 4 sources, anthropics/formal-math},
  url    = {https://github.com/anthropics/formal-math/tree/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth}
}
```
