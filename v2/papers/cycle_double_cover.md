---
id: "cycle_double_cover"
plate: 16
title: "Every Edge Twice"
paper_title: "A proof of the cycle double cover conjecture"
paper_url: "https://cdn.openai.com/pdf/04d1d1e4-bc75-476a-97cf-49055cd98d31/cdc_proof.pdf"
paper_title_2: "A proof of the cycle double cover conjecture by OpenAI: An exposition"
paper_url_2: "https://arxiv.org/abs/2607.16356"
date: "2026-07-10"
date_2: "2026-07-17"
lab: "OpenAI"
lab_code: "OPENAI"
system: "GPT 5.6 Sol Ultra"
ai_role: "The three-page note's statement of AI use says the proof is entirely due to GPT 5.6 Sol Ultra, with the write-up produced with Codex (GPT 5.6 Sol). The announcing post by an OpenAI researcher says it was produced using 64 subagents in just under one hour and that the released Lean formalization was also authored by GPT 5.6 Sol. Oum's exposition states that parts of its revision were carried out with GPT 5.6 under the author's guidance."
releases:
  - {"date":"2026-07-10","event":"An OpenAI researcher announces the proof note (with its prompt) and, in a follow-up post, the OpenAI Lean repository"}
  - {"date":"2026-07-16","event":"Geelen posts notes clarifying the proof (arXiv:2607.15399)"}
  - {"date":"2026-07-17","event":"Oum posts an exposition (arXiv:2607.16356; later versions modify the argument)"}
authors:
  - "OpenAI"
venue: "OpenAI technical note (PDF); human expositions on arXiv; not journal-refereed"
doi: null
arxiv: "2607.16356"
peer_reviewed: false
formalization: "Lean 4: OpenAI's cdc-lean repository states that it kernel-checks the theorem for finite loopless bridgeless multigraphs using a formalized Jaeger–Kilpatrick eight-flow theorem, with an audit listing only the standard axioms (not independently re-run here). A second Lean 4 formalization (Bajpai, Carmesin, Okur) is also published and reports the same standard axioms."
status: "Proof note with two human expositions and two Lean formalizations; no journal refereeing."
domain: "Graph theory"
plate_url: "https://aimath.lookmom.art/v2/#cycle_double_cover"
dossier_url: "https://aimath.lookmom.art/v2/papers/cycle_double_cover.md"
mcp_resource: "aimath://paper/cycle_double_cover"
source_url: "https://cdn.openai.com/pdf/04d1d1e4-bc75-476a-97cf-49055cd98d31/cdc_proof.pdf#page=1"
source_locator: "OpenAI note, 3 pages: Theorem 1.1 and AI-use statement p. 1; Lemma 2.1 pp. 1-2; Lemma 2.2 pp. 2-3. Text of all pages read; no figures appear in the extracted text, page images not separately inspected."
---

# A proof of the cycle double cover conjecture (Plate 16, "Every Edge Twice")

One-line result: Every finite bridgeless graph has a family of cycles in which every edge lies in exactly two cycles, by a short argument that combines a nowhere-zero $\mathbb{F}_2^3$-flow with a local choice of two-element sets.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 16 (v2 sequence) |
| Plate title | Every Edge Twice |
| Announcement date | 2026-07-10 |
| Lab / system | OpenAI / GPT 5.6 Sol Ultra |
| Field | Graph theory |
| Venue / form | OpenAI three-page technical note; independent expositions on arXiv |
| DOI | none |
| arXiv (exposition) | 2607.16356 |
| Peer review | none (not journal-refereed) |
| Full text · OpenAI note | https://cdn.openai.com/pdf/04d1d1e4-bc75-476a-97cf-49055cd98d31/cdc_proof.pdf |
| Source guide | https://cdn.openai.com/pdf/04d1d1e4-bc75-476a-97cf-49055cd98d31/cdc_proof.pdf#page=1 — Theorem 1.1 p. 1; Lemmas 2.1 and 2.2 pp. 1-3. The text of the note was read in full; it contains no figures in the extracted text (page images not separately inspected). Oum's exposition was read in full (also text only); Geelen's notes were not read beyond the arXiv abstract. |
| Exposition 1 (Oum, revised version) | https://arxiv.org/abs/2607.16356 |
| Exposition 2 (Geelen, notes) | https://arxiv.org/abs/2607.15399 |
| Lean 4 (OpenAI) | https://github.com/openai/cdc-lean |
| Lean 4 (Bajpai, Carmesin, Okur) | https://github.com/utkuokur/CDC_lean |
| Announcement | https://x.com/__eknight__/status/2075643450196971805 |
| Authors (credited) | OpenAI |

