---
id: "crouzeix"
plate: 19
title: "Constant Two"
paper_title: "The Numerical Range Is a 2-Spectral Set"
paper_url: "https://github.com/jinshanmu/CrouzeixConjecture"
paper_title_2: "A solution to Crouzeix's conjecture"
paper_url_2: "https://arxiv.org/abs/2608.03841"
date: "2026-07-27"
date_2: "2026-08-04"
lab: "Independent / OpenAI"
lab_code: "INDEPENDENT"
system: "GPT-5.6 Sol"
ai_role: "Jin reports that the key theorem emerged from an autonomous run of roughly sixteen hours of GPT-5.6 Sol in ChatGPT Work mode, with a prompt adapted from the OpenAI cycle-double-cover prompt. Lorist and Schwenninger disclose that GPT 5.6 was used to explore strategies in their independent argument."
releases:
  - {"date":"2026-07-27","event":"Shanmu Jin posts the preprint The Numerical Range Is a 2-Spectral Set"}
  - {"date":"2026-08-04","event":"Lorist and Schwenninger post an independent argument (arXiv:2608.03841)"}
  - {"date":"2026-08-15","event":"SIAM News essay by Townsend and Greenbaum reports expert checking"}
authors:
  - "Shanmu Jin"
venue: "Preprint (preprints.org) with GitHub repository; independent arXiv preprint; not journal-refereed"
doi: null
arxiv: "2608.03841"
peer_reviewed: false
formalization: "Jin's repository includes a Lean 4 development with an axiom audit; its status file reports the finite-matrix Crouzeix bound as proved. No independent formal review is cited."
status: "Two preprint proofs, expert checking reported by Townsend, Greenbaum and Crouzeix; no journal acceptance."
domain: "Matrix analysis"
plate_url: "https://aimath.lookmom.art/v2/#crouzeix"
dossier_url: "https://aimath.lookmom.art/v2/papers/crouzeix.md"
mcp_resource: "aimath://paper/crouzeix"
source_url: "https://alextownsend.net/essays/SIAMNews_CrouzeixConjecture.pdf#page=2"
source_locator: "SIAM News essay Figure 2 (page 2): numerical range and eigenvalues of two 16x16 nonnormal matrices, an illustration of the objects, not of the proof. Theorem statement: Jin manuscript, Introduction, Theorem 1.1 (Main theorem); the key result is called Theorem 2 of the preprint in the essay. The manuscript source contains no figures. Lorist and Schwenninger's PDF was not read beyond its abstract."
---

# Crouzeix's conjecture: constant 2 (Plate 19, "Constant Two")

One-line result: For every square complex matrix $A$ and polynomial $p$, $\|p(A)\|\le 2\max_{z\in W(A)}|p(z)|$, where $W(A)$ is the numerical range, resolving Crouzeix's conjecture with the sharp constant 2.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 19 (v2 sequence) |
| Plate title | Constant Two |
| Date | 2026-07-27 (Jin preprint) |
| Lab / system | Independent / GPT-5.6 Sol |
| Field | Matrix analysis |
| Venue / form | Preprint plus repository; SIAM News essay |
| DOI | none |
| arXiv (independent proof) | 2608.03841 |
| Peer review | none (formal review pending per the repository) |
| Full text · Jin repository | https://github.com/jinshanmu/CrouzeixConjecture |
| Source guide | https://alextownsend.net/essays/SIAMNews_CrouzeixConjecture.pdf#page=2 — Figure 2 (numerical range and eigenvalues of the Grcar matrix and a real Schur-form test matrix, both 16x16); Figure 1 is a portrait and is not used. The main theorem is Theorem 1.1 in https://raw.githubusercontent.com/jinshanmu/CrouzeixConjecture/main/AnnMath/the_numerical_range_is_a_2_spectral_set.tex (LaTeX source read; it has no figure environments). |
| Independent proof (Lorist, Schwenninger) | https://arxiv.org/abs/2608.03841 |
| Jin preprint listing (cited by the essay, not retrieved) | https://www.preprints.org/manuscript/202607.1919 |
| SIAM News essay | https://alextownsend.net/essays/SIAMNews_CrouzeixConjecture.pdf |
| Authors (credited) | Shanmu Jin; Lorist and Schwenninger (independent) |

