---
id: "dying_percolation"
source_url: "https://github.com/anthropics/formal-math/blob/795efb86f191735c5481675763537cfb4ff37e55/percolation/summary.pdf#page=3"
source_locator: "Reader's guide (15 pages): p. 1 abstract and 'Provenance and review status'; p. 3 Theorem 2.1 (theta(p_c)=0 for d>=2), Theorem 2.2 (additive gluing), Corollary 2.3; Table 1 (module map) on p. 13. The repository README (same commit) has the proof outline and axiom/audit statement. Text extraction only; no figures found in the extracted guide, page images not inspected. The Lean build and comparator were not run here."
plate: 29
title: "Critical Vanishing"
paper_title: "θ(p_c) = 0 for Bernoulli bond percolation on Z^d in all dimensions d ≥ 2, in Lean 4 / Mathlib"
paper_url: "https://github.com/anthropics/formal-math/blob/795efb86f191735c5481675763537cfb4ff37e55/percolation/README.md"
paper_title_2: "θ(p_c) = 0 for Bernoulli bond percolation on Z^d in all dimensions d ≥ 2: a guide to the Lean formalization"
paper_url_2: "https://github.com/anthropics/formal-math/blob/795efb86f191735c5481675763537cfb4ff37e55/percolation/summary.pdf"
date: "2026-08-28"
date_2: "2026-09-05"
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude"
ai_role: "The repository README and the guide state that the Lean sources (definitions, statements, proofs, Challenge.lean, Solution.lean and metadata) were written by Anthropic's Claude models working under Justin Leder's direction, with no human writing or editing the Lean code, and that the first drafts of the guide were produced the same way. The only review so far was by AI systems (adversarial reads of the formal statements and proof chain)."
releases:
  - {"date":"2026-08-28","event":"Catalog date for the percolation Lean repository and its guide (the guide is dated August 2026)"}
  - {"date":"2026-09-05","event":"Ahmed Bou-Rabee's follow-up page, produced with ChatGPT 5.6 Sol and Claude Fable 5.1, is last updated"}
authors:
  - "Justin Leder"
  - "Claude (Anthropic)"
venue: "Lean 4 / Mathlib repository with a reader's guide; not journal-refereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 v4.32.0 with Mathlib. The README states that the kernel accepts every file with no added axioms, that the main theorems depend only on propext, Classical.choice and Quot.sound, and that the compared theorems are replayed in the nanoda kernel by the comparator; the two sorry placeholders are in the statement file Challenge.lean by design. Stated by the repository; not run here."
status: "Machine-checked per the repository's own audit record; the README says it has not been refereed by human mathematicians or anyone independent of the director; a third-party follow-up builds on it."
domain: "Percolation theory"
plate_url: "https://aimath.lookmom.art/v2/#dying_percolation"
dossier_url: "https://aimath.lookmom.art/v2/papers/dying_percolation.md"
mcp_resource: "aimath://paper/dying_percolation"
---

# No percolation at criticality (Plate 29, "Critical Vanishing")

One-line result: For nearest-neighbour Bernoulli bond percolation on $\mathbb{Z}^d$ in every dimension $d\ge2$, the probability of an infinite open cluster at the critical parameter is zero, $\theta(p_c)=0$, by proving the Kozma–Nitzan gluing inequality (their Conjecture 3).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 29 (v2 sequence) |
| Plate title | Critical Vanishing |
| Date | 2026-08-28 (guide added to the repository) |
| Lab / system | Anthropic / Claude |
| Field | Percolation theory |
| Venue / form | Lean 4 / Mathlib repository with a guide |
| DOI | none |
| arXiv | none (reduction: 2401.12397) |
| Peer review | none |
| Full text · repository README | https://github.com/anthropics/formal-math/blob/795efb86f191735c5481675763537cfb4ff37e55/percolation/README.md |
| Reader's guide | https://github.com/anthropics/formal-math/blob/795efb86f191735c5481675763537cfb4ff37e55/percolation/summary.pdf |
| Source guide | https://github.com/anthropics/formal-math/blob/795efb86f191735c5481675763537cfb4ff37e55/percolation/summary.pdf#page=3 — Theorems 2.1, 2.2 and Corollary 2.3 on p. 3, provenance on p. 1, Table 1 (module map) on p. 13. No figures found in the extracted text (page images not inspected). |
| Kozma–Nitzan reduction | https://arxiv.org/abs/2401.12397 |
| Follow-up verification page | https://nitromannitol.github.io/kn1-verification-b80e9 |
| Authors (credited) | Justin Leder (direction), Claude |

