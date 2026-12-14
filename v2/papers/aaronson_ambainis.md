---
id: "aaronson_ambainis"
plate: 43
title: "Influential Coordinate"
source_url: "https://arxiv.org/pdf/2611.09773#page=5"
source_locator: "arXiv:2611.09773v1, p. 5 (Theorem 1.1 and Corollary 1.2); proof overview pp. 12-14; timeline table p. 58. The paper's extracted text has no figures; its only table is the timeline on p. 58."
paper_title: "A proof of the Aaronson-Ambainis conjecture"
paper_url: "https://arxiv.org/abs/2611.09773"
paper_title_2: "Proof of the Aaronson-Ambainis Conjecture: An Exposition"
paper_url_2: "https://arxiv.org/abs/2611.11626"
date: "2026-11-06"
date_2: "2026-11-08"
lab: "Anthropic / PSI"
lab_code: "ANTHROPIC"
system: "Non-public Anthropic model"
ai_role: "The paper's AI disclosure states that the mathematics was produced by AI models: a research harness run by PSI used instances of a non-public Anthropic model. The author scoped the problem, ran the harness, had the model draft the paper, reviewed and edited it, and takes responsibility for correctness."
releases:
  - {"date":"2026-11-06","event":"arXiv preprint 2611.09773, Lean repository and PSI research page published"}
  - {"date":"2026-11-08","event":"Independent exposition by Blanc, Docter, Strassle and Tan submitted to arXiv (2611.11626)"}
authors:
  - "David Turturean"
venue: "arXiv preprint (cs.CC) with a Lean 4 formalization; not journal-refereed"
doi: null
arxiv: "2611.09773"
peer_reviewed: false
formalization: "Lean 4 (Lean 4.33.0, Mathlib v4.33.0), public repository; reported free of sorry and added axioms and re-checked by two independent kernels."
status: "Preprint plus Lean artifact; an independent written exposition exists; no journal peer review."
domain: "Quantum computing"
plate_url: "https://aimath.lookmom.art/v2/#aaronson_ambainis"
dossier_url: "https://aimath.lookmom.art/v2/papers/aaronson_ambainis.md"
mcp_resource: "aimath://paper/aaronson_ambainis"
---

# A proof of the Aaronson-Ambainis conjecture (Plate 43, "Influential Coordinate")

One-line result: Every bounded low-degree polynomial on the Boolean cube has a coordinate whose influence is at least a polynomial in $\operatorname{Var}(f)/d$, which is the Aaronson-Ambainis conjecture (arXiv:2611.09773, preprint).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 43 of 65 (v2 catalog) |
| Plate title | Influential Coordinate |
| Plate date | 2026-11-06 (arXiv v1; the PSI page carries the same date) |
| Lab / system | Anthropic / PSI (Physical Superintelligence) / non-public Anthropic model |
| Field | Quantum computing, analysis of Boolean functions |
| Venue / form | arXiv preprint with Lean 4 formalization |
| DOI | none |
| arXiv | 2611.09773 (cs.CC) |
| Peer review | none by a journal; independent exposition and a Lean check |
| Paper | https://arxiv.org/abs/2611.09773 |
| Full text · primary link | https://arxiv.org/pdf/2611.09773 |
| Further source 1 | https://github.com/physical-superintelligence/aaronson-ambainis |
| Further source 2 | https://psi.inc/research/aaronson-ambainis |
| Further source 3 | https://arxiv.org/abs/2611.11626 |
| Further source 4 | https://arxiv.org/abs/0911.0996 |
| Authors (credited) | David Turturean (Physical Superintelligence) |
| Source guide | https://arxiv.org/pdf/2611.09773#page=5 (Theorem 1.1 and Corollary 1.2 on p. 5; proof overview pp. 12-14; AI disclosure p. 2) |
| Figures | https://arxiv.org/pdf/2611.09773#page=58 (no figures in the extracted text of the full PDF; the only table is the discovery-order table in Appendix A, p. 58. The PSI web page carries a separate interactive four-bit cube widget that is not part of the paper.) |

Status: a preprint. Its AI role is disclosed in the paper; a Lean 4 formalization is public; a separate written exposition by other authors exists. The PSI page also credits Jim Halverson with auditing the proof and Phiala Shanahan with commenting on the formalization. None of this is journal refereeing.

## Abstract & Main Result

Aaronson and Ambainis (Theory of Computing 10, 2014, arXiv:0911.0996; their Conjecture 1.7) asked whether a bounded polynomial of low degree always has a coordinate of non-trivial influence. A positive answer implies that a $T$-query quantum algorithm can be simulated on most inputs by a classical algorithm making polynomially many queries in $T$.

The preprint proves a symmetric version (its Theorem 1.1): for every $f:\{-1,1\}^n\to[-1,1]$ of degree at most $d$ there is a coordinate $j$ with

$$\operatorname{Inf}_j(f)\ \ge\ \frac{\sqrt{15}}{500\,\pi^4}\cdot\frac{\operatorname{Var}(f)^{5/2}}{d^{6}}.$$

For the original form (polynomial $p$ on $\{0,1\}^N$ with values in $[0,1]$, variance $\varepsilon$, and degree $d$), the paper's corollary is a coordinate with $\operatorname{Inf}_i\ge \tfrac{8\sqrt{15}}{125\pi^4}\,\varepsilon^{5/2}/d^{6}\ \ge (\varepsilon/d)^{7}$, where $\operatorname{Inf}_i=\mathbb{E}[(p(X)-p(X^{i}))^2]$.

