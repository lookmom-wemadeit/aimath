---
id: "polygon_vc6"
plate: 50
title: "Six Shattered Sightlines"
source_url: "https://arxiv.org/pdf/2611.31760#page=6"
source_locator: "Abstract and Theorem 5.1; proof overview Sec. 1.2 with Figs. 1.1-1.6 (pp. 3-6; Fig. 1.6 on p. 6 is the paper's proof-pipeline diagram); further figures 2.1-2.3 (pp. 11-13), 3.1-3.2 (pp. 14, 16), 4.1-4.2 (pp. 19-20); AI statement p. 5; Lean description in Sec. 5.1 (p. 26-27). Read in extracted text through p. 28; Sec. 3-5 proofs not checked in detail."
paper_title: "The VC-Dimension of Visibility in Simple Polygons Is Six"
paper_url: "https://arxiv.org/abs/2611.31760"
paper_title_2: "Lean 4 and SAT-certificate repository"
paper_url_2: "https://github.com/sarielhp/vc_vis_6"
date: "2026-11-24"
date_2: null
lab: "Google / UIUC"
lab_code: "GOOGLE"
system: "Gemini 4 Carbon"
ai_role: "The paper's AI statement says the proof was found with an experimental search harness on Gemini 4 Carbon; the authors built the harness, steered the search, verified the proof and wrote the manuscript, and AI was also used in the writing. The abstract says the upper-bound proof was derived using AI."
releases:
  - {"date":"2026-11-24","event":"arXiv preprint 2611.31760 submitted; repository with SAT certificates and Lean formalization published"}
authors:
  - "Dror Aiger"
  - "Sariel Har-Peled"
venue: "arXiv preprint (cs.CG) with SAT/DRAT certificates and an independent Lean 4 formalization"
doi: null
arxiv: "2611.31760"
peer_reviewed: false
formalization: "Independent Lean 4 proof (Lean 4.31.0, Mathlib v4.31.0) of the upper bound against an axiomatic interface for simple polygons; the paper's own proof uses DRAT-checked SAT refutations of 74 cases."
status: "Preprint with machine-checkable certificates; Lean proof is relative to a stated polygon interface; not refereed."
domain: "Computational geometry"
plate_url: "https://aimath.lookmom.art/v2/#polygon_vc6"
dossier_url: "https://aimath.lookmom.art/v2/papers/polygon_vc6.md"
mcp_resource: "aimath://paper/polygon_vc6"
---

# The VC-Dimension of Visibility in Simple Polygons Is Six (Plate 50, "Six Shattered Sightlines")

One-line result: The preprint proves that no simple polygon shatters seven targets by visibility, which with Valtr's six-target construction makes the maximum visibility VC-dimension of a simple polygon exactly six.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 50 of 65 (v2 catalog) |
| Plate title | Six Shattered Sightlines |
| Plate date | 2026-11-24 (arXiv v1) |
| Lab / system | Google / University of Illinois / Gemini 4 Carbon |
| Field | Computational geometry |
| Venue / form | arXiv preprint with certificates and Lean 4 repository |
| DOI | none |
| arXiv | 2611.31760 (cs.CG) |
| Peer review | none |
| Paper | https://arxiv.org/abs/2611.31760 |
| Full text · primary link | https://arxiv.org/pdf/2611.31760 |
| Further source 1 | https://github.com/sarielhp/vc_vis_6 |
| Further source 2 | https://research.google/pubs/the-visibility-vc-dimension-of-simple-polygons-is-six (listing page; not inspected here) |
| Authors (credited) | Dror Aiger and Sariel Har-Peled |
| Source guide | https://arxiv.org/pdf/2611.31760#page=6 (abstract and Thm 5.1; overview Sec. 1.2; AI statement on p. 5; Lean description in Sec. 5.1); repository README: https://github.com/sarielhp/vc_vis_6 |
| Figures | Fig. 1.1 (p. 3) convex-heptagon warm-up; Fig. 1.2 (p. 4) enclosure forcing a link; Fig. 1.3 (p. 4) the Gilbers-Klein wedge test; Fig. 1.4 (p. 5) a certified hull vertex; Fig. 1.5 (p. 6) exit-edge classification; Fig. 1.6 (p. 6) the paper's proof-pipeline diagram; Fig. 2.1 (p. 11), 2.2 (p. 12), 2.3 (p. 13); Fig. 3.1 (p. 14), 3.2 (p. 16); Fig. 4.1 (p. 19), 4.2 (p. 20). Figures are in the PDF only; none reproduced here. The PDF is dated 25 November 2026 on its title page and stamped v1, 24 Nov 2026 by arXiv. |

