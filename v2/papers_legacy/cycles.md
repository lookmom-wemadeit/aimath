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
ai_role: "Filip Stappers ran Claude Opus 4.6 through a series of explorations; the program from exploration 31 gave the odd-m rule, which Stappers tested on odd m up to 101. Knuth solved m = 3 by hand beforehand, wrote the proof for odd m and classified the family of such rules."
releases:
  - {"date":"2026-02-28","event":"Original note"}
  - {"date":"2026-04-14","event":"Revised note with postscripts on even m, simpler rules and Lean"}
authors:
  - "Donald E. Knuth"
venue: "Stanford Computer Science Department note (unrefereed, 6 pages); revised 2026-04-14"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 (v4.28.0) with Mathlib proof for all odd m > 1 in kim-em/KnuthClaudeLean, checked with Comparator according to its README; the statement file in google-deepmind/formal-conjectures is a statement with links to proofs, not itself a proof."
status: "Unrefereed note. Odd m: rule found by Claude, proved by Knuth, formalized in Lean by Kim Morrison. Even m: later AI-assisted solutions reported in the postscripts, not independently verified here. m = 2 is impossible."
domain: "Combinatorics; Cayley digraphs; Hamiltonian cycle decompositions of (Z/mZ)^3"
source_url: "https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf#page=3"
source_locator: "Page 3: proof for cycle 0 and the rule table; p. 1 story, p. 2 program of exploration 31, p. 4 generalizable cycles and counts, p. 5 appendix and Postscript, p. 6 Postpostscript and references. No figures appeared in the extracted text, but extraction of p. 5 was flagged incomplete and page images were not checked."
plate_url: "https://aimath.lookmom.art/v2/#cycles"
dossier_url: "https://aimath.lookmom.art/v2/papers/cycles.md"
mcp_resource: "aimath://paper/cycles"
---

# Claude's Cycles: three Hamiltonian cycles in $(\mathbb{Z}/m\mathbb{Z})^3$

One-line result: an explicit local rule found by Claude Opus 4.6 splits the $3m^3$ directed arcs of the Cayley digraph on $(\mathbb{Z}/m\mathbb{Z})^3$ into three arc-disjoint directed Hamiltonian cycles for every odd $m > 1$, and Knuth proved it in his note and classified the family of such rules.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 4 of 13 |
| Plate title | Claude's Cycles |
| Lab / system | Anthropic / Claude Opus 4.6 |
| Original note | 2026-02-28 |
| Revision | 2026-04-14 (adds postscripts on the even case, simpler rules and Lean) |
| Venue | Stanford CS note, 6 pages |
| Peer review | None (unrefereed note) |
| Full text · PDF | https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf |
| Source guide | https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf#page=3 · p. 1 story and explorations; p. 2 program of exploration 31; p. 3 proof for cycle 0 and rule table; p. 4 generalizable cycles and counts; p. 5 appendix with cycles 1 and 2, and Postscript; p. 6 Postpostscript and references. No figures were seen in the extracted text; page images were not examined |
| Lean 4 proof | https://github.com/kim-em/KnuthClaudeLean |
| Formal statement | https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/Paper/ClaudesCycles.lean |
| Even-m follow-up | https://github.com/no-way-labs/residue (cited in the note; not inspected) |
| Not inspected | The even-m proofs and code cited in the postscripts; the formal-conjectures registry entry for even m |

Provenance as told in the note: Knuth posed the problem and solved $m = 3$. Filip Stappers found solutions empirically for $4 \le m \le 16$ and ran Claude Opus 4.6 through a series of explorations. The program of exploration 31, reached about an hour into the session, gave the rule below, and Stappers tested it for odd $m$ from 3 to 101. Knuth then wrote the proof. The postscripts credit several later contributions listed in the even-case notes below.

## Abstract & Main Result

The digraph has vertices $(i,j,k) \in (\mathbb{Z}/m\mathbb{Z})^3$ and three out-arcs per vertex, to $(i+1,j,k)$, $(i,j+1,k)$, $(i,j,k+1)$. The task is to partition all $3m^3$ arcs into three directed Hamiltonian cycles, each of length $m^3$. For $m = 2$ this is impossible (Aubert and Schneider, 1982).

Results in the note:

- Odd $m > 1$: an explicit rule (below). Knuth proves in detail that cycle 0 is Hamiltonian and says similar proofs apply to cycles 1 and 2; the appendix gives their visiting orders.
- Classification: among decompositions of the Claude-like form, Knuth counts those whose cycles generalize. At $m = 3$ there are 11,502 Hamiltonian cycles; 1,012 generalize to $m = 5$; 996 generalize to both $m = 5$ and $m = 7$. Of 4,554 decompositions at $m = 3$, exactly 760 use only generalizable cycles; 136 of these remain generalizable under the rotation $(i,j,k) \mapsto (j,k,i)$, and none is invariant under all three cyclic rotations.
- A simpler rule by Exocija is number 369 of the 760; Exocija found it by passing the problem between GPT 5.4 and Claude 4.6 Sonnet.
- Even $m$, per the postscripts: partial work by Stappers using OR-Tools CP-SAT; code by Ho Boon Suan (gpt-5.3-codex) for even $m \ge 8$, tested for 8 to 200 and some larger values; a 14-page proof by GPT-5.4 Pro whose transcript is linked; and a 20-page paper by Keston Aquino-Michaels with an even-$m$ decomposition simpler than Ho's. Knuth states that the even case is no longer in doubt; this guide did not check those proofs.

