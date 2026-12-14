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
ai_role: "A code language model proposed priority functions inside a human-written program. A deterministic evaluator selected cap-set constructions."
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
formalization: "No Lean/Isabelle proof; cap sets and admissible sets are checked by exact finite enumeration. The plate re-verifies the 512-point cap set over all 130,816 pairs in-browser."
status: "Peer-reviewed journal article; 512-cap and capacity bound 2.2202 are constructive records."
domain: "Extremal combinatorics; cap sets in F_3^n; admissible sets; LLM-guided program search"
plate_url: "https://aimath.lookmom.art/#funsearch"
dossier_url: "https://aimath.lookmom.art/papers/funsearch.md"
mcp_resource: "aimath://paper/funsearch"
---

# FunSearch: a 512-point cap set in F_3^8 (Plate 2, "No Three on a Line")

One-line result: evolving short Python priority functions with a frozen code language model and a deterministic evaluator produced a 512-point cap set in F_3^8 (previous best 496) and a new asymptotic lower bound 2.2202 on the cap-set capacity.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 2 of 13 |
| Plate title | No Three on a Line |
| Plate date | 2023-12-14 (online publication) |
| Dates | Received 2023-08-12; accepted 2023-11-30; online 2023-12-14; print issue 2024-01-18 |
| Lab / system | Google DeepMind / FunSearch |
| Venue | Nature, vol. 625, issue 7995, pp. 468-475 |
| DOI | 10.1038/s41586-023-06924-6 |
| PMC | PMC10794145 |
| Peer review | Yes (Nature; reviewers named in the review file) |
| Paper | https://www.nature.com/articles/s41586-023-06924-6 |
| Full text · HTML | https://pmc.ncbi.nlm.nih.gov/articles/PMC10794145/ |
| Code and witnesses | https://github.com/google-deepmind/funsearch (Apache-2.0 code, CC-BY-4.0 data) |

Repository notebooks: `cap_set/cap_set.ipynb` (contains `build_512_cap()`), `admissible_set/admissible_set.ipynb`, `bin_packing/bin_packing.ipynb`, `cyclic_graphs/cyclic_graphs.ipynb`, `corner_free_sets/`, plus `implementation/` (the search loop skeleton).

## Abstract & Main Result

FunSearch ("searching in the function space") couples a pretrained code LLM (Codey from the PaLM 2 family; open StarCoder variants were ablated) with an automated evaluator in an asynchronous island-based evolutionary loop. It evolves a compact Python function inside a fixed human-written skeleton rather than raw combinatorial objects, which yields interpretable and scalable constructions.

Verified quantitative results:

- Cap sets in F_3^n: matched best-known sizes for n = 3..7: 9, 20, 45, 112, 236 (exact optima known for n <= 6). For n = 8 found a 512-point cap set, improving 496 (Edel and Bierbrauer); found in 4 of 140 independent runs. Inspecting the evolved priority function revealed a reflection symmetry that led the authors to a hand-written explicit construction, published as `build_512_cap()`.
- Admissible sets and capacity C = sup_n c_n^{1/n}: prior upper bound C <= 2.756 (Ellenberg-Gijswijt); prior lower bounds 2.2101 (Calderbank-Fishburn, I(90,89)), 2.2173 (Edel, I(10,5)), 2.218021 (Tyrrell, I(11,7)).
  - Found a full-size I(12,7), |I(12,7)| = C(12,7) = 792 (in 60% of runs): C >= 2.2184.
  - The priority function was invariant under cyclic permutations of four disjoint coordinate triples {0,4,8}, {1,5,9}, {2,6,10}, {3,7,11}. Restricting search to such symmetric sets gave a full-size I(15,10) of size C(15,10) = 3003 (C >= 2.219486); a partial A(21,15) of size 43,596 (C >= 2.220041); and a partial A(24,17) of size 237,984 (C >= 2.220234, quoted as 2.2202), the largest improvement in this lower bound in about 20 years.
- Online 1D bin packing (percent excess bins over the offline L2 lower bound, lower is better): OR1-OR4 First Fit 6.42, 6.45, 5.74, 5.23; Best Fit 5.81, 6.06, 5.37, 4.94; FunSearch 5.30, 4.19, 3.11, 2.47 (trained on OR1-size instances only). Weibull 5k/10k/100k items: First Fit 4.23, 4.20, 4.00; Best Fit 3.98, 3.90, 3.79; FunSearch 0.68, 0.32, 0.03.
- Further problems in the supplement: corner-free sets and Shannon capacity of strong products of cycle graphs.

## Formal Mathematical Statements

Cap set. S subset of Z_3^n is a cap set iff there are no three distinct x, y, z in S with x + y + z = 0 (mod 3); equivalently no three collinear points in the affine space F_3^n. Let c_n = max |S|. Capacity: C = sup_n c_n^{1/n}.

Plate claim (exact): the set S_512 produced by `build_512_cap()` has |S_512| = 512, no duplicate words, and for all C(512,2) = 130,816 unordered pairs of distinct points x != y, the third point z = (-x - y) mod 3 is not in S_512. Because three distinct points of F_3^8 lie on a line exactly when they sum to 0, this is the cap-set condition.

