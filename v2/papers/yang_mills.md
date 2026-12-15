---
id: "yang_mills"
plate: 42
title: "Confining Flux Tubes"
paper_title: "Third statement by the Shepherding Committee on quantum Yang-Mills theory (9 November 2026)"
paper_url: "https://www.kitp.ucsb.edu/sites/default/files/3rd-Statement-About-Quantum-YangMills-Theory_Nov-9.pdf"
source_url: "https://github.com/yang-mills-group/YM/blob/main/docs/assessment-1.pdf"
source_locator: "Assessment 1 (10 Nov 2026): summary on p. 1; Theorems 4.1, 5.1, 6.1 and 7.1; Part II (Section 9) for the checks. The KITP statement of 9 Nov 2026 is a one-page pointer. No figure captions found in the extracted text of either PDF; a later part of the assessment was only partly read. Status is as of 9-10 Nov 2026."
paper_title_2: "OpenAI announcement: building scientific understanding with academic communities"
paper_url_2: "https://openai.com/index/building-scientific-understanding-with-academic-communities/"
date: "2026-10-26"
date_2: "2026-11-09"
lab: "OpenAI"
lab_code: "OPENAI"
system: "Internal OpenAI models"
ai_role: "OpenAI reports internal models produced a natural-language proof (9 September 2026) and a Lean formalization (completed 16 October 2026). OpenAI did not release the AI-written proof manuscript; an outside group of physicists and mathematicians wrote its own account from the Lean submission."
releases:
  - {"date":"2026-09-09","event":"Natural-language Yang-Mills existence proof obtained (per OpenAI)"}
  - {"date":"2026-10-16","event":"Lean formalization completed (per OpenAI)"}
  - {"date":"2026-10-26","event":"OpenAI announces the result and engagement with an outside group"}
  - {"date":"2026-10-28","event":"Lean submission archived by the review group (the group's repository also gives 27 October)"}
  - {"date":"2026-11-09","event":"Third statement by the Shepherding Committee (KITP)"}
  - {"date":"2026-11-10","event":"Assessment 1 released in the group repository"}
authors:
  - "Shepherding Committee on Quantum Yang–Mills Theory (statement)"
  - "OpenAI (submission)"
venue: "OpenAI announcement; KITP committee statement; GitHub repositories of the review group (yang-mills-group)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4.32.0 formalization submitted to an outside group; the group reports a clean rebuild, axiom audit and comparator pass, and a kernel replay of part of the project's declarations."
status: "Group assessment: the Lean submission proves a Wightman-axiom QFT arises as a scaling limit of 4D Wilson lattice gauge theory for any compact simple gauge group; uniqueness of the limit, a unique vacuum and the mass gap are not proved; the Millennium Prize problem is not certified solved."
domain: "Mathematical physics"
plate_url: "https://aimath.lookmom.art/v2/#yang_mills"
dossier_url: "https://aimath.lookmom.art/v2/papers/yang_mills.md"
mcp_resource: "aimath://paper/yang_mills"
---

# Existence of a quantum Yang–Mills theory as a lattice scaling limit (Plate 42, "Confining Flux Tubes")

One-line result: OpenAI's Lean submission, assessed by an outside committee, proves that a Wightman-type relativistic quantum field theory can be obtained as a scaling limit of four-dimensional Wilson lattice gauge theory for any compact simple gauge group; it does not prove a mass gap, a unique vacuum or uniqueness of the limit.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 42 of 65 |
| Plate title | Confining Flux Tubes |
| Plate date | 2026-10-26 (OpenAI announcement); committee statement 2026-11-09 |
| Lab / system | OpenAI internal models |
| Field | Mathematical physics |
| Venue / form | Announcement, committee statement and group repositories |
| DOI | none |
| arXiv | none |
| Peer review | none in the journal sense; the Shepherding Committee and a review group issued assessments |
| Paper | https://www.kitp.ucsb.edu/sites/default/files/3rd-Statement-About-Quantum-YangMills-Theory_Nov-9.pdf |
| Full text · primary link | https://www.kitp.ucsb.edu/sites/default/files/3rd-Statement-About-Quantum-YangMills-Theory_Nov-9.pdf |
| OpenAI announcement | https://openai.com/index/building-scientific-understanding-with-academic-communities/ |
| Review group repository | https://github.com/yang-mills-group/YM |
| Archived Lean submission | https://github.com/yang-mills-group/OpenAI-YM-20261028 |
| Assessment 1 | https://github.com/yang-mills-group/YM/blob/main/docs/assessment-1.pdf |
| Source guide | https://github.com/yang-mills-group/YM/blob/main/docs/assessment-1.pdf — summary (first page); Theorem 4.1 (fixed-volume UV limit), Theorem 5.1 (subsequential infinite-volume limit), Theorem 6.1 (reconstruction of the component theories), Theorem 7.1 (trace asymptotic); Part II, Section 9 (how the formal proof was checked). Check scope: https://github.com/yang-mills-group/YM/blob/main/submissions/openai-20261028/docs/checks.md. No figure captions were found in the extracted text; the later sections were only partly read. |
| Authors (credited) | OpenAI (submission); Shepherding Committee (Douglas, Gross (chair), Jaffe, Klebanov, Nekrasov) for the statement |

