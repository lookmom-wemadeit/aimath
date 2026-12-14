---
id: "rl_kissing15"
plate: 8
title: "The Contact Collar"
source_url: "https://arxiv.org/pdf/2511.13391v5#page=3"
source_locator: "arXiv v5 PDF p. 3, Fig. 1 (new records in kissing and generalized kissing numbers); Table 1 on p. 9 (the new lower bounds); Fig. 2 p. 5, Fig. 3 p. 12, Fig. 4 p. 14, Fig. 5 p. 18; supplementary Table S12 lists further genealogy-method bounds"
paper_title: "Finding Kissing Numbers with Game-theoretic Reinforcement Learning"
paper_url: "https://arxiv.org/abs/2511.13391"
paper_title_2: null
paper_url_2: null
date: "2025-11-17"
date_2: null
lab: "Peking University, Shanghai Academy of AI for Science and Fudan University"
lab_code: "ACADEMIC"
system: "PackingStar (game-theoretic reinforcement learning)"
ai_role: "A reinforcement-learning system, PackingStar, plays a cooperative two-player game that fills and corrects the Gram (cosine) matrix of a spherical configuration; configurations that reach valid, larger codes are then exported as explicit vectors. The paper also reports one bound obtained by human analysis of the system's data."
releases:
  - {"date":"2025-11-17","event":"arXiv:2511.13391 v1 posted"}
  - {"date":"2026-09-22","event":"arXiv v5 (latest revision)"}
authors:
  - "Chengdong Ma"
  - "Théo Tao Zhaowei"
  - "Pengyu Li"
  - "Minghao Liu"
  - "Haojun Chen"
  - "Zihao Mao"
  - "Yuan Cheng"
  - "Yuan Qi"
  - "Yaodong Yang"
venue: "arXiv preprint (cs.LG)"
doi: null
arxiv: "2511.13391"
peer_reviewed: false
formalization: "None. Lower bounds are explicit finite configurations whose pairwise inner products can be recomputed exactly; the few reported optimality statements are linear-programming (Delsarte) bounds for restricted inner-product sets, not formal proofs."
status: "Preprint, not peer reviewed in the sources checked. Configurations are published for independent checking."
domain: "Discrete geometry"
plate_url: "https://aimath.lookmom.art/v2/#rl_kissing15"
dossier_url: "https://aimath.lookmom.art/v2/papers/rl_kissing15.md"
mcp_resource: "aimath://paper/rl_kissing15"
---

# Game-theoretic reinforcement learning for kissing numbers and spherical codes (Plate 8, "The Contact Collar")

One-line result: PackingStar, a reinforcement-learning system, is reported by its authors to improve 15 kissing-number and generalized kissing-number lower bounds (the 15 rows of Table 1 with a comparable earlier value, in dimensions 12 to 31), with a few optimal for restricted inner-product sets.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 8 of 65 |
| Plate title | The Contact Collar |
| Plate date | 2025-11-17 (arXiv v1) |
| Lab / system | Peking University Institute for AI, Shanghai Academy of AI for Science, Fudan University / PackingStar |
| Field | Discrete geometry |
| Venue / form | arXiv preprint (v1 2025-11-17; v5 2026-09-22) |
| DOI | none |
| arXiv | 2511.13391 |
| Peer review | Not found; preprint |
| Paper | https://arxiv.org/abs/2511.13391 |
| Full text · primary link | https://arxiv.org/abs/2511.13391 |
| Configurations and code | https://github.com/CDM1619/PackingStar |
| Source guide | https://arxiv.org/pdf/2511.13391v5#page=3 : arXiv v5 main-text figures: Fig. 1 (p. 3: a, a schematic "extremal configuration space" picture; b, new records against previous best lower bounds, with insets for dimensions 25-31 and the double-, triple- and quadruple-sphere settings), Fig. 2 (p. 5: the Gram-matrix cooperative game, Filler, Corrector and spectrum statistics), Fig. 3 (p. 12: structural paths to the 496-sphere subset and to $K(17,1/3)$), Fig. 4 (p. 14: route to the triple-sphere configurations), Fig. 5 (p. 18: Corrector ablation over nine tasks). Table 1 is on p. 9 (https://arxiv.org/pdf/2511.13391v5#page=9). Supplementary Information in the same PDF holds Tables S1-S16 and further figures; only Table S12 and the table/figure captions were inspected. |
| Authors (credited) | C. Ma, T. T. Zhaowei, P. Li, M. Liu, H. Chen, Z. Mao, Y. Cheng, Y. Qi, Y. Yang |

