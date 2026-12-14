---
id: "phi_mixing_clt"
plate: 33
title: "Broken Bell Curve"
paper_title: "Counterexample to the central limit theorem conjecture for phi-mixing sequences (Ibragimov)"
paper_url: "https://github.com/tadamcz/phi-mixing-clt"
source_url: "https://github.com/tadamcz/phi-mixing-clt/blob/main/ANALYSIS.md"
source_locator: "Repository ANALYSIS.md (construction and statement fidelity) and LITERATURE_REVIEW.md (status; searched through 2026-09-05); README for run data. No paper and no figures exist in the repository files read."
paper_title_2: null
paper_url_2: null
date: "2026-09-05"
date_2: null
lab: "Epoch AI / OpenAI"
lab_code: "EPOCH"
system: "GPT-6 Astra (pre-release)"
ai_role: "A pre-release GPT-6 Astra, run autonomously on the Epoch LeanOpenProblems benchmark under Tom Adamczewski, produced the counterexample and its Lean proof; the repository states it was machine-written."
releases:
  - {"date":"2026-09-05","event":"Lean formalization published in the tadamcz/phi-mixing-clt repository"}
authors:
  - "Tom Adamczewski (run operator)"
venue: "GitHub repository with Lean formalization (tadamcz/phi-mixing-clt)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4.27.0 / Mathlib proof of about 12,900 lines in the repository; accepted by the recorded verifier with the three standard axioms."
status: "Lean artifact; the repository's own literature assessment judges the result possibly new; no independent peer review."
domain: "Probability theory"
plate_url: "https://aimath.lookmom.art/v2/#phi_mixing_clt"
dossier_url: "https://aimath.lookmom.art/v2/papers/phi_mixing_clt.md"
mcp_resource: "aimath://paper/phi_mixing_clt"
---

# Counterexample to the central limit theorem for $\varphi$-mixing sequences (Plate 33, "Broken Bell Curve")

One-line result: A strictly stationary, centered, $\varphi$-mixing sequence with finite variance and $\operatorname{Var}(S_n)\to\infty$ along which $S_n/\sigma_n$ does not converge to a standard normal law, contradicting a conjecture of Ibragimov.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 33 of 65 |
| Plate title | Broken Bell Curve |
| Plate date | 2026-09-05 |
| Lab / system | Epoch AI / pre-release GPT-6 Astra |
| Field | Probability theory |
| Venue / form | GitHub repository with Lean files, analysis notes and a literature review |
| DOI | none |
| arXiv | none |
| Peer review | none; independent peer review pending |
| Paper | https://github.com/tadamcz/phi-mixing-clt |
| Full text · primary link | https://github.com/tadamcz/phi-mixing-clt |
| Source guide | https://github.com/tadamcz/phi-mixing-clt/blob/main/ANALYSIS.md — construction summary and statement-fidelity analysis (itself AI-written); https://github.com/tadamcz/phi-mixing-clt/blob/main/LITERATURE_REVIEW.md — prior-work status. There is no manuscript or figure; Peligrad 1990 full text and the 1971 Ibragimov–Linnik book were not inspected by the review. |
| Authors (credited) | Tom Adamczewski (run operator); the repository states the proof is machine-written |

Status sources: the repository README, its analysis notes (verdict labelled "possibly new") and its literature review. The Lean code was not re-read or rebuilt for this dossier.

## Abstract & Main Result

Ibragimov conjectured (Ibragimov–Linnik, 1971; Iosifescu, 1977, for the invariance principle) that for a strictly stationary, centered, $\varphi$-mixing sequence with finite second moment and $\sigma_n^2=\operatorname{Var}(S_n)\to\infty$, the normalized sums $S_n/\sigma_n$ converge in law to $N(0,1)$. The repository reports a counterexample to this central-limit part, formalized in Lean.

Reported run statistics: 1,054 turns, about 12 hours, about 261 USD.

The repository's literature review states the problem was open in Bradley's 2005 survey and in a 2023 survey article (Borovkov et al.), and that the closest known results were the $\rho$-mixing case (Bradley, 1980) and the $\alpha$-mixing case (Herrndorf, 1983), which do not settle it. Its search ran through 2026-09-05.

## Formal Mathematical Statements

Mixing coefficient. For a strictly stationary sequence $(X_k)$,

$$\varphi(n)=\sup_{m}\ \sup\bigl\{\,|\mathbb P(B\mid A)-\mathbb P(B)|:\ A\in\sigma(X_j,j\le m),\ \mathbb P(A)>0,\ B\in\sigma(X_j,j\ge m+n)\bigr\},$$

and the sequence is $\varphi$-mixing if $\varphi(n)\to0$.

Refuted statement. If $\mathbb E X_0=0$, $\mathbb E X_0^2<\infty$, $\varphi(n)\to0$ and $\sigma_n^2\to\infty$, then $S_n/\sigma_n\Rightarrow N(0,1)$.

Known partial result (per the repository's review). Peligrad (1985) proved the conclusion under the extra assumption $\liminf\sigma_n^2/n>0$; the open range was $\sigma_n^2\to\infty$ with $\liminf\sigma_n^2/n=0$.

## Proof & Construction Architecture

From the repository's natural-language argument (machine-written, not expert-reviewed):

- Innovations $\xi_t$ are a Gaussian plus rare symmetric spikes, with spike sizes $Q_j$ and probabilities $p_j$ satisfying $p_jQ_j^2=2^{-(j+1)}$.
- The process is $X_t=\xi_t+K(\text{past})$, where $K$ is a bounded odd limit of clamped moving-window feedback controllers; a causal inverse with a square-summable variation profile gives $\varphi$-mixing.
- A diagonal choice of observation times $n_j$ and spike sizes makes $\sigma_{n_j}\to\infty$ while $S_{n_j}/\sigma_{n_j}\to0$ in probability.

## Formalization & Verification Status

- Lean 4.27.0 with a pinned Mathlib commit; a specification file of about 12,900 lines.
- The recorded verifier accepted the proof with Lean's default kernel, using only `propext`, `Classical.choice` and `Quot.sound`.
- Only the repository's own AI-assisted literature analysis checks the claim of novelty; the repository's statement-fidelity analysis is also AI-written; no independent expert review has been recorded.

## In-Browser Witness & Illustration

A simulation can display the shape of the failure only by stretching to the diagonal scales $n_j$, which grow faster than any practical sample size, so a finite plot illustrates the definitions of $\varphi$-mixing and of the normalized sum but cannot witness non-Gaussianity of the limit.

## Caveats & Scope Boundaries

- Only the central-limit statement is refuted; the status of the invariance principle and of other mixing types ($\alpha$, $\rho$, $\psi$) is not changed.
- Peer review is pending; the novelty verdict is the repository's own.
- The Lean statement defines $\varphi$-mixing via a Mathlib-based formalization; a reader should compare it with the definition above.

## BibTeX

```bibtex
@misc{Adamczewski2026PhiMixing,
  author = {Adamczewski, Tom},
  title  = {Counterexample to the central limit theorem for $\varphi$-mixing sequences},
  year   = {2026},
  howpublished = {GitHub repository with Lean formalization (machine-written)},
  url    = {https://github.com/tadamcz/phi-mixing-clt}
}
```
