---
id: "langton_ant"
plate: 108
title: "Three Ants, One Hem"
paper_title: "Langton’s ant need not build a highway"
paper_url: "https://hexagonmath.org/2612.04270v1"
paper_title_2: "Two smaller seeds for the expanding spiral of Langton’s ant"
paper_url_2: "https://hexagonmath.org/2612.04807v1"
date: "2026-12-17"
date_2: "2026-12-20"
lab: "University of Zurich"
lab_code: "ACADEMIC"
system: "OpenAI Codex (GPT-6, GPT-6.2 and GPT-6.3 Astra) and Anthropic Claude (Fable 5.1, Fable 5.2 and Opus 5.5)"
ai_role: "Benjamin Gundersen credits a GPT-6.3 Astra Codex agent with finding the first counterexample and describes Codex and Claude contributions to the search, proof, Lean work, checks and exposition. In a separate note Ryo Morihara credits Codex with the smaller seeds, formal proofs and manuscript under his direction."
releases:
  - {"date":"2026-12-17","event":"Gundersen published the counterexample, paper and Lean development in release v1.0.0 at 00:22:53 UTC"}
  - {"date":"2026-12-18","event":"Release v1.0.1 changed the problem statement’s Markdown formatting, not the board or proof"}
  - {"date":"2026-12-19","event":"Gundersen’s preprint appeared on Hexagon as 2612.04270v1"}
  - {"date":"2026-12-20","event":"Ryo Morihara released two smaller seeds in v1.0.0 at 09:48:07 UTC and posted the separate note 2612.04807v1"}
authors:
  - "Benjamin Gundersen"
venue: "Hexagon 2612.04270v1, 13 pages; follow-up by Ryo Morihara, Hexagon 2612.04807v1, 3 pages"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Both releases include Lean 4 sources. Morihara’s argument uses Gundersen’s reference development. The studio reproduced the finite calculations, not the Lean builds."
status: "Preprints with author-supplied formalizations. No independent peer review claimed. The two smaller seeds are upper bounds, not claimed minima."
domain: "Discrete dynamical systems"
plate_url: "https://aimath.lookmom.art/#langton_ant"
dossier_url: "https://aimath.lookmom.art/papers/langton_ant.md"
mcp_resource: "aimath://paper/langton_ant"
source_url: "https://raw.githubusercontent.com/404RubberDuck/langton-ant/01ecfa1ae4ef170b127efa94d3532e246b116d4d/paper.pdf#page=2"
source_locator: "Gundersen, v1.0.1: Theorem 1 and the lap construction, pp. 1–3; visit comparison and induction, pp. 4–9; exclusion of periods and AI use, p. 10; grid and checks, Appendices A–B. Morihara, v1.0.0: bounds, p. 1; synchronization certificates, p. 2; bit masks and AI use, p. 3."
---

# Langton’s ant need not build a highway (Plate 108, "Three Ants, One Hem")

One-line result: Benjamin Gundersen reports a 741-black-square start whose turns are never eventually periodic. Ryo Morihara gives two smaller starts, with 385 and 487 black squares, that join the same walk after different delays.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 108 of 125 |
| Plate title | Three Ants, One Hem |
| Author of the counterexample | Benjamin Gundersen |
| Contributor of the separate follow-up | Ryo Morihara |
| Field | Discrete dynamical systems |
| Timeline date | 17 December 2026 · first public repository release |
| Full text · Gundersen, v1.0.1, 13 pages | https://raw.githubusercontent.com/404RubberDuck/langton-ant/01ecfa1ae4ef170b127efa94d3532e246b116d4d/paper.pdf |
| PDF SHA-256 · Gundersen | 78bab080e516cf5768224f637afdd0344777e1610ed1b9c9da4fdf889189afb6 |
| First release | https://github.com/404RubberDuck/langton-ant/releases/tag/v1.0.0 |
| Hexagon edition and disclosure | https://hexagonmath.org/2612.04270v1 |
| Reference board | https://github.com/404RubberDuck/langton-ant/blob/01ecfa1ae4ef170b127efa94d3532e246b116d4d/board.txt |
| Lean statements | https://github.com/404RubberDuck/langton-ant/blob/01ecfa1ae4ef170b127efa94d3532e246b116d4d/lean/Corner/Main.lean |
| Gundersen · licence | https://github.com/404RubberDuck/langton-ant/blob/01ecfa1ae4ef170b127efa94d3532e246b116d4d/LICENSE |
| Full text · Morihara, v1.0.0, 3 pages | https://raw.githubusercontent.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/47ff1c515c4c5efb339c5fdc35b2dc7b91e722b5/paper.pdf |
| PDF SHA-256 · Morihara | 256d8a7e6a951d03bccf93a1541ab5343cac53e0d5f2d3f7e803cc49530331f9 |
| Follow-up release | https://github.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/releases/tag/v1.0.0 |
| Follow-up Hexagon edition | https://hexagonmath.org/2612.04807v1 |
| Seed A · coordinates and pose | https://github.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/blob/47ff1c515c4c5efb339c5fdc35b2dc7b91e722b5/ancestors/s7-42x52-385-17542.json |
| Seed B · coordinates and pose | https://github.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/blob/47ff1c515c4c5efb339c5fdc35b2dc7b91e722b5/ancestors/s9-42x46-487-18487.json |
| Follow-up Lean sources | https://github.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/tree/47ff1c515c4c5efb339c5fdc35b2dc7b91e722b5/reference/lean |
| Morihara · licence | https://github.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/blob/47ff1c515c4c5efb339c5fdc35b2dc7b91e722b5/LICENSE |
| Both manuscripts and their figures · CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