## Formal Mathematical Statements

Setting: $s = (i + j + k) \bmod m$. At each vertex a word $d = d[0]d[1]d[2]$, a permutation of $\{0,1,2\}$, says which axis ($0 = i$, $1 = j$, $2 = k$) each cycle $c$ increments.

Word rule (odd $m$):

- $d$ = `012` if $s = 0$ and $j = m-1$;
- $d$ = `210` if $s = 0$ and $j < m-1$;
- $d$ = `210` if $s = m-1$ and $i = 0$;
- $d$ = `120` if $s = m-1$ and $i > 0$;
- $d$ = `201` if $0 < s < m-1$ and $i = m-1$;
- $d$ = `102` if $0 < s < m-1$ and $i < m-1$.

Cycle rules (which coordinate each cycle increments):

- Cycle 0: $s = 0$: $i$ if $j = m-1$, else $k$; $0 < s < m-1$: $k$ if $i = m-1$, else $j$; $s = m-1$: $k$ if $i = 0$, else $j$.
- Cycle 1: $s = 0$: $j$; $0 < s < m-1$: $i$; $s = m-1$: $k$ if $i > 0$, else $j$.
- Cycle 2: $s = 0$: $i$ if $j < m-1$, else $k$; $0 < s < m-1$: $k$ if $i < m-1$, else $j$; $s = m-1$: $i$.

Claim (odd $m$). For every odd $m > 1$ these three cycles are Hamiltonian and together use each of the $3m^3$ arcs exactly once. Arc-disjointness follows because $d$ is a permutation at each vertex. For cycle 0, $i$ changes only when $s = 0$ and $j = m-1$, so the vertices with a given $i$ are visited consecutively, $m^2$ at a time; within $i = 0$ the successive visits at $s = 0$ advance $k$ by 2 modulo $m$, which reaches every residue exactly when $m$ is odd.

Claude-like decompositions depend only on the pattern of whether each coordinate is $0$, $m-1$ or neither. Knuth's classification is in terms of which cycles at $m = 3$ generalize, with the counts above.

Simpler odd rule (Exocija): $s = 0$: `201` if $j = m-1$, else `021`; $s = m-1$: `102` if $j = 0$, else `120`; otherwise `012`.

## Proof & Construction Architecture

1. Discovery: the rule came from the explorations run by Stappers with Claude; the program of exploration 31 gave the word rule.
2. Arc-disjointness: immediate from the word rule.
3. Hamiltonicity of cycle 0: block structure by the value of $i$, then the step-by-2 argument at $i = 0$ above. Cycles 1 and 2: visiting orders are listed in the appendix and the note says similar proofs can be carried out.
4. Generalization: computer enumeration at $m = 3$, with tests at $m = 5$ and $m = 7$, gives the counts of generalizable cycles and decompositions.
5. Formalization: Kim Morrison's Lean development was posted on 4 March 2026 according to the note.

## Formalization & Verification Status

- Lean 4 v4.28.0 with Mathlib: the repository `kim-em/KnuthClaudeLean` has a fixed `Challenge.lean` statement, about 1,600 lines in `Basic.lean`, and states that it is checked with Comparator; the theorem is `ClaudesCycles.hamiltonian_arc_decomposition`, with axioms limited to propext, Quot.sound and Classical.choice, per its README. This guide did not rebuild it.
- The `formal-conjectures` file is a statement file (with `sorry`) plus `formal_proof` links: the odd case links to KnuthClaudeLean, the even case to a registry entry that was not inspected, and the $m = 2$ impossibility is cited to Aubert and Schneider.
- Computation: Stappers tested the rule for odd $m$ from 3 to 101.
- Peer review: none. The note is unrefereed; this is separate from the formal status above.

## In-Browser Witness & Illustration

This section describes the studio plate, not the note.

Witness (computed by the page, exact):

- For $m \in \{3,5,7,9,11\}$ the page applies the word rule above, walks each cycle from $(0,0,0)$ and checks that it visits $m^3$ distinct vertices and returns to the start, and that the three cycles together use $3m^3$ distinct arcs.
- This is a finite check for five values of $m$ and not a proof for all odd $m$.

Illustration only (not a proof object):

- Each cycle is drawn as a tube through the lattice; wrap-around arcs are drawn as external elbows, which is a drawing convention for a torus in a cube.
- Sonification: three voices follow the three cycles. This is decoration, not data.

## Caveats & Scope Boundaries

- The rule is for odd $m$. The even case needs different constructions, reported in the postscripts and not verified here.
- The note is unrefereed. Assurance comes from Knuth's argument, the tests up to $m = 101$, and the Lean development as described in its README.
- The counts 996 and 760 refer to the Claude-like class, found by exhaustive search at $m = 3$ and tested at $m = 5, 7$; they are not statements about all decompositions.
- The Lean statement file lists links to proofs; it does not itself contain the proofs.
- The note credits the rule to Claude Opus 4.6 and the proof to Knuth, with Stappers running the explorations.

## BibTeX

```bibtex
@misc{Knuth2026ClaudesCycles,
  author       = {Donald E. Knuth},
  title        = {{Claude's Cycles}},
  howpublished = {Stanford Computer Science Department note},
  year         = {2026},
  month        = feb,
  note         = {Dated 28 February 2026; revised 14 April 2026},
  url          = {https://cs.stanford.edu/~knuth/papers/claude-cycles.pdf}
}
```
