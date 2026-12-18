---
id: "three_body"
plate: 66
title: "The Last Quantifier"
paper_title: "The Three-Body Problem is Computationally Hard"
paper_url: "https://arxiv.org/abs/2612.22767v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-15"
date_2: "2026-12-14"
lab: "Massachusetts Institute of Technology"
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.2 Astra; Claude Fable 5.2 also used for the supplementary proofs"
ai_role: "Doron-Arad and Mossel report developing the result through repeated interactions with GPT-6.2 Astra, then using the same model to state and prove the theorem in Lean. They used GPT-6.2 Astra and Claude Fable 5.2 to write the supplementary proofs (p. 12)."
releases:
  - {"date":"2026-12-14","event":"Ilan Doron-Arad and Elchanan Mossel submit arXiv:2612.22767v1 at 17:40:07 UTC"}
  - {"date":"2026-12-15","event":"Public arXiv announcement in Computational Complexity (cs.CC), dated in UTC"}
authors:
  - "Ilan Doron-Arad"
  - "Elchanan Mossel"
venue: "arXiv preprint (cs.CC), v1, 147 pages"
doi: "10.48550/arXiv.2612.22767"
arxiv: "2612.22767"
peer_reviewed: false
formalization: "The authors report formal verification of the main theorem in Lean (pp. 1, 3 and 12). The v1 arXiv source archive contains the TeX manuscript and submission metadata, not the Lean proof. No independent replay is claimed here."
status: "Preprint v1. The authors report Lean verification of the main theorem. Neither independent verification nor peer review is established by the cited sources."
domain: "Computational complexity & celestial mechanics"
plate_url: "https://aimath.lookmom.art/v2/#three_body"
dossier_url: "https://aimath.lookmom.art/v2/papers/three_body.md"
mcp_resource: "aimath://paper/three_body"
source_url: "https://arxiv.org/pdf/2612.22767v1#page=2"
source_locator: "arXiv v1: Figure 1, p. 2 (formulas A–D); Definition 1 and Theorem 1, pp. 3–4; eclipses and encounter grid, Figures 2–3, pp. 5–6; scope, p. 7; Boolean evaluation, equation (5), p. 9; reduction, Figure 4 and Lemmas 1.2–1.3, pp. 10–12; proof of Theorem 1 and AI disclosure, p. 12; fixed-time variant, Lemma F.2 and Corollary F.3, pp. 138–140."
---

# The Three-Body Problem is Computationally Hard (Plate 66, "The Last Quantifier")

One-line result: Doron-Arad and Mossel report that even a coarse estimate of the distance between two of three gravitating bodies is PSPACE-hard to compute in general, even for collision-free planar motion at a fixed observation time.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 66 of 68 |
| Plate title | The Last Quantifier |
| Authors | Ilan Doron-Arad and Elchanan Mossel, Massachusetts Institute of Technology |
| Field | Computational complexity & celestial mechanics |
| Submission | 2026-12-14, 17:40:07 UTC · arXiv:2612.22767v1 |
| Plate date | 2026-12-15 · public arXiv announcement, UTC |
| Status | Preprint · author-reported Lean verification · no peer review reported |
| arXiv DOI | 10.48550/arXiv.2612.22767 |
| Version record | https://arxiv.org/abs/2612.22767v1 |
| Full text · PDF, 147 pages | https://arxiv.org/pdf/2612.22767v1 |
| Figure 1 · four formulas | https://arxiv.org/pdf/2612.22767v1#page=2 |
| Theorem 1 | https://arxiv.org/pdf/2612.22767v1#page=4 |
| Proof and AI disclosure | https://arxiv.org/pdf/2612.22767v1#page=12 |
| Fixed observation time | https://arxiv.org/pdf/2612.22767v1#page=140 |
| TeX source archive | https://arxiv.org/src/2612.22767v1 |
| Announcement schedule | https://info.arxiv.org/help/availability.html |
| Non-exclusive distribution licence granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

How much arithmetic does it take to predict one distance? The masses, positions and velocities are given exactly as rational numbers. The question concerns how the running time grows with the number of bits needed to write down the input. Sensitivity to a small change in the initial conditions would not by itself answer that question.

The authors encode a question of logic in the launch of three bodies. Two lighter bodies orbit a heavier one. In the construction a true formula leads to a closer final encounter, a stronger deflection and, by the time of observation, a **larger** separation. A single distance comparison reads out the answer.

## Formal Mathematical Statements

**Definition 1 (p. 3).** An input $I$ specifies three positive rational masses, rational initial positions and velocities in the plane, and a positive rational time $t_\ast$. The motion obeys Newtonian gravity with gravitational constant one. No two bodies may collide from launch through $t_\ast$. This is a promise about the input, not a test the algorithm has to perform.