Construction of S_512 (four disjoint families, 128 words each). For v in {0,1,2}^8 let reflections(v) = #{i in {1,2,3} : v_i = v_{8-i}}.
1. weight-8 words (all coordinates nonzero) with reflections(v) >= 2;
2. weight-4 words supported on 8 specified supports;
3. weight-4 words supported on 16 specified supports with reflections(v) = 1;
4. weight-5 words whose zero set lies in 8 allowed triples, with reflections(v) <= 1 and the product conditions v_1 v_7 != 1, v_2 v_6 != 1 (mod 3).
Words are indexed 0..6560 (= 3^8 - 1).

Admissible sets. A(n,w) subset of {0,1,2}^n is admissible if (1) all vectors have Hamming weight w and distinct supports (so |A(n,w)| <= C(n,w); full size is denoted I(n,w)), and (2) for every three distinct vectors some coordinate takes values {0,1,2}, {0,0,1} or {0,0,2}.

Capacity lower bound from an admissible set (Edel/Tyrrell recursion). Start from the 6-dimensional extendable cap triple (a_0, a_1, a_2) = (12, 112, 112) and the I(m, m-1) construction: b_0 = m a_0 a_1^{m-1}, b_1 = a_1^m. An admissible set A(n,w) of size S yields a cap set of dimension 6mn and size S * b_0^{n-w} * b_1^{w}, hence

    C >= ( S * (m * 12 * 112^{m-1})^{n-w} * (112^m)^w )^{1/(6mn)}.

With (n, w, S, m) = (24, 17, 237984, 4) this gives 2.220234, quoted as 2.2202. The 512-cap alone does not imply this bound.

## Proof & Construction Architecture

Search loop (distributed, asynchronous): 15 LLM samplers, 150 CPU evaluators, an island-based programs database; about 10^6 LLM samples per run; evaluators bounded by roughly 20 CPU-minutes.

- Skeleton: human-fixed greedy procedure that repeatedly adds the highest-priority legal vector; only the 10-20-line `priority(el, n)` function is evolved.
- Prompt ("best-shot"): two sampled programs priority_v0, priority_v1 sorted by ascending score are concatenated and the model completes priority_v2.
- Database: programs partitioned by score signature into clusters inside each island. Cluster selection by Boltzmann weights P_i = exp(s_i/T_cluster) / sum_{i'} exp(s_{i'}/T_cluster) with T_cluster = T_0 (1 - (n mod N)/N); within a cluster shorter programs are favored. Every 4 hours the worst half of islands are wiped and reseeded from the best program of a surviving island.
- Evaluation: deterministic, sandboxed; cap-set score = size of the greedy output; program must be fast enough to finish.
- Human-in-the-loop interpretation: reading the evolved priority function exposed symmetry (reflection symmetry for the 512-cap; cyclic triple symmetry for admissible sets). Imposing the symmetry as a constraint reduced search space and unlocked A(15,10), A(21,15), A(24,17).
- Certification: check cap-set condition (or admissibility) by exhaustive finite enumeration.

## Formalization & Verification Status

- Machine-checked formal proof: none (no Lean or Isabelle development accompanies the paper).
- Mechanical verification: every claimed object is a finite set of ternary words. The repository notebooks enumerate all pairs and verify the cap-set or admissibility condition exactly. The capacity values are closed-form evaluations of the recursion above.
- Plate status: the 512-cap verification is re-run in-browser (next section).
- Peer review: Nature, 2023-2024.

## In-Browser Witness & Illustration

Source of truth for this section: the plate's `getNotesHTML()`.

Witness (computed by the page, exact):

- The notebook generator is ported exactly: weight-8 words with at least two reflections, weight-4 words on 8 + 16 supports, and weight-5 words with a restricted zero set; 128 words each. Words indexed 0..6560.
- Cardinality is 512 with no duplicates.
- For all 130,816 unordered pairs of distinct points, z = (-x - y) mod 3 is computed digit by digit and looked up in a membership bitset; every lookup misses (0 forbidden hits).
- Summary line: 512 points, 130,816 pairs, 0 triples.
- Explicit boundary from the page: the 512-point example alone does not imply the asymptotic bound 2.2202, which comes from a separate construction (the admissible-set A(24,17) route).

Illustration only (not a proof object):

- Each wing holds one family in generator order, eight words on each of sixteen pleats. Two pearls (x via ruler; y via dragging the floss pearl) send silk chords to the empty central register. The register stays hollow because the computed third word z is never in the cap.
- This is a lookup illustration, not a Euclidean collinearity claim.

Sonification (illustration): harmonics of 110 Hz at weights 0.16, 0.14, 0.08, 0.04 for n = 1, 3, 6, 9. Two voices at 165 and 247.5 Hz are scaled by the number of nonzero coordinates of the selected words divided by eight. The fifth above them, 371.25 Hz, is deliberately never sounded (the absent third point).

## Caveats & Scope Boundaries

- The 512-cap is a lower bound c_8 >= 512; the true maximum c_8 is unknown.
- Capacity bound 2.2202 comes from A(24,17), not from the 512-cap; the plate verifies only the 512-cap. The remaining gap is 2.220234 <= C <= 2.756.
- The method needs a fast deterministic evaluator, a rich scalar score and a human-chosen skeleton isolating one short function; it is not an autonomous theorem prover.
- The 512-cap was found in 4 of 140 runs; success rates for other results differ (about 60% for I(12,7)). Hand simplification (`build_512_cap`) was done by the authors after inspecting the program.
- Bin-packing figures are empirical benchmark averages, not worst-case guarantees.
- "Previous 496" refers to the best known when the paper appeared; verify against current literature before citing as a present record.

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
