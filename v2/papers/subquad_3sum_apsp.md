---
id: "subquad_3sum_apsp"
plate: 37
title: "Subquadratic Triple"
paper_title: "Truly Subquadratic 3SUM and Truly Subcubic APSP via Triangles in Sparse Lopsided Graphs"
paper_url: "https://arxiv.org/abs/2610.06783"
source_url: "https://arxiv.org/pdf/2610.06783v1"
source_locator: "arXiv 2610.06783v1: abstract and Theorems 2 and 22; Figures 1-10 and Tables 1-2 (cited by number; not all pages checked); acknowledgments and methodology note near the end (p. 63). Lean statements: 3sum-apsp/EndStatement.lean."
paper_title_2: "Lean 4 formalization (3sum-apsp), anthropics/formal-math"
paper_url_2: "https://github.com/anthropics/formal-math/tree/main/3sum-apsp"
date: "2026-10-05"
date_2: null
lab: "Anthropic / Columbia / MIT"
lab_code: "ANTHROPIC"
system: "Claude (internal research model)"
ai_role: "Per the paper, Claude discovered the algorithm during an Anthropic employee's exploration of open problems, first in the average case and then in the worst case, in about 16 million output tokens with no human input; the authors then understood, simplified, strengthened and extended it, and take full responsibility. An internal model later formalized the main results in Lean."
releases:
  - {"date":"2026-10-05","event":"arXiv preprint 2610.06783 (v1) posted"}
authors:
  - "Josh Alman"
  - "Virginia Vassilevska Williams"
venue: "arXiv preprint 2610.06783 (cs.DS, cs.CC)"
doi: null
arxiv: "2610.06783"
peer_reviewed: false
formalization: "Lean 4 (v4.33.1) / Mathlib formalization of the main 3SUM and APSP theorems and the zero-weight clique case, with a self-contained 139-line end statement; not covering the real-input theorems."
status: "arXiv preprint (v1); partial Lean formalization released as a research artifact; no journal refereeing recorded."
domain: "Complexity theory"
plate_url: "https://aimath.lookmom.art/v2/#subquad_3sum_apsp"
dossier_url: "https://aimath.lookmom.art/v2/papers/subquad_3sum_apsp.md"
mcp_resource: "aimath://paper/subquad_3sum_apsp"
---

# Truly subquadratic 3SUM and truly subcubic APSP (Plate 37, "Subquadratic Triple")

One-line result: A deterministic $O(n^{1.9992})$-time algorithm for 3SUM on polynomially bounded integers and an $O(n^{2.9995})$-time algorithm for all-pairs shortest paths and $(\min,+)$ product, obtained from a new sparse-triangle algorithm, refute the 3SUM and APSP hardness hypotheses.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 37 of 65 |
| Plate title | Subquadratic Triple |
| Plate date | 2026-10-05 (arXiv v1) |
| Lab / system | Anthropic internal model; authors at Columbia University and MIT |
| Field | Complexity theory |
| Venue / form | arXiv preprint; Lean repository |
| DOI | none |
| arXiv | 2610.06783 |
| Peer review | none recorded; preprint by the two authors |
| Paper | https://arxiv.org/abs/2610.06783 |
| Full text · primary link | https://arxiv.org/abs/2610.06783 |
| Lean formalization | https://github.com/anthropics/formal-math/tree/main/3sum-apsp |
| Source guide | https://arxiv.org/pdf/2610.06783v1 — the paper's own figures and tables, cited by number (page numbers not given): Fig. 1 problems affected by the algorithm; Fig. 2 Strassen-type recursion, first two levels; Fig. 3 one level of the recursion; Fig. 4 strings to matrix entries; Fig. 5 tiling; Fig. 6 leaves contributing to one output string; Fig. 7 count for Lemma 11; Fig. 8 reductions of the section; Table 1 parameters; Table 2 explicit parameters; Fig. 9 cube and boxes; Fig. 10 boxes of an output string. Theorems: abstract, Theorem 2, Theorem 22. Acknowledgments and methodology: p. 63. The list is from caption text in the extraction and may be incomplete. Only part of the 63+ page text was read closely; the figure images themselves were not inspected. |
| Authors (credited) | Josh Alman, Virginia Vassilevska Williams (Anthropic is acknowledged, not an author) |

Status sources: the arXiv paper (abstract, Theorems 2 and 22, acknowledgments and methodology note) and the repository README for the Lean artifact. The Lean code was not re-run for this dossier. This is a different paper from the OpenAI matrix-multiplication working paper.

## Abstract & Main Result

