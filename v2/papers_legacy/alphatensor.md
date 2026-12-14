---
id: "alphatensor"
plate: 1
title: "Forty-Seven Products"
paper_title: "Discovering faster matrix multiplication algorithms with reinforcement learning"
paper_url: "https://www.nature.com/articles/s41586-022-05172-4"
paper_title_2: null
paper_url_2: null
date: "2022-10-05"
date_2: null
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "AlphaTensor"
ai_role: "AlphaTensor, a deep reinforcement-learning agent, searched for low-rank decompositions of matrix-multiplication tensors; the authors report each result as an explicit decomposition that can be checked by contraction."
releases:
  - {"date":"2022-10-05","event":"Nature online publication"}
  - {"date":"2022-10-06","event":"Nature print issue"}
authors:
  - "Alhussein Fawzi"
  - "Matej Balog"
  - "Aja Huang"
  - "Thomas Hubert"
  - "Bernardino Romera-Paredes"
  - "Mohammadamin Barekatain"
  - "Alexander Novikov"
  - "Francisco J. R. Ruiz"
  - "Julian Schrittwieser"
  - "Grzegorz Swirszcz"
  - "David Silver"
  - "Demis Hassabis"
  - "Pushmeet Kohli"
venue: "Nature 610(7930), 47-53 (2022)"
doi: "10.1038/s41586-022-05172-4"
arxiv: null
peer_reviewed: true
formalization: "No Lean or Isabelle proof is part of the paper. Each reported decomposition is a finite object that can be checked by exact tensor contraction."
status: "Peer-reviewed journal article. The ranks are upper bounds; optimality is not claimed."
domain: "Algebraic complexity theory; bilinear algorithms; matrix multiplication tensor rank; reinforcement learning"
source_url: "https://www.nature.com/articles/s41586-022-05172-4/figures/3"
source_locator: "Fig. 3 (left): 4x4 entry is 47 in modular (Z2) arithmetic against 49 in standard arithmetic (the 49 matches the prior best); other main-text figures are Figs. 1, 2, 4, 5. Methods and Extended Data not read line by line; Supplementary Information not inspected."
plate_url: "https://aimath.lookmom.art/v2/#alphatensor"
dossier_url: "https://aimath.lookmom.art/v2/papers/alphatensor.md"
mcp_resource: "aimath://paper/alphatensor"
---

# AlphaTensor: rank-47 $4\times 4$ matrix multiplication over $\mathbb{F}_2$ ("Forty-Seven Products")

One-line result: a deep reinforcement-learning agent found a decomposition of the $4\times 4$ matrix-multiplication tensor over the field with two elements into 47 rank-one terms, below the $49 = 7^2$ given by applying Strassen's $2\times 2$ algorithm twice.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 1 of 13 |
| Plate title | Forty-Seven Products |
| Dates | Received 2021-10-02; accepted 2022-08-02; online 2022-10-05; print issue 2022-10-06 |
| Lab / system | Google DeepMind / AlphaTensor |
| Venue | Nature, vol. 610, issue 7930, pp. 47-53 |
| DOI | 10.1038/s41586-022-05172-4 |
| Peer review | Yes (Nature). The peer-review credits name Grey Ballard, Jordan Ellenberg, Lek-Heng Lim and Michael Littman, plus anonymous reviewers. |
| Paper | https://www.nature.com/articles/s41586-022-05172-4 |
| Full text · HTML | https://www.nature.com/articles/s41586-022-05172-4 |
| Source guide | https://www.nature.com/articles/s41586-022-05172-4/figures/3 · Fig. 3 (left) tabulates best-known ranks for sizes up to 5, including the 4x4 entry 47 over Z2 versus 49 before |
| Figure index (main text) | Fig. 1 matrix-multiplication tensor and Strassen's algorithm; Fig. 2 AlphaTensor overview; Fig. 3 ranks table (left) and larger-tensor improvements (right); Fig. 4 skew-symmetric matrix-vector decompositions; Fig. 5 GPU and TPU speed-ups. Links: https://www.nature.com/articles/s41586-022-05172-4/figures/1 , https://www.nature.com/articles/s41586-022-05172-4/figures/2 , https://www.nature.com/articles/s41586-022-05172-4/figures/3 , https://www.nature.com/articles/s41586-022-05172-4/figures/4 , https://www.nature.com/articles/s41586-022-05172-4/figures/5 |
| Figure index (Extended Data) | Extended Data Fig. 1 (47-multiplication algorithm for 4x4 over Z2) at https://www.nature.com/articles/s41586-022-05172-4/figures/6 ; Extended Data Fig. 2 (76-multiplication algorithm for the 4x5 by 5x5 case) at https://www.nature.com/articles/s41586-022-05172-4/figures/7 ; Extended Data Figs. 3 and 4 (network architecture) at https://www.nature.com/articles/s41586-022-05172-4/figures/8 and https://www.nature.com/articles/s41586-022-05172-4/figures/9 ; Extended Data Tables 1 and 2 are also in the article |
| Code and data | https://github.com/google-deepmind/alphatensor (Apache-2.0 code, CC-BY-4.0 data per its licence note) |
| Not inspected | Supplementary Information; the code repository contents beyond its existence |

