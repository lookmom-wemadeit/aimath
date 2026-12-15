---
id: "alphaevolve"
plate: 3
title: "593 Kissing Spheres"
paper_title: "AlphaEvolve: A coding agent for scientific and algorithmic discovery"
paper_url: "https://arxiv.org/abs/2506.13131"
paper_title_2: "AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms"
paper_url_2: "https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/"
date: "2025-05-14"
date_2: "2025-05-14"
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "AlphaEvolve (Gemini)"
ai_role: "Gemini models (Gemini 2.0 Flash and 2.0 Pro) proposed code edits inside an evolutionary loop run by AlphaEvolve; automated evaluators scored the programs. Mathematicians posed problems and checked results."
releases:
  - {"date":"2025-05-14","event":"Launch announcement (DeepMind blog)"}
  - {"date":"2025-06-16","event":"arXiv v1 of the white paper"}
  - {"date":"2025-11-03","event":"Separate companion study, arXiv v1"}
authors:
  - "Alexander Novikov"
  - "Ngân Vũ"
  - "Marvin Eisenberger"
  - "Emilien Dupont"
  - "Po-Sen Huang"
  - "Adam Zsolt Wagner"
  - "Sergey Shirobokov"
  - "Borislav Kozlovskii"
  - "Francisco J. R. Ruiz"
  - "Abbas Mehrabian"
  - "M. Pawan Kumar"
  - "Abigail See"
  - "Swarat Chaudhuri"
  - "George Holland"
  - "Alex Davies"
  - "Sebastian Nowozin"
  - "Pushmeet Kohli"
  - "Matej Balog"
venue: "Google DeepMind white paper; arXiv:2506.13131 [cs.AI], v1 submitted 2025-06-16"
doi: null
arxiv: "2506.13131"
peer_reviewed: false
formalization: "No Lean or Isabelle proof in the white paper. Reported constructions are exact objects (integer vectors, half-integer Gaussian entries) that can be checked by exact arithmetic."
status: "Unrefereed white paper and preprint. Publication status of the companion study was not checked."
domain: "Discrete geometry (kissing numbers); algebraic complexity (complex matrix multiplication rank); LLM-guided evolutionary program search"
source_url: "https://arxiv.org/pdf/2506.13131#page=9"
source_locator: "Table 2 (matrix multiplication summary) on p. 9; Fig. 4 on p. 11; Appendix A / Table 3 on p. 34; kissing-number lemma in Appendix B.11, pp. 42-43. No figure shows the kissing configuration. Text extraction was incomplete for pages 4 and 23; page images were not checked."
plate_url: "https://aimath.lookmom.art/v2/#alphaevolve"
dossier_url: "https://aimath.lookmom.art/v2/papers/alphaevolve.md"
mcp_resource: "aimath://paper/alphaevolve"
---

# AlphaEvolve: $K_{11} \ge 593$ and complex $\langle 4,4,4\rangle$ in 48 multiplications ("593 Kissing Spheres")

One-line result: a Gemini-driven evolutionary coding agent produced a kissing configuration of 593 spheres in dimension 11 (previous 592) and a rank-48 decomposition of the $4\times 4$ matrix-multiplication tensor over the complex numbers (previous 49, Strassen 1969).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 3 of 13 |
| Plate title | 593 Kissing Spheres |
| Plate date | 2025-05-14 (launch announcement) |
| arXiv | 2506.13131 (cs.AI), v1 submitted 2025-06-16 |
| Lab / system | Google DeepMind / AlphaEvolve with Gemini 2.0 Flash and Gemini 2.0 Pro |
| Peer review | No (white paper and preprint) |
| Title on arXiv and in the PDF | AlphaEvolve: A coding agent for scientific and algorithmic discovery |
| Title on the launch blog post | AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms |
| Paper | https://arxiv.org/abs/2506.13131 |
| Full text · PDF | https://arxiv.org/pdf/2506.13131 |
| Source guide | https://arxiv.org/pdf/2506.13131#page=9 · Table 2 (p. 9) summarises the matrix-multiplication results; Fig. 4 (p. 11) shows the 15 mutations that led to the rank-48 solver; Fig. 5 (p. 12) shows two improved constructions; Appendix A / Table 3 (p. 34) lists all 54 matrix-multiplication targets; Appendix B.11 (pp. 42-43) contains the kissing-number lemma |
| Figure index (appendix) | Figs. 10 to 14 show appendix constructions: 10 Erdős minimum overlap, 11 hexagon packings, 12 distance ratio, 13 Heilbronn problems, 14 circle packings. There is no figure of the 593-sphere configuration. Page images were not examined and extraction was incomplete for pages 4 and 23 |
| Blog | https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/ (only the start of the page was read) |
| Results repository | https://github.com/google-deepmind/alphaevolve_results (Apache-2.0 code, CC-BY-4.0 other materials); its notebook `mathematical_results.ipynb` holds the improved instances only and the README says it does not contain the AlphaEvolve code |
| Companion study | https://arxiv.org/abs/2511.02864 (Georgiev, Gómez-Serrano, Tao, Wagner; v1 2025-11-03; 67 problems; only the abstract was read) |
| Not inspected | Companion study body and publication status; the Colab notebook; page images of the white paper |

