---
id: "n_conjecture4"
plate: 34
title: "Four-Term Counterexample"
paper_title: "Counterexample to the strong n-conjecture for n = 4"
paper_url: "https://github.com/tadamcz/n-conjecture-strong"
source_url: "https://github.com/tadamcz/n-conjecture-strong/blob/main/PROOF.md"
source_locator: "Repository PROOF.md (identity, subsequence and quality bound) and README.md (scope); target statement is Conjecture 7 of arXiv 2409.13439. No paper and no figures in the files read."
paper_title_2: "Improved lower bounds for strong n-conjectures (Hölzl, Kleine, Stephan)"
paper_url_2: "https://arxiv.org/abs/2409.13439"
date: "2026-09-05"
date_2: null
lab: "Epoch AI / OpenAI"
lab_code: "EPOCH"
system: "GPT-6 Astra (pre-release)"
ai_role: "A pre-release GPT-6 Astra, run autonomously on the Epoch LeanOpenProblems benchmark at Tom Adamczewski's direction, found an explicit polynomial family and a Lean proof; the repository states it was machine-written."
releases:
  - {"date":"2026-09-05","event":"First commit of the Lean formalization and proof note in the repository"}
authors:
  - "Tom Adamczewski (run operator)"
venue: "GitHub repository with Lean formalization (tadamcz/n-conjecture-strong)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4.27.0 formalization with a Docker reproduction and an independent SymPy check script, as described in the repository."
status: "Lean artifact with an exact polynomial identity; novelty and optimality not claimed; no independent peer review."
domain: "Number theory"
plate_url: "https://aimath.lookmom.art/v2/#n_conjecture4"
dossier_url: "https://aimath.lookmom.art/v2/papers/n_conjecture4.md"
mcp_resource: "aimath://paper/n_conjecture4"
---

# Counterexample to the strong $n$-conjecture for $n=4$ (Plate 34, "Four-Term Counterexample")

One-line result: An explicit family of pairwise coprime integer 4-tuples summing to zero, with no zero proper subsum, has $\limsup\log\max|a_i|/\log\operatorname{rad}\bigl(\prod|a_i|\bigr)\ge 9/8$, refuting the strong $n$-conjecture (Ramaekers) for $n=4$, which predicted the value $1$.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 34 of 65 |
| Plate title | Four-Term Counterexample |
| Plate date | 2026-09-05 (first commit) |
| Lab / system | Epoch AI / pre-release GPT-6 Astra |
| Field | Number theory |
| Venue / form | GitHub repository (README, proof note, interpretation note) |
| DOI | none |
| arXiv | none for this result |
| Peer review | none; independent peer review pending |
| Paper | https://github.com/tadamcz/n-conjecture-strong |
| Full text · primary link | https://github.com/tadamcz/n-conjecture-strong |
| Conjecture source | https://arxiv.org/abs/2409.13439 |
| Source guide | https://github.com/tadamcz/n-conjecture-strong/blob/main/PROOF.md — identity, coprime subsequence and quality bound; README.md for scope. Conjecture 7 of https://arxiv.org/html/2409.13439v2 is the targeted statement. No paper or figure exists for this result. |
| Authors (credited) | Tom Adamczewski (run operator); the repository states the proof is machine-written |

Status sources: the repository README and its proof note, and the Hölzl–Kleine–Stephan paper (arXiv 2409.13439v2) for the statement. The Lean code and the independent script were not re-run for this dossier.

## Abstract & Main Result

The $n$-conjecture of Browkin and Brzezinski generalizes the abc conjecture to $n$ terms. Ramaekers (2009) proposed a stronger version, requiring pairwise coprimality instead of setwise coprimality, in which the exponent of the radical is $1+\varepsilon$ for every $n$. Hölzl, Kleine and Stephan (arXiv 2409.13439) showed the limit superior of the quality is at least $5/4$ for $n\ge6$ and at least $5/3$ for odd $n\ge5$, so the strong conjecture fails for every $n\ge5$. The case $n=4$ is the one addressed here.

The repository reports that the $n=4$ case also fails: its family has quality at least $9/8$ in the limsup, so every bound of the form $\max|a_i|<C\operatorname{rad}(\prod a_i)^{1+\varepsilon}$ with $0\le\varepsilon<1/8$ fails for the family.

