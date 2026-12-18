---
id: "colours"
plate: 72
title: "The Double Fan"
paper_title: "3t−2 colours suffice"
paper_url: "https://arxiv.org/abs/2612.26943v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-17"
date_2: "2026-12-16"
lab: "Sergey Norin"
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.3 Astra"
ai_role: "Norin credits GPT-6.3 Astra with discovering the proof as he explored ways to improve the linear bound. He rewrote and checked the proof. The model also produced the paper’s figure from his description and helped proofread (p. 1)."
releases:
  - {"date":"2026-12-16","event":"Sergey Norin submits arXiv:2612.26943v1 at 16:50:16 UTC"}
  - {"date":"2026-12-17","event":"Public arXiv announcement in Combinatorics (math.CO), dated in UTC"}
authors:
  - "Sergey Norin"
venue: "arXiv preprint (math.CO), v1, 4 pages"
doi: "10.48550/arXiv.2612.26943"
arxiv: "2612.26943"
peer_reviewed: false
formalization: "Norin reports rewriting and verifying the proof himself. The v1 paper reports no proof-assistant formalization."
status: "Preprint v1. Author-checked argument; no formal verification reported. No peer review reported."
domain: "Graph theory & colouring"
plate_url: "https://aimath.lookmom.art/v2/#colours"
dossier_url: "https://aimath.lookmom.art/v2/papers/colours.md"
mcp_resource: "aimath://paper/colours"
source_url: "https://arxiv.org/pdf/2612.26943v1#page=1"
source_locator: "arXiv v1: Theorem, relation to Reed and Seymour, and AI disclosure, p. 1; complete models, palette budget and claims (1)–(6), p. 2; induced path and extension, claim (7), p. 3; optimal constant and list colouring, p. 4."
---

# 3t−2 colours suffice (Plate 72, "The Double Fan")

One-line result: Norin reports that for every integer t ≥ 1, any graph with no complete minor on t + 1 vertices can be properly coloured with at most 3t − 2 colours.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 72 of 72 |
| Plate title | The Double Fan |
| Authors | Sergey Norin |
| Field | Graph theory & colouring |
| Submission | 2026-12-16, 16:50:16 UTC · arXiv:2612.26943v1 |
| Plate date | 2026-12-17 · public arXiv announcement, UTC |
| Status | Preprint · author-checked proof · no formalization reported · no peer review reported |
| arXiv DOI | 10.48550/arXiv.2612.26943 |
| Version record | https://arxiv.org/abs/2612.26943v1 |
| Full text · PDF, 4 pages | https://arxiv.org/pdf/2612.26943v1 |
| Theorem and AI disclosure | https://arxiv.org/pdf/2612.26943v1#page=1 |
| Complete models and palettes | https://arxiv.org/pdf/2612.26943v1#page=2 |
| Path and colouring extension | https://arxiv.org/pdf/2612.26943v1#page=3 |
| Remaining gap and list colouring | https://arxiv.org/pdf/2612.26943v1#page=4 |
| TeX source archive | https://arxiv.org/src/2612.26943v1 |
| Announcement schedule | https://info.arxiv.org/help/availability.html |
| Source licence · CC BY-NC-SA 4.0 | https://creativecommons.org/licenses/by-nc-sa/4.0/ |

## Abstract & Main Result

Suppose you have to colour a path after its surroundings have already been coloured. Three colours are plenty on a bare path. How can you keep those colours available along its entire length, even where it has many neighbours outside?

Norin’s proof puts the same path into two different models of a complete minor. One model protects two colours and the other protects one. The models may overlap even though the colours they reserve must be distinct. This change to a fractional colouring argument of Reed and Seymour gives an ordinary colouring: one colour per vertex.

## Formal Mathematical Statements

**Complete models (p. 2).** A model of $K_r$ consists of $r$ disjoint nonempty sets of vertices, each inducing a connected subgraph. Every two sets must touch: some edge runs between them. Contract each set to a point and discard the rest to obtain a complete graph on $r$ vertices. A model need not be a clique of individual vertices.

**Theorem (p. 1).** Let $t\ge1$ be an integer. For every finite graph $G$ with no $K_{t+1}$ minor,

$$
\chi(G)\le 3t-2.
$$

Here $\chi(G)$ is the least number of colours needed to give adjacent vertices different colours. The hypothesis bounds the size of each complete model separately. It does not bound the size of the union of two such models by $t$.

## Proof & Construction Architecture

