---
id: "funsearch"
plate: 2
title: "No Three on a Line"
paper_title: "Mathematical discoveries from program search with large language models"
paper_url: "https://www.nature.com/articles/s41586-023-06924-6"
paper_title_2: null
paper_url_2: null
date: "2023-12-14"
date_2: null
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "FunSearch"
ai_role: "A pretrained code language model proposed priority functions inside a human-written program skeleton; an automated evaluator scored them. The authors then inspected and hand-simplified the evolved programs."
releases:
  - {"date":"2023-12-14","event":"Nature online publication"}
  - {"date":"2024-01-18","event":"Nature print issue"}
authors:
  - "Bernardino Romera-Paredes"
  - "Mohammadamin Barekatain"
  - "Alexander Novikov"
  - "Matej Balog"
  - "M. Pawan Kumar"
  - "Emilien Dupont"
  - "Francisco J. R. Ruiz"
  - "Jordan S. Ellenberg"
  - "Pengming Wang"
  - "Omar Fawzi"
  - "Pushmeet Kohli"
  - "Alhussein Fawzi"
venue: "Nature 625(7995), 468-475 (2024); online 2023-12-14"
doi: "10.1038/s41586-023-06924-6"
arxiv: null
peer_reviewed: true
formalization: "No Lean or Isabelle proof is part of the paper. Cap sets and admissible sets are finite objects that can be checked by exact enumeration."
status: "Peer-reviewed journal article. The 512-point cap set and the capacity bound 2.2202 are constructive lower bounds."
domain: "Extremal combinatorics; cap sets in F_3^n; admissible sets; LLM-guided program search"
source_url: "https://www.nature.com/articles/s41586-023-06924-6/figures/4"
source_locator: "Fig. 4: (a) cap-set table for n = 3 to 8, (b) evolved priority function, (c) the simplified 512-cap construction. Supplementary Information and Extended Data not inspected."
plate_url: "https://aimath.lookmom.art/v2/#funsearch"
dossier_url: "https://aimath.lookmom.art/v2/papers/funsearch.md"
mcp_resource: "aimath://paper/funsearch"
---

# FunSearch: a 512-point cap set in $\mathbb{F}_3^8$ ("No Three on a Line")

One-line result: evolving short Python priority functions with a pretrained code language model and an automated evaluator produced a 512-point cap set in $\mathbb{F}_3^8$ (previous best 496) and a new lower bound of about 2.2202 on the cap-set capacity, via admissible sets.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 2 of 13 |
| Plate title | No Three on a Line |
| Dates | Received 2023-08-12; accepted 2023-11-30; online 2023-12-14; print issue 2024-01-18 |
| Lab / system | Google DeepMind / FunSearch |
| Venue | Nature, vol. 625, issue 7995, pp. 468-475 |
| DOI | 10.1038/s41586-023-06924-6 |
| Peer review | Yes (Nature). The peer-review credits name Josh Grochow, Andrea Lodi, Jean-Baptiste Mouret, Talia Ringer and Tao Yu, plus anonymous reviewers. |
| Paper | https://www.nature.com/articles/s41586-023-06924-6 |
| Full text · HTML | https://www.nature.com/articles/s41586-023-06924-6 |
| Source guide | https://www.nature.com/articles/s41586-023-06924-6/figures/4 · Fig. 4: (a) table of cap-set sizes for n = 3 to 8, (b) the evolved priority function, (c) the simplified construction of the 512-cap |
| Figure index (main text) | Fig. 1 method overview; Fig. 2 specifications; Fig. 3 cap set in a 2-dimensional case; Fig. 4 cap-set results; Fig. 5 admissible-set results (bounds table); Fig. 6 bin-packing heuristic. Links: https://www.nature.com/articles/s41586-023-06924-6/figures/1 , https://www.nature.com/articles/s41586-023-06924-6/figures/2 , https://www.nature.com/articles/s41586-023-06924-6/figures/3 , https://www.nature.com/articles/s41586-023-06924-6/figures/4 , https://www.nature.com/articles/s41586-023-06924-6/figures/5 , https://www.nature.com/articles/s41586-023-06924-6/figures/6 . Table 1 (bin packing): https://www.nature.com/articles/s41586-023-06924-6/tables/1 |
| Figure index (Extended Data) | Extended Data Figs. 1 to 3: https://www.nature.com/articles/s41586-023-06924-6/figures/7 , https://www.nature.com/articles/s41586-023-06924-6/figures/8 , https://www.nature.com/articles/s41586-023-06924-6/figures/9 |
| Code | https://github.com/google-deepmind/funsearch (listed by the paper; repository contents not inspected here) |
| Not inspected | Supplementary Information, including Appendices on admissible sets and the StarCoder comparison |

