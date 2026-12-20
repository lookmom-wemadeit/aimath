---
id: "gilbert_howie"
plate: 105
title: "Ninefold Lock"
paper_title: "The Gilbert-Howie groups H(9,4) and H(9,7) are finite"
paper_url: "https://arxiv.org/abs/2612.24883v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-16"
date_2: "2026-12-15"
lab: "Tomas Rokicki"
lab_code: "ACADEMIC"
system: "Anthropic Claude Fable 5.2"
ai_role: "Tomas Rokicki credits Claude Fable 5.2 with key steps, software and a first draft. He directed the search and describes his own editing and checking separately."
releases:
  - {"date":"2026-12-15","event":"arXiv:2612.24883v1 submitted at 17:00:01 UTC"}
  - {"date":"2026-12-16","event":"Public arXiv announcement in Group Theory (math.GR) · UTC date"}
authors:
  - "Tomas Rokicki"
venue: "arXiv preprint (math.GR), v1, 18 pages"
doi: "10.48550/arXiv.2612.24883"
arxiv: "2612.24883"
peer_reviewed: false
formalization: "The author reports accompanying code, data and certificates. This is a description of the supplied evidence, not a fresh verification of the full group computation."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Group Theory"
plate_url: "https://aimath.lookmom.art/v2/#gilbert_howie"
dossier_url: "https://aimath.lookmom.art/v2/papers/gilbert_howie.md"
mcp_resource: "aimath://paper/gilbert_howie"
source_url: "https://arxiv.org/pdf/2612.24883v1#page=1"
source_locator: "Abstract and introduction for the four group identifications and AI statement; the paper links its data and certificates."
---

# The Gilbert-Howie groups H(9,4) and H(9,7) are finite (Plate 105, "Ninefold Lock")

One-line result: The Gilbert–Howie group H(9,7) is cyclic of order 37 and H(9,4) is isomorphic to ℤ/19ℤ × PSL(2,8).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 105 of 121 |
| Plate title | Ninefold Lock |
| Author | Tomas Rokicki |
| Field | Group Theory |
| Edition | arXiv preprint (math.GR), v1, 18 pages |
| Timeline date | 2026-12-16 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 18 pages | https://arxiv.org/pdf/2612.24883v1 |
| Edition and citation | https://arxiv.org/abs/2612.24883v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

A presentation can have only a few symbols and still conceal whether it describes finitely many group elements. The paper treats the two remaining cases in a search through 9,579 presentations of total relator length eleven.

## Formal Mathematical Statements

The shift extensions G₇ and G₄ have orders 333 and 86,184 respectively. The underlying groups are different: H(9,7) is cyclic of order 37, and H(9,4) is isomorphic to ℤ/19ℤ × PSL(2,8).

## Proof & Construction Architecture

Adjoining the shift of order nine gives compact two-generator presentations. Relations and finite certificates control the size of the extensions. Removing the shift accounts for the factor of nine between extension orders and the groups whose structure was sought.

## Formalization & Verification Status

Tomas Rokicki credits Claude Fable 5.2 with key steps, software and a first draft. He directed the search and describes his own editing and checking separately.

The author reports accompanying code, data and certificates. This is a description of the supplied evidence, not a fresh verification of the full group computation.

## In-Browser Witness & Illustration

The cage models only **G₇**. On the 37 residues, use `a(z) = 26z + 1` and `b(z) = 34z`, reducing after each operation. Their inverses are `10(z − 1)` and `12z`. The second word acts in the order b⁻¹, a⁻¹, b, b, b, a, b, a. Starting at 1 gives **1 → 12 → 36 → 3 → 28 → 27 → 0 → 0 → 1**. The moving bead connects discrete states; the readout uses the last completed letter.

The browser evaluates both defining words on all 37 inputs. It also starts from the identity and repeatedly composes each new affine map on the left by a and b, recording each multiplier and offset pair once. The **333** resulting maps count the image. That number is a lower bound on the order of the presented group; equality needs the paper’s separate upper bound.

## Caveats & Scope Boundaries

The extension G₄ is not H(9,4), and the two orders must not be interchanged. The examples do not give a decision procedure for arbitrary finite presentations.

## BibTeX

```bibtex
@misc{gilberthowie2026,
  author       = {Tomas Rokicki},
  title        = {{The Gilbert-Howie groups H(9,4) and H(9,7) are finite}},
  year         = {2026},
  eprint       = {2612.24883v1},
  archivePrefix = {arXiv},
  primaryClass = {math.GR},
  url          = {https://arxiv.org/abs/2612.24883v1}
}
```
