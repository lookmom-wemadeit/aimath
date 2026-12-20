---
id: "modal_paths"
plate: 104
title: "Two Steps Home"
paper_title: "Finite model property for path-shortening modal reduction principles"
paper_url: "https://arxiv.org/abs/2612.24713v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-16"
date_2: "2026-12-15"
lab: "Per Magnus Jiewertz"
lab_code: "ACADEMIC"
system: "Anthropic Claude and OpenAI models"
ai_role: "Per Magnus Jiewertz credits Claude models, working under his direction, with finding the proof and formalizing its frame theorems. Both Anthropic and OpenAI models helped with exposition."
releases:
  - {"date":"2026-12-15","event":"arXiv:2612.24713v1 submitted at 15:44:41 UTC"}
  - {"date":"2026-12-16","event":"Public arXiv announcement in Logic (math.LO) · UTC date"}
authors:
  - "Per Magnus Jiewertz"
venue: "arXiv preprint (math.LO), v1, 10 pages"
doi: "10.48550/arXiv.2612.24713"
arxiv: "2612.24713"
peer_reviewed: false
formalization: "The paper provides Lean 4 frame results and instructions for fresh checks. The studio has not replayed them or treated the entire discussion as machine-checked."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Logic"
plate_url: "https://aimath.lookmom.art/v2/#modal_paths"
dossier_url: "https://aimath.lookmom.art/v2/papers/modal_paths.md"
mcp_resource: "aimath://paper/modal_paths"
source_url: "https://arxiv.org/pdf/2612.24713v1#page=1"
source_locator: "Abstract and introduction on Segerberg’s question; the formalization and AI statements at the end of the paper."
---

# Finite model property for path-shortening modal reduction principles (Plate 104, "Two Steps Home")

One-line result: Path-shortening modal axioms of the specified form give the finite model property, finite axiomatizability and decidability.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 104 of 121 |
| Plate title | Two Steps Home |
| Author | Per Magnus Jiewertz |
| Field | Logic |
| Edition | arXiv preprint (math.LO), v1, 10 pages |
| Timeline date | 2026-12-16 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 10 pages | https://arxiv.org/pdf/2612.24713v1 |
| Edition and citation | https://arxiv.org/abs/2612.24713v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

A box says that a statement holds at every accessible world. Repeating the box asks about the ends of longer paths. Some axioms force endpoints reached in many steps to have a shorter route as well.

## Formal Mathematical Statements

Add to normal modal logic K any set of axioms □ᵐp → □ⁿp with 0 < m < n. The paper proves the finite model property and finite axiomatizability by a subset of those axioms. In relational terms the frame condition is Rⁿ ⊆ Rᵐ.

## Proof & Construction Architecture

An endpoint of an n-step path must also be reachable in exactly m steps. The argument constructs finite frames that preserve the required path conditions and enough information to retain a failed formula. Finite axiomatizability and the finite model property then give decidability.

## Formalization & Verification Status

Per Magnus Jiewertz credits Claude models, working under his direction, with finding the proof and formalizing its frame theorems. Both Anthropic and OpenAI models helped with exposition.

The paper provides Lean 4 frame results and instructions for fresh checks. The studio has not replayed them or treated the entire discussion as machine-checked.

## In-Browser Witness & Illustration

A box quantifies over all successors. For □²p → □⁴p to hold at every world under every valuation, each endpoint reachable in exactly four steps must also be reachable in exactly two. If a return to world w fails this test, make p false only at w. The two-step box is then true at w and the four-step box false.

On the eight-world ring the original moves +1 and +3 give two-step offsets 2, 4 and 6 modulo 8. Four steps already reach every even offset, including 0 via +1, +1, +3, +3. All added moves are odd, so the four-step relation cannot grow. A new +5 arrow pairs with the existing reverse +3 arrow to repair exactly two returns.

The browser computes both relations by composing sets of destinations, counting each ordered pair once even if many walks reach it. The five frames have 8, 6, 4, 2 and 0 missing pairs. This checks a frame condition on small examples. The paper proves that satisfiability in the specified classes always has a finite witness.

## Caveats & Scope Boundaries

The path lengths are exact. The closing single-axiom statement for all nonnegative m and n combines this work with earlier results. The Lean claims in the paper are explicitly about the frame theorems.

## BibTeX

```bibtex
@misc{modalpaths2026,
  author       = {Per Magnus Jiewertz},
  title        = {{Finite model property for path-shortening modal reduction principles}},
  year         = {2026},
  eprint       = {2612.24713v1},
  archivePrefix = {arXiv},
  primaryClass = {math.LO},
  url          = {https://arxiv.org/abs/2612.24713v1}
}
```
