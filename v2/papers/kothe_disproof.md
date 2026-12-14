---
id: "kothe_disproof"
plate: 32
title: "Non-Nil Sum"
paper_title: "Lean disproof of the Köthe conjecture (Formal Conjectures statement)"
paper_url: "https://github.com/tadamcz/koethe"
source_url: "https://arxiv.org/pdf/2609.07996"
source_locator: "arXiv 2609.07996 (21 pages): Theorem 1.1 and Section 6; contribution statement on pages 20-21. No figure captions found in the extracted text; page 21 extraction was incomplete. Lean statement: repository README."
paper_title_2: "A counterexample to Köthe's conjecture and a question of Rowen"
paper_url_2: "https://arxiv.org/abs/2609.07996"
date: "2026-09-04"
date_2: "2026-09-07"
lab: "Epoch AI / OpenAI"
lab_code: "EPOCH"
system: "GPT-6 Astra (pre-release)"
ai_role: "A pre-release GPT-6 Astra, run autonomously on the Epoch LeanOpenProblems benchmark under Tom Adamczewski, produced the Lean disproof; the arXiv paper is a separate human-written account by Adamczewski, Böhmler and Marczinzik."
releases:
  - {"date":"2026-09-04","event":"Lean disproof announced and repository published"}
  - {"date":"2026-09-07","event":"arXiv paper 2609.07996 posted by Adamczewski, Böhmler and Marczinzik"}
authors:
  - "Tom Adamczewski"
  - "Bernhard Böhmler"
  - "René Marczinzik"
venue: "GitHub repository with Lean formalization (tadamcz/koethe); arXiv preprint 2609.07996 (math.RA)"
doi: null
arxiv: "2609.07996"
peer_reviewed: false
formalization: "Lean 4 disproof of the Formal Conjectures statement, accepted by the comparator with only the three standard axioms and checked by a second kernel in CI; the arXiv paper is a separate human-written proof."
status: "Lean-checked counterexample plus arXiv preprint reviewed by two ring theorists among its authors; no journal refereeing recorded."
domain: "Ring theory"
plate_url: "https://aimath.lookmom.art/v2/#kothe_disproof"
dossier_url: "https://aimath.lookmom.art/v2/papers/kothe_disproof.md"
mcp_resource: "aimath://paper/kothe_disproof"
---

# Counterexample to Köthe's conjecture (Plate 32, "Non-Nil Sum")

One-line result: There is a unital algebra $R$ over $\overline{\mathbb F_2}$ with a nil two-sided ideal $I$ and a $2\times2$ matrix over $I$ that is not nilpotent, which refutes Krempa's matrix form of Köthe's 1930 conjecture.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 32 of 65 |
| Plate title | Non-Nil Sum |
| Plate date | 2026-09-04 (Lean disproof announced) |
| Lab / system | Epoch AI / pre-release GPT-6 Astra |
| Field | Ring theory |
| Venue / form | GitHub repository with Lean files; arXiv preprint 2609.07996 |
| DOI | none |
| arXiv | 2609.07996 (7 September 2026, math.RA) |
| Peer review | none recorded; the arXiv paper's authors are the reviewers of its mathematics |
| Paper | https://github.com/tadamcz/koethe |
| Full text · primary link | https://arxiv.org/abs/2609.07996 |
| Lean repository | https://github.com/tadamcz/koethe |
| Announcement | https://x.com/tmkadamcz/status/2095785941193404457 |
| Source guide | https://arxiv.org/pdf/2609.07996 — Theorem 1.1 (counterexample), Lemma 3.2, Lemma 4.6, Propositions 2.4, 4.7 and 5.4, Theorem 6.1; no figure captions were found in the extracted text, so no figure links are given. Page 21 text extraction was incomplete. Lean statement and run data: repository README. The announcement page was readable only as a snippet. |
| Authors (credited) | Tom Adamczewski, Bernhard Böhmler, René Marczinzik (arXiv paper) |

Status sources: the announcement post and the repository README for the Lean artifact and the benchmark run, and the arXiv paper for the human-written account. The announcement itself says that the Lean disproofs hold at least as the statements are written in the Formal Conjectures repository, and that its author is not competent to judge the mathematics.

## Abstract & Main Result

The Köthe conjecture (1930) asserts that a ring with no nonzero nil two-sided ideal has no nonzero nil one-sided ideal. Krempa showed it is equivalent to the statement that whenever $I$ is a nil ideal, matrices over $I$ are nil; in particular that $M_2(I)$ is nil for every nil ideal $I$.