## Formal Mathematical Statements

For $f:\{-1,1\}^n\to\mathbb{R}$ with Fourier expansion $f=\sum_S \hat f(S)\chi_S$, the degree is $\max\{|S|:\hat f(S)\ne0\}$ and $\operatorname{Var}(f)=\sum_{S\ne\emptyset}\hat f(S)^2$. The influence of coordinate $j$ is

$$\operatorname{Inf}_j(f)=\mathbb{E}_x\Big[\big(f(x)-f(x^{\oplus j})\big)^2\Big],$$

with $x^{\oplus j}$ the point $x$ with coordinate $j$ flipped (the normalization of the original statement on $\{0,1\}^N$). On the cube $\{-1,1\}^n$ the paper's Theorem 1.1 instead defines $\operatorname{Inf}_j(f)=\mathbb{E}_x\big[\big((f(x)-f(x^{j}))/2\big)^2\big]$, which is one quarter of the expression above. Conjecture (Aaronson-Ambainis): there is an absolute constant $C$ with

$$\max_j \operatorname{Inf}_j(f)\ \ge\ \big(\operatorname{Var}(f)/d\big)^{C}$$

for bounded $f$ of degree $d$. The preprint's exponents $5/2$ on the variance and $6$ on the degree give, in the original form, the bound $(\varepsilon/d)^{7}$. Use the paper's Theorem 1.1 and its corollary as written for exact constants.

## Proof & Construction Architecture

The paper (Section 1.5, pp. 12-14) chains six links:

1. A bijection theorem and determinant inequality for Boolean functions, related to Reimer's Butterfly Lemma.
2. An antipodal inequality.
3. An all-pairs inequality, obtained by applying the antipodal inequality on all subcubes.
4. A row bound: a bounded function of degree at most $d$ has at every point a fractional certificate ("row") of cost at most $\pi^2 d^2$, using Markov's inequality for polynomials, Chebyshev polynomials and linear-programming duality, following Agarwal and Ben-David; an intermediate step also gives $\sum_j|f(x)-f(x^{j})|\le 4d^2$.
5. Integration over level sets of $f$, following a plan of Lovett and Zhang; this replaces their conjectured inequality by the all-pairs inequality.
6. Averaging over coordinates, which converts the mean-absolute-increment bound into the influence bound.

The paper's Appendix A (p. 58) records that its first complete proof, written down on the third day of the run and checked in Lean, had exponent 22; integration over all levels then gave exponent 11 and averaging over coordinates gave exponent 7, each checked in Lean. These are the authors' reports; they were not independently audited here.

## Formalization & Verification Status

- Lean 4 (Lean 4.33.0, Mathlib v4.33.0), public repository. The repository README reports four final theorems proved with no placeholder and no added axiom, re-checked by two independent implementations of the Lean kernel. The fourth theorem carries a hypothesis (Theorem 1.7 of Agarwal and Ben-David, arXiv:2410.19062, not formalized there) and yields an improved constant. The conjecture statement is written with Mathlib only. These checks are the repository's own report; they were not re-run here.
- What Lean certifies: that the stated theorems follow from Mathlib. It is the reader's task to check that the Lean statement matches the conjecture as intended.
- Written exposition: Blanc, Docter, Strassle and Tan posted "Proof of the Aaronson-Ambainis Conjecture: An Exposition" (arXiv:2611.11626, 2026-11-08). Its abstract states that it is not intended for conference or journal publication, that its exponents are weaker than the original, and that the proof was discovered by David Turturean using a PSI research system together with a non-public Anthropic model. The same authors had earlier proved a restricted-rounds case (arXiv:2608.19158, "Quantum Speedups Require Structure or Depth").
- Not journal peer reviewed. Secondary coverage (for example Big Think, 2026-11-11) is not a verification.

## In-Browser Witness & Illustration

The theorem quantifies over all bounded low-degree functions on a cube of arbitrary dimension, so it cannot be verified by examples. What a finite exhibit can show is the definitions: for a specific bounded polynomial on a small cube one can compute the variance, the degree and every influence, and see which coordinate is largest. Such a computation illustrates that influences measure how often flipping a coordinate changes the value; it does not test the inequality in a regime where the conjecture is non-trivial, and it says nothing about the proof's constants.

The exponents also matter: the preprint proves some polynomial bound, not a sharp one, so an exhibit must not be read as evidence for any optimal exponent.

## Caveats & Scope Boundaries

- This is a polynomial lower bound with explicit constants, not the optimal exponent.
- The preprint is not journal refereed; the Lean check certifies the formal statement against Mathlib, not the match between that statement and the informal conjecture.
- The claimed AI role is the authors' description. The model is a non-public Anthropic model, so the result cannot be reproduced from public tools.
- The implication to quantum query simulation is a consequence stated in the literature of the conjecture (Aaronson-Ambainis 2014); it is not a new result of the preprint.

## BibTeX

```bibtex
@misc{Turturean2026AA,
  author = {Turturean, David},
  title  = {A proof of the {Aaronson}--{Ambainis} conjecture},
  year   = {2026},
  eprint = {2611.09773},
  archivePrefix = {arXiv},
  primaryClass = {cs.CC},
  url    = {https://arxiv.org/abs/2611.09773}
}
```
