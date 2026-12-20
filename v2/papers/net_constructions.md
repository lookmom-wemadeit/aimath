---
id: "net_constructions"
plate: 2
title: "A Leaf in Transit"
paper_title: "Constructions in combinatorics via neural networks"
paper_url: "https://arxiv.org/abs/2104.14516v1"
paper_title_2: null
paper_url_2: null
date: "2021-04-30"
date_2: "2021-04-29"
lab: "Adam Zsolt Wagner"
lab_code: "ACADEMIC"
system: "Deep cross-entropy reinforcement learning"
ai_role: "Adam Zsolt Wagner used a neural policy to search for finite constructions, then inspected the examples as mathematical counterexamples. The policy is a search tool, not a general theorem prover."
releases:
  - {"date":"2021-04-29","event":"arXiv:2104.14516v1 submitted at 17:32:56 UTC"}
  - {"date":"2021-04-30","event":"Public arXiv announcement in Combinatorics (math.CO) · UTC date"}
authors:
  - "Adam Zsolt Wagner"
venue: "arXiv preprint (math.CO), v1, 23 pages"
doi: "10.48550/arXiv.2104.14516"
arxiv: "2104.14516"
peer_reviewed: false
formalization: "The source is the April 2021 manuscript. Its evidence consists of explicit constructions and accompanying mathematical arguments; no independent retraining is claimed."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#net_constructions"
dossier_url: "https://aimath.lookmom.art/v2/papers/net_constructions.md"
mcp_resource: "aimath://paper/net_constructions"
source_url: "https://arxiv.org/pdf/2104.14516v1#page=1"
source_locator: "Abstract, the description of the deep cross-entropy method, and the sections on pattern avoidance and graph spectra."
---

# Constructions in combinatorics via neural networks (Plate 2, "A Leaf in Transit")

One-line result: Neural search produced explicit counterexamples to several conjectures in graph theory and extremal combinatorics.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 2 of 121 |
| Plate title | A Leaf in Transit |
| Author | Adam Zsolt Wagner |
| Field | Combinatorics |
| Edition | arXiv preprint (math.CO), v1, 23 pages |
| Timeline date | 2021-04-30 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 23 pages | https://arxiv.org/pdf/2104.14516v1 |
| Edition and citation | https://arxiv.org/abs/2104.14516v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

Instead of predicting the answer to a theorem, the model makes a sequence of small decisions. Each decision changes the object being built. The score rewards graphs or matrices that put pressure on a proposed inequality.

## Formal Mathematical Statements

The paper exhibits counterexamples in extremal combinatorics, including a question of Brualdi and Cao about maximizing permanents of pattern-avoiding matrices and problems concerning graph eigenvalues. Each counterexample must meet the original constraints and violate the proposed conclusion.

## Proof & Construction Architecture

The deep cross-entropy method samples many decision sequences, retains high-scoring ones and updates the policy toward those choices. An explicit graph can then be examined without rerunning the learning process. Repeated successes suggest constructions that can be described and checked separately.

## Formalization & Verification Status

Adam Zsolt Wagner used a neural policy to search for finite constructions, then inspected the examples as mathematical counterexamples. The policy is a search tool, not a general theorem prover.

The source is the April 2021 manuscript. Its evidence consists of explicit constructions and accompanying mathematical arguments; no independent retraining is claimed.

## In-Browser Witness & Illustration

A single joint links two hubs. Every edge touches one of them, so no matching can use more than two edges. The pink pair attains two even when the right hub is left with only the joint. In the balanced tree put weight 1 on the leaves, 2 on the joint and √10 on each hub. Every neighbour sum is √10 times the weight at its vertex.

After k whole transfers, the two rows recording the neighbours of the hubs have squared lengths 9+k and 9−k and dot product 1. The larger eigenvalue of their Gram matrix is 9 + √(1+k²), the square of the largest adjacency eigenvalue. The score starts at 2 + √10, below 1 + √18. It stays below after one transfer and rises above after two.

The balanced score matches the [nineteen-vertex example](https://arxiv.org/abs/2104.14516v1). The eight transfers are a separate comparison, not the discovery sequence or a minimality argument. A moving pin switches neighbours only at a whole mark.

## Caveats & Scope Boundaries

A failed search cannot certify that a conjecture is true. The plate uses a small construction problem to show the feedback mechanism, not to reproduce the paper’s training runs.

## BibTeX

```bibtex
@misc{netconstructions2021,
  author       = {Adam Zsolt Wagner},
  title        = {{Constructions in combinatorics via neural networks}},
  year         = {2021},
  eprint       = {2104.14516v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url          = {https://arxiv.org/abs/2104.14516v1}
}
```