## Formal Mathematical Statements

Radical $\operatorname{rad}(m)=\prod_{p\mid m}p$. An admissible 4-tuple $(a_1,\dots,a_4)$ satisfies $\sum a_i=0$, is pairwise coprime and has no zero proper subsum. Its quality is

$$q(a)=\frac{\log\max_i|a_i|}{\log\operatorname{rad}\bigl(\prod_i|a_i|\bigr)}.$$

Strong $n$-conjecture for $n=4$ (as recorded by Ramaekers and Hölzl–Kleine–Stephan): $\limsup q(a)=1$ over admissible tuples.

Polynomial identity (degree 9), with $B=u-8$, $C=u^2+20u+280$, $L=2u-3$:

$$u^9-B^5C^2-105\,L^6+D(u)=0,$$

$$D(u)=130032u^4+10728480u^3-202978980u^2+1238324220u-2568934655.$$

The tuple is $A(u)=(u^9,-B^5C^2,-105L^6,D(u))$. The four entries have height of order $u^9$ while the radical is bounded by a constant times $u^8$ along the chosen subsequence.

## Proof & Construction Architecture

From the repository's proof note:

- The identity is built from the binomial-series construction of Pakovich and Zvonkin with parameters $(t,s,k)=(5,2,2)$. The repository says this improves two supplied constructions (with constants $20/19$ and $180/179$); optimality is not claimed.
- Coprimality is forced along the subsequence $u_n=(35K^n+3)/2$ with $K=2M+1$, where $M$ is a specific 53-digit integer (the least common multiple of nine Bézout constants and 105), so that $L(u_n)=35K^n$. The nine Bézout constants are $8$, $280$, $3$, $2568934655$, $13$, $372597217$, $1249$, $2084099646478812202205$ and $1131284123$.
- A small seed at $u=19$ gives values $19,11,1021,35,38216358337$, a consistency check on the identity.
- Height is at least $u_n^9$ and the radical at most a constant times $u_n^8$, giving quality at least $9/8$ in the limit.

## Formalization & Verification Status

- Lean 4.27.0 formalization; a Docker reproduction and an independent SymPy script that checks the polynomial identity and the arithmetic.
- The identity itself is a finite exact computation that any computer algebra system can confirm.
- Peer review pending; the repository is machine-written and makes no novelty claim beyond the lower bound.

## In-Browser Witness & Illustration

A concrete finite example: the seed $u=19$ gives the entries $19^9$, $-11^5\cdot1021^2$, $-105\cdot35^6$ and $D(19)=38216358337$, and the sum is exactly zero. A finite list of examples cannot establish a limsup; the infinite family together with its coprimality argument does.


## Caveats & Scope Boundaries

- Only the $n=4$ case of the strong $n$-conjecture is refuted; this does not affect the abc conjecture ($n=3$).
- The repository notes that Vojta's formulation allows a proper Zariski-closed exceptional set and tuples of gcd one; the family lies on an irreducible curve, so it does not contradict Vojta's conjecture.
- The result does not show the limsup equals $9/8$ and does not claim that it is sharp.
- The original (non-strong) $n$-conjecture of Browkin–Brzezinski with exponent $2n-5+\varepsilon$ is a different statement.
- Peer review is pending.

## BibTeX

```bibtex
@misc{Adamczewski2026NConjecture4,
  author = {Adamczewski, Tom},
  title  = {Counterexample to the strong $n$-conjecture for $n=4$},
  year   = {2026},
  howpublished = {GitHub repository with Lean formalization (machine-written)},
  url    = {https://github.com/tadamcz/n-conjecture-strong}
}

@misc{HoelzlKleineStephan2024,
  author = {H{\"o}lzl, Rupert and Kleine, S{\"o}ren and Stephan, Frank},
  title  = {Improved lower bounds for strong $n$-conjectures},
  year   = {2024},
  eprint = {2409.13439},
  archivePrefix = {arXiv},
  primaryClass = {math.NT},
  url    = {https://arxiv.org/abs/2409.13439}
}
```