Authors (13): Fawzi, Balog, Huang, Hubert, Romera-Paredes, Barekatain, Novikov, Ruiz, Schrittwieser, Swirszcz, Silver, Hassabis, Kohli. Equal-contribution marks follow the paper.

## Abstract & Main Result

AlphaTensor treats low-rank decomposition of the matrix-multiplication tensor $T_{n,m,p}$ as a single-player game (TensorGame) and solves it with an AlphaZero-style agent. Trained for sizes up to $5\times 5$, it rediscovered known algorithms such as Strassen's for $\langle 2,2,2\rangle$ and improved upper bounds on tensor rank in several cases (Fig. 3 left). Reported results:

- $\langle 4,4,4\rangle$ over $\mathbb{Z}_2$: rank 47 (previous 49). The recursive exponent is $\log_4 47 \approx 2.778$. The authors write that, to their knowledge, this is the first improvement over Strassen's two-level algorithm in a finite field. Extended Data Fig. 1 shows the algorithm.
- $\langle 4,4,4\rangle$ over standard arithmetic: 49, matching the previous best. The text reports more than 14,000 non-equivalent rank-49 factorizations.
- $\langle 5,5,5\rangle$: 96 over $\mathbb{Z}_2$ (previous 98) and 98 in standard arithmetic (previous 98).
- Rectangular cases in Fig. 3 (left), the same in both arithmetics: $\langle 3,4,5\rangle$ 47 (previous 48); $\langle 4,4,5\rangle$ 63 (previous 64); $\langle 4,5,5\rangle$ 76 (previous 80).
- Larger shapes (Fig. 3 right, Extended Data Table 1): improved upper bounds for larger tensors obtained by combining the smaller decompositions.
- Structured bilinear maps (Fig. 4): skew-symmetric matrix times vector with about $n^2/2$ multiplications.
- Hardware-tailored algorithms (Fig. 5): speed-ups reported relative to standard matrix multiplication, median of 200 runs. At size 8192 the figure shows GPU 8.5% for the tailored algorithm against 4.3% for Strassen-square, and TPU 10.3% against 6.6%. The cross-hardware panel (Fig. 5c) shows algorithms tailored to one device give smaller gains on the other.

A later independent preprint, Kauers and Moosbauer (arXiv:2210.04045), reports 95 multiplications for $5\times 5$ over $\mathbb{Z}_2$. This is not part of the Nature paper.

## Formal Mathematical Statements

Matrix-multiplication tensor. $T_{n,m,p}$ encodes $C = AB$ for $A \in \mathbb{E}^{n\times m}$, $B \in \mathbb{E}^{m\times p}$.

Rank-$R$ decomposition:

$$T_{n,m,p} = \sum_{r=1}^{R} u^{(r)} \otimes v^{(r)} \otimes w^{(r)}.$$

Induced algorithm: $m_r = \big(\sum_a u_a^{(r)} a_a\big)\big(\sum_b v_b^{(r)} b_b\big)$ for $r = 1,\dots,R$, and each entry of $C$ is a linear combination of the $m_r$. Applied recursively to blocks this gives $O(N^{\log_n R})$ scalar multiplications for $n\times n$ blocks.

TensorGame. The state starts at $S_0 = T_{n,m,p}$. At step $t$ the player picks a triple $(u^{(t)}, v^{(t)}, w^{(t)})$ with entries from a finite coefficient set $F$ chosen in advance, and updates $S_t = S_{t-1} - u^{(t)}\otimes v^{(t)}\otimes w^{(t)}$. The game ends at $S_t = 0$; the reward is $-1$ per step with a penalty if a step limit is reached, so the number of steps is the rank certificate.

Change of basis. Equivalent tensors are obtained by $T^{(A,B,C)}_{ijk} = \sum_{a,b,c} A_{ia}B_{jb}C_{kc}T_{abc}$. The paper reports starting games from about 100,000 random bases.

