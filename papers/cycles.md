---
id: "cycles"
plate: 4
title: "Claude's Cycles"
paper_title: "Claude's Cycles"
paper_url: "https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-02-28"
date_2: null
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude Opus 4.6"
ai_role: "Filip Stappers prompted Claude Opus 4.6 to find the rule and tested it on finite cases. Donald Knuth proved the odd-order construction."
releases:
  - {"date":"2026-02-28","event":"Original technical note"}
  - {"date":"2026-04-14","event":"Revised note with postscripts on even orders, simpler rules and Lean"}
authors:
  - "Donald E. Knuth"
venue: "Stanford Computer Science Department technical note (unrefereed, 6 pp.); revised 2026-04-14"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 (v4.28.0) + Mathlib proof for all odd m > 1 (kim-em/KnuthClaudeLean, Comparator-checked); statement tracked in google-deepmind/formal-conjectures. The plate itself re-checks m = 3,5,7,9,11 by exact finite enumeration."
status: "Odd m: construction found by Claude, proved by Knuth, machine-checked in Lean. Even m > 2 later resolved by other AI-assisted work. m = 2 impossible (1982)."
domain: "Combinatorics; Cayley digraphs; Hamiltonian cycle decompositions of (Z/mZ)^3"
plate_url: "https://aimath.lookmom.art/#cycles"
dossier_url: "https://aimath.lookmom.art/papers/cycles.md"
mcp_resource: "aimath://paper/cycles"
---

# Claude's Cycles (Plate 4): three Hamiltonian cycles in (Z/mZ)^3

One-line result: Claude Opus 4.6 found an explicit local rule that splits the 3m^3 directed arcs of the Cayley digraph on (Z/mZ)^3 into three arc-disjoint directed Hamiltonian cycles for every odd m > 1; Knuth proved it and classified the "Claude-like" family of such rules.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 4 of 13 |
| Plate title | Claude's Cycles |
| Lab / system | Anthropic / Claude Opus 4.6 |
| Original release | 2026-02-28 |
| Revision | 2026-04-14 (adds Postscript and Postpostscript: even m, simpler odd rules, Lean citation) |
| Venue | Stanford CS technical note, intended for a future TAOCP fascicle (draft: fasc8a) |
| Peer review | None (unrefereed note); independent human proof plus machine checks |
| Full text · PDF | https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf |
| Fascicle draft | https://cs.stanford.edu/~knuth/fasc8a.ps.gz |
| Lean 4 proof | https://github.com/kim-em/KnuthClaudeLean |
| Formal statement | https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/Paper/ClaudesCycles.lean |
| Even-m follow-up | https://github.com/no-way-labs/residue |

Provenance of the construction: Knuth posed the problem (empirically solved for 4 <= m <= 16 by search). Filip Stappers prompted Claude Opus 4.6, which worked through 31 scripted explorations; the program that emerged (exploration 31) was tested by Stappers for all odd 3 <= m <= 101. Knuth wrote the proof for all odd m > 1. Postscripts credit: Exocija (a simpler rule), Ho Boon Suan with GPT models (even m >= 8, closed form plus a 14-page proof), and Keston Aquino-Michaels (multi-agent construction for even and odd m).

## Abstract & Main Result

The digraph has vertices (i,j,k) in (Z/mZ)^3 and three out-arcs per vertex, to (i+1,j,k), (i,j+1,k), (i,j,k+1). The task is to partition all 3m^3 arcs into three directed Hamiltonian cycles, each of length m^3, for m > 2 (m = 2 is impossible: Aubert and Schneider, J. Combin. Theory Ser. B 32 (1982), 347-349).

Results recorded in the note:

- Odd m > 1: an explicit rule (below) yields three arc-disjoint Hamiltonian cycles; proved by Knuth.
- Classification: Claude-like decompositions are valid for all odd m exactly when their m = 3 data generalize (theorem below).
- Counts at m = 3: 11,502 Hamiltonian cycles; 1,012 generalize to m = 5; 996 generalize to both m = 5 and m = 7 (hence to all odd m > 1). Of 4,554 decompositions at m = 3, exactly 760 use only generalizable cycles, giving 760 valid Claude-like decompositions for all odd m > 1; 136 stay generalizable under the coordinate rotation (i,j,k) -> (j,k,i); none is invariant under all three cyclic rotations.
- Even m: resolved later by other AI-assisted constructions (m >= 8 by a GPT-based closed form and proof; a simpler general construction by Aquino-Michaels). Lean's formal-conjectures entry records odd, m = 2 impossible, and even m > 2.

## Formal Mathematical Statements

Setting: s = (i + j + k) mod m. At each vertex a permutation word d = d[0]d[1]d[2] over {0,1,2} is chosen; character d[c] is the axis (0 = i, 1 = j, 2 = k) that cycle c increments mod m.

Knuth's odd-m word rule (as found by Claude):

    d(i,j,k) = "012"   if s = 0     and j = m-1
             = "210"   if s = 0     and j < m-1
             = "210"   if s = m-1   and i = 0
             = "120"   if s = m-1   and i > 0
             = "201"   if 0 < s < m-1 and i = m-1
             = "102"   if 0 < s < m-1 and i < m-1

Explicit cycle rules (what each cycle bumps):

    cycle 0:  s = 0      -> bump i if j = m-1, else k
              0<s<m-1    -> bump k if i = m-1, else j
              s = m-1    -> bump k if i = 0,   else j
    cycle 1:  s = 0      -> bump j
              0<s<m-1    -> bump i
              s = m-1    -> bump k if i > 0,   else j
    cycle 2:  s = 0      -> bump i if j < m-1, else k
              0<s<m-1    -> bump k if i < m-1, else j
              s = m-1    -> bump i