**Theorem 1 (pp. 4 and 12).** Let $L$ be the bit length of $I$ and $D=\lVert x_1(t_\ast)-x_2(t_\ast)\rVert_2$. The paper reports that it is PSPACE-hard to output a rational $y$ satisfying

$$
D/\rho \le y \le \rho D, \qquad \rho=2^{L^{1/5}}.
$$

The statement allows some constant exponent $\delta>0$ in place of $1/5$; the proof takes $\delta=1/5$. PSPACE consists of decision problems solvable with polynomial working memory. A polynomial-time algorithm giving this guarantee on every promised input would imply $\mathrm{P}=\mathrm{PSPACE}$.

## Proof & Construction Architecture

1. **Start with a yes-or-no question.** Every problem in PSPACE reduces in polynomial time to deciding the truth of a closed quantified Boolean formula (Lemma 1.1). For a bit $X$, the quantifier $\exists X$ accepts if at least one choice works; $\forall X$ requires both. On truth values 0 and 1 these operations take the maximum and minimum, respectively.
2. **Schedule the encounters.** Reference orbits predict when the lighter bodies line up as seen from the heavy body. Most alignments leave them too far apart for a strong deflection. Integer points on a parabola select the close passes. The grid lets the construction specify an exponentially long sequence using only polynomially many input bits (Figures 2–3 and Lemma 1.2).
3. **Control the errors.** Each close pass changes the geometry of later passes. The construction combines sequences for the two choices of a bit, using modified copies to cancel unwanted changes to first order. The proof has to bound the accumulated error in the actual gravitational motion, not just evaluate the approximate updates.
4. **Read one distance.** In the main reduction every allowed estimate satisfies $y>1$ for a true formula and $y<1$ for a false one (Figure 4 and equation (11)). In the fixed-time version, $t_\ast=10^9$ and the comparison is instead with a threshold $r$ computed from the formula (Lemma F.2 and Corollary F.3).

## Formalization & Verification Status

On p. 12 the authors describe repeated attempts with OpenAI’s GPT-6.2 Astra, initially obtaining weaker bounds. They report using the same model to state and prove the theorem in Lean. They credit GPT-6.2 Astra and Claude Fable 5.2 with helping write the proofs in the supplement.

The authors report formal verification of the main result. The arXiv v1 source archive lists `main.tex` and `00README.json`, not a Lean proof. The cited sources do not establish independent replay of that proof or peer review of the manuscript.

## In-Browser Witness & Illustration

**Change one word.** The two formulas in Figure 1C and 1D ask whether the bits can be matched in pairs:

$$
\forall X_0\,\exists X_1\,\forall X_2\,Q X_3\;
((X_0\leftrightarrow X_1)\land(X_2\leftrightarrow X_3)).
$$

In C, $Q=\exists$. Whatever value the first bit takes, choose the second to match it. Whatever value the third takes, choose the fourth to match it. Hold H or press and hold the drawing to switch to D at the same instant. Now $Q=\forall$: the fourth bit must match the third for **both** choices of the fourth. One always fails.

**Read the tree.** The first four seconds visit the sixteen assignments in binary order, with $X_0$ first. Only `0000`, `0011`, `1100` and `1111` pass the test inside the parentheses. At 4 seconds the last quantifier acts first. Pair adjacent answers, keeping a 1 if either passes in C or if both pass in D. C gives `11000011`; D gives eight zeros. The remaining folds apply both, some, then both. C goes from `1001` to `11` to `1`. D stays at zero.

**Listen to the gap.** In the last second of each eight-second pass, a line joins the two lighter bodies. The score measures this span as a fraction of the drawing’s width and multiplies it by 12 semitones. Three quarters gives a major sixth in C; one twelfth gives a semitone in D. These are studio scales. The Boolean calculation is exact, but the drawing does not integrate Newton’s equations or reproduce the paper’s trajectories.

## Caveats & Scope Boundaries

- Hardness concerns the guarantee over all promised inputs. It does not mean that every orbit is difficult to predict or that a requested approximation is impossible to compute.
- PSPACE-hardness does not establish membership in PSPACE. Ruling out a polynomial-time algorithm assumes $\mathrm{P}\ne\mathrm{PSPACE}$.
- Fixing the observation time does not fix the launch. In the construction the mass ratio grows with the formula size. The paper leaves open the case where only time varies and the masses, initial positions and velocities are fixed (p. 7).

## BibTeX

```bibtex
@misc{DoronAradMossel2026ThreeBody,
  author        = {Doron-Arad, Ilan and Mossel, Elchanan},
  title         = {{The Three-Body Problem is Computationally Hard}},
  year          = {2026},
  eprint        = {2612.22767v1},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CC},
  doi           = {10.48550/arXiv.2612.22767},
  url           = {https://arxiv.org/abs/2612.22767v1}
}
```
