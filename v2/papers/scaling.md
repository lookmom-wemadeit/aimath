---
id: "scaling"
plate: 82
title: "A Fan with Memory"
paper_title: "When does BDRS converge? Counterexamples and convergence theorems for matrix scaling and optimal transport"
paper_url: "https://arxiv.org/abs/2612.15340v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-10"
date_2: "2026-12-09"
lab: "Harrison Lemley"
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.1 Sol and Anthropic Claude Fable 5.2"
ai_role: "Harrison Lemley describes a team of four GPT-6.1 Sol agents working under his direction, supplemented by Claude Fable 5.2. He documents their search and his verification process separately."
releases:
  - {"date":"2026-12-09","event":"arXiv:2612.15340v1 submitted at 17:26:58 UTC"}
  - {"date":"2026-12-10","event":"Public arXiv announcement in Optimization and Control (math.OC) · UTC date"}
authors:
  - "Harrison Lemley"
venue: "arXiv preprint (math.OC), v1, 36 pages"
doi: "10.48550/arXiv.2612.15340"
arxiv: "2612.15340"
peer_reviewed: false
formalization: "Lemley distinguishes levels of verification and supplies Lean proofs, certificates and code for specified results. This entry does not treat all numerical experiments as formal proofs."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Optimization and Control"
plate_url: "https://aimath.lookmom.art/v2/#scaling"
dossier_url: "https://aimath.lookmom.art/v2/papers/scaling.md"
mcp_resource: "aimath://paper/scaling"
source_url: "https://arxiv.org/pdf/2612.15340v1#page=1"
source_locator: "Abstract, Theorems A and B, and §3 on discovery, checks and the roles of the models."
---

# When does BDRS converge? Counterexamples and convergence theorems for matrix scaling and optimal transport (Plate 82, "A Fan with Memory")

One-line result: The preprint gives attracting cycles for matrix scaling by Bregman Douglas–Rachford splitting already on positive 4 by 3 and 3 by 4 matrices.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 82 of 121 |
| Plate title | A Fan with Memory |
| Author | Harrison Lemley |
| Field | Optimization and Control |
| Edition | arXiv preprint (math.OC), v1, 36 pages |
| Timeline date | 2026-12-10 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 36 pages | https://arxiv.org/pdf/2612.15340v1 |
| Edition and citation | https://arxiv.org/abs/2612.15340v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

Matrix scaling asks for prescribed row and column sums. Iterating an update can appear stable because nearby starting points approach the same repeating pattern. That is not the same as approaching one solution.

## Formal Mathematical Statements

The preprint gives attracting cycles for Bregman Douglas–Rachford splitting on positive 4 by 3 and 3 by 4 inputs. It lifts failure to every shape with both dimensions at least three and at least one greater than three. The positive results include the case of just two rows or two columns.

## Proof & Construction Architecture

The paper distinguishes a saddle cycle from an attracting cycle by how perturbations evolve. A lifting lemma moves verified small examples into larger shapes. The counterexamples concern the specified iteration, not the feasibility of the underlying scaling problem.

## Formalization & Verification Status

Harrison Lemley describes a team of four GPT-6.1 Sol agents working under his direction, supplemented by Claude Fable 5.2. He documents their search and his verification process separately.

Lemley distinguishes levels of verification and supplies Lean proofs, certificates and code for specified results. This entry does not treat all numerical experiments as formal proofs.

## In-Browser Witness & Illustration

The fan uses the **rounded** data in (4.1)–(4.2). The four matrix rows are `(1.10e−34,1.59e−27,1)`, `(2.25e−42,8.23e−10,1)`, `(1.01e−42,1,1.11e−8)` and `(1,3.08e−6,1.38e−6)`. Normalize `(0.0232,0.193,0.784,0.0000306)` and `(0.000241,0.815,0.185)` separately to obtain r and c. Start with v = `(2.46,0.0189,1)`.

For each of 45 updates compute `u = r/(Xv)`, then `v = c/(Xᵀu)`, then scale the **current** matrix on the left by u and on the right by v. The row L1 error adds the four absolute deviations from r. The lip gap instead adds twelve absolute entry differences between X at k and k + 22. Only the drawing interpolates between integer windows.

Theorem 4.1 establishes an attracting period-22 cycle for the source’s certified data. The displayed decimals are approximations. The browser neither forces a return nor infers convergence or periodicity from a small gap.

## Caveats & Scope Boundaries

The shape 3 by 3 is not included in the displayed nonconvergence family. The result does not apply indiscriminately to other scaling algorithms.

## BibTeX

```bibtex
@misc{scaling2026,
  author       = {Harrison Lemley},
  title        = {{When does BDRS converge? Counterexamples and convergence theorems for matrix scaling and optimal transport}},
  year         = {2026},
  eprint       = {2612.15340v1},
  archivePrefix = {arXiv},
  primaryClass = {math.OC},
  url          = {https://arxiv.org/abs/2612.15340v1}
}
```