Authors (18): Novikov, Vu, Eisenberger, Dupont, Huang, Wagner, Shirobokov, Kozlovskii, Ruiz, Mehrabian, Kumar, See, Chaudhuri, Holland, Davies, Nowozin, Kohli, Balog. Equal-contribution marks follow the paper. The acknowledgements thank Terence Tao, Javier Gómez-Serrano and Jordan Ellenberg; Tao and Gómez-Serrano are credited with suggesting problems.

## Abstract & Main Result

AlphaEvolve generalizes FunSearch from a single short function to whole programs. It uses an ensemble of Gemini models, SEARCH/REPLACE-style diff edits, evaluation by automated scoring functions, and an evolutionary database combining MAP-Elites and islands.

Reported results (numbers as stated in the white paper):

- Matrix multiplication (Table 2; Appendix A, Table 3): of 54 targets, AlphaEvolve matches the state of the art on 38, surpasses it on 14 and falls behind on 2: $\langle 4,4,9\rangle$ (104 against 108) and $\langle 6,6,6\rangle$ (153 against 156).
  - $\langle 4,4,4\rangle$ with complex-valued entries: 48 multiplications, against 49. Footnote 3 of the paper notes that algorithms with fewer than 49 multiplications exist but are not tensor decompositions and cannot be applied recursively; the rank-48 claim is for a tensor decomposition over $\mathbb{C}$. The paper describes the 49 as standing for 56 years.
  - Other complex-valued entries: $\langle 3,4,7\rangle$ 63 (was 66); $\langle 4,4,8\rangle$ 96 (was 98).
  - Table 3 lists the remaining improvements.
- Open problems of analysis and geometry (Section 3.2): on more than 50 problems, AlphaEvolve matched the state of the art in about 75% of cases and improved it in about 20%. Examples:
  - Autocorrelation constants: $C_1 \le 1.5053$ (was 1.5098); $C_2 \ge 0.8962$ (was 0.88922); $C_3 \le 1.4557$ (was 1.45810).
  - Uncertainty inequality: $C_4 \le 0.3521$ (was 0.3523); after a later refinement of Cohn et al. it reached 0.3216 (was 0.3284).
  - Erdős minimum overlap: upper bound 0.380924 (appendix B.5 gives the previous value as 0.380927; Fig. 5 shows 0.380926).
  - Sums and differences of finite sets: $C_6 \ge 1.1584$ (was 1.14465).
  - Hexagon packing: $n = 11$, side 3.931 (was 3.943); $n = 12$, side 3.942 (was 4.0).
  - Distance ratio: 16 points in the plane $\sqrt{12.889266112}$ (was about $\sqrt{12.890}$); 14 points in $\mathbb{R}^3$ about $\sqrt{4.165849767}$ (was about $\sqrt{4.168}$).
  - Heilbronn: $n = 11$ in a triangle 0.0365 (was 0.036); convex regions $n = 13$ 0.0309 and $n = 14$ 0.0278; the paper's earlier values for those two were not rechecked here.
  - Circle packing, sum of radii: unit square $n = 26$ about 2.635 (Fig. 5 shows 2.6340 to 2.6358); $n = 32$ 2.937 (was 2.936); perimeter-4 rectangle $n = 21$ 2.3658 (was 2.364).
- Kissing number in dimension 11: $K_{11} \ge 593$ against 592 (Ganzhinov, arXiv:2207.08266), certified by 593 integer vectors via the lemma in Appendix B.11.
- Google infrastructure (Section 3.3): the paper reports 0.7% of fleet compute recovered by a scheduling heuristic, a 23% average kernel speedup and a 1% reduction in Gemini training time from matmul tiling, a 32% FlashAttention kernel speedup, and a 15% speedup in pre- and post-processing.

## Formal Mathematical Statements

Kissing number. $K_d$ is the maximum number of non-overlapping unit spheres touching a central unit sphere in $\mathbb{R}^d$; equivalently the maximum size of a set of unit vectors with pairwise angle at least $60^\circ$.

Integer certificate (Appendix B.11, lemma). Let $C$ be a finite subset of $\mathbb{R}^d \setminus \{0\}$ with

$$\min\{\|x - y\| : x \ne y \in C\} \ \ge\ \max\{\|x\| : x \in C\}.$$

Then for all $x \ne y \in C$,

