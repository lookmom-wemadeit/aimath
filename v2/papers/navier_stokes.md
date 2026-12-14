---
id: "navier_stokes"
plate: 44
title: "Unforced Vortices"
source_url: "https://raw.githubusercontent.com/tristanbuckmaster/navier-stokes/main/paper/finite-time-blow-up-navier-stokes.pdf#page=4"
source_locator: "Paper PDF (79 pp., version of 20 Nov 2026): Figure 1 on p. 4 (computed approximate profile); Figures 2-4 on pp. 71-72 (Appendix C); Theorem 1.1 p. 3; AI statement p. 9. The certificate and its interval-arithmetic check were not inspected because they were unreleased."
paper_title: "Finite-time blow-up for the Navier-Stokes equations"
paper_url: "https://github.com/tristanbuckmaster/navier-stokes"
paper_title_2: null
paper_url_2: null
date: "2026-11-20"
date_2: null
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude (Anthropic)"
ai_role: "The paper's AI statement (Section 1.6) says Anthropic models (Claude) were used throughout, and no others. A first draft was created from an initial Lean proof with a tool credited to Scott Armstrong and then rewritten with Claude under the authors' direction; earlier unreleased work by the authors is credited."
releases:
  - {"date":"2026-11-20","event":"79-page paper (version of 20 Nov 2026) and Lean repository published"}
authors:
  - "Levent Alpöge"
  - "Tristan Buckmaster"
venue: "79-page working paper with a public Lean 4 repository; not journal-refereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Partial. A Lean library (about 2,270 files) formalizes the theorem and a key proposition in an earlier form without the rate; the computer-assisted certificate and its interval-arithmetic check are not part of the Lean development and were not released at publication."
status: "Reported proof of finite-time blow-up; computer-assisted; certificate not yet public; no independent verification."
domain: "Partial differential equations"
plate_url: "https://aimath.lookmom.art/v2/#navier_stokes"
dossier_url: "https://aimath.lookmom.art/v2/papers/navier_stokes.md"
mcp_resource: "aimath://paper/navier_stokes"
---

# Finite-time blow-up for the Navier-Stokes equations (Plate 44, "Unforced Vortices")

One-line result: The authors state that they prove smooth, divergence-free initial data exist for the unforced three-dimensional incompressible Navier-Stokes equations whose solution blows up in finite time, with the profile obtained from a computer-verified certificate that was not yet released (unrefereed).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 44 of 65 (v2 catalog) |
| Plate title | Unforced Vortices |
| Plate date | 2026-11-20 (paper version date stated in the repository README) |
| Lab / system | Anthropic / Claude |
| Field | Partial differential equations |
| Venue / form | Working paper (79 pages) with public Lean repository |
| DOI | none |
| arXiv | none cited |
| Peer review | none; unrefereed |
| Paper | https://github.com/tristanbuckmaster/navier-stokes |
| Full text · primary link | https://github.com/tristanbuckmaster/navier-stokes/blob/main/paper/finite-time-blow-up-navier-stokes.pdf |
| Further source 1 | https://github.com/tristanbuckmaster/navier-stokes/tree/main/lean |
| Authors (credited) | Levent Alpöge and Tristan Buckmaster |
| Source guide | https://raw.githubusercontent.com/tristanbuckmaster/navier-stokes/main/paper/finite-time-blow-up-navier-stokes.pdf#page=3 (Theorem 1.1 on p. 3; certificate discussion pp. 3-4; Formalization Section 1.5 pp. 9-10; AI statement Section 1.6 p. 9; Appendix B pp. 49-70; Appendix C pp. 70-75) |
| Figures | https://raw.githubusercontent.com/tristanbuckmaster/navier-stokes/main/paper/finite-time-blow-up-navier-stokes.pdf#page=4 (Figure 1, p. 4: surfaces of the vorticity modulus of the computed approximate profile at s = 0; Figure 2, p. 71: the profile at s = 0 in the meridional half plane, with the mean azimuthal vorticity and stream-function level lines, the mean azimuthal component and the modulus of the e^{19 i phi} harmonic; Figure 3, p. 72: vertical vorticity component in the plane y3 = 6.5; Figure 4, p. 72: decay of weighted suprema of the profile and its derivatives against |y|. These show the computed approximate profile, not a proven exact one.) |
| Repository | https://github.com/tristanbuckmaster/navier-stokes (README and Lean package; read, not built) |

Status: a reported result in an unrefereed paper. The unconditional statement depends on a certificate whose conditions are checked by an interval-arithmetic computation; at the time of the paper the certificate was announced as to be released later (the paper gives its hash), and that check is outside the Lean development.

## Abstract & Main Result

The abstract states that there exist smooth, compactly supported, divergence-free initial data on $\mathbb{R}^3$, and smooth divergence-free data on the torus $\mathbb{T}^3$, whose solutions of the unforced three-dimensional Navier-Stokes equations blow up in finite time. In the paper's terms this disproves statements (A) and (B) of Fefferman's formulation of the Millennium Prize problem and proves (C) and (D). Logically, Theorem 1.1 is conditional: given one smooth nonzero discretely self-similar profile it gives such data. Theorem 7.1 and Corollary 7.2 produce the profile from a certificate. The reported rate is $\|\nabla u(t)\|_{L^2}\sim (T-t)^{-1/4}$ (with $T=1$ on $\mathbb{R}^3$), and the solution converges in self-similar variables to the profile.

