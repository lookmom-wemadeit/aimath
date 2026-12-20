---
id: "skolem"
plate: 92
title: "Three Zero Spines"
paper_title: "Decidability of the Skolem Problem for Integer Linear Recurrence Sequences"
paper_url: "https://arxiv.org/abs/2612.20482v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-15"
date_2: "2026-12-13"
lab: "Wenjie Jian et al."
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.3 Astra"
ai_role: "Jian and He credit GPT-6.3 Astra with producing the core argument. The authors explicitly invite independent mathematical review and flag condensed parts of the research draft."
releases:
  - {"date":"2026-12-13","event":"arXiv:2612.20482v1 submitted at 06:46:47 UTC"}
  - {"date":"2026-12-15","event":"Public arXiv announcement in Logic in Computer Science (cs.LO) · UTC date"}
authors:
  - "Wenjie Jian"
  - "Kun He"
venue: "arXiv preprint (cs.LO), v1, 62 pages"
doi: "10.48550/arXiv.2612.20482"
arxiv: "2612.20482"
peer_reviewed: false
formalization: "The paper states that only the crossing lemma is imported from Lean. The full argument remains subject to independent review. No claim of complete formal verification is made."
status: "Research draft. Only an auxiliary lemma is reported as imported from Lean. Full independent review is outstanding."
domain: "Logic in Computer Science"
plate_url: "https://aimath.lookmom.art/v2/#skolem"
dossier_url: "https://aimath.lookmom.art/v2/papers/skolem.md"
mcp_resource: "aimath://paper/skolem"
source_url: "https://arxiv.org/pdf/2612.20482v1#page=1"
source_locator: "Page 1, abstract and draft-status disclosure; §§1–2 on the question and the proposed certificates."
---

# Decidability of the Skolem Problem for Integer Linear Recurrence Sequences (Plate 92, "Three Zero Spines")

One-line result: A research draft proposes an algorithm for the complete zero set of integer linear recurrences in arbitrary order. Independent mathematical review is pending.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 92 of 121 |
| Plate title | Three Zero Spines |
| Authors | Wenjie Jian · Kun He |
| Field | Logic in Computer Science |
| Edition | arXiv preprint (cs.LO), v1, 62 pages |
| Timeline date | 2026-12-15 · UTC arXiv announcement |
| Status | Research draft. Only an auxiliary lemma is reported as imported from Lean. Full independent review is outstanding. |
| Full text · PDF, 62 pages | https://arxiv.org/pdf/2612.20482v1 |
| Edition and citation | https://arxiv.org/abs/2612.20482v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

A recurrence can agree with a run of nonzero values for an extraordinarily long time. Finding one zero by following the terms is finite work. Certifying that no new zero will ever appear is the harder direction.

## Formal Mathematical Statements

The authors propose a uniform method to determine the full zero set of an integer linear recurrence of arbitrary order, including repeated characteristic roots. This is a claim in a research draft, not an independently established resolution in this collection.

## Proof & Construction Architecture

The proposed argument separates residue classes and seeks certificates bounding exceptional zero indices. Its termination argument analyzes what failure to find such a bound would imply in a saturated model. The draft explicitly flags compressed geometric and arithmetic steps.

## Formalization & Verification Status

Jian and He credit GPT-6.3 Astra with producing the core argument. The authors explicitly invite independent mathematical review and flag condensed parts of the research draft.

The paper states that only the crossing lemma is imported from Lean. The full argument remains subject to independent review. No claim of complete formal verification is made.

## In-Browser Witness & Illustration

This illustration uses only an integer recurrence. Seed indices 0 through 5 with `0, −4, 9, 0, −3, 8`. Each subsequent term is twice the one three places back minus the one six places back. The browser generates terms only through **36**. It rounds the ruler down and counts zeros from index 0 through that cutoff, inclusive.

Reading every third term gives three rows. Through **29**, the row at 3j has ten zeros. The other rows hit zero at 3·4 + 1 = 13 and 3·9 + 2 = 29. That makes twelve ringed positions among thirty terms. This count gives no bound on later zeros.

The research draft presents a **proposed proof** subject to independent mathematical review. The drawing illustrates splitting indices by residue class. It neither implements a general decision procedure nor validates the proposed proof.

## Caveats & Scope Boundaries

No finite scan certifies the absence of all later zeros. The study uses a particular recurrence only. A checked auxiliary lemma is not a formalization of the main argument.

## BibTeX

```bibtex
@misc{skolem2026,
  author       = {Wenjie Jian and Kun He},
  title        = {{Decidability of the Skolem Problem for Integer Linear Recurrence Sequences}},
  year         = {2026},
  eprint       = {2612.20482v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.LO},
  url          = {https://arxiv.org/abs/2612.20482v1}
}
```
