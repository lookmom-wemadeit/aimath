---
id: "heat_law"
plate: 91
title: "Four Silent Gates"
paper_title: "Weak Well-Posedness for Stochastic Heat Equations with Degenerate Concave Diffusion Coefficients"
paper_url: "https://arxiv.org/abs/2612.20333v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-15"
date_2: "2026-12-13"
lab: "Leonid Mytnik et al."
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT"
ai_role: "Mytnik and Perkins credit ChatGPT with the main idea for uniqueness in law, a comparison with the backward equation of a lattice approximation. They describe extensive discussions in developing and checking the arguments."
releases:
  - {"date":"2026-12-13","event":"arXiv:2612.20333v1 submitted at 00:53:55 UTC"}
  - {"date":"2026-12-15","event":"Public arXiv announcement in Probability (math.PR) · UTC date"}
authors:
  - "Leonid Mytnik"
  - "Ed Perkins"
venue: "arXiv preprint (math.PR), v1, 70 pages"
doi: "10.48550/arXiv.2612.20333"
arxiv: "2612.20333"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Probability"
plate_url: "https://aimath.lookmom.art/v2/#heat_law"
dossier_url: "https://aimath.lookmom.art/v2/papers/heat_law.md"
mcp_resource: "aimath://paper/heat_law"
source_url: "https://arxiv.org/pdf/2612.20333v1#page=1"
source_locator: "Page 1, abstract and AI footnote; equation (1.1) and the hypotheses and main results in §1."
---

# Weak Well-Posedness for Stochastic Heat Equations with Degenerate Concave Diffusion Coefficients (Plate 91, "Four Silent Gates")

One-line result: The paper proves weak existence and uniqueness in law for a one-dimensional stochastic heat equation with a degenerate concave diffusion coefficient.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 91 of 121 |
| Plate title | Four Silent Gates |
| Authors | Leonid Mytnik · Ed Perkins |
| Field | Probability |
| Edition | arXiv preprint (math.PR), v1, 70 pages |
| Timeline date | 2026-12-15 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 70 pages | https://arxiv.org/pdf/2612.20333v1 |
| Edition and citation | https://arxiv.org/abs/2612.20333v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Heat smooths out a temperature profile while random forcing roughens it. The model lives on a circle. How can one specify its distribution uniquely when the noise may switch on abruptly as the field becomes positive?

## Formal Mathematical Statements

The paper treats nonnegative weak solutions of ∂ₜU = ½∂ₓₓU + σ(U)Ẇ on ℝ/ℤ. The diffusion coefficient A = σ² is finite, nondecreasing and concave, vanishes at zero and is positive elsewhere. The results include σ(r) = r^γ for 0 < γ ≤ 1/2 and a step in A at zero.

## Proof & Construction Architecture

Instead of coupling two candidate solutions path by path, the proof compares an arbitrary weak solution against a smoothed finite system through its backward equation. Controlling the approximation makes expectations, and hence the law, identifiable.

## Formalization & Verification Status

Mytnik and Perkins credit ChatGPT with the main idea for uniqueness in law, a comparison with the backward equation of a lattice approximation. They describe extensive discussions in developing and checking the arguments.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

The eight sites repeat (0, 1/4, 0, 1/16) twice with periodic neighbours. Mix each site with its neighbours in the ratio 1:2:1 and divide by four. Add a fair signed increment of size σ(r)/32 evaluated at the original value r. At the four initially empty sites σ(0) = 0, but the new value is 5/64 because of the heat term. At positive sites σ(r) = r^γ. Setting γ = 0 gives the step coefficient, with no convention needed for zero to the power zero.

Four independent signs give sixteen equally likely profiles. Their mean total is 5/8. The plate sums the squared deviations of 32 times the total, then divides by sixteen. By independence this variance is also the sum of the eight values of A = σ². It is 4 at γ = 0, 3/2 at γ = 1/4 and 5/8 at γ = 1/2. Even the smallest possible output is nonnegative: the smallest positive-site mean is 1/32 and no increment is larger.

The ribbons show a whole finite law at once. They are neither time histories nor independent solutions driven by the same noise. A single discrete step with bounded signs cannot establish existence or uniqueness in law for the continuum equation.

## Caveats & Scope Boundaries

Uniqueness in distribution is not pathwise uniqueness under the same noise. The concavity assumption is on σ². A drawing of a noise profile does not simulate the continuum equation.

## BibTeX

```bibtex
@misc{heatlaw2026,
  author       = {Leonid Mytnik and Ed Perkins},
  title        = {{Weak Well-Posedness for Stochastic Heat Equations with Degenerate Concave Diffusion Coefficients}},
  year         = {2026},
  eprint       = {2612.20333v1},
  archivePrefix = {arXiv},
  primaryClass = {math.PR},
  url          = {https://arxiv.org/abs/2612.20333v1}
}
```