## Abstract & Main Result

A cycle double cover (CDC) of a graph is a multiset of cycles in which every edge occurs exactly twice. The note attributes the conjecture to Tutte, Itai and Rodeh, Szekeres and Seymour. Among partial results it cites planar graphs (facial cycles of blocks), 3-edge-colourable cubic graphs (unions of pairs of colour classes) and bridgeless graphs with no Petersen subdivision (Alspach, Goddyn and Zhang). Jaeger's reduction shows that a minimum counterexample would be a snark. The note proves the full conjecture in three pages.

## Formal Mathematical Statements

**Theorem 1.1 (OpenAI note).** Every finite bridgeless undirected graph has a cycle double cover.

**Lemma 2.1.** Let $G$ be a loopless cubic multigraph and $\Gamma=\mathbb{F}_2^3$. Suppose each edge $e$ is assigned a two-element subset $P_e\subset\Gamma$ such that, at every vertex, each $s\in\Gamma$ lies in either zero or two of the three incident sets $P_e$. Then $G$ has a cycle double cover.

**Lemma 2.2.** A certain linear system over $\mathbb{F}_2$, $t_u+t_v+\epsilon_e f(e)=d_e$ on the edges $e=uv$, is always solvable.

## Proof & Construction Architecture

1. Reduce to loopless cubic multigraphs by Jaeger's reduction (Proposition 4 of his survey, as cited in the note); a pair of parallel edges counts as a 2-cycle.
2. Take a nowhere-zero $\mathbb{F}_2^3$-flow $f$ (Kilpatrick–Jaeger eight-flow theorem).
3. Lemma 2.1 holds because for each $s\in\Gamma$ the edge set $M_s=\{e: s\in P_e\}$ has degree 0 or 2 at every vertex, hence is a disjoint union of cycles, and each edge lies in exactly two $M_s$. A proper 3-edge-colouring is the special case in which the colours give the sets.
4. At a vertex whose three incident flow values are $x,y,z=x+y$, the local sets are $\{t,t+x\}$, $\{t+x,t+z\}$, $\{t,t+z\}$, where $t$ is a free translation at that vertex.
5. Lemma 2.2 fixes all translations simultaneously. Its proof uses duality over $\mathbb{F}_2$: every dual relation $\eta$ satisfies $\sum_e\eta_e(d_e)=2\sum_e 1_{\eta_e\neq 0}=0$ in $\mathbb{F}_2$, so the system is consistent.

The argument uses the flow theorem, not snark theory.

## Formalization & Verification Status

- The OpenAI Lean 4 repository's README states that it kernel-checks the cycle double cover theorem for finite loopless bridgeless multigraphs (Lean v4.31.0, pinned Mathlib) via a formalized Jaeger–Kilpatrick eight-flow theorem, and that its audit lists only propext, Classical.choice and Quot.sound. This was read from the README, not re-run.
- A separate Lean 4 formalization by Bajpai, Carmesin and Okur is described by its README as complete, following the OpenAI note, depending only on the same three standard axioms. The README does not say whether AI tools were used.
- Oum (arXiv:2607.16356) presents a modified version of the argument (symmetric choice of the two values per edge, a linear-algebra step without dual spaces) and states that parts of the revision used GPT 5.6; Geelen (arXiv:2607.15399) describes his notes as a clarification of the OpenAI proof.
- None of these is journal refereeing. A Lean certificate checks the formal statement, which a reader should still compare with the informal conjecture.

## In-Browser Witness & Illustration

This section describes studio illustration only; none of it is from the paper. The note itself observes that a proper 3-edge-colouring is a special case of the two-element labelling in Lemma 2.1, which the general construction relaxes using a flow. On a small cubic graph, the existence of a cover and the double-coverage count can be checked exhaustively. The Petersen graph is a standard example of a cubic bridgeless graph with no proper 3-edge-colouring that still has a double cover by six 5-cycles. A finite example proves nothing about the conjecture for all graphs; the general statement is only the theorem above.

## Caveats & Scope Boundaries

- The theorem is for finite graphs (loops and bridges excluded or reduced away); the cycles may be repeated as a multiset.
- The note's AI-use statement concerns the proof and write-up only.
- No journal acceptance is claimed. Independent exposition and formalization reduce, but do not replace, refereeing.

## BibTeX

```bibtex
@misc{OpenAI2026CDC,
  author = {{OpenAI}},
  title  = {A proof of the cycle double cover conjecture},
  year   = {2026},
  url    = {https://cdn.openai.com/pdf/04d1d1e4-bc75-476a-97cf-49055cd98d31/cdc_proof.pdf}
}
```
