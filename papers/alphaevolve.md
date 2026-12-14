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
ai_role: "Gemini models proposed program edits. AlphaEvolve evaluated them and evolved the search programs for both constructions."
releases:
  - {"date":"2025-05-14","event":"Launch announcement, technical report and results repository"}
  - {"date":"2025-06-16","event":"arXiv v1 of the technical report"}
  - {"date":"2025-11-03","event":"Separate companion study, arXiv v1"}
authors:
  - "Alexander Novikov"
  - "Ngan Vu"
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
venue: "Google DeepMind technical report (2025-05-14); arXiv:2506.13131 [cs.AI], v1 submitted 2025-06-16"
doi: null
arxiv: "2506.13131"
peer_reviewed: false
formalization: "No Lean/Isabelle proof in the report; witnesses are exact integer or half-integer objects checked by exact arithmetic. The plate re-verifies K_11 >= 593 and the complex rank-48 witness in-browser."
status: "Unrefereed technical report and preprint; companion mathematical study later peer-reviewed separately."
domain: "Discrete geometry (kissing numbers); algebraic complexity (complex matrix multiplication rank); LLM-guided evolutionary program search"
plate_url: "https://aimath.lookmom.art/#alphaevolve"
dossier_url: "https://aimath.lookmom.art/papers/alphaevolve.md"
mcp_resource: "aimath://paper/alphaevolve"
---

# AlphaEvolve: K_11 >= 593 and complex <4,4,4> in 48 multiplications (Plate 3, "593 Kissing Spheres")

One-line result: a Gemini-driven evolutionary coding agent produced a kissing configuration of 593 spheres in dimension 11 (previous 592) and a rank-48 decomposition of the 4x4 matrix-multiplication tensor over the complex numbers (previous 49, Strassen 1969).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 3 of 13 |
| Plate title | 593 Kissing Spheres |
| Plate date | 2025-05-14 (blog post, whitepaper PDF and results repository released) |
| arXiv | 2506.13131 (cs.AI), v1 submitted 2025-06-16, 44 pages, CC BY-NC-ND 4.0 |
| Lab / system | Google DeepMind / AlphaEvolve (Gemini 2.0 Flash + Gemini 2.0 Pro ensemble) |
| Peer review | No (technical report / preprint) |
| Title on arXiv and in the PDF | AlphaEvolve: A coding agent for scientific and algorithmic discovery |
| Title on the launch blog post and the plate | AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms |
| Paper | https://arxiv.org/abs/2506.13131 |
| Full text · PDF | https://arxiv.org/pdf/2506.13131 |
| Companion preprint | https://arxiv.org/abs/2511.02864 |
| Blog | https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/ |
| Witness repository | https://github.com/google-deepmind/alphaevolve_results (Apache-2.0 code, CC-BY-4.0 data), notebook `mathematical_results.ipynb` |
| Companion study | Georgiev, Gomez-Serrano, Tao, Wagner, "Mathematical exploration and discovery at scale", arXiv:2511.02864 (v1 2025-11-03; PNAS 2026, doi 10.1073/pnas.2536158123); problem repository https://github.com/google-deepmind/alphaevolve_repository_of_problems |

Authors (18): Novikov*, Vu*, Eisenberger*, Dupont*, Huang*, Wagner*, Shirobokov*, Kozlovskii*, Ruiz, Mehrabian, Kumar, See, Chaudhuri, Holland, Davies, Nowozin, Kohli, Balog* (* equal contribution). External mathematical advisors acknowledged in the report include Terence Tao, Javier Gomez-Serrano and Jordan Ellenberg.

## Abstract & Main Result

AlphaEvolve generalizes FunSearch from one short function to whole codebases (hundreds of lines, any language). It uses an LLM ensemble (Flash for throughput, Pro for depth), SEARCH/REPLACE diff mutations, evaluation cascades with multiple metrics, and a MAP-Elites plus island evolutionary database.

Verified quantitative results:

