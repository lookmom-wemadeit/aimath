---
id: "alphaevolve_ramsey"
plate: 12
title: "Two Colours, Five Pins"
source_url: "https://arxiv.org/pdf/2603.09172v5#page=2"
source_locator: "arXiv v5 PDF p. 2, Table 1 (colour-coded grid of Ramsey lower bounds, new results in green) and Section 1.1; p. 3 Algorithm 1; p. 4 Table 2. The paper has no figures; the search-program descriptions are Algorithms 2-34; the linked GitHub constructions were not inspected"
paper_title: "Reinforced Generation of Combinatorial Structures: Ramsey Numbers"
paper_url: "https://arxiv.org/abs/2603.09172"
paper_title_2: null
paper_url_2: null
date: "2026-03-10"
date_2: null
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "AlphaEvolve"
ai_role: "AlphaEvolve, an LLM-driven evolutionary coding agent, evolved search programs (stochastic searches scored by expected clique and independent-set violation counts) that produced Ramsey graphs. The graphs themselves are checkable witnesses; the model did not construct them directly."
releases:
  - {"date":"2026-03-10","event":"arXiv:2603.09172 v1 posted"}
  - {"date":"2026-04-21","event":"arXiv v5 (latest revision)"}
authors:
  - "Ansh Nagda"
  - "Prabhakar Raghavan"
  - "Abhradeep Thakurta"
venue: "arXiv preprint (math.CO)"
doi: null
arxiv: "2603.09172"
peer_reviewed: false
formalization: "None. Each lower bound is a finite graph that can be checked by a direct clique and independent-set search; no Lean development is part of the paper."
status: "Preprint, not peer reviewed in the sources checked. The nine new lower bounds are explicit finite constructions, so they are independently verifiable."
domain: "Ramsey theory"
plate_url: "https://aimath.lookmom.art/v2/#alphaevolve_ramsey"
dossier_url: "https://aimath.lookmom.art/v2/papers/alphaevolve_ramsey.md"
mcp_resource: "aimath://paper/alphaevolve_ramsey"
---

# AlphaEvolve-generated search programs improve lower bounds for nine Ramsey numbers (Plate 12, "Two Colours, Five Pins")

One-line result: Programs evolved by AlphaEvolve produced graphs that raise the known lower bounds for nine classical off-diagonal Ramsey numbers, and matched or improved 28 bounds in total (the nine improvements plus matches, including all cases with a known exact value).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 12 of 65 |
| Plate title | Two Colours, Five Pins |
| Plate date | 2026-03-10 (arXiv v1) |
| Lab / system | Google DeepMind and Google / AlphaEvolve |
| Field | Ramsey theory |
| Venue / form | arXiv preprint (v1 2026-03-10; v5 2026-04-21) |
| DOI | none |
| arXiv | 2603.09172 |
| Peer review | No (preprint) |
| Paper | https://arxiv.org/abs/2603.09172 |
| Full text · primary link | https://arxiv.org/abs/2603.09172 |
| Source guide | https://arxiv.org/pdf/2603.09172v5#page=2 : Table 1 on p. 2 is a colour-coded grid of lower bounds $R(r,s)$ (light blue: optimal; yellow: matches the best known lower bound; green: new results), Algorithm 1 on p. 3 is the evolution and scoring loop, Table 2 on p. 4 buckets the search programs by initialization family, and Algorithms 2-34 describe the evolved search programs. The paper contains no plotted figures; the GitHub pages linked from its Note (constructions and algorithms) were not inspected. |
| Authors (credited) | A. Nagda (UC Berkeley and Google DeepMind), P. Raghavan (Google), A. Thakurta (Google DeepMind) |

Source note: the paper has three named authors (Berkeley and Google DeepMind, Google, Google DeepMind); previous bounds are those cited in the paper (Radziszowski's survey and the sources named in its Section 1.1); the text was read from arXiv v5.

## Abstract & Main Result

New lower bounds reported in the paper (previous bound to new bound): $R(3,13)$ 60 to 61; $R(3,18)$ 99 to 100; $R(4,13)$ 138 to 139; $R(4,14)$ 147 to 148; $R(4,15)$ 158 to 159; $R(4,16)$ 170 to 174; $R(4,18)$ 205 to 209; $R(4,19)$ 213 to 219; $R(4,20)$ 234 to 237. Across the study the method also matched or recovered 28 known bounds, including all cases where the exact value is known. The paper says its constructions and algorithms are published on GitHub.

## Formal Mathematical Statements

$R(s,t)$ is the least $n$ such that every red/blue coloring of the edges of $K_n$ contains a red $K_s$ or a blue $K_t$; equivalently every graph on $n$ vertices has a clique of size $s$ or an independent set of size $t$. A graph on $n$ vertices with no $K_s$ and no independent $t$-set proves $R(s,t)\ge n+1$. Thus $R(3,13)\ge61$ means a triangle-free graph on 60 vertices with independence number at most 12 was found, and $R(4,20)\ge237$ means a $K_4$-free graph on 236 vertices with no independent set of size 20.

## Proof & Construction Architecture

AlphaEvolve evolves programs, not graphs: an LLM proposes mutations of search code; each program is scored by running it and counting clique and independent-set violations (the paper uses an expected-violation score and four initialization families). The best programs yield graphs whose properties are then checked exactly. The paper reports using a Gemini model to summarize the evolved code. Upper bounds on Ramsey numbers are untouched.

## Formalization & Verification Status

- Not formalized. Verification of each witness is a finite computation (clique number and independence number of a stated graph), which readers can repeat from the published graphs.
- Preprint; no peer-reviewed publication was found. Independent re-verification was not performed.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: a lower bound $R(s,t)>n$ is certified by one graph whose clique and independence numbers can be checked exactly, so the claim is verifiable but says nothing about the true value, which may be much larger. An upper bound, or an exact value, requires a proof about all colorings and cannot be shown by a single example. The new witness graphs have between 60 and 236 vertices.

## Caveats & Scope Boundaries

- All nine results are lower bounds; the true Ramsey numbers are unknown.
- Gaps between new lower and best known upper bounds remain large.
- Improvements are by 1 to 6; the method is search, and the novelty lies in the use of LLM-evolved search code.
- Preprint; the "28 bounds" figure counts recoveries and matches as well as improvements.

## BibTeX

```bibtex
@misc{Nagda2026Ramsey,
  author        = {Nagda, Ansh and Raghavan, Prabhakar and Thakurta, Abhradeep},
  title         = {Reinforced Generation of Combinatorial Structures: Ramsey Numbers},
  year          = {2026},
  eprint        = {2603.09172},
  archivePrefix = {arXiv},
  primaryClass  = {math.CO},
  url           = {https://arxiv.org/abs/2603.09172}
}
```