## Abstract & Main Result

FunSearch couples a pretrained code language model (Codey, built on PaLM 2; StarCoder is compared in the Supplementary Information) with an automated evaluator in an evolutionary loop. It evolves a compact Python function inside a fixed, human-written skeleton rather than raw combinatorial objects.

Reported results:

- Cap sets in $\mathbb{F}_3^n$ (Fig. 4a): best-known sizes for $n = 3,\dots,7$ (9, 20, 45, 112, 236) were matched, and for $n = 8$ FunSearch found 512 against a previous 496. The 512-cap was found in 4 of 140 independent runs.
- Fig. 4c shows a simplified program obtained after manual simplification of an evolved one; the paper says it describes a symmetric construction.
- Admissible sets (Fig. 5a), which give lower bounds on the cap-set capacity $C = \sup_n c_n^{1/n}$: previous bounds 2.2101, 2.2173 and 2.2180. FunSearch bounds in Fig. 5a are 2.2184 from a full-size $I(12,7)$, 2.2194 from a full-size $I(15,10)$ (the text gives 2.219486) and 2.2202 from an $A(24,17)$. The quoted improvement is relative to the best earlier lower bound at publication.
- Online bin packing (Table 1; percentage of excess bins relative to a lower bound, lower is better), OR1 to OR4 first fit 6.42, 6.45, 5.74, 5.23; best fit 5.81, 6.06, 5.37, 4.94; FunSearch 5.30, 4.19, 3.11, 2.47. Weibull instances with 5k, 10k and 100k items: first fit 4.23, 4.20, 4.00; best fit 3.98, 3.90, 3.79; FunSearch 0.68, 0.32, 0.03.
- Further problems (corner-free sets, cycle-graph Shannon capacity) appear in the Supplementary Information, which was not inspected.

## Formal Mathematical Statements

Cap set. $S \subseteq \mathbb{Z}_3^n$ is a cap set iff there are no three distinct $x, y, z \in S$ with $x + y + z \equiv 0 \pmod 3$, equivalently no three collinear points in the affine space $\mathbb{F}_3^n$. Let $c_n = \max |S|$. Capacity: $C = \sup_n c_n^{1/n}$.

Check of a claimed cap set. For distinct $x, y \in S$ the third point of the line through them is $z = -(x+y) \bmod 3$; the set is a cap set iff $z \notin S$ for every pair. For $|S| = 512$ this means $\binom{512}{2} = 130{,}816$ pairs.

