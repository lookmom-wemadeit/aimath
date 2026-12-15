---
id: "flt_lean4"
plate: 31
title: "Fermat In Lean"
paper_title: "Formalizing Fermat's Last Theorem"
paper_url: "https://www.anthropic.com/research/formalizing-fermats-last-theorem"
paper_title_2: "FLT: Anthropic has beaten me to it"
source_url: "https://www.anthropic.com/research/formalizing-fermats-last-theorem"
source_locator: "Anthropic post: figure 'Time progression of FLT formalization' and the milestone-graph figure; repository README and PROOF-PATH.md for the statement and route. The chart image file itself was not inspected."
paper_url_2: "https://xenaproject.wordpress.com/2026/09/04/flt-anthropic-has-beaten-me-to-it/"
date: "2026-09-04"
date_2: "2026-09-04"
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude (internal research model)"
ai_role: "An internal Anthropic research model, run in a multi-agent Claude Code harness on the Prove2Me platform, wrote the Lean 4 formalization largely autonomously over about 11 days, under high-level direction from Tianyi Peng; Anthropic reports human input was limited to occasional high-level instructions."
releases:
  - {"date":"2026-09-04","event":"Anthropic announcement, source repository and excerpts PDF; Xena Project commentary"}
authors:
  - "Tianyi Peng (project director, Anthropic and Columbia University)"
venue: "Anthropic research page and repository (research artifact); Xena Project commentary by Kevin Buzzard"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Complete Lean 4 / Mathlib development of Fermat's Last Theorem (all exponents n >= 3); axioms limited to propext, Classical.choice, Quot.sound; accepted by the Lean comparator and re-checked by the independent nanoda kernel."
status: "Machine-checked formalization released as a research artifact; no journal refereeing; Lean verification and expert commentary reported."
domain: "Number theory"
plate_url: "https://aimath.lookmom.art/v2/#flt_lean4"
dossier_url: "https://aimath.lookmom.art/v2/papers/flt_lean4.md"
mcp_resource: "aimath://paper/flt_lean4"
---

# Computer-checked proof of Fermat's Last Theorem in Lean 4 (Plate 31, "Fermat In Lean")

One-line result: A Lean 4 development of roughly 13 million lines, written by an AI system, formalizes the Wiles–Taylor–Wiles proof that $a^n+b^n=c^n$ has no solutions in positive integers for $n\ge3$.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 31 of 65 |
| Plate title | Fermat In Lean |
| Plate date | 2026-09-04 (Anthropic announcement and Xena Project post) |
| Lab / system | Anthropic / internal Claude research model |
| Field | Number theory |
| Venue / form | Anthropic research page, GitHub repository labelled a research artifact, excerpts PDF |
| DOI | none |
| arXiv | none for the formalization (the Prove2Me platform has its own preprint) |
| Peer review | none in the journal sense; Lean kernels plus public expert commentary |
| Paper | https://www.anthropic.com/research/formalizing-fermats-last-theorem |
| Full text · primary link | https://www.anthropic.com/research/formalizing-fermats-last-theorem |
| Source repository | https://github.com/anthropics/fermats-last-theorem |
| Route of the proof (repository) | https://github.com/anthropics/fermats-last-theorem/blob/main/PROOF-PATH.md |
| Expert commentary | https://xenaproject.wordpress.com/2026/09/04/flt-anthropic-has-beaten-me-to-it/ |
| Excerpts PDF | https://assets.claude.com/9e431dff043da6538d99d6c2d231b670aa3da263.pdf |
| Source guide | https://www.anthropic.com/research/formalizing-fermats-last-theorem — the post carries two original figures: a chart titled "Time progression of FLT formalization" and a directed graph of the platform's milestones in three colored sections. Statement and route: repository README and PROOF-PATH.md. |
| Prove2Me platform preprint | https://doi.org/10.48550/arXiv.2608.28433 |
| Authors (credited) | Tianyi Peng (Anthropic; Columbia University) |

Status sources: the Anthropic post and repository README for the verification and size statistics, the repository's route-of-the-proof file for the mathematical architecture, and the Xena Project post for independent expert commentary. The Lean code was not re-read or rebuilt for this dossier.

## Abstract & Main Result

Anthropic reports that an internal research model, driven by a multi-agent harness built on Claude Code and the Prove2Me platform, produced a complete formalization of Fermat's Last Theorem in Lean 4. The platform keeps a directed acyclic graph of theorems, separates statements from proofs, and attaches a natural-language description to each theorem; agents claim open nodes and prove them.