An ant on a square grid turns right on white and left on black, flips the square it is leaving, then advances one step. On an initially white board, it eventually repeats a sequence of 104 turns that carries it along a diagonal strip. Would changing finitely many starting colours always leave this eventual behaviour intact?

Gundersen’s board gives a different outcome. The ant follows a widening square spiral. Its four sides grow in regular increments, yet no fixed block of turns repeats forever. Morihara starts from two different, smaller boards. Both walks eventually join Gundersen’s spiral.

## Formal Mathematical Statements

Number the laps from zero. In coordinates increasing east and north, the reference ant starts at $(-8,40)$ facing north. Lap $k$ starts at $(-8-2k,40+2k)$ facing north, at step $64k^2+2424k$. It lasts $2488+128k$ steps.

Write $a(t)$ for the turn made at step $t$. The nonperiodicity claim says that for every positive integer $P$, there are arbitrarily late steps $t$ for which $a(t+P)\ne a(t)$.

The 385-square seed occupies a $42\times52$ rectangle and starts at $(7,-15)$ facing north. The 487-square seed occupies a $42\times46$ rectangle and starts at $(13,-16)$ facing west. Their turn sequences agree with the reference from its step zero after delays of 17,542 and 18,487 steps, respectively.

## Proof & Construction Architecture

Gundersen compares visits to individual squares on consecutive laps. The turns read at a square on the longer lap match the list read at a partner square on the preceding lap. To find the partner, add 2 to each negative coordinate and subtract 2 from each nonnegative coordinate. Only visits to a square can change its colour. The proof uses a finite first lap and an induction to account for the four extra 32-step stretches on each successive circuit.

Growing lap lengths alone do not exclude a periodic turn sequence. For any proposed period $P$, a sufficiently long side contains $P$ consecutive copies of a 32-turn block before the corner. The sixteenth turn of the first copy differs from the sixteenth turn of the corner, exactly $32P$ steps later. Somewhere among those 32 intervals of length $P$ the turns must differ.

For the smaller boards, matching position and direction is not enough: an unseen colour difference could still change a future turn. Morihara closes the set of differing squares under the partner map and checks that the reference ant visits none of that closed set on lap zero. By the visit comparison, a visit on any later lap would force a visit on lap zero.

## Formalization & Verification Status

Gundersen supplies the Lean statements `Ant.theorem1` and `Ant.not_highwayConjecture`. The follow-up supplies synchronization and nonperiodicity proofs in the namespaces `Spiral385x17542` and `Spiral487x18487`, using the earlier development. The two papers give separate accounts of the AI contributions.

## In-Browser Witness & Illustration

At the reference start the board has 741 black squares. Lap zero visits 1,277 distinct sites and leaves 873 black squares: an enlarged copy of 773 plus 100 extras. Starting with the partners of those extras and iterating the partner map gives 1,012 sites, all missed on lap zero.

The follow-up has a different exclusion test. At synchronization the two other boards still differ from the reference at 916 and 1,079 sites. Including those sites themselves, their partner closures have sizes 1,417 and 1,502, with no intersection with the sites visited on lap zero.

The independent offline check in `tools/check_langton.py` reconstructs all three source grids and checks these counts. After the two delays it compares 882,400 turns per seed over 100 reference laps. It does not check the infinite induction.

## Caveats & Scope Boundaries

The conjecture concerns every finite initial black set. The result does not change what happens on the all-white board. Neither follow-up bound is claimed optimal: the seed with fewer black squares has the larger bounding rectangle.

The full-text links identify the authors’ repository PDFs. The later Hexagon editions are separate files. In particular, the Hexagon version of Gundersen’s paper adds a discussion of earlier work on a six-colour variant on page 2.

## BibTeX

```bibtex
@misc{Gundersen2026Ant,
  author = {Benjamin Gundersen},
  title = {Langton's ant need not build a highway},
  year = {2026},
  howpublished = {Hexagon 2612.04270v1},
  url = {https://hexagonmath.org/2612.04270v1}
}

@misc{Morihara2026Seeds,
  author = {Ryo Morihara},
  title = {Two smaller seeds for the expanding spiral of Langton's ant},
  year = {2026},
  howpublished = {Hexagon 2612.04807v1},
  url = {https://hexagonmath.org/2612.04807v1}
}
```