## Abstract & Main Result

Crouzeix's conjecture (2004) asserts that for every bounded operator $A$ on a Hilbert space and every polynomial $p$, $\|p(A)\|\le 2\sup_{z\in W(A)}|p(z)|$, where $W(A)=\{\langle Ax,x\rangle:\|x\|=1\}$. Crouzeix proved the bound with constant 11.08 in 2007; Crouzeix and Palencia improved it to $1+\sqrt2$ in 2017. The reported new results establish the conjectured constant 2. The constant cannot be lowered: for $N=\begin{pmatrix}0&2\\0&0\end{pmatrix}$ and $p(z)=z$, $W(N)$ is the closed disk of radius 1, $\max_{W(N)}|p|=1$, and $\|p(N)\|=2$.

## Formal Mathematical Statements

**Theorem (Jin; Lorist–Schwenninger).** For every polynomial $p$ and every bounded operator $A$ on a Hilbert space (in particular every complex matrix),
$$\|p(A)\|\le 2\max_{z\in W(A)}|p(z)|.$$
Equivalently, $W(A)$ is a 2-spectral set for $A$.

## Proof & Construction Architecture

The abstract of Jin's manuscript describes a positive-real completion theorem, under which an adjoint-algebra constraint on the resolvent defect of a matrix-valued Carathéodory function forces norm at most 2. The classical double-layer calculus supplies such completions for matrices with simple spectrum and an algebra-generation property. Sampling the associated Herglotz kernel and comparing two weighted Gramians gives the estimate (via a Stein identity in the abstract; the repository's Lean README describes a later version of the argument without it). Perturbation and smooth convex outer approximation then remove all auxiliary hypotheses. Lorist and Schwenninger's abstract describes a different route: tools developed previously for weaker estimates combined with a simple perturbation lemma for 2-dilations, applied to the iterates $f^n$ in the double-layer potential representation. Only the abstracts and the Jin manuscript's abstract, introduction and section headings were read; the proofs were not checked here.

## Formalization & Verification Status

- SIAM News (Townsend and Greenbaum, August 2026) reports that Townsend checked Jin's preprint after finding it through ChatGPT, and that Townsend, Greenbaum and Crouzeix believe it is correct.
- Jin's repository README states that several independent computational and adversarial audits found no specific mathematical error and that formal peer review is still pending. Its Lean README (Lean 4.28.0, pinned Mathlib) says the library proves the finite-matrix holomorphic Crouzeix estimate and its polynomial specialization, and refers to an axiom audit; the Lean build was not run here.
- The repository discloses that ChatGPT contributed to proof development, manuscript preparation and adversarial checking, and includes a filtered record of the proof-development conversation.
- The preprints.org page was not retrieved; claims about its content rely on the repository and the essay.
- There is no journal acceptance of either proof.

## In-Browser Witness & Illustration

The mathematical distinction is between spectral-set constants. For normal matrices $\|p(A)\|=\max_{\sigma(A)}|p|$, so constant 1 holds over the spectrum; over the numerical range, which can be strictly larger than the convex hull of the spectrum, the constant 2 is needed. The $2\times2$ nilpotent $N=\begin{pmatrix}0&2\\0&0\end{pmatrix}$ gives equality: $W(N)$ is the unit disk, $\|N\|=2$ and $\max_{W(N)}|z|=1$. A finite example can illustrate sharpness and compare $\|p(A)\|$ with $\max_W|p|$, but it proves the inequality only for the chosen matrices and polynomials.

## Caveats & Scope Boundaries

- The theorem concerns the numerical range and polynomials (and holomorphic functions on a neighbourhood), not other domains.
- Sharpness of 2 is classical; the new content is the upper bound.
- Verification is by expert reading and a Lean development whose statement should be matched to the informal theorem; there is no journal refereeing.

## BibTeX

```bibtex
@misc{Jin2026Crouzeix,
  author = {Jin, Shanmu},
  title  = {The Numerical Range Is a 2-Spectral Set},
  year   = {2026},
  url    = {https://github.com/jinshanmu/CrouzeixConjecture}
}
```
