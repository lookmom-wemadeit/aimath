---
id: "bayes_modes"
plate: 102
title: "The Doubting Fern"
paper_title: "A finitely additive probability separating two modes of Bayesian convergence to the truth"
paper_url: "https://arxiv.org/abs/2612.23889v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-16"
date_2: "2026-12-15"
lab: "Yuanshan Li"
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT Astra"
ai_role: "Yuanshan Li attributes the constructions to ChatGPT Astra and identifies the exposition as his own."
releases:
  - {"date":"2026-12-15","event":"arXiv:2612.23889v1 submitted at 07:08:09 UTC"}
  - {"date":"2026-12-16","event":"Public arXiv announcement in Logic (math.LO) · UTC date"}
authors:
  - "Yuanshan Li"
venue: "arXiv preprint (math.LO), v1, 12 pages"
doi: "10.48550/arXiv.2612.23889"
arxiv: "2612.23889"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Logic"
plate_url: "https://aimath.lookmom.art/v2/#bayes_modes"
dossier_url: "https://aimath.lookmom.art/v2/papers/bayes_modes.md"
mcp_resource: "aimath://paper/bayes_modes"
source_url: "https://arxiv.org/pdf/2612.23889v1#page=1"
source_locator: "Definitions in §1, Theorem 1.8 and the main construction in §2; the attribution is given in the abstract."
---

# A finitely additive probability separating two modes of Bayesian convergence to the truth (Plate 102, "The Doubting Fern")

One-line result: A finitely additive probability on Cantor space can converge to the truth uniformly in the tail without converging almost surely.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 102 of 121 |
| Plate title | The Doubting Fern |
| Author | Yuanshan Li |
| Field | Logic |
| Edition | arXiv preprint (math.LO), v1, 12 pages |
| Timeline date | 2026-12-16 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 12 pages | https://arxiv.org/pdf/2612.23889v1 |
| Edition and citation | https://arxiv.org/abs/2612.23889v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

Imagine learning a binary sequence one bit at a time. After each prefix, update the probability of a fixed event. How strong is a guarantee that wrong answers eventually occupy arbitrarily little probability?

## Formal Mathematical Statements

Theorem 1.8 gives a full-support finitely additive probability on the Borel sets of Cantor space that converges to the truth uniformly in the tail but not almost surely. This distinguishes two notions that agree for countably additive probabilities.

## Proof & Construction Architecture

The construction uses probabilities of cylinders, the sets determined by finite prefixes. It controls the event of a large error at some late time, yet passage to a countable limiting event need not behave as it does under countable additivity.

## Formalization & Verification Status

Yuanshan Li attributes the constructions to ChatGPT Astra and identifies the exposition as his own.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Stop after six source symbols. Give each coded word its independent coin weight, with chance 2⁻ⁱ of a 1 at source position i and code `0 → 0`, `1 → 10`. These words form the clean event F. At every earlier code boundary σ, add a terminal word σ11 with the weight of the clean prefix σ10 multiplied by 2⁻ᴸ, where L counts overlapping occurrences of `00` in σ. Normalize all weights together; that common factor cancels when conditioning.

Along the alternating path, let rₘ be the later escape weight divided by clean weight after m completed pairs. Set r₆ = 0. For m from 5 down to 1, put p = 2⁻⁽ᵐ⁺¹⁾ and compute `rₘ = p + (p + (1 − p)/2) rₘ₊₁`: another 10 preserves the penalty, while a lone 0 adds one `00`. Just before the zero of pair m there is also an immediate escape of relative weight one. The clean shares are therefore `1/(2 + rₘ)` and `1/(1 + rₘ)` on consecutive leaves.

The paper constructs a finitely additive probability on infinite strings with uniform tail convergence to the truth for every Borel event but without almost sure convergence to the truth. The fern retains a finite part of the prefix weighting for one event on one path. Its last clean share is forced to one by the cutoff, not by a limiting argument.

## Caveats & Scope Boundaries

The example changes an axiom of the probability measure. It is not a counterexample to standard almost-sure convergence results under countable additivity. A finite prefix cannot witness the limiting separation on its own.

## BibTeX

```bibtex
@misc{bayesmodes2026,
  author       = {Yuanshan Li},
  title        = {{A finitely additive probability separating two modes of Bayesian convergence to the truth}},
  year         = {2026},
  eprint       = {2612.23889v1},
  archivePrefix = {arXiv},
  primaryClass = {math.LO},
  url          = {https://arxiv.org/abs/2612.23889v1}
}
```
