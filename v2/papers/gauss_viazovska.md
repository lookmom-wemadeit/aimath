---
id: "gauss_viazovska"
plate: 10
title: "Eight & Twenty-Four"
source_url: "https://arxiv.org/pdf/2604.23468v3#page=4"
source_locator: "arXiv:2604.23468 v3 PDF p. 4, Fig. 1 (contours of integration z1 to z6 for the magic function) and p. 5, Fig. 2 (contour needed for the Fourier-eigenfunction property); Math Inc. page and repository README for the Gauss claims; dimension-24 results are documented only in the company page and repository, not in the arXiv report"
paper_title: "Completing the formal proof of higher-dimensional sphere packing"
paper_url: "https://www.math.inc/sphere-packing"
paper_title_2: "Progress in Formalizing Sphere Packing in Dimension 8"
paper_url_2: "https://arxiv.org/abs/2604.23468"
date: "2026-02-23"
date_2: "2026-04-25"
lab: "Math Inc."
lab_code: "MATHINC"
system: "Gauss Agent"
ai_role: "Gauss, an autoformalization agent, completed the final stages of a Lean 4 formalization of sphere-packing optimality in dimensions 8 and 24, working from a human-written project, definitions and blueprint begun in 2024 by a team including the first formalizers and Viazovska. The agent also reportedly corrected small errors in the written proofs it was formalizing."
releases:
  - {"date":"2026-02-23","event":"Completion of the dimension-8 formalization announced on the Lean Zulip (date as given by IEEE Spectrum); the Math Inc. page itself dates the work only to February 2026"}
  - {"date":"2026-03-02","event":"Math Inc. page announcing the dimension-24 formalization published (IEEE Spectrum of the same date says 'today'); IEEE Spectrum article reporting both"}
  - {"date":"2026-04-25","event":"arXiv:2604.23468, human formalizers' progress report"}
authors:
  - "Math Inc. (Gauss)"
  - "Sphere Packing Lean team (Hariharan, Birkbeck, Lee, Ma, Mehta, Poiroux, Viazovska)"
venue: "Company announcement, public Lean repository, and arXiv progress report"
doi: null
arxiv: "2604.23468"
peer_reviewed: false
formalization: "Lean 4 (toolchain v4.28.0) repository with blueprint stating SpherePackingConstant 8 = E8Packing.density and the dimension-24 analogue with uniqueness among periodic packings. The statements are kernel-checked; the correspondence between the agent-written code and the intended proof path is reported by the human team as still under investigation."
status: "Formalization completed and reported by the company and the human formalizers; not peer reviewed. The underlying mathematics is a published theorem (Viazovska 2017; Cohn-Kumar-Miller-Radchenko-Viazovska 2017)."
domain: "Geometry & modular forms"
plate_url: "https://aimath.lookmom.art/v2/#gauss_viazovska"
dossier_url: "https://aimath.lookmom.art/v2/papers/gauss_viazovska.md"
mcp_resource: "aimath://paper/gauss_viazovska"
---

# Lean formalization of sphere packing in dimensions 8 and 24 completed with Gauss (Plate 10, "Eight & Twenty-Four")

One-line result: Math Inc. and the human Sphere-Packing-Lean team report a complete Lean 4 formalization that the $E_8$ and Leech lattice packings are the densest in dimensions 8 and 24, finished by the Gauss agent from an existing human-written project.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 10 of 65 |
| Plate title | Eight & Twenty-Four |
| Plate date | 2026-02-23 (dimension-8 announcement; the dimension-24 page followed on 2026-03-02, see source note) |
| Lab / system | Math Inc. / Gauss agent, with the Sphere-Packing-Lean project team |
| Field | Geometry & modular forms |
| Venue / form | Company page, GitHub repository, arXiv progress report |
| DOI | none |
| arXiv | 2604.23468 (dimension-8 progress report by the human team) |
| Peer review | No |
| Paper | https://www.math.inc/sphere-packing |
| Full text · primary link | https://www.math.inc/sphere-packing |
| Full text · human team's report | https://arxiv.org/abs/2604.23468 |
| Repository (Lean source) | https://github.com/math-inc/Sphere-Packing-Lean |
| Press coverage | https://spectrum.ieee.org/ai-proof-verification |
| Source guide | https://arxiv.org/pdf/2604.23468v3#page=4 : the human team's arXiv report (v3, 29 May 2026) has two figures, both for dimension 8 and both on contours in the complex plane: Fig. 1 (p. 4, the rectangular contour parametrizations z1 to z6 used in Lean to define the integrals of the magic function) and Fig. 2 (p. 5, the contour shape needed for the Fourier-eigenfunction property). The Math Inc. page (https://www.math.inc/sphere-packing) has no figures or captions in the text read; the repository README has no figures. Dimension-24 content is documented only on the company page and in the repository, not in the arXiv report. The Lean build was not run. |
| Original human project | https://github.com/thefundamentaltheor3m/Sphere-Packing-Lean |
| Authors (credited) | Math Inc.; human team: Hariharan, Birkbeck, Lee, Ma, Mehta, Poiroux, Viazovska |

