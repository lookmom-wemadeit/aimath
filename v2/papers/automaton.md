---
id: "automaton"
plate: 117
title: "The Forked Fan"
paper_title: "A Note on NFA Acceptance"
paper_url: "https://arxiv.org/abs/2612.28350v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-18"
date_2: "2026-12-17"
lab: "Ce Jin"
lab_code: "ACADEMIC"
system: "OpenAI GPT-6 Astra and GPT-6.3 Astra"
ai_role: "Ce Jin attributes the initial algorithm to GPT-6 Astra and its simplification to GPT-6.3 Astra. He rewrote the proofs for readability."
releases:
  - {"date":"2026-12-17","event":"arXiv:2612.28350v1 submitted at 10:30:18 UTC"}
  - {"date":"2026-12-18","event":"Public arXiv announcement in Data Structures and Algorithms (cs.DS) · UTC date"}
authors:
  - "Ce Jin"
venue: "arXiv preprint (cs.DS), v1, 7 pages"
doi: "10.48550/arXiv.2612.28350"
arxiv: "2612.28350"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Data Structures and Algorithms"
plate_url: "https://aimath.lookmom.art/v2/#automaton"
dossier_url: "https://aimath.lookmom.art/v2/papers/automaton.md"
mcp_resource: "aimath://paper/automaton"
source_url: "https://arxiv.org/pdf/2612.28350v1#page=1"
source_locator: "Abstract, Theorem 1.1, Figure 2 and §2; the note on ε-transitions is in the appendix."
---

# A Note on NFA Acceptance (Plate 117, "The Forked Fan")

One-line result: A randomized offline algorithm improves the general time bound for testing acceptance of a given word by a nondeterministic finite automaton.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 117 of 121 |
| Plate title | The Forked Fan |
| Author | Ce Jin |
| Field | Data Structures and Algorithms |
| Edition | arXiv preprint (cs.DS), v1, 7 pages |
| Timeline date | 2026-12-18 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 7 pages | https://arxiv.org/pdf/2612.28350v1 |
| Edition and citation | https://arxiv.org/abs/2612.28350v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Many paths may read the same word. Acceptance asks only whether at least one of them finishes in an accepting state. Following every possible route separately would count the wrong thing.

## Formal Mathematical Statements

For n states and a binary input word of length ℓ, Theorem 1.1 gives randomized time Õ(n²ℓ / min(n,ℓ)^ε) for some fixed ε > 0. The full statement includes the alphabet-size factor. This improves on the hypothesized general barrier when both parameters grow.

## Proof & Construction Architecture

Layer i contains the states reachable after reading the first i letters. Edges between consecutive layers come from the transition matrix of that letter. This makes the question a reachability problem with repeated structure; §2 describes how the offline algorithm exploits it rather than treating the layers as unrelated graphs.

## Formalization & Verification Status

Ce Jin attributes the initial algorithm to GPT-6 Astra and its simplification to GPT-6.3 Astra. He rewrote the proofs for readability.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

A run can wait at S and then guess that a 1 begins the last four bits. The suffix must have the form `1??1`, where each question mark consumes one arbitrary bit. There is always a route through B for such a suffix. The alternative through C survives only for `1101`. Each bit advances one layer, with no empty moves.

Starting with one run at S, the browser adds the count at each reachable state to every destination allowed by the next bit. Positive entries give the reachable set. At `11011101` the counts in S, A, B, C, D, F order are `(1, 1, 0, 0, 1, 2)`. Five runs occupy four states. Both accepting runs pass through D on the seventh bit. Appending 0 kills both, and no new run enters F.

The fan highlights edges that can still reach F at the chosen layer by tracing backward through the reachable graph. The integer part of the ruler selects that layer. This is ordinary layered reachability with counts on a fixed word, not a demonstration of the source algorithm’s running time.

## Caveats & Scope Boundaries

The input word is available in advance. The result does not supply a faster streaming update after each new symbol. The illustration computes reachable states and paths directly, not the accelerated algorithm.

## BibTeX

```bibtex
@misc{automaton2026,
  author       = {Ce Jin},
  title        = {{A Note on NFA Acceptance}},
  year         = {2026},
  eprint       = {2612.28350v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.DS},
  url          = {https://arxiv.org/abs/2612.28350v1}
}
```