Status: a preprint whose computational part is certified by independently checkable proofs and whose upper bound has a separate Lean 4 proof relative to an axiomatic interface. Not refereed. The repository states "all rights reserved".

## Abstract & Main Result

Six targets in a simple polygon can be placed so that for every subset of the targets some point of the polygon sees exactly that subset; Valtr's construction does this. The paper proves that no simple polygon shatters seven targets. This determines the maximum visibility VC-dimension of a simple polygon to be six, even when the targets must lie in strictly convex position, and improves the previous upper bound of $14$ of Gilbers and Klein. To rule out seven targets, the convex-hull structure of a hypothetical shattered set is classified into $74$ cases; in each, the absence of holes forces visibility relations that are encoded as Boolean constraints on links and triple orientations, and SAT refutations exclude all $74$ cases.

## Formal Mathematical Statements

For a simple polygon $P\subset\mathbb{R}^2$ and $p\in P$ let $V(p)=\{q\in P:\ \overline{pq}\subseteq P\}$. A finite set $S\subseteq P$ is shattered if for every $T\subseteq S$ there is $p\in P$ with $V(p)\cap S=T$. The visibility VC-dimension is

$$\operatorname{vc}(P)=\max\{|S|:\ S\text{ shattered}\}.$$

Theorem: $\operatorname{vc}(P)\le 6$ for every simple polygon $P$; together with Valtr's polygon, $\sup_P\operatorname{vc}(P)=6$.

## Proof & Construction Architecture

As described in the paper (Sec. 1.2; Fig. 1.6 is its own pipeline diagram): a general-position reduction, wedge counting (Theorem 2.8, six open wedges cannot realize all 64 patterns) and a Jordan enclosure argument reduce the problem to the convex-hull structure of the seven targets. The hull structure is classified into 74 cases. For each case, Boolean variables record the orientation (clockwise or counterclockwise) of triples of targets and selected witness points, together with pairwise visibility links; the polygon having no holes forces constraints among them. The resulting formulas are refuted by a SAT solver, and the refutations are DRAT certificates checked by an independent program. The authors state that the trusted base of the computational part is the formula generator and the DRAT checker.

## Formalization & Verification Status

- 74 hull cases, each with a DRAT refutation certificate, replayable with scripts in the repository (Julia and `drat-trim`), as the paper and repository README state; the replay was not run here.
- An independent Lean 4 proof (Lean 4.31.0, Mathlib v4.31.0) in `lean/RootTask/VCDimSixFullTheorem.lean` proves `simple_polygon_vcdim_le_six` and `simple_polygon_vcdim_le_eleven`, with only the axioms `propext`, `Classical.choice` and `Quot.sound` and no `sorry` or `native_decide`.
- Limits of the Lean proof: it is relative to an axiomatic interface (`ShatteredSimplePolygon`: general position, witness neighborhoods, enclosure) that the paper justifies for ordinary polygons rather than deriving it from Mathlib's geometry. It follows an earlier case organization: geometric lemmas remove the all-hull case and 11 out-of-order cases, then a RUP checker proven sound in Lean refutes the remaining 62 cases from 1,596 certificate files. The paper's own proof checks DRAT certificates for all 74.
- Not refereed.

## In-Browser Witness & Illustration

Shattering six targets is a finite configuration: with six targets there are $2^6=64$ subsets, and a witness polygon must contain, for each subset, a point that sees exactly those targets. That finite lower-bound example is checkable by geometry. The upper bound is a different kind of statement: it says that no polygon whatsoever achieves $2^7=128$ visible subsets for seven targets, which needs the case analysis and SAT certificates and cannot be verified by drawing polygons. Counting visibility patterns of one polygon only shows what that polygon achieves.

## Caveats & Scope Boundaries

- The result is for simple polygons (no holes); polygons with holes are outside it.
- The lower bound six rests on Valtr's earlier construction.
- The Lean proof is relative to an interface; the SAT/DRAT certificates rely on the trusted formula encoder and checker.
- The AI role as stated is the authors' description. Not refereed.

## BibTeX

```bibtex
@misc{AigerHarPeled2026VC6,
  author = {Aiger, Dror and Har-Peled, Sariel},
  title  = {The {VC}-Dimension of Visibility in Simple Polygons Is Six},
  year   = {2026},
  eprint = {2611.31760},
  archivePrefix = {arXiv},
  primaryClass = {cs.CG},
  url    = {https://arxiv.org/abs/2611.31760}
}
```
