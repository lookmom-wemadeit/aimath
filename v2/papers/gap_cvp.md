---
id: "gap_cvp"
plate: 22
title: "Hardest Nearest Point"
paper_title: "Ten advances in mathematics and theoretical computer science (Chapter 7: polynomial-factor hardness of the closest vector problem)"
paper_url: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf"
paper_title_2: "Ten advances in mathematics and theoretical computer science (announcement)"
paper_url_2: "https://openai.com/index/ten-advances-in-mathematics/"
date: "2026-08-01"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "GPT-6 Astra (unreleased)"
ai_role: "OpenAI reports that an internal Astra model produced the argument and formalized it in Lean; humans prepared the manuscript with the same model."
releases:
  - {"date":"2026-08-01","event":"OpenAI publishes ten manuscripts and a Lean 4 repository, including Chapter 7"}
  - {"date":"2026-08-03","event":"Sienicki and Sienicki post an audit of the published reviews of the ten results (arXiv:2608.14673; later versions exist and were not compared)"}
authors:
  - "OpenAI"
venue: "OpenAI manuscript collection with Lean 4 repository; not journal-refereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 (4.32.0, Mathlib): GapCVP.lean in the ten-proofs repository (about 130,000 lines, containing theorems such as gapCVP400IsNPHard) with a comparator challenge configuration. A text search found no sorry; the Lean build and comparator were not run here."
status: "Lean-certified by the authors; a third-party audit of the published reviews reports no confirmed substantive error in this chapter; no journal refereeing."
domain: "Complexity theory"
plate_url: "https://aimath.lookmom.art/v2/#gap_cvp"
dossier_url: "https://aimath.lookmom.art/v2/papers/gap_cvp.md"
mcp_resource: "aimath://paper/gap_cvp"
source_url: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf#page=188"
source_locator: "Chapter 7, n^{1/400}-Hardness of the Euclidean Closest Vector Problem (printed pages 183-215): Theorem 1 on PDF page 188 (about 4 above the printed number), proof overview on PDF pp. 189-190. The chapter has no figure caption in the extracted text; page images were not inspected."
---

# Polynomial-factor hardness of the closest vector problem (Plate 22, "Hardest Nearest Point")

One-line result: Approximating the Euclidean closest vector problem to within a factor $n^{1/400}$ is NP-hard under deterministic polynomial-time many-one reductions, without PCP machinery.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 22 (v2 sequence) |
| Plate title | Hardest Nearest Point |
| Date | 2026-08-01 |
| Lab / system | OpenAI / internal Astra model |
| Field | Complexity theory |
| Venue / form | OpenAI manuscript (Chapter 7, pp. 183–215) with Lean 4 repository |
| DOI | none |
| arXiv | none for the main manuscript |
| Peer review | none (not journal-refereed) |
| Full text · OpenAI manuscripts | https://cdn.openai.com/pdf/ten-proofs-oai.pdf |
| Source guide | https://cdn.openai.com/pdf/ten-proofs-oai.pdf#page=188 — Chapter 7 (printed pages 183-215): Theorem 1 (PDF page 188), proof overview in Section 1.2 (PDF pp. 189-190), contents of Sections 2-7 in the chapter's contents list. No figure captions appear in the text of this chapter (text extraction only). Figures elsewhere in the collection: Chapter 2 Figures 1-4, Chapter 3 Figure 1, Chapter 10 Figure 1. |
| Announcement | https://openai.com/index/ten-advances-in-mathematics/ |
| Lean 4 repository | https://github.com/openai/ten-proofs |
| Lean file | https://raw.githubusercontent.com/openai/ten-proofs/main/GapCVP.lean |
| Third-party audit of reviews | https://arxiv.org/abs/2608.14673 |
| Authors (credited) | OpenAI |

## Abstract & Main Result

