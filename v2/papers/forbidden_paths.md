---
id: "forbidden_paths"
plate: 44
title: "The Last Wishbone"
paper_title: "The Erdős–Hajnal Property for All Induced Paths and Infinite Families of Sparse Graphs"
paper_url: "https://github.com/google-deepmind/superhuman/blob/40c1a885f5c9a8fee7fd857fce1d661ceb8210d9/FutureMath/Erdos-Hajnal/Erdos_Hajnal.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-10-18"
date_2: null
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "Google Cogentic · Gemini 4 Argon"
ai_role: "The repository credits Cogentic with the argument and Gemini 4 Argon as its base model. It separately credits the specialists who proposed and checked the project and explicitly acknowledges Tung H. Nguyen’s priority for paths."
releases:
  - {"date":"2026-10-18","event":"Public repository release of the research manuscript · UTC date"}
  - {"date":"2026-12-18","event":"Google Research describes Cogentic and its programme of mathematical proof discovery"}
authors:
  - "Cogentic"
venue: "Google DeepMind · Cogentic research manuscript, 33 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "The release includes Lean 4 sources and a comparator statement. The studio has not independently replayed the formal verification."
status: "Independent preprint. The authors acknowledge Tung H. Nguyen’s earlier solution for paths."
domain: "Extremal graph theory"
plate_url: "https://aimath.lookmom.art/v2/#forbidden_paths"
dossier_url: "https://aimath.lookmom.art/v2/papers/forbidden_paths.md"
mcp_resource: "aimath://paper/forbidden_paths"
source_url: "https://raw.githubusercontent.com/google-deepmind/superhuman/40c1a885f5c9a8fee7fd857fce1d661ceb8210d9/FutureMath/Erdos-Hajnal/Erdos_Hajnal.pdf#page=1"
source_locator: "Abstract, main results and the repository README on the sequence of discoveries and the Lean project."
---

# The Erdős–Hajnal Property for All Induced Paths and Infinite Families of Sparse Graphs (Plate 44, "The Last Wishbone")

One-line result: Excluding any fixed induced path forces a clique or independent set of polynomial size. This independent argument acknowledges the earlier result of Tung H. Nguyen.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 44 of 121 |
| Plate title | The Last Wishbone |
| Credited system | Cogentic |
| Field | Extremal graph theory |
| Edition | Google DeepMind · Cogentic research manuscript, 33 pages |
| Timeline date | 2026-10-18 · research release |
| Status | Independent preprint. The authors acknowledge Tung H. Nguyen’s earlier solution for paths. |
| Full text · PDF, 33 pages | https://raw.githubusercontent.com/google-deepmind/superhuman/40c1a885f5c9a8fee7fd857fce1d661ceb8210d9/FutureMath/Erdos-Hajnal/Erdos_Hajnal.pdf |
| Edition and citation | https://github.com/google-deepmind/superhuman/blob/40c1a885f5c9a8fee7fd857fce1d661ceb8210d9/FutureMath/Erdos-Hajnal/Erdos_Hajnal.pdf |
| Earlier work by Tung H. Nguyen | https://arxiv.org/abs/2610.24887 |
| AI credit and priority statement | https://github.com/google-deepmind/superhuman/blob/40c1a885f5c9a8fee7fd857fce1d661ceb8210d9/FutureMath/Erdos-Hajnal/README.md |
| Google Research · overview | https://research.google/blog/mathematical-proof-discovery-with-gemini/ |

## Abstract & Main Result

An induced path has no shortcut between nonconsecutive vertices on it. Forbidding even that one pattern throughout a graph forces order elsewhere: a large family of vertices all joined in pairs, or a large family with no edges at all.

## Formal Mathematical Statements

For each fixed path H there is a constant c(H) > 0 such that every nonempty n-vertex graph with no induced H has a clique or independent set of size at least n^c(H). The manuscript also treats complements and further families of forbidden graphs.

## Proof & Construction Architecture

The special role of induced copies makes extra edges as important as missing edges. Complementation swaps cliques and independent sets and transfers the conclusion to the complementary forbidden pattern. The complete proof and machine-readable statements are linked in the project.

## Formalization & Verification Status

The repository credits Cogentic with the argument and Gemini 4 Argon as its base model. It separately credits the specialists who proposed and checked the project and explicitly acknowledges Tung H. Nguyen’s priority for paths.

The release includes Lean 4 sources and a comparator statement. The studio has not independently replayed the formal verification.

## In-Browser Witness & Illustration

An induced path on six vertices needs five consecutive edges and no other edges among those vertices. The browser keeps every internal edge of each six-vertex subset. After checking the degrees it walks from an endpoint to test connectivity: a triangle beside a three-vertex path would otherwise pass. A route and its reversal count once.

Here an induced P₆ must run from an unbraced left tip through all four spine vertices to an unbraced right tip. With six braces just one choice remains on each side. The seventh brace destroys that copy without removing any of its five edges. Searching all 4,096 subsets, including the empty set, gives clique number 3 and independence number 8 at seven braces.

The path result guarantees a clique or independent set of size at least nᶜ for some positive c depending only on the forbidden path. This small family supplies no estimate of c. The paper presents a separate AI-assisted argument and credits Tung H. Nguyen with the earlier result for paths.

## Caveats & Scope Boundaries

The exponent may depend on the forbidden graph. This does not settle the Erdős–Hajnal conjecture for every H. The project explicitly says that Nguyen obtained the path result first.

## BibTeX

```bibtex
@misc{forbiddenpaths2026,
  author       = {{Cogentic}},
  title        = {{The Erdős–Hajnal Property for All Induced Paths and Infinite Families of Sparse Graphs}},
  year         = {2026},
  howpublished = {Google DeepMind · Cogentic research manuscript, 33 pages},
  url          = {https://github.com/google-deepmind/superhuman/blob/40c1a885f5c9a8fee7fd857fce1d661ceb8210d9/FutureMath/Erdos-Hajnal/Erdos_Hajnal.pdf}
}
```
