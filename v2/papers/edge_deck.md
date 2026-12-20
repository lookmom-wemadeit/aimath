---
id: "edge_deck"
plate: 67
title: "One Edge Short"
paper_title: "Unconditional Edge Reconstruction of Simple Graphs of Linear Density"
paper_url: "https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/edge_reconstruction/paper.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-11-25"
date_2: null
lab: "Google Research"
lab_code: "GOOGLE"
system: "Google Cogentic · Gemini 4"
ai_role: "The manuscript credits Cogentic with generating the argument from an initial prompt. The system used Gemini 4 as its base model."
releases:
  - {"date":"2026-11-25","event":"Public repository release of the research manuscript · UTC date"}
  - {"date":"2026-12-18","event":"Google Research describes Cogentic and its programme of mathematical proof discovery"}
authors:
  - "Cogentic"
venue: "Google Research · Cogentic research manuscript, 47 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "The release reports a Lean 4 formalization. The studio has not independently replayed it. The displayed source is the natural-language manuscript."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Graph reconstruction"
plate_url: "https://aimath.lookmom.art/v2/#edge_deck"
dossier_url: "https://aimath.lookmom.art/v2/papers/edge_deck.md"
mcp_resource: "aimath://paper/edge_deck"
source_url: "https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/edge_reconstruction/paper.pdf#page=1"
source_locator: "The opening abstract and AI credit on page 1; see the linked original manuscript for the complete argument."
---

# Unconditional Edge Reconstruction of Simple Graphs of Linear Density (Plate 67, "One Edge Short")

One-line result: The edge-deletion deck determines a finite simple graph up to isomorphism when n ≥ 4 and m ≥ 1000n.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 67 of 121 |
| Plate title | One Edge Short |
| Credited system | Cogentic |
| Field | Graph reconstruction |
| Edition | Google Research · Cogentic research manuscript, 47 pages |
| Timeline date | 2026-11-25 · research release |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 47 pages | https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/edge_reconstruction/paper.pdf |
| Edition and citation | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/edge_reconstruction/paper.pdf |
| Cogentic project note | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/edge_reconstruction/README.md |
| Google Research · overview | https://research.google/blog/mathematical-proof-discovery-with-gemini/ |

## Abstract & Main Result

Each card shows the same graph with one edge missing, but the drawings have lost their labels. The original order of the cards is gone as well. Repetitions in the deck are still counted.

## Formal Mathematical Statements

For a finite simple undirected graph on n ≥ 4 vertices with m ≥ 1000n edges, the paper states that the multiset of unlabelled spanning single-edge deletions determines the original graph up to isomorphism. Equivalently, the density hypothesis is average degree at least 2,000.

## Proof & Construction Architecture

For each edge form a spanning subgraph with that edge deleted. Two candidate originals can disagree in their labelled drawings and still be the same graph. The proof must exclude genuinely nonisomorphic originals with equal card multiplicities under the density assumption.

## Formalization & Verification Status

The manuscript credits Cogentic with generating the argument from an initial prompt. The system used Gemini 4 as its base model.

The release reports a Lean 4 formalization. The studio has not independently replayed it. The displayed source is the natural-language manuscript.

## In-Browser Witness & Illustration

An edge card forgets the vertex names but keeps every vertex, including isolates. The browser encodes the six possible pairs on four vertices as bits. Taking the smallest pattern over all 24 permutations reduces 64 labelled graphs to 11 shapes. It compares sorted lists of card shapes, so order disappears but multiplicity survives.

At three edges, deleting any edge of a claw leaves a two-edge path and an isolated vertex. A triangle with one isolated vertex gives exactly the same deck. At four edges, the triangle with a pendant edge deals one claw, one triangle with an isolate and two four-vertex paths. Only one of the 11 shapes has that deck.

This is an exhaustive comparison on four vertices. The paper's sufficient condition is at least 1,000 edges per vertex in the ratio m/n. A simple graph on four vertices has at most six edges, so none of these examples meets that condition.

## Caveats & Scope Boundaries

Average degree is not minimum degree. The result leaves sparser graphs outside its guarantee. A small deck in the drawing illustrates the inverse question, not the large-density theorem.

## BibTeX

```bibtex
@misc{edgedeck2026,
  author       = {{Cogentic}},
  title        = {{Unconditional Edge Reconstruction of Simple Graphs of Linear Density}},
  year         = {2026},
  howpublished = {Google Research · Cogentic research manuscript, 47 pages},
  url          = {https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/edge_reconstruction/paper.pdf}
}
```