Source note: the abstract reports "15 strong bounds" improved, not bounds in 15 dimensions. Counting Table 1 of v5, the rows with a comparable earlier value are dimensions 25 to 31 (seven rows), 13, 14, 17, 18, 12, 20, 21 and 22, which gives 15; the dimension-78 row, marked as obtained by human analysis of PackingStar data, has no comparable earlier value and is not in that count (this count is the dossier's reading of the table, not a sentence of the paper). The only upper bounds in the paper are optimality results for prescribed inner-product sets: Delsarte linear programming for four cases, plus a semidefinite-programming bound of at most 336 for a second 22-dimensional set. Table 1 of v5 is the source of the numbers below. The v5 Supplementary Information also lists 25 further lower bounds for other generalized thresholds from a "genealogy" method (Table S12), which are not part of the 15.

## Abstract & Main Result

The abstract reports improved bounds for kissing numbers and their generalizations, "several provably optimal under natural inner products", and the first explicit spherical-code realization of the Fischer group $\mathrm{Fi}_{22}$. Table 1 of the paper lists new lower bounds $K_{new}(n,\alpha)$ against earlier values, among them:

| Setting | New | Previous |
| --- | --- | --- |
| $n=25,\dots,31$, $\alpha=1/2$ (kissing) | 197056, 198550, 200044, 204520, 209496, 220440, 238350 | 197048, 198512, 199976, 204368, 208272, 219984, 232874 |
| $n=13$ (rational configurations) | 1146 | 1130 |
| $n=14$, $\alpha=1/3$ | 252 | 240 |
| $n=17$, $\alpha=1/3$ | 578 | 546 |
| $n=18$, $\alpha=1/3$ | 704 | 672 |
| $n=12$, $\alpha=1/4$ | 81 | 79 |
| $n=20$, $\alpha=1/4$ | 405 | 378 |
| $n=21$, $\alpha=1/4$ | 567 | 554 |
| $n=22$, $\alpha=1/5$ | 352 | 338 |
| $n=78$, $\alpha=1/4$ | 142155 | not listed here (marked as obtained by human analysis of PackingStar data) |

Dimensions 25 to 31 with threshold $1/2$ are ordinary kissing numbers; the other rows are generalized thresholds as defined in the paper ($\alpha=1/3,1/4,1/5$ correspond to double-, triple- and quadruple-sphere kissing). Rows marked as rational constructions or as obtained by human analysis carry those markers in the paper's table.

## Formal Mathematical Statements

The kissing number $K(n)$ is the maximum number of non-overlapping unit balls that can touch a central unit ball in $\mathbb{R}^n$. Equivalent form: the maximum size of a set of unit vectors $x_1,\dots,x_N\in\mathbb{R}^n$ with $\langle x_i,x_j\rangle\le 1/2$ for $i\ne j$. The paper's generalization $K(n,\alpha)$ replaces $1/2$ by a smaller threshold $\alpha$ (spherical codes with pairwise cosine at most $\alpha$); optimality statements concern configurations whose pairwise inner products lie in a prescribed finite set.

Known exact values for context: $K(2)=6$, $K(3)=12$, $K(4)=24$, $K(8)=240$ (the $E_8$ roots), $K(24)=196560$ (the Leech lattice minimal vectors). A set of $N$ unit vectors is certified as a code by its Gram matrix $G$ ($G_{ii}=1$, $G_{ij}\le\alpha$, $G$ positive semidefinite of rank at most $n$).

Upper bounds in the paper: Delsarte linear-programming optimality for restricted inner-product sets, namely dimensions 12, 20, 21 with inner products in $\{-1/2,-1/8,1/4\}$ giving 81, 405, 567 and dimension 22 with $\{-1,-1/5,1/5\}$ giving 352. These are conditional on the restricted inner-product set; they are not new general kissing-number upper bounds.

## Proof & Construction Architecture

The system is not a search over coordinates. It plays a cooperative two-player game on the Gram matrix of a candidate configuration: one player fills cosine entries and the other corrects them, with policies trained by reinforcement learning; the reward and exact constraint handling are described in the paper and were not re-derived here. The paper also discusses structure of exceptional parent configurations (a "genealogy" of subcodes, including a realization of $\mathrm{Fi}_{22}$) and notes that the dimension-78 entry came from human analysis of the system's data. The reported improvements are existence results: each is a list of vectors whose Gram matrix can be recomputed.

## Formalization & Verification Status

- Not formalized. A reader can confirm a lower bound by recomputing the Gram matrix of the published vectors with exact arithmetic (many configurations are rational).
- The optimality statements (81, 405, 567, 352) come from LP duality, i.e. a certificate for the restricted problem, not from a theorem about all spherical codes.
- Preprint; no peer-reviewed publication was found. Configurations are in the project repository and were not rerun here.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: a lower bound for a kissing number is a finite, checkable object (vectors with pairwise inner products at most $1/2$), so it can be verified exactly, while an upper bound or optimality claim is a universal statement (no larger configuration exists) that needs a different kind of proof such as linear programming or semidefinite programming. The new bounds here are mostly of the first kind. A finite illustration in low dimension cannot represent the high-dimensional configurations (hundreds of thousands of vectors) behind the headline numbers.

## Caveats & Scope Boundaries

- Improvements are small relative to the previous records in most dimensions; they are lower bounds, so true kissing numbers may be larger.
- "Optimal" in the abstract refers to restricted inner-product sets in the generalized problem, not to the ordinary kissing numbers in those dimensions.
- The generalized $K(n,\alpha)$ entries are not the standard kissing-number table and should not be compared with it without the paper's definitions.
- The paper is a preprint that has been revised several times (v5 read); numbers may change between versions.
- The dimension-78 entry is marked as derived by human analysis of the system's data.
- The authors state that all results have been independently validated and included in standard databases; this was not re-checked here.

## BibTeX

```bibtex
@misc{Ma2025Kissing,
  author        = {Ma, Chengdong and Zhaowei, Th{\'e}o Tao and Li, Pengyu and Liu, Minghao and Chen, Haojun and Mao, Zihao and Cheng, Yuan and Qi, Yuan and Yang, Yaodong},
  title         = {Finding Kissing Numbers with Game-theoretic Reinforcement Learning},
  year          = {2025},
  eprint        = {2511.13391},
  archivePrefix = {arXiv},
  primaryClass  = {cs.LG},
  url           = {https://arxiv.org/abs/2511.13391}
}
```