Reported figures: about 11 days of largely autonomous work; about 6 billion output tokens; about 13 million lines of Lean (the Xena Project post says over 13.4 million); 30,300 theorems proved, of which 29,500 are used in the final proof; 60,475 modules; more than five times the size of Mathlib. Early failed attempts are reported to account for about 7% of the non-boilerplate lines. The headline Lean statement is `fermat_last_theorem (n : ℕ) (hn : 3 ≤ n) (a b c : ℕ) (ha : 0 < a) (hb : 0 < b) (hc : 0 < c) : a ^ n + b ^ n ≠ c ^ n`, over positive natural numbers.

The proof formalized is the classical one (Frey, Serre, Ribet, Wiles, Taylor–Wiles), largely following Darmon–Diamond–Taylor, not the more modern route used by the Imperial College London FLT project.

## Formal Mathematical Statements

Fermat's Last Theorem. For every integer $n\ge3$ there are no positive integers $a,b,c$ with

$$a^n+b^n=c^n.$$

Reductions used (repository route file): since $4\mid n$ or an odd prime $p\mid n$ suffices, it is enough to treat $n=4$, $n=3$ and primes $p\ge5$. A counterexample for a prime $p\ge5$ (the proof treats nonzero integers at this step), normalized by $\gcd(a,b)=1$, $a\equiv3\pmod 4$, $2\mid b$, gives the Frey curve

$$E:\ y^2=x\,(x-a^p)\,(x+b^p).$$

The contradiction comes from four ingredients: irreducibility of $E[p]$ (Mazur), modularity of semistable curves (Wiles, Taylor–Wiles), level lowering (Ribet, Mazur–Ribet), and the vanishing $S_2(\Gamma_0(2))=0$ of weight-2 cusp forms of level 2.

## Proof & Construction Architecture

From the repository's route file (the Lean is stated there to be authoritative where prose and Lean differ):

1. Mathlib supplies $n=4$ and $n=3$. For a prime $p\ge5$ a counterexample yields a Frey package and a contradiction.
2. Irreducibility of $E[p]$: for $p\ge17$ a Mazur-style Eisenstein-ideal argument (modular curve $X_0(N)$, Néron model, cuspidal subgroup, Eisenstein quotient), described as the largest part of that step; the exponents $5,7,11,13$ are settled outright, by descent in $\mathbb Z[(1+\sqrt5)/2]$ for $p=5$ and by Kummer's theorem for regular primes (a port of the flt-regular project) for $7,11,13$.
3. Modularity: every semistable integral Weierstrass model is shown modular, using a Langlands–Tunnell lift constructed in the repository (the octahedral case needed), two Taylor–Wiles patching modularity-lifting theorems, and the 3–5 switch.
4. Level lowering to level 2 via a congruence-of-traces form of Ribet's theorem, and $S_2(\Gamma_0(2))=0$ proved from Mathlib alone.

The route file also records what each named theorem is proved to be: Mazur only for Frey curves, Langlands–Tunnell only for the octahedral case, lifting theorems only with level conditions, Ribet only for the Frey representation. These are exactly the strengths the proof needs, not the general theorems.

## Formalization & Verification Status

- Reported build: Lean 4.33.1, about 5.5 hours on 96 parallel jobs.
- Axioms: the three standard ones only (`propext`, `Classical.choice`, `Quot.sound`).
- Statement check: the Lean comparator reports the solution accepted against the Mathlib formulation of Fermat's Last Theorem.
- Independent kernel: the nanoda kernel re-checked about 1.05 million declarations.
- Kevin Buzzard reviewed the release, compiled and ran the comparator himself, and states that the development adds no new mathematics and that he manually inspected the non-mathematical lines.
- Not a journal-refereed result. The repository carries a research-artifact, not-maintained notice.

## In-Browser Witness & Illustration

The finite content closest to the statement is arithmetic: Pythagorean triples show that $n=2$ has solutions, while for $n\ge3$ the equation has none, and a search over a finite box can only fail to find solutions, which does not prove their absence. A browser illustration cannot re-check a development of this size.

## Caveats & Scope Boundaries

- Peer review is absent in the journal sense; assurance rests on the Lean kernels, comparator and expert reading of the statements.
- The size (about 13 million lines) makes human reading of the proof infeasible; trust is in the statement and in the kernels.
- The development formalizes an existing proof; it is not a new proof or a new mathematical result.
- Its architecture differs from the Imperial FLT project, which aims at a more modern route with different inputs.
- Figures (lines, tokens, days) come from the lab's announcement and repository.
- Buzzard's compile-and-comparator run and manual inspection are his own statement in the Xena post; they were not reproduced here.

## BibTeX

```bibtex
@misc{Anthropic2026FLT,
  author = {Peng, Tianyi and {Anthropic}},
  title  = {Formalizing {F}ermat's {L}ast {T}heorem},
  year   = {2026},
  howpublished = {Anthropic research page and GitHub repository},
  url    = {https://www.anthropic.com/research/formalizing-fermats-last-theorem}
}
```
