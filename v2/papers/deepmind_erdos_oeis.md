---
id: "deepmind_erdos_oeis"
plate: 14
title: "Sequence & Proof"
source_url: "https://arxiv.org/pdf/2605.22763v2#page=7"
source_locator: "arXiv v2 PDF p. 7, Table 1 (the nine Erdős problems resolved by the full-featured agent); Fig. 1 p. 3 (example input and output for Erdős #125), Fig. 2 p. 5 (agent design), Fig. 3 p. 9 (solve rate versus cost on six Erdős problems); OEIS result in Section 3 (p. 6). Supplementary material, Lean files and the Science article body not inspected"
paper_title: "Advancing Mathematics Research with AI-Driven Formal Proof Search"
paper_url: "https://arxiv.org/abs/2605.22763"
paper_title_2: "OEIS Open: How many conjectures can language models turn into theorems?"
paper_url_2: "https://arxiv.org/abs/2608.11941"
date: "2026-05-21"
date_2: "2026-08-12"
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "AlphaProof Nexus"
ai_role: "A Lean-based agent system: LLM subagents (Gemini 3.1 Pro) refine proof sketches against Lean compiler feedback, and the full agent coordinates subagents by an evolutionary algorithm and can call AlphaProof as a tool. A statement guard checks that the target statement is unchanged and that the proof compiles."
releases:
  - {"date":"2026-05-21","event":"arXiv:2605.22763 v1 posted (v2 2026-06-08)"}
  - {"date":"2026-08-12","event":"Independent benchmark arXiv:2608.11941 (OEIS Open, T. Adamczewski) posted"}
  - {"date":"2026-10-08","event":"Published in Science (DOI 10.1126/science.aej2213)"}
authors:
  - "George Tsoukalas"
  - "Anton Kovsharov"
  - "Sergey Shirobokov"
  - "Anja Surina"
  - "Moritz Firsching"
  - "Gergely Bérczi"
  - "Francisco J. R. Ruiz"
  - "Arun Suggala"
  - "Adam Zsolt Wagner"
  - "Eric Wieser"
  - "Lei Yu"
  - "Aja Huang"
  - "Miklós Z. Horváth"
  - "Andrew Ferraiuolo"
  - "Henryk Michalewski"
  - "Edward Lockhart"
  - "Codrut Grosu"
  - "Thomas Hubert"
  - "Matej Balog"
  - "Pushmeet Kohli"
  - "Swarat Chaudhuri"
venue: "Science (2026), DOI 10.1126/science.aej2213; arXiv:2605.22763"
doi: "10.1126/science.aej2213"
arxiv: "2605.22763"
peer_reviewed: true
formalization: "Yes: the reported solutions are Lean 4 proofs checked by the Lean compiler against statements from the formal-conjectures repository; the Lean files are published."
status: "Peer-reviewed (Science, 2026) after an arXiv preprint. Machine-checked against formal statements; whether each formal statement matches the informal problem is a separate check, and the paper reports some misformalizations."
domain: "Combinatorics & sequences"
plate_url: "https://aimath.lookmom.art/v2/#deepmind_erdos_oeis"
dossier_url: "https://aimath.lookmom.art/v2/papers/deepmind_erdos_oeis.md"
mcp_resource: "aimath://paper/deepmind_erdos_oeis"
---

# AlphaProof Nexus: formal proof search on open Erdős problems and OEIS conjectures (Plate 14, "Sequence & Proof")

One-line result: AlphaProof Nexus, a Lean-verified agent system, is reported to have solved $9$ of $353$ attempted open Erdős problems and proved $44$ of $492$ formalized OEIS conjectures, with proofs checked by Lean.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 14 of 65 |
| Plate title | Sequence & Proof |
| Plate date | 2026-05-21 (arXiv v1) |
| Lab / system | Google DeepMind / AlphaProof Nexus |
| Field | Combinatorics & sequences |
| Venue / form | arXiv preprint, later Science (2026-10-08) |
| DOI | 10.1126/science.aej2213 |
| arXiv | 2605.22763 |
| Peer review | Yes (Science) |
| Paper | https://arxiv.org/abs/2605.22763 |
| Full text · primary link | https://arxiv.org/abs/2605.22763 |
| Lean proofs | https://github.com/google-deepmind/alphaproof-nexus-results |
| Independent benchmark | https://arxiv.org/abs/2608.11941 |
| Source guide | https://arxiv.org/pdf/2605.22763v2#page=7 : arXiv v2 (8 Jun 2026) has three figures and one table in the main text: Fig. 1 (p. 3, example input and output of an AlphaProof-equipped agent on Erdős #125), Fig. 2 (p. 5, design of the full-featured agent), Fig. 3 (p. 9, solve rate versus mean inference cost for four agent variants on six Erdős problems) and Table 1 (p. 7, the nine resolved Erdős problems with proof techniques). The OEIS result is stated in Section 3 (p. 6) without a figure. The supplementary text, the Lean repository and the Science version were not inspected; the OEIS Open paper (https://arxiv.org/abs/2608.11941) was read at abstract level only. |
| Journal press release | https://www.eurekalert.org/news-releases/1146436 |
| Authors (credited) | George Tsoukalas, Anton Kovsharov, Sergey Shirobokov, Anja Surina, Moritz Firsching, Gergely Bérczi, Francisco J. R. Ruiz, Arun Suggala, Adam Zsolt Wagner, Eric Wieser, Lei Yu, Aja Huang, Miklós Z. Horváth, Andrew Ferraiuolo, Henryk Michalewski, Edward Lockhart, Codrut Grosu, Thomas Hubert, Matej Balog, Pushmeet Kohli, Swarat Chaudhuri |

