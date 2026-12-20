---
id: "cayley_min"
plate: 77
title: "The Two Cuts"
paper_title: "Minimal Cayley graphs with vanishing independence ratio and large girth"
paper_url: "https://arxiv.org/abs/2612.08869v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-08"
date_2: "2026-12-05"
lab: "Igor Balla et al."
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT-6 Astra"
ai_role: "Balla and coauthors credit ChatGPT-6 Astra with the original construction over a binary vector space. They replaced it with a more accessible construction having stronger spectral estimates."
releases:
  - {"date":"2026-12-05","event":"arXiv:2612.08869v1 submitted at 13:19:15 UTC"}
  - {"date":"2026-12-08","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "Igor Balla"
  - "Jędrzej Hodor"
  - "Bartłomiej Kielak"
  - "Krzysztof Kosiorowski"
  - "Daniel Král'"
venue: "arXiv preprint (math.CO), v1, 18 pages"
doi: "10.48550/arXiv.2612.08869"
arxiv: "2612.08869"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#cayley_min"
dossier_url: "https://aimath.lookmom.art/v2/papers/cayley_min.md"
mcp_resource: "aimath://paper/cayley_min"
source_url: "https://arxiv.org/pdf/2612.08869v1#page=1"
source_locator: "Abstract and Theorem 1, the spectral construction and the large-girth combination in the body of the paper."
---

# Minimal Cayley graphs with vanishing independence ratio and large girth (Plate 77, "The Two Cuts")

One-line result: The paper constructs minimal Cayley graphs of growing girth with independence ratio tending to zero.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 77 of 121 |
| Plate title | The Two Cuts |
| Authors | Igor Balla · Jędrzej Hodor · Bartłomiej Kielak · Krzysztof Kosiorowski · Daniel Král' |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 18 pages |
| Timeline date | 2026-12-08 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 18 pages | https://arxiv.org/pdf/2612.08869v1 |
| Edition and citation | https://arxiv.org/abs/2612.08869v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

In a Cayley graph each generator gives a family of moves. Minimality says every such family matters to connectivity. It does not say the graph behaves like a tree when one tries to select vertices with no neighbouring pair.

## Formal Mathematical Statements

Theorem 1 gives infinitely many finite groups with minimal generating sets whose Cayley graphs have independence ratio tending to zero and girth tending to infinity. This answers the question attributed to Babai.

## Proof & Construction Architecture

The paper constructs a semidirect product using determinant-one linear maps acting on a two-dimensional vector space over a finite field. A bound on the bottom eigenvalue limits independent sets. Combining this construction with a high-girth Ramanujan graph controls short cycles.

## Formalization & Verification Status

Balla and coauthors credit ChatGPT-6 Astra with the original construction over a binary vector space. They replaced it with a more accessible construction having stronger spectral estimates.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

At station i on rail j the vertex is 3i + 5j modulo 15. Adding 3 advances one station and adding 5 changes rails. With both moves available the fifteen vertices form one component. Remove either undirected generator and a coordinate becomes fixed, leaving five triangles or three pentagons.

The browser searches vertex subsets by comparing two choices: skip the lowest remaining vertex, or take it and discard its neighbours. The diamonds show a maximizing choice. In the intact graph the five disjoint triangles give a matching upper bound of five. On the three separate pentagons one can take two vertices per rail.

Minimality here concerns the generating set, not deletion of a single edge. The intact graph has girth three and independence ratio 5/15. This one example does not demonstrate either asymptotic property studied in the paper.

## Caveats & Scope Boundaries

Removing a generator is not the same as deleting one edge. The two limiting properties belong to a sequence of graphs, not to a single small example.

## BibTeX

```bibtex
@misc{cayleymin2026,
  author       = {Igor Balla and Jędrzej Hodor and Bartłomiej Kielak and Krzysztof Kosiorowski and Daniel Král'},
  title        = {{Minimal Cayley graphs with vanishing independence ratio and large girth}},
  year         = {2026},
  eprint       = {2612.08869v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2612.08869v1}
}
```
