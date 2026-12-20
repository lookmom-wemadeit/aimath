---
id: "bernstein"
plate: 116
title: "The Split Midpoint"
paper_title: "The Polynomial Bernstein Problem and Lewis's Conjecture"
paper_url: "https://arxiv.org/abs/2612.27914v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-18"
date_2: "2026-12-17"
lab: "Yangyang Li et al."
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.3 Astra"
ai_role: "Li, Ma and Zhu report that GPT-6.3 Astra found a proof while they were exploring a possible counterexample."
releases:
  - {"date":"2026-12-17","event":"arXiv:2612.27914v1 submitted at 05:05:51 UTC"}
  - {"date":"2026-12-18","event":"Public arXiv announcement in Analysis of PDEs (math.AP) · UTC date"}
authors:
  - "Yangyang Li"
  - "Xiao Ma"
  - "Minhui Zhu"
venue: "arXiv preprint (math.AP), v1, 14 pages"
doi: "10.48550/arXiv.2612.27914"
arxiv: "2612.27914"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Analysis of PDEs"
plate_url: "https://aimath.lookmom.art/v2/#bernstein"
dossier_url: "https://aimath.lookmom.art/v2/papers/bernstein.md"
mcp_resource: "aimath://paper/bernstein"
source_url: "https://arxiv.org/pdf/2612.27914v1#page=1"
source_locator: "Abstract and introduction, especially Theorem 1.1 and the statements and AI discussion on pages 1–3."
---

# The Polynomial Bernstein Problem and Lewis's Conjecture (Plate 116, "The Split Midpoint")

One-line result: Every polynomial solution of the minimal surface equation on all of ℝⁿ is affine.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 116 of 121 |
| Plate title | The Split Midpoint |
| Authors | Yangyang Li · Xiao Ma · Minhui Zhu |
| Field | Analysis of PDEs |
| Edition | arXiv preprint (math.AP), v1, 14 pages |
| Timeline date | 2026-12-18 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 14 pages | https://arxiv.org/pdf/2612.27914v1 |
| Edition and citation | https://arxiv.org/abs/2612.27914v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Minimality means a surface has zero mean curvature. The surprise is the force of the word polynomial: for an entire graph, that algebraic restriction rules out every nonlinear solution.

## Formal Mathematical Statements

If a real polynomial f on ℝⁿ satisfies div(∇f / √(1 + |∇f|²)) = 0 everywhere, f is affine. The paper also treats Lewis’s conjecture: a nonconstant real analytic p-harmonic function has no critical point for 1 < p < ∞ with p ≠ 2.

## Proof & Construction Architecture

Both arguments extract a homogeneous polynomial P. The differential equation forces a divisibility relation: |∇P|² divides the inner product of ∇P and ∇|∇P|². Classifying those homogeneous terms constrains the top degree of the graph and the first nonconstant term at a supposed critical point.

## Formalization & Verification Status

Li, Ma and Zhu report that GPT-6.3 Astra found a proof while they were exploring a possible counterexample.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

The sheet shows the square [−1,1]² cut from the entire polynomial graph f(x,y) = ¼ + x/2 + axy. An affine function has a constant gradient. It preserves the midpoint of every segment, even when the plane slopes. Here the gradient is (½ + ay, ax). At a = 0 the seven normals are parallel and the sheet still climbs from left to right.

On the diagonals y = ±x the profiles are ¼ + x/2 ± ax². Both pass through height ¼ at the centre. Join their endpoints with straight chords instead: the midpoint heights become ¼ ± a. At a = 3/4 these are 1 and −1/2. The gap is 3/2. This pair of chords detects the mixed term in this family, not every possible departure from a plane.

The readout tests the minimal surface equation separately. Its numerator M is (1 + fᵧ²)fₓₓ − 2fₓfᵧfₓᵧ + (1 + fₓ²)fᵧᵧ. At the marked point (1,0), M = −a², or −9/16 at the opening setting. One nonzero value rules out a solution. The affine member has all second derivatives zero everywhere. This comparison neither proves the all-dimensional polynomial result nor extends it to nonpolynomial graphs.

## Caveats & Scope Boundaries

The polynomial hypothesis cannot be dropped to obtain a statement about all entire minimal graphs in all dimensions. The second assertion has separate analyticity and exponent hypotheses.

## BibTeX

```bibtex
@misc{bernstein2026,
  author       = {Yangyang Li and Xiao Ma and Minhui Zhu},
  title        = {{The Polynomial Bernstein Problem and Lewis's Conjecture}},
  year         = {2026},
  eprint       = {2612.27914v1},
  archivePrefix = {arXiv},
  primaryClass = {math.AP},
  url          = {https://arxiv.org/abs/2612.27914v1}
}
```
