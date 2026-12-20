---
id: "memory_axes"
plate: 51
title: "A Hinge at Zero"
paper_title: "Robust Passive Quantum Memory in Three Dimensions, Part I: Thermal and Zero-Temperature Perturbative Stability"
paper_url: "https://arxiv.org/abs/2611.21749v1"
paper_title_2: null
paper_url_2: null
date: "2026-11-18"
date_2: "2026-11-16"
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "Google Gemini 4 Argon and Carbon"
ai_role: "Patrick Hayden describes setting the construction and proof strategy. He credits Gemini 4 Argon with much of the detailed mathematical reasoning and proof construction, and Argon and Carbon with help preparing the manuscript."
releases:
  - {"date":"2026-11-16","event":"arXiv:2611.21749v1 submitted at 19:00:16 UTC"}
  - {"date":"2026-11-18","event":"Public arXiv announcement in Quantum Physics (quant-ph) · UTC date"}
authors:
  - "Patrick Hayden"
venue: "arXiv preprint (quant-ph), v1, 84 pages"
doi: "10.48550/arXiv.2611.21749"
arxiv: "2611.21749"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Quantum Physics"
plate_url: "https://aimath.lookmom.art/v2/#memory_axes"
dossier_url: "https://aimath.lookmom.art/v2/papers/memory_axes.md"
mcp_resource: "aimath://paper/memory_axes"
source_url: "https://arxiv.org/pdf/2611.21749v1#page=1"
source_locator: "Part I abstract, the results on thermal and perturbative stability, and the author’s statement on model contributions."
---

# Robust Passive Quantum Memory in Three Dimensions, Part I: Thermal and Zero-Temperature Perturbative Stability (Plate 51, "A Hinge at Zero")

One-line result: Part I establishes stability of a three-dimensional memory family on the unperturbed thermal axis and the zero-temperature perturbative axis.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 51 of 121 |
| Plate title | A Hinge at Zero |
| Author | Patrick Hayden |
| Field | Quantum Physics |
| Edition | arXiv preprint (quant-ph), v1, 84 pages |
| Timeline date | 2026-11-18 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 84 pages | https://arxiv.org/pdf/2611.21749v1 |
| Edition and citation | https://arxiv.org/abs/2611.21749v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

A memory can lose information to heat or to a small fixed change in the system. The first paper asks what survives when one disturbance is present and the other is switched off.

## Formal Mathematical Statements

For a modified three-dimensional BDL family, Part I reports a stretched-exponential thermal lifetime below a critical temperature without perturbations, under the stated bath assumptions. At zero temperature, sufficiently weak rapidly decaying perturbations preserve a uniform bulk gap and superpolynomially small ground-space splitting.

## Proof & Construction Architecture

The two proofs control different quantities. The thermal argument bounds the lifetime under the specified local dynamics. The zero-temperature analysis bounds spectral changes and the resulting closed-system stability as the system grows.

## Formalization & Verification Status

Patrick Hayden describes setting the construction and proof strategy. He credits Gemini 4 Argon with much of the detailed mathematical reasoning and proof construction, and Argon and Carbon with help preparing the manuscript.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

[Part I](https://arxiv.org/abs/2611.21749v1) treats two axes, not the region between them. The ruler travels down one axis to their common origin before entering the other. Its lower half selects nonnegative temperature, not negative temperature.

The toy has Hamiltonian −(Z + hX)/2, with X and Z the Pauli matrices and the unperturbed gap set to one. With h = 0 the Gibbs spin points north with length m = tanh(1/(2T)), taking m = 1 at zero. The excited population (1−m)/2 widens the shell. At T = 1/2 the length is about 0.762.

With T = 0 the gap is Δ = √(1+h²) and the ground-state spin is (h,0,1)/Δ. At h = 3/4 it is (3/5,0,4/5), with gap 5/4. These are single-spin quantities. They do not model the many-body memory, its lifetime or a stability threshold.

## Caveats & Scope Boundaries

These are the two axes of the temperature–perturbation diagram. The interior where both effects act together belongs to the companion work, not the Part I theorem displayed here. This is a theoretical family, not a measured device lifetime.

## BibTeX

```bibtex
@misc{memoryaxes2026,
  author       = {Patrick Hayden},
  title        = {{Robust Passive Quantum Memory in Three Dimensions, Part I: Thermal and Zero-Temperature Perturbative Stability}},
  year         = {2026},
  eprint       = {2611.21749v1},
  archivePrefix = {arXiv},
  primaryClass = {quant-ph},
  url          = {https://arxiv.org/abs/2611.21749v1}
}
```