Given a lattice basis $B$ and target $t$, the closest vector problem (CVP) asks for the lattice point nearest $t$. The chapter's background section recalls earlier NP-hardness within every fixed constant and within a factor $n^{a/\log\log n}$ (Dinur, Kindler, Raz and Safra), and fixed-polynomial factors only conditionally on the Projection Games Conjecture. The gap version $\mathrm{GapCVP}_\gamma$ distinguishes $\mathrm{dist}(t,L(B))\le r$ from $>\gamma r$. Chapter 7 gives a deterministic polynomial-time many-one reduction from 3SAT to $\mathrm{GapCVP}^{(2)}_{n^{1/400}}$ in the Euclidean norm, where $n$ is the lattice dimension. The same technique gives factor $n^{1/200}$ for binary nearest codeword and syndrome decoding, and $n^{1/(200p)}$ for $\ell_p$ norms with fixed rational $p\ge1$.

## Formal Mathematical Statements

**Theorem 1 (Chapter 7).** There is a deterministic polynomial-time map sending a 3SAT instance to a nonsingular integer basis $B$, an integer target $t$ and a rational radius $r$ such that
- if the instance is satisfiable, $\mathrm{dist}_2(t,L(B))\le r$;
- if it is unsatisfiable, $\mathrm{dist}_2(t,L(B))>n^{1/400}r$.

Hence $\mathrm{GapCVP}^{(2)}_{n^{1/400}}$ is NP-hard. The chapter states that the reduction uses no randomized step, gap-producing PCP theorem or Projection Games Conjecture, and notes that NP-hardness at the square-root scale would imply NP = coNP (Aharonov–Regev), leaving the range of exponents between 1/400 and 1/2 open.

## Proof & Construction Architecture

The reduction passes through binary nearest codeword: a 3SAT instance is encoded with Reed–Solomon power-sum constraints over a characteristic-two field $\mathbb{F}_q$ with $q=\Theta(N^{200})$ and dimension $n\le 40N^{401}$. Assignments are represented by interpolating polynomials of low degree; soundness uses algebraic reconstruction of bounded polynomial-moment families, separable root sets over a rational function field, and valuation arguments. A binary affine system is turned into an integer lattice by coordinatewise reduction mod 2.

## Formalization & Verification Status

- The ten-proofs repository contains a Lean 4 formalization (`GapCVP.lean`, about 130,000 lines, in which a text search found no sorry) and a comparator challenge configuration; the checks were not run here. The Lean file's metric statements use integer targets and squared distances, which should be matched against the usual definition.
- Sienicki and Sienicki (arXiv:2608.14673) audit published reviews rather than reconstructing the proof. They report that the Chapter 7 reviewers found no confirmed substantive error and judged the principal result highly likely correct, with some dense threshold and degree calculations.
- The audit cites a follow-up preprint by Z. Song (SSRN, 2026) reporting hardness of Euclidean closest vector within $n^{1/8-\epsilon}$ and binary nearest codeword within $n^{1/4-\epsilon}$, and describes it as a stronger bound; that preprint was not read here.
- No journal refereeing is reported.

## In-Browser Witness & Illustration

The distinction is between exact and approximate hardness. A small lattice in the plane has an exactly computable nearest point; the NP-hardness statement concerns a family where telling "within $r$" from "beyond $n^{1/400}r$" encodes satisfiability of a Boolean formula, which cannot be seen from any single small example. A small instance can show how a distance threshold separates a YES case from a NO case in a gap problem, but the factor $n^{1/400}$ only becomes large for astronomically large $n$, so it is not illustrated by any finite computation.

## Caveats & Scope Boundaries

- Hardness is under many-one reductions, not under randomized or Turing reductions.
- The exponent $1/400$ is the manuscript's constant; sources differ on the best known exponent after follow-up work.
- Lean certifies the formal promise-problem statement; its integer and squared-distance encoding should be matched to the usual definition.

## BibTeX

```bibtex
@misc{OpenAI2026GapCVP,
  author = {{OpenAI}},
  title  = {Ten advances in mathematics and theoretical computer science},
  year   = {2026},
  url    = {https://cdn.openai.com/pdf/ten-proofs-oai.pdf}
}
```