- Matrix multiplication (Table 2 and Appendix A, 54 targets): matched the state of the art on 38, improved it on 14, fell behind on 2 (<4,4,9>, <6,6,6>). Entries are exact integers, half-integers, or half-integer Gaussian integers.
  - <4,4,4> over C (entries in (1/2) Z[i]): rank 48, the first improvement on Strassen's 49 over any field of characteristic 0 in 56 years. Recursive exponent log_4 48 ~ 2.7925.
  - Other complex improvements: <3,4,7>: 63 (was 66); <4,4,8>: 96 (was 98).
  - Real/integer/half-integer improvements (new, previous): <2,4,5>: 32 (33); <2,4,7>: 45 (46); <2,4,8>: 51 (52); <2,5,6>: 47 (48); <3,4,6>: 54 (56); <3,4,8>: 74 (75); <3,5,6>: 68 (70); <3,5,7>: 80 (82); <4,4,5>: 61 (62); <4,4,7>: 85 (87); <4,5,6>: 90 (93).
- Open construction problems (over 50 tested; roughly 75% matched, roughly 20% improved):
  - Kissing number in dimension 11: K_11 >= 593 (previous 592, Ganzhinov 2022), certified by 593 integer vectors in Z^11.
  - Autocorrelation inequalities: C_1 <= 1.5053 (was 1.5098); C_2 >= 0.8962 (was 0.88922); C_3 <= 1.4557 (was 1.45810).
  - Fourier uncertainty: C_4 <= 0.3521 (was 0.3523); then 0.3216 using a later approach of Cohn and Goncalves (was 0.3284).
  - Erdos minimum overlap: upper bound 0.380924 (was 0.380927).
  - Sums and differences of finite sets: C_6 >= 1.1584 (was 1.14465).
  - Hexagons packed in a regular hexagon: n = 11 side 3.931 (was 3.943); n = 12 side 3.942 (was 4.0).
  - Min ratio of max to min pairwise distance: 16 points in the plane sqrt(12.889266112) (was sqrt(12.890)); 14 points in R^3 sqrt(4.165849767) (was sqrt(4.168)).
  - Heilbronn: n = 11 in a unit triangle area >= 0.0365 (was 0.036); convex regions n = 13: 0.0309 (0.0306), n = 14: 0.0278 (0.0277).
  - Circle packing with maximal sum of radii: unit square n = 26: 2.635 (2.634), n = 32: 2.937 (2.936); perimeter-4 rectangle n = 21: 2.3658 (2.364).
- Google infrastructure (Section 3.3): Borg scheduling heuristic recovers 0.7% of fleet compute; Pallas matmul tiling gives 23% average kernel speedup and 1% lower Gemini training time; TPU matmul arithmetic circuit simplified; XLA IR tuning of FlashAttention gives 32% kernel speedup (blog: up to 32.5%) and 15% pre/post-processing speedup.

## Formal Mathematical Statements

Kissing number. K_d is the maximum number of non-overlapping unit spheres touching a central unit sphere in R^d; equivalently the maximum size of a set of unit vectors with pairwise angle at least 60 degrees. The result is K_11 >= 593.

Integer certificate (report Appendix B.11, Lemma). Let C be a finite subset of R^d minus {0} with

    min{ ||x - y|| : x != y in C }  >=  max{ ||x|| : x in C }.

Then for all x != y in C:

    2 <x,y> <= ||x||^2 + ||y||^2 - max(||x||^2, ||y||^2) = min(||x||^2, ||y||^2) <= ||x|| ||y||,

so the cosine of the angle between x and y is at most 1/2, the points 2x/||x|| are unit-sphere centres at distance at least 2 from each other and exactly 2 from the origin, and K_d >= |C|. With C in Z^11 the hypothesis is an exact integer check.

Plate claim (exact): 593 integer vectors v_i in Z^11 satisfy 0 < min ||v_i||^2 and, for all C(593,2) = 175,528 pairs, ||v_i - v_j||^2 >= max_i ||v_i||^2.

Complex matrix multiplication. A rank-R decomposition over C is T_{4,4,4} = sum_{r=1}^{R} u_r (x) v_r (x) w_r with u_r, v_r, w_r in C^16. Plate claim (exact): 48 triples with entries in (1/2) Z[i] contract exactly to T_{4,4,4} (after doubling Gaussian half-integers: the result equals 8 T with zero imaginary part). Hence rank_C(T_{4,4,4}) <= 48.

Both statements are existence bounds from explicit constructions: a lower bound on K_11 and an upper bound on complex tensor rank.

## Proof & Construction Architecture

