---
id: "grh_anthropic"
plate: 45
title: "All L-Functions Aligned"
source_url: "https://alpo.ge/remark.pdf#page=3"
source_locator: "Announcement note (4 pp.): dated work timeline on pp. 3-4; no figures or formal statements in the note. The five verified Lean statements and the check table are on https://math.mit.edu/~drew/grh/ (sections 'What was verified' and the summary table). The 17.4-million-line Lean archive and the informal argument were not read."
paper_title: "Riemann Hypothesis and Generalized Riemann Hypothesis for Dirichlet L-functions (Lean 4 proof and announcement)"
paper_url: "https://alpo.ge/remark.pdf"
paper_title_2: "Independent verification page (MIT)"
paper_url_2: "https://math.mit.edu/~drew/grh"
date: "2026-11-20"
date_2: "2026-11-25"
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude"
ai_role: "In the announcement note the author says he believes he discovered the proof working with Claude and that he and Claude formalized it; he describes guiding the setup while Claude supplied much of the technical work. The result exists as Lean source released with a short note; no informal paper accompanies it."
releases:
  - {"date":"2026-11-20","event":"Announcement note and Lean archive released by Levent Alpöge"}
  - {"date":"2026-11-21","event":"Lean FRO and Mathlib Initiative statement on the proof's correctness"}
  - {"date":"2026-11-25","event":"Separate shorter Lean proof (grh-lean repository) published"}
  - {"date":"2026-11-27","event":"MIT verification page records the kernel and comparator checks (page last updated)"}
authors:
  - "Levent Alpöge"
venue: "Lean 4 formal proof (about 17.4 million lines) released with a short announcement note; MIT verification page and Lean community statement"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4.33.1 / Mathlib v4.33.1; five theorems depend only on propext, Classical.choice and Quot.sound; checked by the Lean kernel and five other checkers."
status: "Machine-checked Lean proof of RH and GRH for Dirichlet L-functions; no informal paper and no human refereeing of the source."
domain: "Number theory"
plate_url: "https://aimath.lookmom.art/v2/#grh_anthropic"
dossier_url: "https://aimath.lookmom.art/v2/papers/grh_anthropic.md"
mcp_resource: "aimath://paper/grh_anthropic"
---

# Riemann Hypothesis and Generalized Riemann Hypothesis for Dirichlet L-functions (Plate 45, "All L-Functions Aligned")

One-line result: A Lean 4 formalization, announced on 2026-11-20 as produced with Claude, proves that the Riemann zeta function and every Dirichlet L-function have all non-trivial zeros on the critical line, with the statements and checks documented by MIT and by the Lean community.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 45 of 65 (v2 catalog) |
| Plate title | All L-Functions Aligned |
| Plate date | 2026-11-20 (announcement) |
| Lab / system | Anthropic / Claude |
| Field | Number theory |
| Venue / form | Lean 4 source archive plus short announcement note |
| DOI | none |
| arXiv | none |
| Peer review | none by humans; machine verification documented |
| Paper | https://alpo.ge/remark.pdf |
| Full text · primary link | https://alpo.ge/remark.pdf |
| Further source 1 | https://math.mit.edu/~drew/grh |
| Further source 2 | https://leanprover-community.github.io/blog/posts/riemann-hypothesis |
| Further source 3 | https://github.com/lsernau/grh-lean |
| Further source 4 | https://math.mit.edu/~drew/shortgrh |
| Authors (credited) | Levent Alpöge (announcement; reported as working with Claude) |
| Source guide | https://alpo.ge/remark.pdf#page=3 (announcement note: claim on p. 1, timeline pp. 3-4; the note has no figures). Statements and checks: https://math.mit.edu/~drew/grh/ ("What was verified" lists the five Lean theorems; summary table of checks). |
| Figures | none in the 4-page announcement note, the MIT page or the Lean FRO statement as read; these are text and tables only. |

Status: the announcement note (2026-11-20) states the author's belief that he found a proof with Claude and gives a timeline that the note says Claude produced. The checks come from Andrew Sutherland's MIT page (run with Claude Code; last updated 2026-11-27) and from a joint Lean FRO and Mathlib Initiative statement (2026-11-21) which says that, under four listed criteria, the statement is Mathlib's, the library compiles, the code proves that statement, and the proof is valid.

## Abstract & Main Result

The Riemann Hypothesis (RH) says that every non-trivial zero of $\zeta(s)$ has real part $1/2$. The Generalized Riemann Hypothesis for Dirichlet L-functions (GRH) says the same for $L(s,\chi)$ for every Dirichlet character $\chi$ of every modulus. The MIT page records that the formalized scope is **RH and GRH for Dirichlet L-functions only**, all moduli and characters. Dedekind, Hecke and automorphic L-functions in general are not among the checked statements. The announcement says the method extends to the Generalized Riemann Hypothesis and that the author expects, with more time, the Extended Riemann Hypothesis too; that is an expectation, not a result.

