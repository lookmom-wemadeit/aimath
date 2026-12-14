---
id: "gauss_pnt"
plate: 7
title: "The Prime Stair"
source_url: "https://math-inc.github.io/strongpnt/blueprint/strong_pnt.html"
source_locator: "Blueprint section 5, Theorem 621 (Strong_PNT, statement for the Chebyshev function); dependency-graph figure at blueprint/dep_graph_document.html and the repository README's blueprint screenshot; the announcement page contains no figures or caption; Lean build not run"
paper_title: "Introducing Gauss, an agent for autoformalization"
paper_url: "https://www.math.inc/gauss"
paper_title_2: "Strong PNT (Lean project, blueprint and repository)"
paper_url_2: "https://github.com/math-inc/strongpnt"
date: "2025-09-10"
date_2: "2025-09-05"
lab: "Math Inc."
lab_code: "MATHINC"
system: "Gauss Agent"
ai_role: "Gauss, an autoformalization agent, generated Lean 4 code and proofs for four of the project's modules from natural-language scaffolding supplied by human mathematicians and under human supervision; two further modules and the zero-free-region input were adapted from an existing human-written Lean project."
releases:
  - {"date":"2025-09-05","event":"Repository math-inc/strongpnt created on GitHub (creation date per the GitHub page)"}
  - {"date":"2025-09-10","event":"Announcement of the completed Strong PNT formalization (date as reported by a third-party timeline; the Math Inc. page itself carries no date)"}
authors:
  - "Math Inc. (Gauss)"
venue: "Company announcement and open Lean repository (no journal paper)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 formalization with a blueprint. The repository states the theorem for the Chebyshev function $\\psi$ and reports no remaining sorry in the checked modules; Lean's kernel is the verifier, and the exact statement should be compared by humans with the intended theorem."
status: "Reported by the company; not peer reviewed. Source code is public, so the claim is checkable by building the repository."
domain: "Analytic number theory"
plate_url: "https://aimath.lookmom.art/v2/#gauss_pnt"
dossier_url: "https://aimath.lookmom.art/v2/papers/gauss_pnt.md"
mcp_resource: "aimath://paper/gauss_pnt"
---

# Strong Prime Number Theorem formalized in Lean with Gauss (Plate 7, "The Prime Stair")

One-line result: Math Inc. reports that its agent Gauss completed, in about three weeks, a Lean 4 formalization of the Strong Prime Number Theorem with de la Vallee Poussin error term for the Chebyshev function, a challenge that had been posed publicly in January 2024.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 7 of 65 |
| Plate title | The Prime Stair |
| Plate date | 2025-09-10 (announcement; approximate, see source note) |
| Lab / system | Math Inc. / Gauss agent |
| Field | Analytic number theory |
| Venue / form | Company blog post and public Lean repository; not a journal article |
| DOI / arXiv | none |
| Peer review | No |
| Paper | https://www.math.inc/gauss |
| Full text · primary link | https://www.math.inc/gauss |
| Repository (Lean source) | https://github.com/math-inc/strongpnt |
| Blueprint | https://math-inc.github.io/strongpnt/blueprint |
| Source guide | https://math-inc.github.io/strongpnt/blueprint/strong_pnt.html : blueprint section 5, Theorem 621 "Strong PNT", stated for $\sum_{n\le x}\Lambda(n)$ (the Chebyshev function). Dependency graph: https://math-inc.github.io/strongpnt/blueprint/dep_graph_document.html ; the repository README also embeds a screenshot of it (https://github.com/math-inc/strongpnt/blob/main/blueprint/blueprint_screenshot.png). The Math Inc. announcement page has no figures; the repository's Lean files and README were read, the Lean build was not run. |
| Authors (credited) | Math Inc. |

Source note: the Math Inc. page carries no visible date. The repository was created on GitHub on 2025-09-05, a third-party timeline dates the announcement 2025-09-10, and press coverage appeared by 2025-09-14; 2025-09-10 is therefore approximate.

## Abstract & Main Result