1. **Reserve colours at the boundary.** Suppose a counterexample exists. Take two complete models $\mathcal A,\mathcal B$ and a set $C$ outside both. Each member of $\mathcal A$ reserves at most two colours, each member of $\mathcal B$ exactly one. All palettes are pairwise disjoint. A vertex in $C$ must avoid the palettes of members it touches. Choose a configuration in which $C$ cannot be coloured under these rules. Empty models and the whole graph work initially.
2. **Find a spare.** Minimize $|C|$, then the total number of model members, then maximize the number of colours reserved by $\mathcal A$. Now $C$ is connected and touches every member, so it could be added to either model. Each model therefore has at most $t-1$ members. At most $2(t-1)+(t-1)=3t-3$ colours are reserved. There is at least one spare, so maximality forces every first-model palette to have size two.
3. **Find opposite ends.** No vertex of $C$ touches every member of either model: otherwise add that vertex as a singleton with a spare colour, colour the smaller remainder and restore the vertex. Take a minimal connected subset of $C$ touching both families in full. A leaf of a spanning tree is the only contact there for some member $A$. Take a shortest path from this leaf to a contact with a member $B$ of the other family missed by the leaf. Relabelling the ends if necessary gives an induced path $x_0,\ldots,x_m$ with only $x_0$ touching $A\in\mathcal A$ and only $x_m$ touching $B\in\mathcal B$ (claim 7).
4. **Use the path twice.** Enlarge both $A$ and $B$ by the entire path. Minimality lets us colour the rest of $C$; every neighbour of the path there now avoids both palettes. Restore the path. Give $x_0$ the colour reserved by $B$, then alternate the two colours of $A$ from $x_1$ onwards. There are no chords, and no vertex uses a colour forbidden by its original neighbours. This contradicts the choice of $C$.

## Formalization & Verification Status

On p. 1 Norin reports that GPT-6.3 Astra discovered the proof while he was exploring improvements to the linear bound, including changes to the Reed–Seymour argument. Norin rewrote and checked the proof. He says the model also drew the paper’s figure from his description and assisted with proofreading.

The v1 preprint gives a mathematical argument on pp. 1–3. It does not report a proof-assistant formalization. The author’s check is distinct from peer review.

## In-Browser Witness & Illustration

**Count seven colours.** Our example is a ladder with rails $P=x_0,\ldots,x_m$ and $D=d_0,\ldots,d_m$, and a rung $x_id_i$ at every position. Add the end paths $x_0,A,A',d_0$ and $x_m,B,B',d_m$. The two rails together form $C$. All vertices fit on the outside boundary with no crossing edges, so the graph is outerplanar and has no $K_4$ minor. Use $t=3$.

The first model has singleton members $A,A'$ reserving $\{1,2\}$ and $\{3,4\}$. The second has $B,B'$ reserving $\{5\}$ and $\{6\}$. In each case adding $C$ gives a triangle model. Six colours are reserved; 7 is spare.

**Watch the two rails.** During the first three seconds $A$ and $B$ both take in $P$. Every $d_i$ now touches both enlarged sets by its rung, so none can use 1, 2 or 5. The outer rail starts at 7 and alternates with 3, or with 4 on alternate turns. This respects both end restrictions: $d_0$ avoids 3 and 4, and $d_m$ avoids 6.

**Change the last colour.** At six seconds the inner rail starts with 5 at $x_0$, then takes 1, 2, 1, 2 in turn. With ten edges $x_{10}$ gets 2. Hold H or press and hold the drawing for eleven edges: $x_{11}$ gets 1. Both extensions work. The fine folds are not extra edges.

This is a colourable example of the extension step, not a minimal counterexample. The calculation colours $C$ subject to the boundary palettes; it does not search for a minimum colouring of the whole graph.

**Listen for parity.** Each colour has a pitch. The outer rail plays three notes per beat and the inner rail two. The extra edge changes the last note from D5 (colour 2) to A4 (colour 1).

## Caveats & Scope Boundaries

- The bound is sufficient, not necessarily tight. For $t=2$ the theorem gives four colours, although excluding a triangle minor leaves a forest and two colours suffice.
- The paper places the best universal constant $c$ in $\chi(G)\le ct$ between $3/2$ and $3$, using Ryan’s lower bound (p. 4). It does not establish the smaller proposed bound $\lceil3t/2\rceil$.
- The proof uses one common set of colours. It gives no corresponding $3t-2$ bound when each vertex receives its own list of permitted colours.

## BibTeX

```bibtex
@misc{Norin2026Colours,
  author        = {Norin, Sergey},
  title         = {{$3t-2$ colours suffice}},
  year          = {2026},
  eprint        = {2612.26943v1},
  archivePrefix = {arXiv},
  primaryClass  = {math.CO},
  doi           = {10.48550/arXiv.2612.26943},
  url           = {https://arxiv.org/abs/2612.26943v1}
}
```
