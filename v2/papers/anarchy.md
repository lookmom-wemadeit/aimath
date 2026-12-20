---
id: "anarchy"
plate: 113
title: "A Fare for Two"
paper_title: "The Price of Anarchy of the Sum Network Creation Game Is Not Constant"
paper_url: "https://arxiv.org/abs/2612.27395v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-18"
date_2: "2026-12-16"
lab: "Morteza Alimi et al."
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT and Anthropic Claude"
ai_role: "The authors credit ChatGPT, mainly Astra 6.3 and 6, with work on the construction, the proof against multi-link deviations and the Lean formalization. They used Claude for review, small examples and related work."
releases:
  - {"date":"2026-12-16","event":"arXiv:2612.27395v1 submitted at 19:00:53 UTC"}
  - {"date":"2026-12-18","event":"Public arXiv announcement in Computer Science and Game Theory (cs.GT) · UTC date"}
authors:
  - "Morteza Alimi"
  - "Davide Bilò"
  - "Hans Gawendowicz"
  - "Pascal Lenzner"
venue: "arXiv preprint (cs.GT), v1, 21 pages"
doi: "10.48550/arXiv.2612.27395"
arxiv: "2612.27395"
peer_reviewed: false
formalization: "The paper reports a Lean 4 formalization and identifies the contributions of the models and authors. The studio has not independently rebuilt it."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Computer Science and Game Theory"
plate_url: "https://aimath.lookmom.art/v2/#anarchy"
dossier_url: "https://aimath.lookmom.art/v2/papers/anarchy.md"
mcp_resource: "aimath://paper/anarchy"
source_url: "https://arxiv.org/pdf/2612.27395v1#page=1"
source_locator: "Abstract and main results; AI disclosure and discussion of the Lean formalization on pages 4 and 20."
---

# The Price of Anarchy of the Sum Network Creation Game Is Not Constant (Plate 113, "A Fare for Two")

One-line result: Strict Nash equilibria can have unbounded price of anarchy in the classical sum network creation game.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 113 of 121 |
| Plate title | A Fare for Two |
| Authors | Morteza Alimi · Davide Bilò · Hans Gawendowicz · Pascal Lenzner |
| Field | Computer Science and Game Theory |
| Edition | arXiv preprint (cs.GT), v1, 21 pages |
| Timeline date | 2026-12-18 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 21 pages | https://arxiv.org/pdf/2612.27395v1 |
| Edition and citation | https://arxiv.org/abs/2612.27395v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Each player pays for links and for the length of their routes to other vertices. An inefficient graph is easy to draw. The difficult part is preventing every player from improving it for themselves.

## Formal Mathematical Statements

For infinitely many network sizes n the authors construct strict Nash equilibria of the sum network creation game whose cost divided by the optimum is Ω(√(log n / log log n)). The link prices are sublinear, of order n raised to 1 − o(1).

## Proof & Construction Architecture

The construction assigns responsibility for buying the edges. To prove strict stability one must rule out a single player replacing their entire purchase, not just adding, removing or exchanging one link. A comparison with a cheap connected network then gives the cost gap.

## Formalization & Verification Status

The authors credit ChatGPT, mainly Astra 6.3 and 6, with work on the construction, the proof against multi-link deviations and the Lean formalization. They used Claude for review, small examples and related work.

The paper reports a Lean 4 formalization and identifies the contributions of the models and authors. The studio has not independently rebuilt it.

## In-Browser Witness & Illustration

In the nine-player star the hub buys every spoke. The eight hub–leaf pairs contribute 16 ordered hops. The 28 leaf pairs contribute another 112. Adding the price of the spokes gives 8α + 128. A leaf buying k shortcuts changes its own bill by k(α − 1). Buying a duplicate only adds cost, and dropping a spoke disconnects its leaf. This accounts for whole changes of strategy, not just single purchases.

For m distinct links, the ordered distance sum is at least 144 − 2m: each linked pair costs two hops and each other pair at least four. With positive prices duplicate purchases cannot help. The social bill is therefore at least 144 + (α − 2)m. The clique attains the minimum for α below 2 with 36 links, and the star for α above 2 with eight. Both attain it at 2.

At α = 1.5 the strict star costs 140 and the clique 126. The displayed ratio of 10/9 compares one profile with the social optimum. Below 1 the profile is not even an equilibrium. The paper's growing family of inefficient strict equilibria is a separate construction.

## Caveats & Scope Boundaries

The bound concerns a worst-case family as n grows. It is not a lower bound on the inefficiency of every stable graph at every link price.

## BibTeX

```bibtex
@misc{anarchy2026,
  author       = {Morteza Alimi and Davide Bilò and Hans Gawendowicz and Pascal Lenzner},
  title        = {{The Price of Anarchy of the Sum Network Creation Game Is Not Constant}},
  year         = {2026},
  eprint       = {2612.27395v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.GT},
  url          = {https://arxiv.org/abs/2612.27395v1}
}
```
