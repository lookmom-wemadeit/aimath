---
id: "meta_lyapunov"
plate: 5
title: "Global Descent"
source_url: "https://arxiv.org/html/2410.08304v1#S2"
source_locator: "arXiv v1 HTML, Section 2: Fig. 1 (stable-system trajectories) and Fig. 2 (two stable systems with model-found Lyapunov functions); these are the only two figures in the paper as read; results are in Tables 1-7"
paper_title: "Global Lyapunov functions: a long-standing open problem in mathematics, with symbolic transformers"
paper_url: "https://arxiv.org/abs/2410.08304"
paper_title_2: null
paper_url_2: null
date: "2024-10-10"
date_2: null
lab: "Meta & École des Ponts"
lab_code: "META"
system: "Seq2seq Transformer"
ai_role: "A sequence-to-sequence transformer, trained on synthetic (system, Lyapunov function) pairs, proposes candidate Lyapunov functions for polynomial and non-polynomial dynamical systems. Candidates are then checked by external numerical and symbolic verification; correctness is established by those checkers, not by the model."
releases:
  - {"date":"2024-10-10","event":"arXiv:2410.08304 posted"}
authors:
  - "Alberto Alfarano"
  - "François Charton"
  - "Amaury Hayat"
venue: "Advances in Neural Information Processing Systems 37 (NeurIPS 2024)"
doi: null
arxiv: "2410.08304"
peer_reviewed: true
formalization: "None. Candidate functions are checked by an SOS solver, numerical search, and an SMT/interval-analysis checker (dReal) that is valid only inside a bounded ball; no proof-assistant certificate is produced."
status: "Peer-reviewed conference paper (NeurIPS 2024). Reported accuracy figures are benchmark results; discovered functions are verified by external tools within stated limits."
domain: "Dynamical systems"
plate_url: "https://aimath.lookmom.art/v2/#meta_lyapunov"
dossier_url: "https://aimath.lookmom.art/v2/papers/meta_lyapunov.md"
mcp_resource: "aimath://paper/meta_lyapunov"
---

# Transformers for global Lyapunov functions (Plate 5, "Global Descent")

One-line result: A transformer trained on synthetic data proposed Lyapunov functions for stable polynomial and non-polynomial systems, with checker-verified success rates higher than the reported solver baselines on random polynomial systems.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 5 of 65 |
| Plate title | Global Descent |
| Plate date | 2024-10-10 (arXiv posting) |
| Lab / system | Meta FAIR and École des Ponts / sequence-to-sequence transformer |
| Field | Dynamical systems |
| Venue / form | NeurIPS 2024 (Advances in Neural Information Processing Systems 37); arXiv:2410.08304 |
| DOI | none |
| arXiv | 2410.08304 |
| Peer review | Yes (NeurIPS 2024 conference paper) |
| Paper | https://arxiv.org/abs/2410.08304 |
| Full text · primary link | https://arxiv.org/abs/2410.08304 |
| Source guide | https://arxiv.org/html/2410.08304v1#S2 : Fig. 1 (schematic of a stable system, trajectories starting in the red ball stay in the blue ball) and Fig. 2 (two stable systems with Lyapunov functions discovered by the model) in Section 2; the paper's other results are tables (Table 1 solver timeouts, Tables 2-5 accuracy, Table 6 discovery on random systems, Table 7 expert iteration). Full arXiv v1 HTML read; the NeurIPS camera-ready version was not compared. |
| Conference page | https://proceedings.neurips.cc/paper_files/paper/2024/hash/aa280e73c4e23e765fde232571116d3b-Abstract-Conference.html |
| Code and data | https://github.com/facebookresearch/Lyapunov |
| Authors (credited) | Alfarano, Charton, Hayat (FAIR Meta; Charton and Hayat also at CERMICS, École des Ponts) |

Source note: the title above is the title of the arXiv and NeurIPS versions; code and data are in the linked repository.

## Abstract & Main Result

The abstract states that discovering Lyapunov functions for stable systems is a long-standing open problem, that no general algorithm exists, and that the authors train sequence-to-sequence transformers to predict a Lyapunov function from the system. Two training-set generators are used. Backward generation samples a Lyapunov function $V$ first and builds a system $f$ that it certifies. Forward generation samples a system $f$ and obtains $V$ from existing solvers. Reported results (as stated in the paper): about 99 percent accuracy on held-out data from the same distribution and 73 percent on out-of-distribution data; adding about 300 easier solver-found examples to training raised the out-of-distribution score to 84 percent. On random polynomial systems the model finds Lyapunov functions for 10.1 percent of five-equation systems (11.8 percent of two- and three-equation systems), against 2.1 percent (4.3 percent) for the best compared prior tool (Table 6), and for 12.7 percent of random non-polynomial systems.