$$2\langle x,y\rangle \le \|x\|^2 + \|y\|^2 - \|x-y\|^2 \le \min(\|x\|^2, \|y\|^2) \le \|x\|\,\|y\|,$$

so the cosine of the angle between $x$ and $y$ is at most $\tfrac12$, and $K_d \ge |C|$ after normalizing. With $C \subset \mathbb{Z}^{11}$ the hypothesis is an exact integer check. The claim is $|C| = 593$ in dimension 11.

Complex matrix multiplication. A rank-$R$ decomposition over $\mathbb{C}$ of the $4\times4$ matrix-multiplication tensor is

$$T_{4,4,4} = \sum_{r=1}^{R} u_r \otimes v_r \otimes w_r, \qquad u_r, v_r, w_r \in \mathbb{C}^{16}.$$

The white paper reports $R = 48$ with entries in half-integer Gaussian integers, so $\mathrm{rank}_{\mathbb{C}}(T_{4,4,4}) \le 48$.

Both are constructive bounds: a lower bound on $K_{11}$ and an upper bound on complex tensor rank.

## Proof & Construction Architecture

- Evolutionary loop: a prompt sampler builds prompts from earlier programs and scores; Gemini models return code edits; evaluators score the programs, often through cascades of cheap tests first; an evolutionary database stores diverse programs.
- Mathematical constructions (Section 3.2): AlphaEvolve evolves search heuristics that take the best construction found so far and improve it within a time budget.
- Rank-48 solver (Section 3.1): rather than searching factors directly, AlphaEvolve evolved a gradient-based decomposition program starting from a basic optimizer; Fig. 4 lists the 15 mutations that led to the solution. The factors are rounded to half-integer values and then checked exactly.
- Kissing configuration: integer coordinates keep the lemma's check exact.
- Verification: the results repository provides a notebook with the improved instances, which the paper presents as checkable.

## Formalization & Verification Status

- The white paper has no Lean or Isabelle formalization.
- The reported instances are exact objects. The repository notebook, which was not run for this guide, is the stated means of checking them.
- Peer review: none for the white paper. This is separate from the formalization question; neither has been established here.
- The companion study (arXiv:2511.02864) is a separate document; its publication status was not checked.

## In-Browser Witness & Illustration

This section describes the studio plate, not the white paper.

Witness (computed by the page, exact):

- The $593\times11$ integer vectors are checked in exact integer arithmetic: all norms positive and, for all $\binom{593}{2} = 175{,}528$ pairs, $\|v_i - v_j\|^2 \ge \max_i \|v_i\|^2$. By the lemma above this gives angles of at least $60^\circ$.
- The 48 complex triples are contracted exactly and compared with $T_{4,4,4}$; the residual is 0.
- These are constructions: a lower bound on the kissing number and an upper bound on complex rank. They are not optimality certificates.

Illustration only (not a proof object):

- Directions are projected from 11 dimensions onto three axes for display, so overlap in the picture is not overlap in dimension 11.
- Sonification: harmonics of 110 Hz with voices tied to the counts 592, 593 and 48. This is decoration, not data.

## Caveats & Scope Boundaries

- All results are constructive bounds. Optimality is open for $K_{11}$ and for $\mathrm{rank}_{\mathbb{C}}(T_{4,4,4})$.
- The rank-48 algorithm uses complex coefficients; it does not give 48 multiplications for real matrices.
- The method needs problems with automated evaluators. The paper reports results only for the problem set it describes, and the reported percentages (about 75% matched, about 20% improved) refer to that set.
- Two titles circulate: the blog title and the arXiv title. The arXiv submission (2025-06-16) is later than the launch announcement (2025-05-14).
- The paper reports 0.380924 for the Erdős overlap constant while giving two different values for the previous bound; check the appendix and Fig. 5 before quoting.
- The AlphaEvolve code is not published in the results repository.

## BibTeX

```bibtex
@article{Novikov2025AlphaEvolve,
  author        = {Novikov, Alexander and V\~{u}, Ng\^{a}n and Eisenberger, Marvin and Dupont, Emilien and Huang, Po-Sen and Wagner, Adam Zsolt and Shirobokov, Sergey and Kozlovskii, Borislav and Ruiz, Francisco J. R. and Mehrabian, Abbas and Kumar, M. Pawan and See, Abigail and Chaudhuri, Swarat and Holland, George and Davies, Alex and Nowozin, Sebastian and Kohli, Pushmeet and Balog, Matej},
  title         = {Alpha{E}volve: A coding agent for scientific and algorithmic discovery},
  journal       = {arXiv preprint arXiv:2506.13131},
  year          = {2025},
  month         = jun,
  eprint        = {2506.13131},
  archivePrefix = {arXiv},
  primaryClass  = {cs.AI},
  url           = {https://arxiv.org/abs/2506.13131}
}
```
