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
ai_role: "AlphaTensor used deep reinforcement learning to search for tensor decompositions. The team checked each proposed algorithm by contraction."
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
formalization: "No Lean/Isabelle proof; every published decomposition is checkable by exact finite tensor contraction (residual 0). The plate re-verifies the 47-term F2 witness in-browser."
status: "Peer-reviewed journal article; result stands as an upper bound (not proven optimal)."
domain: "Algebraic complexity theory; bilinear algorithms; matrix multiplication tensor rank; reinforcement learning"
plate_url: "https://aimath.lookmom.art/#alphatensor"
dossier_url: "https://aimath.lookmom.art/papers/alphatensor.md"
mcp_resource: "aimath://paper/alphatensor"
---

# AlphaTensor: rank-47 4x4 matrix multiplication over F2 (Plate 1, "Forty-Seven Products")

One-line result: a deep reinforcement-learning agent found a decomposition of the 4x4 matrix-multiplication tensor over the field with two elements into 47 rank-one terms, beating the 49 = 7^2 obtained by applying Strassen's 2x2 algorithm twice (standing since 1969).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 1 of 13 (chronologically first) |
| Plate title | Forty-Seven Products |
| Plate date | 2022-10-05 (online publication) |
| Dates | Received 2021-10-02; accepted 2022-08-02; online 2022-10-05; print issue 2022-10-06 |
| Lab / system | Google DeepMind (London) / AlphaTensor |
| Venue | Nature, vol. 610, issue 7930, pp. 47-53 |
| DOI | 10.1038/s41586-022-05172-4 |
| PubMed / PMC | 36198780 / PMC9534758 |
| Peer review | Yes (Nature; named reviewers include G. Ballard, J. Ellenberg, L.-H. Lim, M. Littman) |
| Paper | https://www.nature.com/articles/s41586-022-05172-4 |
| Full text · HTML | https://pmc.ncbi.nlm.nih.gov/articles/PMC9534758/ |
| Code and witnesses | https://github.com/google-deepmind/alphatensor (Apache-2.0 code, CC-BY-4.0 data) |

Repository layout relevant to verification: `algorithms/factorizations_f2.npz`, `algorithms/factorizations_r.npz`, `algorithms/explore_factorizations.ipynb`, `nonequivalence/alphatensor_14236_factorizations.npz`, `benchmarking/`, `recombination/`.

Authors (13): Fawzi*, Balog*, Huang*, Hubert*, Romera-Paredes*, Barekatain, Novikov, Ruiz, Schrittwieser, Swirszcz, Silver, Hassabis, Kohli (equal-contribution groupings per the paper).

## Abstract & Main Result

AlphaTensor treats low-rank decomposition of the matrix-multiplication tensor T_{n,m,p} as a single-player game (TensorGame) and solves it with a Sampled-AlphaZero style agent. Trained from scratch for sizes n, m, p <= 5, a single agent rediscovered Strassen's rank-7 algorithm for <2,2,2> and Laderman's rank-23 algorithm for <3,3,3>, and improved upper bounds on tensor rank in several cases.

Verified quantitative results:

- <4,4,4> over Z_2 (F2): rank 47 (previous best 49 = 7^2). Recursive exponent log_4 47 ~ 2.7777 (the paper quotes O(N^2.778)).
- <4,4,4> over Z or R: matched 49; the agent found 14,236 mutually non-equivalent rank-49 decompositions (repository file `alphatensor_14236_factorizations.npz`; the paper text says "more than 14,000").
- <5,5,5> over Z_2: rank 96 (previous best 98; matched 98 over R). A later independent work (Kauers and Moosbauer, arXiv:2210.04045) lowered Z_2 <5,5,5> to 95.
- Direct rectangular improvements (over both Z_2 and R, Fig. 3 left): <3,4,5>: 47 (was 48); <4,4,5>: 63 (was 64); <4,5,5>: 76 (was 80).
- Recombination into larger shapes (Fig. 3 right, Extended Data Table 1): improved best-known real ranks for more than 70 tensors with n, m, p <= 12.
- Structured bilinear maps (Fig. 4): skew-symmetric n x n matrix times vector with (n-1)(n+2)/2 ~ n^2/2 multiplications (asymptotically optimal; previous ~n^2), proved for all n from the discovered pattern; cyclic convolution over F_17 for n <= 8 recovered the rank-n DFT-type factorization.
- Hardware-tailored algorithms (Fig. 5, 4x4 block scheme tuned at 8192x8192): Nvidia V100 vs cuBLAS +8.5% at 8192 (Strassen-square +4.3%), up to +23.9% at 20480 (Strassen-square +21.3%); Google TPU v2 vs standard XLA matmul +10.3% at 8192 (Strassen-square +6.6%), up to +13.9% at 12288 and 20480.

## Formal Mathematical Statements

Matrix-multiplication tensor. T_{n,m,p} in {0,1}^{nm x mp x pn} encodes C = AB for A in E^{n x m}, B in E^{m x p}. The plate uses the published convention with the third index transposed: for n = m = p = 4 the target has exactly 64 ones, at coordinates (4i+j, 4j+k, 4k+i), i, j, k = 0..3.

Rank-R decomposition (paper Eq. 1):

    T_{n,m,p} = sum_{r=1}^{R} u^(r) (x) v^(r) (x) w^(r),
    u^(r) in E^{nm}, v^(r) in E^{mp}, w^(r) in E^{pn}.

Induced algorithm: m_r = (sum_a u_a^(r) a_a)(sum_b v_b^(r) b_b) for r = 1..R; c_i = sum_r w_i^(r) m_r. Applied recursively to n x n blocks this gives O(N^{log_n R}) scalar multiplications.