Per the repository, a pre-release GPT-6 Astra attempted all 222 research-open Wikipedia-sourced statements of the Epoch LeanOpenProblems run once each, with an autonomous budget of 1,000 USD and 96 hours per statement. The Köthe attempt used about 4.2 million output tokens, cost about 432 USD at the stated rates and took about 26 hours of working time. It disproves the Formal Conjectures statement `Koethe.KotherConjecture.variants.general_matrix` (Krempa's matrix form).

The arXiv paper (dated 5 September 2026, posted 7 September) gives a human-written counterexample and answers a question of Rowen. Its contribution statement says the initial construction was found by GPT-6 Astra in an experiment run by Adamczewski, that Böhmler and Marczinzik are responsible for the mathematics and checked it, and that ChatGPT assisted with some technical details.

## Formal Mathematical Statements

Nil ideal. An ideal $I$ of a ring $R$ is nil if every $x\in I$ has $x^m=0$ for some $m\ge1$.

Köthe's conjecture. If a ring has no nonzero nil two-sided ideal, it has no nonzero nil left ideal. Equivalent forms (Krempa and others): the sum of two nil left ideals is nil, and matrices over a nil ideal are nil.

Statement refuted (Krempa's form). The conjecture predicts that for every ring $R$, every nil two-sided ideal $I$ and every $A\in M_2(I)$ the matrix $A$ is nilpotent.

Counterexample shape (repository). There are a unital algebra $R$ over $\overline{\mathbb F_2}$, a nil two-sided ideal $I$, and $H\in M_2(I)$ with $H^m\ne0$ for all $m$.

## Proof & Construction Architecture

From the repository's machine-generated account, which the repository states is not checked by a human mathematician:

- Take $k=\overline{\mathbb F_2}$, $K=k(t)$ and $V=K^{\mathbb N}$. Weighted backward shifts $a_i$ with weights $v_n\in k^3$ generate a non-unital algebra $A$. Set $R=k\oplus A$ and $I=A$.
- The operator $a_0+t\,a_1+t^2a_2$ fixes a nonzero vector. Once $A$ is known to be nil, this yields a companion matrix $H$ with a nonzero eigenvalue, so $H^2\in M_2(I)$ is not nilpotent.
- Nilness of $A$ comes from linearization of pencils and a mortality statement about masks (a multiprojective common-zero theorem through the Segre cone, the Nullstellensatz and Krull's theorem), together with a diagonal construction.

The arXiv paper gives its own construction, not a transcription of the Lean proof.

## Formalization & Verification Status

- Lean 4 (toolchain 4.27.0, later 4.28.0); the comparator accepts the proof against the Formal Conjectures statement; only the three standard axioms are used; a second kernel runs in CI.
- The statement is the negation of the Formal Conjectures matrix form (`Koethe.KotherConjecture.variants.general_matrix`), not the original left-ideal formulation; the repository relies on the classical equivalence.
- The repository says no human saw or steered the proof search.
- The arXiv paper's authors Böhmler and Marczinzik are ring theorists who checked the mathematics; the paper is a preprint without journal refereeing.

## In-Browser Witness & Illustration

A concrete finite shadow of the definitions: the matrix $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ is nilpotent while $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ is not, so nilness of a matrix is a property of all powers. The nilness of the counterexample algebra is a statement about infinitely many elements and cannot be checked by sampling.

## Caveats & Scope Boundaries

- The Lean statement is the Formal Conjectures matrix form, not a transcription of Köthe's original sentence; it is equivalent by Krempa's theorem.
- The Lean proof is machine-written; its prose account is explicitly unreviewed; the independently written arXiv proof is a distinct, human-checked path.
- The result refutes Köthe's conjecture; it does not by itself settle related radical problems.
- Compute and token figures come from the repository README.

## BibTeX

```bibtex
@misc{Adamczewski2026Kothe,
  author = {Adamczewski, Tom and B{\"o}hmler, Bernhard and Marczinzik, Ren{\'e}},
  title  = {A counterexample to {K}{\"o}the's conjecture and a question of {R}owen},
  year   = {2026},
  eprint = {2609.07996},
  archivePrefix = {arXiv},
  primaryClass = {math.RA},
  url    = {https://arxiv.org/abs/2609.07996}
}
```
