---
id: "log_rank"
plate: 66
title: "The Sky Fold"
paper_title: "Breaking the Square-Root Barrier for the Log-Rank Conjecture"
paper_url: "https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/logrank_conjecture/paper.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-11-25"
date_2: null
lab: "Google Research"
lab_code: "GOOGLE"
system: "Google Cogentic · Gemini 4"
ai_role: "The first-page credit states that Cogentic produced the paper from an initial request for a proof using Gemini 4. The release describes the researchers who built the system separately from the manuscript."
releases:
  - {"date":"2026-11-25","event":"Public repository release of the research manuscript · UTC date"}
  - {"date":"2026-12-18","event":"Google Research describes Cogentic and its programme of mathematical proof discovery"}
authors:
  - "Cogentic"
venue: "Google Research · Cogentic research manuscript, 37 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "The release reports a Lean 4 formalization. The studio has not independently replayed it. The displayed source is the natural-language manuscript."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Communication complexity"
plate_url: "https://aimath.lookmom.art/v2/#log_rank"
dossier_url: "https://aimath.lookmom.art/v2/papers/log_rank.md"
mcp_resource: "aimath://paper/log_rank"
source_url: "https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/logrank_conjecture/paper.pdf#page=1"
source_locator: "The opening abstract and AI credit on page 1; see the linked original manuscript for the complete argument."
---

# Breaking the Square-Root Barrier for the Log-Rank Conjecture (Plate 66, "The Sky Fold")

One-line result: The preprint reports an upper bound O(r^(1/2−ε)) for deterministic communication of Boolean matrices of real rank r, with ε = 5 × 10⁻⁶.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 66 of 121 |
| Plate title | The Sky Fold |
| Credited system | Cogentic |
| Field | Communication complexity |
| Edition | Google Research · Cogentic research manuscript, 37 pages |
| Timeline date | 2026-11-25 · research release |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 37 pages | https://raw.githubusercontent.com/google-research/google-research/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/logrank_conjecture/paper.pdf |
| Edition and citation | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/logrank_conjecture/paper.pdf |
| Cogentic project note | https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/logrank_conjecture/README.md |
| Google Research · overview | https://research.google/blog/mathematical-proof-discovery-with-gemini/ |

## Abstract & Main Result

One participant knows the row and another knows the column. Their shared goal is to determine a single entry. A rectangle of constant colour is useful because all pairs of indices inside it give the same answer.

## Formal Mathematical Statements

For a Boolean matrix M of real rank r ≥ 2, the paper gives deterministic communication complexity O(r^(1/2−ε)) with ε = 5 × 10⁻⁶. It also bounds from below the density of a monochromatic combinatorial rectangle.

## Proof & Construction Architecture

A combinatorial rectangle is a set of rows crossed with a set of columns. Those indices need not be contiguous in a drawing. The proof connects the size of a guaranteed monochromatic piece to the communication needed to determine an entry.

## Formalization & Verification Status

The first-page credit states that Cogentic produced the paper from an initial request for a proof using Gemini 4. The release describes the researchers who built the system separately from the manuscript.

The release reports a Lean 4 formalization. The studio has not independently replayed it. The displayed source is the natural-language manuscript.

## In-Browser Witness & Illustration

Multiplication by 3 permutes the residues modulo 8. In that cyclic order each row sums k consecutive coordinates of an input vector. If all those sums vanish, subtracting adjacent sums gives `v[i] = v[i+k]` with indices taken modulo 8. Thus a kernel vector repeats with period dividing `g = gcd(8,k)` and has sum zero over one period. Conversely these conditions suffice. The nullity is g − 1, so the real rank is 9 − g.

For each nonempty row subset A and bit c, intersect the sets of columns carrying c in those rows. No wider column set B works for that A and c. The browser maximizes the area of A × B, favoring the more balanced dimensions on ties. At k = 3 the rank is 8 and the largest monochromatic rectangle covers 9/64 of the matrix.

The paper bounds the size of a guaranteed rectangle in terms of rank and derives an upper bound on deterministic communication complexity. The swatch is one extremal rectangle in a finite example, not a partition into protocol leaves or a test of the asymptotic exponent.

## Caveats & Scope Boundaries

The exponent improves on one half by a small fixed amount. This is not the polylogarithmic dependence predicted by the full log-rank conjecture. The rank is over the reals.

## BibTeX

```bibtex
@misc{logrank2026,
  author       = {{Cogentic}},
  title        = {{Breaking the Square-Root Barrier for the Log-Rank Conjecture}},
  year         = {2026},
  howpublished = {Google Research · Cogentic research manuscript, 37 pages},
  url          = {https://github.com/google-research/google-research/blob/d1d2e9096da38ad36aab507a1e6ed249c61773c7/cogentic_research_papers/logrank_conjecture/paper.pdf}
}
```
