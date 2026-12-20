---
id: "noisy_bit"
plate: 41
title: "Eight Eyelets"
paper_title: "A Proof of the Most Informative Boolean Function Conjecture"
paper_url: "https://arxiv.org/abs/2609.24931v1"
paper_title_2: null
paper_url_2: null
date: "2026-09-22"
date_2: "2026-09-21"
lab: "Google Research"
lab_code: "GOOGLE"
system: "Google Gemini · Stellar Colosseum"
ai_role: "Google reports Gemini found counterexamples to an intermediate generalization. After a human reduction, Gemini models developed many of the bounds and interval certificates and extended the balanced argument to the unbalanced case."
releases:
  - {"date":"2026-09-21","event":"arXiv:2609.24931v1 submitted at 17:26:28 UTC"}
  - {"date":"2026-09-22","event":"Public arXiv announcement in Data Structures and Algorithms (cs.DS) · UTC date"}
  - {"date":"2026-11-13","event":"Google Research describes where Gemini contributed to the proof and reports a Lean formalization"}
authors:
  - "Zijie Chen"
  - "Amin Gohari"
  - "Adel Javanmard"
  - "Honghao Lin"
  - "Vahab Mirrokni"
  - "Chandra Nair"
  - "David P. Woodruff"
venue: "arXiv preprint (cs.DS), v1, 251 pages"
doi: "10.48550/arXiv.2609.24931"
arxiv: "2609.24931"
peer_reviewed: false
formalization: "The paper presents a computer-assisted proof. Google’s later research account reports a Lean 4 formalization. Neither computation has been independently repeated by the studio."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Data Structures and Algorithms"
plate_url: "https://aimath.lookmom.art/v2/#noisy_bit"
dossier_url: "https://aimath.lookmom.art/v2/papers/noisy_bit.md"
mcp_resource: "aimath://paper/noisy_bit"
source_url: "https://arxiv.org/pdf/2609.24931v1#page=1"
source_locator: "Abstract and the two parts of the proof in v1. Google’s later account of the Courtade–Kumar collaboration explains the AI and human roles."
---

# A Proof of the Most Informative Boolean Function Conjecture (Plate 41, "Eight Eyelets")

One-line result: For uniform independent input bits sent through a binary symmetric channel, no Boolean summary preserves more mutual information about the output than copying one coordinate.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 41 of 121 |
| Plate title | Eight Eyelets |
| Authors | Zijie Chen · Amin Gohari · Adel Javanmard · Honghao Lin · Vahab Mirrokni · Chandra Nair · David P. Woodruff |
| Field | Data Structures and Algorithms |
| Edition | arXiv preprint (cs.DS), v1, 251 pages |
| Timeline date | 2026-09-22 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 251 pages | https://arxiv.org/pdf/2609.24931v1 |
| Edition and citation | https://arxiv.org/abs/2609.24931v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |
| Google Research · collaboration and formalization | https://research.google/blog/advancing-science-engineering-with-antigravitys-teamwork-feature/ |

## Abstract & Main Result

A majority vote can be good at correcting some kinds of errors. But how much can the entire noisy output tell us about one Boolean function of a uniformly random input? This paper asks that different question.

## Formal Mathematical Statements

Take independent uniform signs X and flip each independently with probability p to obtain Y. For any Boolean g the claimed Courtade–Kumar bound is I(g(X);Y) ≤ 1 − H₂(p), where H₂ is binary entropy in bits. Choosing a single coordinate attains equality.

## Proof & Construction Architecture

The authors reformulate the comparison as inequalities in a reduced parameter space. Google’s account distinguishes the human choice of a new candidate and an analytic bound from the model-assisted partition, estimates and interval-arithmetic certificates. The proof separates balanced and unbalanced functions.

## Formalization & Verification Status

Google reports Gemini found counterexamples to an intermediate generalization. After a human reduction, Gemini models developed many of the bounds and interval certificates and extended the balanced argument to the unbalanced case.

The paper presents a computer-assisted proof. Google’s later research account reports a Lean 4 formalization. Neither computation has been independently repeated by the studio.

## In-Browser Witness & Illustration

Write the three signs as bits. Every received triple is equally likely. Given that triple, each original bit independently differs from its observed value with probability p. Both functions are balanced, so each starts with one bit of entropy. If the conditional disagreement probability is e, the reading for that observation is 1 − H₂(e), with H₂ binary entropy in bits.

One coordinate always has e = p. For a unanimous observation the majority changes if at least two bits flip back, giving e = 3p² − 2p³. For a split observation either both members of the larger group flip or exactly one does while the lone dissenter stays put. This gives e = p² + 2p(1−p)². At p = 1/4 the two errors are 5/32 and 11/32.

Average the readings, not the errors: the first kind gets weight 2/8 and the second 6/8. Two rose tips can exceed mint because the [bound in the paper](https://arxiv.org/abs/2609.24931v1) concerns the mean. This three-sign comparison does not prove the general inequality.

## Caveats & Scope Boundaries

The channel flips coordinates independently and the input is uniform. The result is a statement about mutual information, not an assertion that one bit always has the smallest classification error under arbitrary noise.

## BibTeX

```bibtex
@misc{noisybit2026,
  author       = {Zijie Chen and Amin Gohari and Adel Javanmard and Honghao Lin and Vahab Mirrokni and Chandra Nair and David P. Woodruff},
  title        = {{A Proof of the Most Informative Boolean Function Conjecture}},
  year         = {2026},
  eprint       = {2609.24931v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.DS},
  url          = {https://arxiv.org/abs/2609.24931v1}
}
```