## Formal Mathematical Statements

The paper considers $\dot x=f(x)$ with $f\in C^1(\mathbb{R}^n)$ and equilibrium $f(0)=0$. Its Definition 2.2 calls $V\in C^1(\mathbb{R}^n,\mathbb{R}_+)$ a (global) Lyapunov function if $V(0)=0$, $V(x)\to\infty$ as $\|x\|\to\infty$, and for $x\neq 0$
$$V(x)>0,\qquad \dot V(x)=\nabla V(x)\cdot f(x)\le 0 .$$
Lyapunov's theorem (cited in the paper) gives stability of the origin. By LaSalle's theorem, solutions converge to the largest invariant set of $\{\nabla V\cdot f=0\}$, and when that set is $\{0\}$ the system is globally asymptotically stable. The paper also considers the easier barrier functions, for which $V\ge 0$ replaces $V>0$. The paper's Fig. 2 shows two systems with model-found Lyapunov functions, including a polynomial system with a non-polynomial Lyapunov function studied by Ahmadi, Krstic and Parrilo (2011). The general problem has no known systematic solution; the paper states global Lyapunov functions are known only for special cases.

## Proof & Construction Architecture

1. Data. Backward generation: sample a positive definite $V$, then construct a stable $f$ with $\nabla V\cdot f\le 0$. Forward generation: sample random $f$ and apply solvers (including sum-of-squares) to get $V$.
2. Model. Polynomials are written as token sequences; a transformer maps tokens of $f$ to tokens of $V$. Candidates come from beam search (beam size 50 in the paper's evaluation).
3. Verification. A candidate is checked by a sum-of-squares solver, by numerical global optimization of the derivative, and by dReal, a satisfiability-modulo-theories solver using interval analysis. The paper notes that dReal verification holds within a specified ball; solver timeouts count as failure in its tables.
4. Verifier benchmark. The paper's Table 1 runs the SMT and SOS verifiers on correct backward-generated Lyapunov functions: with a 10 minute and a 60 minute limit, the SMT verifier times out on 17.4 and 5.9 percent and the SOS verifier on 10.4 and 4.7 percent, with no incorrect answers. Timeouts are counted as failures, so reported model accuracy may be underestimated, as the paper says.

## Formalization & Verification Status

- No Lean/Isabelle development accompanies the paper.
- Verification of individual candidates relies on external solvers. The SOS route yields an algebraic certificate; the dReal route is numerically rigorous only within a bounded region, so a "verified" label is not a proof of global stability for every example.
- Peer review: NeurIPS 2024. The accuracy statistics are empirical results on a generated distribution.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: checking a proposed $V$ on a finite set of points can only refute it, whereas a proof needs $\dot V\le 0$ for every $x\ne0$, typically through an algebraic identity (such as writing $-\dot V$ as a sum of squares) or a complete interval-analysis argument. A near-zero value of $\dot V$ at sampled points is not a certificate. The model's training accuracy measures similarity to the training distribution, not stability of a given system.

## Caveats & Scope Boundaries

- Reported rates (10.1 percent, 84 percent and similar) refer to the authors' generated benchmarks and solver time limits; they are not rates on real engineering systems.
- The solver baselines have time limits. Timeout counts as "not found", so the comparison is conditional on the stated budgets.
- Some verification is region-limited, as noted above, and is not a formal global proof.
- Sampling $V$ first (backward generation) yields problems for which a $V$ of a known form exists, so benchmark accuracy partly measures that structural bias.

## BibTeX

```bibtex
@inproceedings{Alfarano2024Lyapunov,
  author    = {Alfarano, Alberto and Charton, Fran{\c{c}}ois and Hayat, Amaury},
  title     = {Global {L}yapunov functions: a long-standing open problem in mathematics, with symbolic transformers},
  booktitle = {Advances in Neural Information Processing Systems},
  volume    = {37},
  year      = {2024},
  url       = {https://proceedings.neurips.cc/paper_files/paper/2024/hash/aa280e73c4e23e765fde232571116d3b-Abstract-Conference.html},
  eprint    = {2410.08304},
  archivePrefix = {arXiv}
}
```