## Formal Mathematical Statements

The unforced incompressible Navier-Stokes system on $\mathbb{R}^3$ is

$$\partial_t u+(u\cdot\nabla)u+\nabla p=\nu\Delta u,\qquad \nabla\cdot u=0,\qquad u(0)=u_0.$$

The paper normalizes the viscosity to one. A smooth solution on $[0,T)$ blows up at $T$ in the sense of Theorem 1.1, with $c(T-t)^{-1/4}\le\|\nabla u(t)\|_{L^2}\le C(T-t)^{-1/4}$. Self-similar variables are $y=x/\sqrt{T-t}$ and $s=\log\big(T/(T-t)\big)$, with $u(t,x)=(T-t)^{-1/2}U(s,y)$. A profile with period $S$ and isometry $R$ is a nonzero pair $(W,q)$ solving $\partial_sW+\tfrac12W+\tfrac12(y\cdot\nabla)W-\Delta W+(W\cdot\nabla)W+\nabla q=0$, $\operatorname{div}W=0$, with $W(s+S,y)=RW(s,R^{-1}y)$ and the decay bounds $|W|\le C_W(1+|y|)^{-1}$, $|\nabla W|\le C_W(1+|y|)^{-2}$. Read Theorem 1.1 and Theorem 7.1 of the paper for the exact functional-analytic statements.

## Proof & Construction Architecture

As described in the paper (Sections 1.3 and 2):

1. Theorem 1.1: one smooth discretely self-similar profile implies blow-up. Solutions are built as perturbations of the profile field by a contraction argument in $\dot H^1$, with a Lyapunov-Perron construction over the periods of the profile; the finitely many unstable directions of the linearization are removed by a correction of the datum in a finite-dimensional space. The datum is the profile cut off far from the origin through a vector potential; the torus case uses a large-period dilation.
2. Theorem 7.1: a profile exists near an approximate one satisfying explicit inequalities (a certificate). The paper uses a Fredholm alternative with added force terms and constraints, and a Schauder-Tychonoff fixed-point theorem, then a Type I bound of Chae and Wolf.
3. The certificate's approximate profile was found by Newton's method on an adaptive discretization (Appendix C). It is not axisymmetric, is invariant under rotation by $2\pi/19$ about the $y_3$ axis, and has computed period about $0.36$. The conditions are verified by interval arithmetic (128 bits, Arb through FLINT), which is outside the Lean development.

## Formalization & Verification Status

- A Lean 4 library (Lean v4.33.1 with Mathlib; about 2,270 files and 600,000 lines) accompanies the paper. Statement files state theorems with `sorry`, and a separate solution file proves them. The paper (Section 1.5) says the formalization covers Theorem 1.1 and Theorem 7.1 in the form of an earlier version of the paper: the formal Theorem 1.1 has no rate, and the formal Theorem 7.1 yields a weak solution of the profile equation. A patch of 20 November 2026 to the cell-layer statements had not been rebuilt when the repository was assembled (README). The Lean build was not run here.
- The certificate (identified in the paper by a hash) was announced as to be released soon. The interval-arithmetic verification is not formalized, and the formalization contains no data.
- The paper's LaTeX source is not in the repository.
- Not refereed; no independent replication is reported in the sources read.

## In-Browser Witness & Illustration

The statement is a global statement about solutions of a nonlinear PDE, proved via an infinite-dimensional function-space argument. A finite exhibit cannot check it. What can be distinguished mathematically: a self-similar profile is a stationary object in rescaled variables, while the rescaling factor $(T-t)^{-1/2}$ is what makes the physical velocity unbounded; discrete self-similarity relaxes stationarity to a periodic repeat in the logarithmic time $s$. A picture of vortex-like structure or of rescaling illustrates these notions only. It does not illustrate the computed profile of the paper, which is not reproduced here, and it does not test blow-up.

## Caveats & Scope Boundaries

- The result concerns the unforced equations on $\mathbb{R}^3$ or $\mathbb{T}^3$ with smooth data, and is a disproof of global regularity for this system; it does not concern the Euler equations or forced problems.
- The proof depends on a computer-assisted certificate that, at publication, was not released and is outside the Lean development.
- The Lean library is not a complete machine-checked proof of the stated rate result, and the certificate check is outside it.
- The AI statement is the authors' description: Claude throughout and no other models.
- Not journal refereed.

## BibTeX

```bibtex
@misc{AlpogeBuckmaster2026NS,
  author = {Alpoge, L. and Buckmaster, T.},
  title  = {Finite-time blow-up for the {Navier}--{Stokes} equations},
  year   = {2026},
  note   = {Version of 20 November 2026; paper and Lean repository},
  url    = {https://github.com/tristanbuckmaster/navier-stokes}
}
```