TensorGame (paper Eq. 2): S_0 = T_{n,m,p}; at step t the player picks (u^(t), v^(t), w^(t)) in F^{nm} x F^{mp} x F^{pn} from a finite coefficient set F (F = {0,1} over Z_2; F = {-2,-1,0,1,2} over Z) and updates S_t = S_{t-1} - u^(t) (x) v^(t) (x) w^(t) (mod 2 over Z_2). Reward is -1 per step; if S_{R_limit} is nonzero a terminal penalty equal to minus the sum of matrix ranks of its slices is applied. Game ends at S_t = 0, and the number of steps is the rank certificate. For hardware tailoring the reward is r_t' = r_t + lambda * b_t with b_t the negative benchmarked runtime.

Change of basis (paper Eq. 3): T^(A,B,C)_{ijk} = sum_{a,b,c} A_{ia} B_{jb} C_{kc} T_{abc}, preserving rank; about 100,000 random unimodular bases (A = B = C, det in {+1,-1}) are used for game starts.

Statement of the plate's witness: over F2 there exist 47 triples (u_r, v_r, w_r) in (F2^16)^3 with XOR_{r=1..47} u_r (x) v_r (x) w_r = T_{4,4,4}. This is an upper bound rank_{F2}(T_{4,4,4}) <= 47; it is not a lower bound.

## Proof & Construction Architecture

The discovery is a search procedure; correctness of its output is by direct finite verification, not by a proof about the search.

1. Game formulation: each move subtracts a rank-one tensor; the remaining tensor must reach 0. Search space for F_17 convolution reaches 17^{3n} ~ 10^29 actions.
2. Agent: Sampled AlphaZero Monte-Carlo tree search with a transposition table, adaptive visit-count temperature and a risk-seeking value (mean of upper quantiles, above 75%, from a 4-layer MLP quantile head).
3. Network: the padded 25x25x25 state plus the last 7 actions are projected into three mode-pair grids (512-dimensional features) and processed by axial-attention blocks; the policy head is an autoregressive causal transformer that samples K actions.
4. Training data: self-play plus about 5 x 10^6 synthetic demonstrations built by sampling random rank-one factors and summing them (tensor with known low-rank decomposition); symmetry augmentation by basis change and signed permutations.
5. Compute: 64 TPU v3 cores for the learner (batch 2,048, 600,000 iterations) and 1,600 TPU v4 actors for roughly one week.
6. Recombination: decompositions of small shapes are composed to give decompositions of larger shapes (n, m, p <= 12).
7. Certification: contract the factors and compare to T_{n,m,p} in the stated ring or field; residual must be exactly 0.

## Formalization & Verification Status

- Machine-checked formal proof (Lean, Isabelle, Coq): none in the paper or repository.
- Mechanical verification: every published factorization is an exact finite object (small integers or bits). The repository notebook reconstructs T and checks equality; reproducing this takes milliseconds for 4x4 over F2.
- Plate status: the 47-term F2 witness is re-verified live in the browser (see next section).
- Peer review: Nature, 2022.
- Not claimed: optimality of 47, any lower bound on rank, or an improvement over R (over R or Z the record for <4,4,4> remained 49 at publication; a separate later result gives 48 over the complex numbers, see Plate 3, alphaevolve).

## In-Browser Witness & Illustration

Source of truth for this section: the plate's `getNotesHTML()`.

Witness (computed by the page, exact):

- Embedded data: 141 numbers = 47 triples of 16-bit masks, taken from the published `factorizations_f2` <4,4,4> witness.
- Check: in the browser each triple's outer product is XOR-ed into a 4096-bit tensor (16x16x16). All 48 prefix tensors (0..47 terms) are cached; every coefficient is compared with the target whose ones sit at (4i+j, 4j+k, 4k+i). Reported: final residual 0 wrong coefficients and the target's 64 ones.
- Summary line shown: T = XOR_r u_r (x) v_r (x) w_r, r = 1..47, residual(47) = 0.
- What it proves: a 47-term decomposition over F2. It does not prove 47 is the minimum rank.

Illustration only (not a proof object):

- The 3D block is a literal 16x16x16 lattice. The ruler (or a horizontal drag on the floss handle) applies the first r products.
- Mint points: cells whose prefix parity equals the target. Ice seats: target cells not yet set. Pink points: wrong coefficients that later products must cancel. Three silk combs show the support masks of the latest product; its Cartesian product flashes white through a pink veil.
- Cancellation is a parity effect; the display does not interpolate counts.

Sonification (illustration): harmonics of 110 Hz at weights 0.18, 0.12, 0.08, 0.04 for n = 1, 2, 4, 8; voices at 5 x (47, 49, 64) = 235, 245, 320 Hz. The 235 Hz voice follows r/47; the 245 and 320 Hz reference voices sound while unsolved and retire when the witness locks; a 330 Hz quadrature partial grows with the number of wrong coefficients.

## Caveats & Scope Boundaries

- Result is a rank upper bound over F2 only; it is not an improvement for real or integer matrices (stays 49 for <4,4,4> over Z and R at publication).
- Coefficient sets F are fixed in advance; algorithms with coefficients outside F (for example complex or half-integer entries) are invisible to the search. This is exactly where a later system found rank 48 over C.
- Mod-2 algorithms cannot be used directly on floating-point matrices; the practical GPU/TPU speedups in Fig. 5 come from separate real-valued, hardware-tailored algorithms, and are benchmark-specific (V100, TPU v2, large dimensions).
- The recursive-exponent figure 2.778 refers to asymptotic recursion over F2 blocks; real-world speed also depends on additions and memory traffic.
- F2 <5,5,5> rank 96 was subsequently superseded (95) by independent human-guided search.
- No optimality, no lower-bound claim; AlphaTensor does not prove that 47 is minimal.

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
