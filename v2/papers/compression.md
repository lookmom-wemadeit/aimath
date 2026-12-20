---
id: "compression"
plate: 52
title: "Two Strings Across"
paper_title: "Near-Quadratic Sample Compression for All VC Classes"
paper_url: "https://arxiv.org/abs/2611.25011v1"
paper_title_2: null
paper_url_2: null
date: "2026-11-19"
date_2: "2026-11-18"
lab: "Google Research"
lab_code: "GOOGLE"
system: "Google Cogentic · Gemini 4 Carbon"
ai_role: "Cai and coauthors credit Cogentic, running on Gemini 4 Carbon, with obtaining the result autonomously. The manuscript names its human authors and includes an AI disclosure."
releases:
  - {"date":"2026-11-18","event":"arXiv:2611.25011v1 submitted at 18:57:23 UTC"}
  - {"date":"2026-11-19","event":"Google Research posts the Cogentic manuscript to its research repository"}
  - {"date":"2026-11-20","event":"Public arXiv announcement in Machine Learning (cs.LG) · UTC date"}
  - {"date":"2026-12-18","event":"Google Research describes Cogentic and its programme of mathematical proof discovery"}
authors:
  - "Yang Cai"
  - "Vineet Gupta"
  - "Yanchen Jiang"
  - "Christopher Liaw"
  - "Aranyak Mehta"
  - "Shay Moran"
  - "Grigoris Velegkas"
  - "Di Wang"
  - "Manfred K. Warmuth"
venue: "arXiv preprint (cs.LG), v1, 30 pages"
doi: "10.48550/arXiv.2611.25011"
arxiv: "2611.25011"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Machine Learning"
plate_url: "https://aimath.lookmom.art/v2/#compression"
dossier_url: "https://aimath.lookmom.art/v2/papers/compression.md"
mcp_resource: "aimath://paper/compression"
source_url: "https://arxiv.org/pdf/2611.25011v1#page=1"
source_locator: "Abstract and introductory footnote for the bound and autonomous contribution; the AI disclosure at the end gives further context."
---

# Near-Quadratic Sample Compression for All VC Classes (Plate 52, "Two Strings Across")

One-line result: Every binary concept class of VC dimension d admits a sample compression scheme of size O(d² log² d).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 52 of 121 |
| Plate title | Two Strings Across |
| Authors | Yang Cai · Vineet Gupta · Yanchen Jiang · Christopher Liaw · Aranyak Mehta · Shay Moran · Grigoris Velegkas · Di Wang · Manfred K. Warmuth |
| Field | Machine Learning |
| Edition | arXiv preprint (cs.LG), v1, 30 pages |
| Timeline date | 2026-11-19 · research release |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 30 pages | https://arxiv.org/pdf/2611.25011v1 |
| Edition and citation | https://arxiv.org/abs/2611.25011v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |
| Google Research · initial release | https://github.com/google-research/google-research/commit/f4598eb0d4f8947b880cad470e157d37bd2f858b |
| Google Research · overview | https://research.google/blog/mathematical-proof-discovery-with-gemini/ |

## Abstract & Main Result

The receiver is not asked to reconstruct every original data point. The goal is to recover a predictor that agrees with every label in a realizable sample after retaining only a small description of that sample.

## Formal Mathematical Statements

For a binary concept class of VC dimension d, the paper constructs a sample compression scheme of size O(d² log² d). This gives a polynomial bound independent of the number of examples in the training set.

## Proof & Construction Architecture

A compression map selects a small message from the sample, and a reconstruction map turns it back into a hypothesis. The proof must work uniformly for arbitrary realizable samples from the class. A single easy class, such as intervals on a line, shows the mechanism but not the general bound.

## Formalization & Verification Status

Cai and coauthors credit Cogentic, running on Gemini 4 Carbon, with obtaining the result autonomously. The manuscript names its human authors and includes an AI disclosure.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

At radius 6 the labeling interval is `[−3.5, 8.5]`. Twelve sampled integers are positive. The compressor sends the unordered labeled pair `{(−3,+), (8,+)}` with no side information. The decoder uses just these examples to construct `[−3, 8]`. It recovers all 25 labels, even though the two intervals disagree at unseen points such as 8.25.

For any realizable interval sample, every positive lies between its extreme positives. A negative cannot lie there because the original interval contains the whole segment. A lone positive needs only itself; if there are none, the empty message can decode to the all-negative rule. The ruler stays in the two-endpoint case. Two ordered points can realize all four labelings, but three cannot realize positive, negative, positive in order, so the VC dimension is two.

This direct scheme exploits order on a line. The paper treats arbitrary binary classes of finite VC dimension d, bounding the number of retained examples by O(d² log² d) with separate side information. The two wires give no linear bound for general classes.

## Caveats & Scope Boundaries

This settles the weaker polynomial-size version as stated in the preprint. It does not establish the proposed linear O(d) bound or address arbitrary inconsistent labels.

## BibTeX

```bibtex
@misc{compression2026,
  author       = {Yang Cai and Vineet Gupta and Yanchen Jiang and Christopher Liaw and Aranyak Mehta and Shay Moran and Grigoris Velegkas and Di Wang and Manfred K. Warmuth},
  title        = {{Near-Quadratic Sample Compression for All VC Classes}},
  year         = {2026},
  eprint       = {2611.25011v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.LG},
  url          = {https://arxiv.org/abs/2611.25011v1}
}
```