Theorem A (odd m). For every odd m > 1 the three cycles above are Hamiltonian, and together they use each of the 3m^3 arcs exactly once. Key step for cycle 0: i changes only at s = 0, j = m-1, so the vertices with fixed i are visited consecutively (m^2 per value); within i = 0 successive s = 0 visits advance k by 2 mod m, which covers all residues iff m is odd.

Definition. A decomposition is Claude-like if d depends only on the predicates (i = 0, i = m-1), (j = 0, j = m-1), (s = 0, s = m-1), equivalently on x' where 0' = 0, (m-1)' = 2, otherwise 1.

Theorem B (classification, Knuth). A Claude-like decomposition is valid for all odd m > 1 if and only if each of its three sequences (cycles) for m = 3 is generalizable. Counts: see above (996 cycles, 760 decompositions).

Simpler odd rule (Exocija, solution number 369 of the 760; depends only on s and j):

    s = 0     -> j = m-1 ? "201" : "021"
    s = m-1   -> j = 0   ? "102" : "120"
    otherwise -> "012"

Lean target (Kim Morrison): ClaudesCycles.hamiltonian_arc_decomposition.

## Proof & Construction Architecture

1. Discovery: Claude, driven by Stappers over 31 explorations, converged on a rule where the permutation word depends only on a few boundary predicates of (i, j, s). Exploration 31 is the rule above.
2. Reduction: the three cycles are read off character-by-character from the word (cycle c bumps axis d[c]). Arc-disjointness is immediate because at each vertex d is a permutation of {0,1,2}, so each of the three out-arcs is assigned to exactly one cycle.
3. Hamiltonicity: for each cycle, Knuth tracks the first-return map on diagonal layers s = const and shows it behaves as a skew rotation. For cycle 0, the structure is "blocks of constant i", then a step-by-2 rotation in k at i = 0 whose transitivity requires m odd.
4. Generalization: the Claude-like classification reduces validity for all odd m to a finite check at m = 3 (generalizability of each cycle), explaining the 996 / 760 counts.
5. Formalization: Kim Morrison's Lean 4 development (posted 2026-03-04) proves the odd-m decomposition and is checked with Comparator against the fixed Challenge statement.

## Formalization & Verification Status

- Lean 4 v4.28.0 with Mathlib: kim-em/KnuthClaudeLean formalizes Knuth's proof for all odd m > 1. Verified with Comparator against Challenge.lean (ClaudesCycles.hamiltonian_arc_decomposition); axioms limited to propext, Quot.sound, Classical.choice.
- Statement tracked in google-deepmind/formal-conjectures (FormalConjectures/Paper/ClaudesCycles.lean): odd case points to the Lean proof above, m = 2 impossibility cited, even m > 2 recorded as later resolved.
- Computational: Stappers tested the rule for odd 3 <= m <= 101.
- Peer review: none; the note is unrefereed.

## In-Browser Witness & Illustration

Source of truth: the plate's getNotesHTML().

Witness (computed by the page, exact):

- For m in {3, 5, 7, 9, 11} the page applies exactly the word rule above (same six cases).
- Each cycle is walked from (0,0,0). Checks: it visits m^3 distinct vertices, returns to the origin, and the three cycles together use exactly 3m^3 distinct directed arcs with zero duplicates.
- Readout shown: m^3 vertices per circuit; 3m^3 directed arcs, duplicates 0.
- This is a finite check for five values of m. It is not a proof for all odd m; the general argument is in the note and the Lean proof.

Illustration only (not a proof object):

- Each circuit is drawn as a rounded glass capillary through the same lattice, with a bright crest following a bead and chevrons marking arc direction; corners are smoothed by a quadratic B-spline.
- A wrap-around arc (coordinate m-1 to 0) leaves one face and re-enters the opposite face along an external elbow. These elbows are a drawing convention for a torus in a cube, not extra edges.
- Dragging a bead scrubs the common edge index of all three circuits.

Sonification (illustration): three voices at 165, 247.5 and 371.25 Hz follow their cycle; each voice weight depends on the axis of its current arc (1, 0.72, 0.46 for e0, e1, e2) with a smooth blend near vertices; harmonics 1, 3, 5 of 110 Hz form the body; a shared limiter bounds the mix.

## Caveats & Scope Boundaries

- The rule is for odd m only; m = 2 is impossible, and even m > 2 needs different constructions (found afterwards by other systems).
- The note is unrefereed; assurance comes from Knuth's proof, testing to m = 101, and the Lean formalization.
- The 760 / 996 counts are exhaustive searches at m = 3 (with generalization tests at m = 5, 7) within the Claude-like class, not statements about all decompositions.
- The plate's five-value finite check is an illustration and independent sanity test, not evidence of generality beyond the cited proofs.
- Dates: 2026-02-28 original; 2026-04-14 revision. The AI contributions are attributed as described in the note: the rule by Claude Opus 4.6, the proof by Knuth.

## BibTeX

```bibtex
@misc{Knuth2026ClaudesCycles,
  author       = {Donald E. Knuth},
  title        = {{Claude's Cycles}},
  howpublished = {Stanford Computer Science Department technical note},
  year         = {2026},
  month        = feb,
  note         = {Dated 28 February 2026; revised 14 April 2026},
  url          = {https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf}
}
```
