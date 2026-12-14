---
id: "hadamard_12"
source_url: "https://arxiv.org/pdf/2610.27175"
source_locator: "arXiv:2610.27175v2, Section 3 and its Table 1 (the twelve matrices: order, border width, group), Table 2 (generator parameters), Tables 4 and 5 (constructions; 95 open orders up to 10000). Text extraction only; no figures found in the extracted text, page images not inspected. The announcement itself is a social-media post (an encoded matrix string with a sed script), not a paper."
plate: 25
title: "Twelve Missing Orders"
paper_title: "Hadamard matrices of orders 668, 716, 892, 1132, 1244, 1388, 1436, 1676, 1772, 1916, 1948 and 1964 (announcement)"
paper_url: "https://epoch.ai/frontiermath/open-problems/hadamard"
paper_title_2: "Recent progress in the construction of Hadamard matrices"
paper_url_2: "https://arxiv.org/abs/2610.27175"
date: "2026-08-12"
date_2: "2026-11-03"
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude (unreleased)"
ai_role: "The matrices were announced by Levent Alpöge, Philippe Voinov and Saul Reynolds-Haertle, crediting Claude; Epoch AI marks the problem as solved by human plus AI and says it will revise if the team reports significant human contribution to the core ideas. The announcement did not describe how the matrices were found. The survey authors report using Claude Opus 5.5 extensively in their own analysis."
releases:
  - {"date":"2026-08-12","event":"Alpöge, Voinov and Reynolds-Haertle announce Hadamard matrices at all twelve open orders below 2000"}
  - {"date":"2026-11-03","event":"Egan, Kotsireas, London and Ó Catháin post the revised verification and structural analysis (arXiv:2610.27175v2)"}
authors:
  - "Levent Alpöge"
  - "Philippe Voinov"
  - "Saul Reynolds-Haertle"
venue: "Epoch AI FrontierMath open-problems entry; arXiv survey with independent verification"
doi: null
arxiv: "2610.27175"
peer_reviewed: false
formalization: "None: each Hadamard matrix is an explicit ±1 matrix, checkable by an exact integer test of H H^T = nI. The survey authors report verifying the twelve matrices; not rechecked here."
status: "Matrices reported verified by the survey authors, who also describe their structure; no journal refereeing."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#hadamard_12"
dossier_url: "https://aimath.lookmom.art/v2/papers/hadamard_12.md"
mcp_resource: "aimath://paper/hadamard_12"
---

# Hadamard matrices at the twelve missing orders below 2000 (Plate 25, "Twelve Missing Orders")

One-line result: Explicit Hadamard matrices were announced at the twelve orders 668, 716, 892, 1132, 1244, 1388, 1436, 1676, 1772, 1916, 1948 and 1964, the only multiples of 4 below 2000 at which none was known, so a Hadamard matrix is now known at every such order.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 25 (v2 sequence) |
| Plate title | Twelve Missing Orders |
| Date | 2026-08-12 (announcement) |
| Lab / system | Anthropic / unreleased Claude |
| Field | Combinatorics |
| Venue / form | Public announcement of explicit matrices; arXiv survey |
| DOI | none |
| arXiv (verification survey) | 2610.27175 |
| Source guide | https://arxiv.org/pdf/2610.27175 — Section 3, Table 1 lists the twelve matrices; Tables 2, 4, 5 elsewhere in the survey. No figures found in the extracted text (page images not inspected). The announcement post (X, 2026-08-12) consists of an encoded matrix string and a sed script; the post itself was not decoded. |
| Peer review | none (not journal-refereed) |
| Full text · Epoch AI problem page | https://epoch.ai/frontiermath/open-problems/hadamard |
| Verification and analysis | https://arxiv.org/abs/2610.27175 |
| Announcement post | https://x.com/__alpoge__/status/2087504785952182273 |
| Authors (credited) | Levent Alpöge, Philippe Voinov, Saul Reynolds-Haertle |

## Abstract & Main Result

A Hadamard matrix of order $n$ is an $n\times n$ matrix $H$ with entries $\pm1$ and $HH^T=nI$. The Hadamard conjecture says one exists for every $n$ divisible by 4. For about twenty years the smallest open order was 668, after order 428 was constructed by Kharaghani and Tayfeh-Rezaie (2004). The announcement, dated 2026-08-12, encodes the twelve matrices as a single sign string with a short sed program that assembles them, and does not describe how they were found. The survey by Egan, Kotsireas, London and Ó Catháin, which says it verifies and analyses the claimed matrices, reports that each is a Goethals–Seidel array over an abelian group. Each of the twelve orders is 4p for a prime p congruent to 3 mod 4.

## Formal Mathematical Statements

**Claim.** For each $n$ in $\{668,716,892,1132,1244,1388,1436,1676,1772,1916,1948,1964\}$ there is an $n\times n$ matrix $H\in\{\pm1\}^{n\times n}$ with $HH^T=nI_n$.

Verification is a matrix multiplication, as the survey notes.

## Proof & Construction Architecture

The announcement gave the matrices but no method. The survey reports that nine of the matrices are Goethals–Seidel arrays over cyclic groups (four with a border of width 4) and three are over non-cyclic groups, with a wider border constant on cosets of a subgroup. The survey presents the Goethals–Seidel array (Theorem 3 there) as four circulant blocks A, B, C, D with $AA^T+BB^T+CC^T+DD^T=4mI$ placed in a fixed block pattern. How the team found the generators was not published in the announcement; the survey describes structure, not the search.

## Formalization & Verification Status

- The matrices are public and exactly checkable. The arXiv survey (Egan, Kotsireas, London, Ó Catháin; v2 dated 2026-11-03) says it verifies the twelve matrices; in the course of the work the authors also constructed Hadamard matrices at sixteen orders that were open in the published literature, and the survey lists 95 orders up to 10,000 at which none is known (smallest 2396). The survey authors report using Claude extensively in their analysis.
- There is no Lean formalization and no journal refereeing reported.

## In-Browser Witness & Illustration

Studio illustration, not from the paper: $HH^T=nI$ is an exact integer check on all pairs of rows, whereas finding $H$ requires structure. At small orders such as 4 (rows $(+,+,+,+),(+,-,+,-),(+,+,-,-),(+,-,-,+)$) the full matrix can be listed and checked entry by entry; the order-668 matrices are large data objects not reproduced here.

## Caveats & Scope Boundaries

- The result establishes existence at these orders; it does not settle the conjecture, since the survey still lists 95 open orders up to 10,000.
- The method of discovery was not published in the announcement; the structural description comes from the survey's analysis of the matrices.
- The AI credit is by announcement; the human authors' roles in the search are not documented, and Epoch's page flags this.
- Sources read as extracted text only; the encoded matrices were not decoded or checked here.

## BibTeX

```bibtex
@misc{Alpoge2026Hadamard,
  author = {Alp{\"o}ge, Levent and Voinov, Philippe and Reynolds-Haertle, Saul},
  title  = {Hadamard matrices of orders 668, 716, 892, 1132, 1244, 1388, 1436, 1676, 1772, 1916, 1948 and 1964},
  year   = {2026},
  url    = {https://epoch.ai/frontiermath/open-problems/hadamard}
}
```