The headline statement is an upper bound over $\mathbb{F}_2$: $\mathrm{rank}_{\mathbb{F}_2}(T_{4,4,4}) \le 47$, not a lower bound.

## Proof & Construction Architecture

The discovery is a search procedure; correctness of its output rests on explicit decompositions rather than on a proof about the search.

1. Game formulation: each move subtracts a rank-one tensor, and the remaining tensor must reach zero.
2. Agent: a Monte-Carlo tree-search agent in the AlphaZero family with a policy and a value head; the value head is a four-layer perceptron producing quantiles, and the risk-seeking value is the mean of the quantiles above the 75th percentile (Methods). The policy head is a transformer over three mode-pair grids (Fig. 2, Extended Data Figs. 3 and 4).
3. Training data: self-play plus about 5 million synthetic demonstrations built from random low-rank tensors (Methods), together with change-of-basis augmentation.
4. Compute reported in Methods: 64 TPU v3 cores for the learner and 1,600 TPU v4 actors for about one week, batch size 2,048, 600,000 iterations.
5. Larger shapes: decompositions of smaller tensors are combined to give decompositions of larger ones (Fig. 3 right).
6. Certification: contract the factors and compare with $T_{n,m,p}$ in the stated arithmetic.
7. Algorithm discovery is constrained by the pre-defined coefficient set $F$; the paper lists this as a limitation.

## Formalization & Verification Status

- No machine-checked formal proof (Lean, Isabelle or Coq) accompanies the paper.
- Each reported factorization is a finite object of small integers or bits. Exact tensor contraction confirms a decomposition; the authors release the factorizations in a public repository, which was not inspected here.
- Peer review: Nature, 2022. Peer review is a separate matter from formalization: the journal vetted the article, not a machine proof.
- Not claimed: optimality of 47, a lower bound on rank, or an improvement over standard arithmetic for $\langle 4,4,4\rangle$.

## In-Browser Witness & Illustration

This section describes the studio plate, not the paper.

Witness (computed by the page, exact):

- Embedded data: 47 triples of 16-bit masks for the $\mathbb{F}_2$ $\langle 4,4,4\rangle$ decomposition.
- Check: each triple's outer product is XOR-ed into a $16\times16\times16$ bit tensor and compared with the target tensor, whose ones sit at $(4i+j,\,4j+k,\,4k+i)$ for $i,j,k = 0,\dots,3$ (64 ones). The final residual is 0.
- This confirms a 47-term decomposition over $\mathbb{F}_2$ and does not show that 47 is the minimum.

Illustration only (not a proof object):

- A 3D lattice shows the running parity of the partial sums. A ruler applies the first $r$ products; mint points match the target, pink points are wrong coefficients that later products cancel.
- Sonification: harmonics of 110 Hz, with reference voices tied to 47, 49 and 64. This is decoration, not data.

## Caveats & Scope Boundaries

- The result is a rank upper bound over $\mathbb{F}_2$ only. For $\langle 4,4,4\rangle$ in standard arithmetic the paper matches 49 and does not improve it.
- The coefficient set $F$ is fixed in advance, so algorithms using coefficients outside $F$ are outside the search. Later work (for example the AlphaEvolve white paper, which reports 48 over the complex numbers) is separate and not part of this paper.
- Algorithms over $\mathbb{F}_2$ cannot be used directly on floating-point matrices. The GPU and TPU speed-ups in Fig. 5 are measured for separate, hardware-tailored algorithms for real matrices and depend on the benchmark setting reported in the caption.
- The exponent 2.778 is an asymptotic statement about recursion on $\mathbb{F}_2$ blocks; practical speed also depends on additions and memory traffic.
- Comparisons with other work (for example 95 for $5\times5$ over $\mathbb{Z}_2$) postdate or sit outside the paper.
- No optimality or lower-bound claim is made.

## BibTeX

```bibtex
@article{Fawzi2022AlphaTensor,
  author  = {Fawzi, Alhussein and Balog, Matej and Huang, Aja and Hubert, Thomas and Romera-Paredes, Bernardino and Barekatain, Mohammadamin and Novikov, Alexander and Ruiz, Francisco J. R. and Schrittwieser, Julian and Swirszcz, Grzegorz and Silver, David and Hassabis, Demis and Kohli, Pushmeet},
  title   = {Discovering faster matrix multiplication algorithms with reinforcement learning},
  journal = {Nature},
  year    = {2022},
  volume  = {610},
  number  = {7930},
  pages   = {47--53},
  doi     = {10.1038/s41586-022-05172-4},
  url     = {https://www.nature.com/articles/s41586-022-05172-4}
}
```