Admissible sets. A set $A(n,w) \subseteq \{0,1,2\}^n$ of vectors of Hamming weight $w$ with distinct supports, subject to a three-vector condition on coordinate values; its size is at most $\binom{n}{w}$ and a full-size one is denoted $I(n,w)$. A larger admissible set yields a larger capacity lower bound through a product construction due to earlier work (the paper's Methods and Supplementary Information; the exact recursion was not inspected here, so no formula is reproduced).

## Proof & Construction Architecture

Search loop. The Methods report an asynchronous setup with 15 samplers and 150 CPU evaluators and about $10^6$ model samples per run.

- Skeleton: a human-fixed greedy procedure repeatedly adds the highest-priority legal vector; only the `priority` function is evolved.
- Prompt: two previously found programs, ordered by score, are shown and the model completes a third.
- Database: an island model with clusters of programs of equal score signature. Clusters are chosen by Boltzmann sampling with a temperature that decreases within an island's life, and shorter programs are favored within a cluster. Every 4 hours the worst half of the islands are reset and reseeded from surviving ones.
- Evaluation: deterministic and sandboxed; the cap-set score is the size of the greedy output.
- Interpretation by the authors: reading the evolved functions exposed structure (Fig. 4b, 4c); imposing such structure as a constraint then helped on the admissible-set problems, where 60% of $I(12,7)$ runs found a full-size set.
- Certification: check the cap-set or admissibility condition by exact enumeration of the finite set.

Construction in Fig. 4c. The simplified program builds the 512 words as four families of 128 words each. Coordinates are indexed from 0 in the code; the conditions involve the number of reflected coordinates $v_i = v_{8-i}$ for $i = 1,2,3$, the allowed positions of zeros, and the product conditions $v_1v_7 \not\equiv 1$ and $v_2v_6 \not\equiv 1 \pmod 3$. See the figure for the exact code.

## Formalization & Verification Status

- No machine-checked formal proof (Lean or Isabelle) accompanies the paper.
- Every claimed object is a finite set of ternary words. The checks are exact finite enumerations. The capacity bounds come from closed-form evaluations of the admissibility construction; the paper's Methods and Supplementary Information state them.
- Peer review: Nature, 2023-2024. This is separate from formalization: the journal vetted the article, not a machine proof.
- Neither the evaluator nor the checks were rerun for this guide.

## In-Browser Witness & Illustration

This section describes the studio plate, not the paper.

Witness (computed by the page, exact):

- The 512 words of the Fig. 4c construction are generated, with 128 words in each of four families, and checked for duplicates.
- For all 130,816 unordered pairs of distinct points, $z = (-x-y) \bmod 3$ is computed and looked up in a membership table; every lookup misses.
- Summary line: 512 points, 130,816 pairs, 0 triples. The 512-point set alone does not give the capacity bound 2.2202, which comes from the separate admissible-set route.

Illustration only (not a proof object):

- Two chosen points send chords to a central register that stays empty, because the computed third word is never in the set. This is a table lookup, not a Euclidean collinearity claim.
- Sonification: harmonics of 110 Hz with voices scaled by the number of nonzero coordinates; the third point's pitch is deliberately never sounded.

## Caveats & Scope Boundaries

- The 512-cap is a lower bound $c_8 \ge 512$; the true maximum $c_8$ is not established by this work.
- The capacity bound 2.2202 comes from an admissible set $A(24,17)$ and not from the 512-cap.
- The method needs a fast evaluator, a scalar score and a human-chosen skeleton; the authors inspect and simplify the evolved programs. It is not an autonomous theorem prover.
- Success rates differ by problem (4 of 140 runs for the 512-cap; 60% for $I(12,7)$).
- Bin-packing figures are empirical averages on benchmark instances and not worst-case guarantees.
- "Previous 496" and the earlier capacity bounds refer to the state of the art when the paper appeared; check later literature before citing them as current records.

## BibTeX

```bibtex
@article{RomeraParedes2024FunSearch,
  author  = {Romera-Paredes, Bernardino and Barekatain, Mohammadamin and Novikov, Alexander and Balog, Matej and Kumar, M. Pawan and Dupont, Emilien and Ruiz, Francisco J. R. and Ellenberg, Jordan S. and Wang, Pengming and Fawzi, Omar and Kohli, Pushmeet and Fawzi, Alhussein},
  title   = {Mathematical discoveries from program search with large language models},
  journal = {Nature},
  year    = {2024},
  volume  = {625},
  number  = {7995},
  pages   = {468--475},
  doi     = {10.1038/s41586-023-06924-6},
  url     = {https://www.nature.com/articles/s41586-023-06924-6}
}
```