The announcement describes Gauss as an autoformalization agent and says it completed the Strong Prime Number Theorem formalization challenge, posed by T. Tao and A. Kontorovich in January 2024, in three weeks. The page and repository describe about 25,000 lines of Lean and roughly 1,100 theorems and definitions, with natural-language scaffolding supplied by human mathematicians. The README says Gauss generated the modules PNT1_ComplexAnalysis, PNT2_LogDerivative, PNT3_RiemannZeta and PNT4_ZeroFreeRegion under human supervision, while PNT5_Strong, Z0 and ZetaZeroFree were adapted from the human-written PrimeNumberTheoremAnd project. A direct count of the seven repository files gives about 28,000 physical lines, which is consistent with "about 25,000" depending on what is counted.

## Formal Mathematical Statements

Let $\psi(x)=\sum_{n\le x}\Lambda(n)$ be the Chebyshev function. The Strong Prime Number Theorem (de la Vallee Poussin form) says that there is a constant $c>0$ with
$$\psi(x)=x+O\!\left(x\,e^{-c\sqrt{\log x}}\right)\qquad(x\to\infty).$$
The repository's main theorem, as read in PNT5_Strong.lean, is `Strong_PNT : ∃ c > 0, (ψ - id) =O[atTop] fun x ↦ x * Real.exp (-c * (Real.log x)^(1/2))`. The repository states the result for $\psi$ only. The corresponding statement for the prime-counting function, $\pi(x)=\mathrm{li}(x)+O(x e^{-c\sqrt{\log x}})$, follows by partial summation in classical texts but is not the stated Lean theorem and should not be attributed to the formalization.

## Proof & Construction Architecture

The module names in the repository follow the classical route: complex-analytic preliminaries (PNT1); bounds for the logarithmic derivative of an analytic function with finitely many zeros in a disc (PNT2); the Euler product and basic properties of the Riemann zeta function (PNT3); a zero-free region for $\zeta$ near the line $\mathrm{Re}\,s=1$ (PNT4); and a final module (PNT5, adapted from the human-written PrimeNumberTheoremAnd project, whose lemma names include a Dirichlet-series expression of a smoothed Chebyshev function) that gives the $\psi$ error term. The mapping of modules to origin (Gauss-generated or human-adapted) is as in the README. A blueprint documents the dependency graph in natural language. The shape of the zero-free region and the details of each step are not re-derived here.

## Formalization & Verification Status

- Lean 4 (toolchain v4.21.0 in the repository). No `sorry` appears in the seven module files; the main theorem file contains an axiom-printing command. The Lean build was not independently run.
- The Lean kernel guarantees that the stated theorem follows from the definitions in the source and the standard axioms of mathlib. Whether the stated theorem is the intended one is a human check: here the statement concerns $\psi$ and the exponent $(\log x)^{1/2}$.
- Part of the project is not machine-generated: three of the seven modules were adapted from an existing human-written project, and the task decomposition was human.
- Not peer reviewed; the company's three-week and line-count statements are self-reported.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: the computable object is the finite difference $\psi(x)-x$ at a given $x$, which can be tabulated exactly from primes and prime powers; the theorem is an asymptotic bound over all large $x$ with an unspecified constant $c>0$. A finite table of $\psi(x)-x$ is consistent with the theorem but proves nothing about it. The formal proof's value lies in the kernel-checked chain from analytic facts to the bound, which no finite illustration reflects.

## Caveats & Scope Boundaries

- The announcement is a company post, not a paper; dates and effort figures are self-reported and the post is undated.
- The formal result is the $\psi$ form with a non-explicit constant; no explicit value of $c$ is claimed.
- The line count depends on definition (physical lines, theorems, comments).
- Some code originated from a human-written project; the "agent did it all" reading is wrong.
- The theorem itself is classical (1896); the novelty is the formalization workflow.

## BibTeX

```bibtex
@misc{MathInc2025Gauss,
  author       = {{Math Inc.}},
  title        = {Introducing {G}auss, an agent for autoformalization},
  year         = {2025},
  howpublished = {\url{https://www.math.inc/gauss}},
  note         = {Lean 4 repository: \url{https://github.com/math-inc/strongpnt}. Announcement date as reported by third parties, approximately September 2025; the page itself is undated}
}
```