Source note: the Math Inc. page gives February 2026 without a day. IEEE Spectrum (secondary coverage, 2026-03-02) states that the dimension-8 formalization was announced on 23 February and that the company's page with the dimension-24 result was published on the article's own date, 2 March 2026. A Carnegie Mellon news item dated 2026-09-08 is headlined "AI Claimed to Verify a Proof; A Ph.D. Student Says Work Remains" (https://www.cmu.edu/math/news-events/articles/2026/0908_hariharan-fields-formalizing-proofs.html); its text was not read.

## Abstract & Main Result

The sphere packing problem asks for the maximal density of a packing of equal balls in $\mathbb{R}^n$. Viazovska proved in 2016 (Annals 2017) that the $E_8$ lattice packing is optimal in dimension 8, and Cohn, Kumar, Miller, Radchenko and Viazovska proved the analogue in dimension 24 for the Leech lattice. A human team led by Hariharan and Viazovska began a Lean formalization of dimension 8 in March 2024. The Math Inc. page reports that Gauss finished the dimension-8 formalization in about five days, that the human-written code then grew substantially, and that Gauss completed dimension 24, including uniqueness of the Leech lattice packing among periodic packings, in about two weeks, from the original paper plus autonomous literature search. The company page quotes about 200,000 lines of Lean in the released version (after cleanup from a peak of 500,000), up from 70,000 before; the repository README quotes about 180,000 lines. The human team's report gives about 20,000 lines growing to 80,000, then 60,000 after refactoring, for dimension 8 alone. The human team's arXiv report states that the formalization yields a sorry-free proof in dimension 8, but also that the project formalized a slightly modified argument (using a different proof of key inequalities) and that the exact correspondence between the agent's code and the intended proof path was still being investigated.

## Formal Mathematical Statements

$\Delta_8=\dfrac{\pi^4}{384}$ is the density of the $E_8$ packing and $\Delta_{24}=\dfrac{\pi^{12}}{12!}$ that of the Leech packing. The human team's report states its dimension-8 main theorem as equality of the sphere packing constant in dimension 8 with the density of the $E_8$ packing. The repository README lists dimension 8 optimality, dimension 24 optimality, and uniqueness of the Leech packing among periodic packings in dimension 24 (up to scaling and isometries); the exact Lean statements for dimension 24 were not inspected. The sphere packing constant in $\mathbb{R}^n$ is the supremum of packing densities over all packings by balls of equal radius.

Cohn-Elkies linear programming bound (the tool used for both proofs): if $f:\mathbb{R}^n\to\mathbb{R}$ is a Schwartz function, not identically zero, with $f(x)\le0$ for $|x|\ge r$ and $\hat f(\xi)\ge0$ for all $\xi$, then every packing by balls of radius $r/2$ has density at most $\mathrm{vol}\bigl(B_{r/2}\bigr)\,f(0)/\hat f(0)$ (the report states it for $r=1$). Viazovska constructed (via quasi-modular forms) a "magic" function achieving the $E_8$ value; the Leech case uses an analogous function.

## Proof & Construction Architecture

- Mathematical architecture (published human proofs): the Cohn-Elkies reduction; construction of an explicit radial Schwartz function that is an eigenfunction of the Fourier transform, built from modular and quasi-modular forms; verification of the required sign conditions by inequalities for those forms.
- Formalization architecture: a human-written definition layer (sphere packings, periodic packings, density; the human report lists these definitions as written before the Gauss phase) and a blueprint; the later development is largely agent-written, with the dimension-24 development built after dimension 8.
- Reported corrections: the repository README says Gauss fixed a sign error in a proposition and in the magic function for dimension 8, and an incomplete step in the computer-assisted appendix argument for dimension 24.
- Scale and effort figures are the company's.

## Formalization & Verification Status

- Machine-checked: the Lean 4 repository (toolchain v4.28.0) whose top-level import list has about 830 modules. The Lean build and axiom check were not independently run.
- The kernel certifies that the stated theorems follow from the definitions in the repository. Whether the definitions (for example the sphere packing constant and the density as an extended non-negative real) match the intended mathematics requires human checking; the human team's report places the human-written definitions and statements ahead of the agent phase.
- The human formalizers report that the proof formalized follows the project's blueprint, which differs slightly from the original published argument, and that correspondence to the intended proof path was still being examined at the time of their report.
- Not peer reviewed; the headline timings and line counts are company-reported.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: a lattice packing's density is a closed-form number ($\pi^4/384\approx0.2537$ in dimension 8) that can be computed from the minimal distance and determinant of a lattice, whereas optimality among all packings, including non-lattice ones, is a global statement obtained from a Fourier-analytic certificate, not from any finite configuration. The Lean theorems formalize that global statement; looking at points of a finite lattice patch does not check it. The leading digits of the densities ($0.2537$ and $0.00193$) are consequences of the formulas.

## Caveats & Scope Boundaries

- The mathematics is not new: the theorems were proved by humans in 2016-2017. The announcement is about formal verification.
- The agent worked on top of a multi-year human formalization effort (definitions, blueprint, libraries); the "AI did it all" framing is inaccurate.
- Work and correspondence checks remain according to the human team's own report; the repository is not a refereed publication.
- The claim that Gauss found and fixed errors comes from the repository README and the company page, not from an independent source.
- Line counts and durations are company-reported and depend on what is counted.

## BibTeX

```bibtex
@misc{MathInc2026SpherePacking,
  author       = {{Math Inc.}},
  title        = {Completing the formal proof of higher-dimensional sphere packing},
  year         = {2026},
  howpublished = {\url{https://www.math.inc/sphere-packing}},
  note         = {Lean 4 repository: \url{https://github.com/math-inc/Sphere-Packing-Lean}; page published 2026-03-02 per IEEE Spectrum, formalization completed February 2026}
}
@misc{Hariharan2026Progress,
  author        = {Hariharan, Sidharth and Birkbeck, Christopher and Lee, Seewoo and Ma, Ho Kiu Gareth and Mehta, Bhavik and Poiroux, Auguste and Viazovska, Maryna},
  title         = {Progress in Formalizing Sphere Packing in Dimension 8},
  year          = {2026},
  eprint        = {2604.23468},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2604.23468}
}
```