Status sources: the committee's third statement of 9 November 2026, the group's Assessment 1 (10 November 2026) and README, and OpenAI's announcement of 26 October 2026. The group's repository (README updated 25 November 2026) also lists a later OpenAI submission dated 4 November 2026 and further assessments; these are not summarized here, and the status below is as of 9-10 November 2026.

## Abstract & Main Result

OpenAI reports that its models produced a natural-language proof on 9 September 2026 and a Lean formalization completed on 16 October, and that the scope of its claim is the rigorous existence of certain interacting four-dimensional quantum field theories with gauge fields and fermions (including QCD and a grand-unified completion of the Standard Model), building on Balaban's approach, with pure Yang–Mills existence as a subproblem. OpenAI chose not to release the AI-written proof manuscript; the outside group wrote its own account.

The group's assessment (its stated opinion, 10 November 2026): the submission proves that a relativistic QFT satisfying the Wightman axioms can be constructed as a scaling limit of 4D Wilson lattice gauge theory for any simple compact gauge group. The limit is a subsequential limit decomposed into pure phases, each satisfying the Osterwalder–Schrader axioms, and Osterwalder–Schrader reconstruction is proved in the submission. It does not prove uniqueness of the infinite-volume limit, uniqueness of the vacuum, or a mass gap, and the group does not certify the Jaffe–Witten Millennium Prize problem as solved.

## Formal Mathematical Statements

Wilson lattice gauge theory for a compact simple group $G$ on a lattice with spacing $a$ and gauge coupling $g$ is the probability measure on link configurations proportional to $\exp\bigl(-\tfrac1{g^2}\sum_p\operatorname{Re}\operatorname{tr}(1-U_p)\bigr)$, with the sum over plaquettes $p$.

Millennium problem (Jaffe–Witten): for every compact simple $G$, construct a quantum Yang–Mills theory on $\mathbb R^4$ satisfying axioms of Wightman or Osterwalder–Schrader type, and prove a mass gap $\Delta>0$.

Lean theorem (repository): `YangMills.jointExistence` proves `JointExistence`, which covers Wilson lattice limits, Wightman reconstruction, an all-orders separated operator product expansion, and a non-freeness test: a grade-four field with a positive short-distance coefficient equal to three times the real Lie-algebra dimension divided by $\pi^4$, after multiplication by $r^8\log^2(1/r)$.

## Proof & Construction Architecture

The committee and group describe a lattice route: construct continuum limits of the lattice measures along a subsequence, show every limit satisfies the Osterwalder–Schrader axioms and decompose it into pure phases, then reconstruct a Wightman theory. The submission follows the renormalization-group framework associated with Balaban. The assessment says it does not draw on the separate informal proof manuscript; the group used the Lean sources, with OpenAI's Astra model assisting in digesting them. The assessment says the construction follows Balaban's approach with improvements, and that it does not claim to fully understand the proof yet.

## Formalization & Verification Status

- Lean 4.32.0. The assessment reports a clean rebuild (9,470 modules, about 184 minutes, macOS arm64), an axiom audit, and a Comparator pass on `YangMills.jointExistence` (30 October 2026) using only the three standard axioms.
- Its inventory covers all 250,319 project declarations; the verifier re-checked the 100,168 declarations on which 17 principal results depend. The recorded Comparator runs used macOS development mode without Linux isolation or an external kernel.
- The assessment itself voices concerns about the quality of the Lean code, which has many declarations outside the main dependency tree.
- The Lean artifact was submitted on 27 or 28 October 2026 (the group's documents give both dates).
- The group's formal checks verify propositions the group wrote in Lean; the assessment says human review is still needed that definitions express the intended physics.
- The committee's statements and group's assessments are expert opinion, not peer review of a journal paper.

## In-Browser Witness & Illustration

The mathematically important distinction is between constructing some interacting QFT as a limit of lattice theories, which is what the assessment says is proved, and proving the mass gap, which asserts that the lowest nonzero energy is bounded below by $\Delta>0$. For a compact group, a single plaquette integral is an explicit finite object, but existence of a continuum limit involves infinitely many lattice scales and cannot be illustrated by one lattice configuration. The subsequential-limit caveat means uniqueness of the resulting theory is a separate open point.

## Caveats & Scope Boundaries

- No mass gap, no uniqueness of the infinite-volume limit and no unique vacuum are claimed.
- The committee's wording is an assessment of the Lean submission, not a certification that the Millennium Prize problem is solved.
- The OpenAI announcement scope (QCD and a grand-unified completion) is broader than the assessed Lean statement for pure gauge theory.
- The plate date is the announcement date; the formalization date, submission date and the committee's statement fall on different days.
- Later submissions and assessments are outside this dossier.

## BibTeX

```bibtex
@misc{KITP2026YMStatement3,
  author = {{Shepherding Committee on Quantum Yang--Mills Theory}},
  title  = {3rd Statement About Quantum Yang--Mills Theory},
  year   = {2026},
  month  = nov,
  howpublished = {KITP, University of California, Santa Barbara},
  url    = {https://www.kitp.ucsb.edu/sites/default/files/3rd-Statement-About-Quantum-YangMills-Theory_Nov-9.pdf}
}
```