The paper gives deterministic algorithms for 3SUM and related problems: 3SUM on $n$ integers of polynomial size in $O(n^{1.9992})$ time; $(\min,+)$ matrix product and all-pairs shortest paths in $O(n^{2.9995})$ time as stated in the abstract; and Exact Triangle in $O(n^{2.9983})$ time. Theorem 22 prints both the rounded exponents of the abstract and slightly sharper numerals from two variants of the algorithm (for example $n^{1.99923}$ and $n^{2.99949}$ via Theorem 5, and $n^{2.99942}$ via Corollary 26). For real-valued inputs on a real RAM using only comparisons and additions, randomized Las Vegas algorithms run in $O(n^{1.998})$ (3SUM) and $O(n^{2.998})$ (APSP).

These algorithms refute the 3SUM, APSP, Exact Triangle and Zero-Weight $k$-Clique hypotheses, the real-valued versions and, in the thin-hint regime, the hinted online-matrix-vector conjectures of van den Brand, Nanongkai and Saranurak.

## Formal Mathematical Statements

3SUM. Given sets $A,B,C$ of $n$ integers, decide whether $a+b+c=0$ for some $a\in A,b\in B,c\in C$. The 3SUM hypothesis asserts no $O(n^{2-\delta})$ algorithm exists. All-pairs shortest paths (APSP) on $n$ nodes with integer weights polynomial in $n$ and the $(\min,+)$ product have a conjectured cubic barrier $n^{3-o(1)}$.

Core theorem (thin matrix product, informal restatement). Let $X$ be $N\times D$ and $Y$ be $D\times N$ with $D\le N^{1/18}$, and let $W$ be a set of at most $N^2/\sqrt D$ positions. The entries $(XY)[I,J]$ for $(I,J)\in W$ can be computed using $O(N^2/D^{0.063})$ operations; the data-structure version answers queries in time $O(D^{0.437})$. More generally the result holds for $\varepsilon<0.1204$ in the lopsided regime with a middle part of size $n^\varepsilon$.

Applied to All-Edges Sparse Triangle on sparse tripartite graphs with parts of sizes $n$, $n$ and $n^\varepsilon$, this gives a truly subcubic algorithm for Exact Triangle, and then for 3SUM and APSP by known reductions.

## Proof & Construction Architecture

From the paper's description:

- The key algorithm is a modified, pruned variant of Coppersmith's rectangular matrix multiplication, built from Schönhage's ten-multiplication identity, that computes only the operations needed for the wanted entries in $W$ rather than the full product.
- Derandomization uses Chan–Xu and hashing of the weights modulo a prime; the real-valued case uses Fredman's trick and the Chan–Vassilevska Williams–Xu reduction.
- The paper's methodology note (p. 63) states that an Anthropic employee used an internal model to investigate open problems in the theory of cryptography, that Claude was asked to verify and improve constructions but developed this algorithm, first for the average case and then the worst case, in a session of 16 million output tokens with no human input; Anthropic shared it with the authors in September 2026 under a confidentiality agreement. The note says Claude also assisted with writing, figure creation and checking details.

## Formalization & Verification Status

- After the paper was written, an internal model formalized the main results in Lean 4 (v4.33.1) with Mathlib, per the paper; the repository covers the 3SUM and $(\min,+)$/APSP theorems and the Zero-Weight case of the clique corollary, with the lemmas they use.
- The end statement is a 139-line self-contained file with no imports, stating five claims (Theorem 19, three claims of Theorem 22, and the zero-weight case of Corollary 39).
- Not covered by the formalization: the real-valued running-time theorems, Section 5.1 of the paper, and the matrix-multiplication exponent definitions.
- The repository is a research artifact; a comparator run is not recorded in its README. Peer review of the preprint is not recorded.

## In-Browser Witness & Illustration

A concrete finite instance: with $A=\{-5,1,4\}$, $B=\{2,3\}$, $C=\{3,7\}$, the triple $(-5,2,3)$ sums to zero, so the answer is yes; brute force inspects $|A||B||C|$ triples. The savings of the claimed $O(n^{1.9992})$ algorithm come from fast rectangular matrix multiplication and are only asymptotic; a browser drawing cannot re-verify them.

## Caveats & Scope Boundaries

- The authors, not Anthropic, are the arXiv authors; the paper credits Claude with developing the algorithm, and the authors describe understanding, simplifying and extending it.

- The numerical exponents depend on known bounds for rectangular matrix multiplication; they are not claimed to be optimal.
- The Lean formalization does not cover the real-input results.
- Assumes polynomially bounded integer inputs (or the stated real-RAM model).
- No journal peer review is recorded; the paper is v1 as seen at the time of this dossier.

## BibTeX

```bibtex
@misc{AlmanVassilevskaWilliams2026,
  author = {Alman, Josh and Vassilevska Williams, Virginia},
  title  = {Truly Subquadratic 3SUM and Truly Subcubic APSP via Triangles in Sparse Lopsided Graphs},
  year   = {2026},
  eprint = {2610.06783},
  archivePrefix = {arXiv},
  url    = {https://arxiv.org/abs/2610.06783}
}
```