- Evolutionary loop: prompt sampler builds prompts from parent programs, scores and optional textual context; LLMs return code diffs; evaluators run automatic metrics (often cascaded, cheap tests first); a MAP-Elites style database with islands stores diverse programs.
- Math-construction mode (Section 3.2): AlphaEvolve evolves search heuristics, each taking the best construction so far and a fixed wall-clock budget (for example 1000 seconds) to return a better construction, giving a chain of exploration and fine-tuning heuristics.
- Rank-48 complex <4,4,4> (Section 3.1): rather than searching factors directly, AlphaEvolve evolved a whole JAX/Optax gradient-based decomposition solver, starting from a vanilla Adam with L2 loss and accumulating about 15 mutations: AdamW, scaled complex initialisation, soft clipping, noise on the target and on the factors, cosine-annealed penalties for distance to half-integers and to integers, a stability penalty on large values, gradient noise, and a sweep over about 14 hyperparameters. Factors are rounded to (1/2) Z[i] and verified exactly.
- Kissing configuration: constructions are kept integral (int64 coordinates) so the lemma above can be checked without floating-point error.
- Verification: every reported construction is re-checked outside the LLM loop by exact arithmetic in the published notebook.

## Formalization & Verification Status

- The report contains no Lean or Isabelle formalization.
- Mechanical verification: exact integer (kissing) and exact (1/2) Z[i] (tensor) arithmetic in `mathematical_results.ipynb`. The plate repeats both checks in the browser.
- Follow-up: the companion paper (arXiv:2511.02864) reports that one finite-field Kakeya construction in dimension 3 was formalised in Lean using Deep Think together with AlphaProof. This is outside the plate's scope and not part of this report.
- AlphaEvolve's orchestration code is not open-sourced; only witnesses and notebooks are.
- Peer review: the 2025 whitepaper/arXiv report is unrefereed.

## In-Browser Witness & Illustration

Source of truth for this section: the plate's `getNotesHTML()`.

Witness (computed by the page, exact):

- The 593 x 11 integer centres are embedded as 48-bit integers and decoded to BigInt.
- Checks: 0 < min ||v_i||^2, and for all 175,528 pairs ||v_i - v_j||^2 >= max ||v_i||^2, exactly. Pair sums use split 22-bit limbs (each below 2^53); norms and the tightest pair are cross-checked in BigInt. Together these give angles of at least 60 degrees, so 2 v_i / ||v_i|| is a kissing configuration.
- The rank-48 witness is decoded (doubled Gaussian half-integers) and the 48 outer products are contracted exactly; the result equals 8T with zero imaginary part.
- Summary line shown: K_11 >= 593; complex <4,4,4>: 48 products; residual 0.
- Boundary stated by the page: both are constructions, giving a lower bound on the kissing number and an upper bound on complex rank. Neither is an optimality certificate.

Illustration only (not a proof object):

- Directions are projected onto three orthonormal axes, then spread radially for clarity. Overlap in this view is not overlap in eleven dimensions.
- Mint and pink rays mark directions within 61 degrees of the selection. The ruler or a drag selects a sphere and turns the frame to include its direction.
- At half scale the two radius-1/2 orbs meet exactly halfway between their centres; bright rings mark the tangent plane.
- In the last act a ring of 49 slots lights 48: the complex multiplication count.

Sonification (illustration): harmonics of 110 Hz at weights 0.16, 0.11, 0.07, 0.05 (n = 1, 2, 3, 5). Voices at 296 and 296.5 Hz are half the previous and new counts (592, 593) and beat at 0.5 Hz. A 240 Hz voice (5 x 48) rises with the complex-rank record.

## Caveats & Scope Boundaries

- All results are constructive bounds: K_11 >= 593 (best known upper bound in the companion paper is 868) and rank_C(T_{4,4,4}) <= 48. Optimality is open for both.
- The rank-48 algorithm uses complex (half-integer Gaussian) coefficients; it does not give a 48-multiplication algorithm for real matrices (real <4,4,4> remained 49 at publication; AlphaTensor's 47 is over F2, see Plate 1).
- Applicable only to problems with automated evaluators; inexact numerical verifiers can be gamed, a point the companion study stresses, which is why exact arithmetic checks matter here.
- Two different titles circulate for the 2025-05-14 release: the blog title (also used by the plate) and the whitepaper/arXiv title. The arXiv submission date (2025-06-16) is later than the plate date (2025-05-14, blog and PDF release).
- The report is an unrefereed technical document; improvements on matmul ranks were stated for the specific rings listed.
- Browser projection of 11-dimensional directions to 3 axes is for display only.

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