Source note: the primary paper is DeepMind's AlphaProof Nexus (Lean agent system; the full agent can call AlphaProof as a tool). The OEIS Open paper is a separate benchmark by T. Adamczewski alone, evaluating general language models on the same 492 Lean-formalized OEIS conjectures. The Science article body was not accessed; publication details (journal, DOI, date 2026-10-08, peer-reviewed publication) come from the AAAS press release and the Crossref record, and the results from the arXiv v2 text.

## Abstract & Main Result

Reported results (arXiv v2): the full-featured agent autonomously solved 9 of 353 formalized open Erdős problems (the 353 statements in the Formal Conjectures repository at the time of the run), at a few hundred dollars of inference per problem; two of them, the Erdős-Sárközy problems 12(i) and 12(ii) from 1970, had been open 56 years. Erdős problem 125 (lower density of the sumset of numbers with only digits 0 and 1 in base 3 and in base 4) had been open since 1996. A basic agent alternating LLM generation with Lean checking also solved all nine, at higher cost on the hardest. For OEIS, Gemini was used to autoformalize 492 open conjectures; the agent proved 44, which manual review found correctly formalized and previously unproven. Other reported items: an open Hilbert-function question, an optimization parameter schedule, misformalizations in the Formal Conjectures corpus (for #125 and #741(i)), and help with problem 57 on Ben Green's list (a variant of the problem, with the intended complex-valued version settled afterwards by a counterexample the agent proved to work). The paper lists failure modes such as restating the goal as a helper lemma and invented lemmas closed by `sorry`. The Science press release repeats the 9-of-353 and 44-of-492 figures.

The independent OEIS Open paper reports that general language models with minimal tooling resolve 147 of the 492 conjectures at a budget of USD 50 per attempt (about 30 percent) and 44 percent of its 100-conjecture Lite subset at a budget of USD 200. Those results come from general-purpose language models, not from AlphaProof Nexus.

## Formal Mathematical Statements

An OEIS conjecture is a statement about all terms of an integer sequence. For the Erdős problems the target is a Lean statement from the Formal Conjectures repository; a result counts as solved when the agent outputs a sorry-free Lean proof of the statement (in some cases the answer to the question is negative, so the proved statement is the negated form encoded in the problem's answer slot). For OEIS, the authors had the agent first prove "test lemmas" checking the first few terms of each sequence against its formal definition, as a guard against misformalization. Table 1 of the paper gives the informal statements of the nine Erdős problems.

## Proof & Construction Architecture

Basic agent: independent prover subagents, each a sequence of episodes of LLM inference (Gemini 3.1 Pro) with Lean compiler feedback. Full agent: an evolutionary algorithm over subagents, with AlphaProof callable as a tool that returns a proof, a disproof or failure. A validator checks that the target statement is unchanged and the proof compiles, which blocks the failure mode where the agent proves a different statement. Humans choose problems, check formalizations and interpret results.

## Formalization & Verification Status

- Machine-checked in Lean 4; proofs are published. The Lean build was not independently run.
- Fidelity of formal statements to the informal problems is a human question; the paper reports misformalizations in the literature that the system surfaced.
- Peer review: published in Science on 2026-10-08 (AAAS press release and Crossref record). The OEIS Open benchmark is an independent arXiv preprint.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: agreement of a conjectured formula with many terms of a sequence is evidence, whereas a Lean proof is a certificate that the formal statement follows from the axioms. Even that certificate depends on the formal statement being the intended one, which is why a statement guard and human review are part of the process. Pass rates over a benchmark describe the system and budget, not the difficulty of any single problem.

## Caveats & Scope Boundaries

- 9 of 353 and 44 of 492 are success counts over selected formal problem sets; most attempts failed.
- Some "open" problems were open from obscurity, and some solved cases were misformalized or easier than their informal reading.
- The OEIS Open benchmark shows that general language models without this system also resolve many of the same OEIS conjectures, so the OEIS count is not specific to this architecture. The paper itself notes that these conjectures are of uncertain mathematical significance and that most have probably received little prior attention.
- Compute costs are as reported by the authors.

## BibTeX

```bibtex
@article{Tsoukalas2026AlphaProofNexus,
  author  = {Tsoukalas, George and Kovsharov, Anton and Shirobokov, Sergey and Surina, Anja and Firsching, Moritz and B{\'e}rczi, Gergely and Ruiz, Francisco J. R. and Suggala, Arun and Wagner, Adam Zsolt and Wieser, Eric and Yu, Lei and Huang, Aja and Horv{\'a}th, Mikl{\'o}s Z. and Ferraiuolo, Andrew and Michalewski, Henryk and Lockhart, Edward and Grosu, Codrut and Hubert, Thomas and Balog, Matej and Kohli, Pushmeet and Chaudhuri, Swarat},
  title   = {Advancing mathematics research with {AI}-driven formal proof search},
  journal = {Science},
  year    = {2026},
  doi     = {10.1126/science.aej2213},
  note    = {arXiv:2605.22763}
}
```