## Abstract & Main Result

Bernoulli bond percolation on $\mathbb{Z}^d$ declares each nearest-neighbour edge open independently with probability $p$. With $\theta(p)$ the probability that the origin's open cluster is infinite and $p_c=\inf\{p:\theta(p)>0\}$, the statement $\theta(p_c)=0$ was known for $d=2$ (Harris, Kesten) and $d\ge11$ (lace expansion); dimensions $3\le d\le10$ were open, according to the repository. Classically $\theta$ is continuous on $[0,1]$ exactly when $\theta(p_c)=0$; this equivalence is not part of the formal statement. The Lean development claims $\theta(p_c)=0$ for all $d\ge2$.

## Formal Mathematical Statements

**Theorem.** For every $d\ge2$, $\theta(p_c(\mathbb{Z}^d))=0$.

Continuity of $\theta$ on $[0,1]$ is a classical equivalent and is not itself part of the formal statement. The README also reports a comparator-checked form over Mathlib-only definitions (statement file Challenge.lean) and says readers should check that it states the intended theorem.

**Kozma–Nitzan Conjecture 3 (near-one gluing).** A gluing inequality for percolation on every finite weighted graph, which Kozma and Nitzan proved implies the theorem. The development proves it via an additive gluing inequality: if $P(a\leftrightarrow b)\ge1-t$ for every $a\in A$, then $P(o\leftrightarrow b)\ge P(o\leftrightarrow A)-t$.

## Proof & Construction Architecture

1. A conditioned slack hierarchy: conditioned covariance inequalities for monotone functionals of a single open cluster, proved by induction on a list of decoy vertices; its first member is the Harris inequality.
2. The hierarchy implies additive gluing, which implies Conjecture 3.
3. Kozma and Nitzan's Theorem 6, re-proved in the library, turns Conjecture 3 into $\theta(p_c)=0$ for $d\ge3$ using slab percolation and the Barsky–Grimmett–Newman half-space theorem.
4. The case $d=2$ follows from Harris's $\theta(1/2)=0$ and Kesten's $p_c=1/2$, also formalized.

Conjectures 1, 2 and 4 of Kozma–Nitzan are not claimed.

## Formalization & Verification Status

- The repository (Lean 4.32.0, Mathlib) is described as a static research artifact; correctness rests on the Lean kernel and the comparator described in its audit file. The guide states that neither the development nor the guide has been refereed by human mathematicians or by anyone independent of the director, and that the only review so far was by AI systems.
- The guide advises readers to check that the Lean challenge file states the intended theorem; the kernel does not certify that the definitions express the intended mathematics.
- Bou-Rabee's follow-up page (written with ChatGPT 5.6 Sol and Claude Fable 5.1, "with minimal human intervention") builds on the Lean proof: it claims the remaining Kozma–Nitzan Conjectures 1, 2, 4, 6 and Questions 5, 7, 9 in stronger form, says Question 8 fails under one reading, and links a companion page on site percolation for $d\ge3$. It is a follow-up, not a verification of this result, and I did not check its proofs or Lean files.

## In-Browser Witness & Illustration

Studio illustration, not from the guide: in a finite box the largest open cluster is always finite, so finite-box simulations near $p_c$ can show cluster statistics but cannot decide whether an infinite cluster appears in the infinite lattice; the claimed theorem says that at $p_c$ the origin's cluster is almost surely finite.

## Caveats & Scope Boundaries

- The result is for bond percolation on the nearest-neighbour lattice $\mathbb{Z}^d$; site percolation and other lattices are separate.
- Lean certifies the formal statement; its definitions (Bernoulli product measure, cluster, critical value) should be matched to the usual ones, as the repository itself advises.
- There is no journal refereeing.
- Sources read as extracted text: the README, pages 1-3 of the guide and a scan of the rest; the Lean files, AUDIT.md and the follow-up's proofs were not read.


## BibTeX

```bibtex
@misc{Leder2026Percolation,
  author = {Leder, Justin and {Claude (Anthropic)}},
  title  = {$\theta(p_c)=0$ for Bernoulli bond percolation on $\mathbb{Z}^d$ in all dimensions $d\ge2$, in Lean 4 / Mathlib},
  year   = {2026},
  url    = {https://github.com/anthropics/formal-math/tree/main/percolation}
}
```