The theorems named on the MIT page are `riemannHypothesis`, `riemannZeta_eq_zero_re`, `LFunction_ne_zero_of_half_lt_re`, `LFunction_eq_zero_re` and `LFunction_eq_zero_re_of_isPrimitive`. The MIT page also combines the proof with a separate, independent Lean formalization of Robin-type criteria (Robin1984) to obtain three further hypothesis-free theorems (Robin's inequality, a Lagarias inequality, and a cyclotomic corrected-ideal Robin statement) and checks those.

## Formal Mathematical Statements

For a Dirichlet character $\chi$ modulo $q$, $L(s,\chi)=\sum_{n\ge1}\chi(n)n^{-s}$ for $\operatorname{Re}s>1$, with meromorphic (entire when $\chi$ is non-principal) continuation. GRH for Dirichlet L-functions:

$$L(s,\chi)=0\ \text{ and }\ 0<\operatorname{Re}s<1\ \Longrightarrow\ \operatorname{Re}s=\tfrac12 .$$

RH is the case $\chi=1$, $\zeta(s)=L(s,1)$ (non-trivial zeros being those with $0<\operatorname{Re}s<1$; the Lean statements name their own forms, for example excluding the trivial zeros at negative even integers).

A classical consequence, relying on RH: for $n\ge 5041$, $\sigma(n)<e^{\gamma}n\log\log n$ (Robin's inequality).

## Proof & Construction Architecture

No informal proof is published; the announcement says the argument is very long, that its formalization is finished, and that the author intends to write it up. The note gives a loose list of ingredients and says Claude supplied the timeline; it names a Stepanov-type determinant method and iterated theta lifts, but it is a sketch by the author and was not checked here. The artifacts: Lean source of 175,187 files and 17,374,215 lines (15,531,759 code lines) at Lean 4.33.1 and Mathlib v4.33.1, released as 14 archive parts. The note's timeline lists dated steps from 2026-10-06 to 2026-11-16 in non-chronological order. A separate, shorter Lean proof (the grh-lean repository, published 2026-11-25, described as based on the original and produced with colleagues at Anthropic and Claude) exists in a readable edition (803 files, 477,124 lines) and a compact edition (794 files, 112,827 lines), at Lean 4.35.0 and a later Mathlib; MIT's page records it as verified. Its README states that no mathematician has read it through and that no paper comes with it.

## Formalization & Verification Status

- The MIT page reports that five theorems depend only on the standard axioms `propext`, `Classical.choice` and `Quot.sound`.
- Checkers reported: the Lean kernel, nanoda, con-leche, con-ron, lean4lean, and `lake comparator` (Lean 4.36.0).
- The Lean FRO and Mathlib Initiative statement (2026-11-21, 13:55 UTC) says it certifies the statement and proof under four criteria: the statement is Mathlib's, the library compiles, the code proves exactly that statement (comparator and con-leche --compare), and the exported proof is accepted by several checkers.
- Not independently re-derived by a human on paper; no referee has read an informal proof, because none exists.

## In-Browser Witness & Illustration

GRH is a statement about infinitely many zeros of infinitely many functions, so no finite computation proves or tests it. What can be distinguished: a finite set of zeros of $\zeta$ (and of a small-modulus $L(s,\chi)$) on the critical line has been computed to large height for decades; this is numerical evidence for a particular zero, not related to the Lean proof. For a character, the shape of $L(s,\chi)$ depends on whether $\chi$ is principal, real, or complex, and the functional equation relates $s$ and $1-s$, which is why the critical line $\operatorname{Re}s=1/2$ is the line of symmetry. A picture of zeros on that line illustrates the statement, not its proof.

## Caveats & Scope Boundaries

- Scope is RH and GRH for Dirichlet L-functions. It is not the Extended Riemann Hypothesis for Dedekind zeta functions and not the Grand Riemann Hypothesis for automorphic L-functions.
- No informal paper exists. Trust rests on the Lean kernel, independent checkers and the statement audit by the Lean FRO and Mathlib Initiative. The announcement note is a remark, not a refereed paper.
- The Mathlib statement audit is the key human-checked step; it can only certify the statement and does not make the argument human-readable.
- Dates in the announcement's internal timeline are not in chronological order and are not reproduced here as milestones.

## BibTeX

```bibtex
@misc{Alpoge2026GRH,
  author = {Alp{\"o}ge, Levent},
  title  = {Remark on the {Riemann} Hypothesis and the {Generalized} {Riemann} Hypothesis for {Dirichlet} {L}-functions (announcement)},
  year   = {2026},
  note   = {Lean 4 archive; verification page by A. Sutherland, MIT},
  url    = {https://alpo.ge/remark.pdf}
}
```
