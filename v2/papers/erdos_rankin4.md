---
id: "erdos_rankin4"
source_url: "https://raw.githubusercontent.com/DottedCalculator/ai-math/main/Erdos_4_GPT_5.6_Sol.pdf#page=3"
source_locator: "Section 1 (pp. 2-3): covering theorem (1.2) and prime-gap corollary (1.3), roadmap; contents list Sections 2-8 and Appendix A. Text extraction only; no figures or tables found in the extracted text (page images not inspected). The Erdos Problems pages could not be retrieved at check time (HTTP 502)."
plate: 28
title: "Wide Prime Canyons"
paper_title: "A Tilted Residue-Class Construction for Long Prime-Free Intervals"
paper_url: "https://raw.githubusercontent.com/DottedCalculator/ai-math/main/Erdos_4_GPT_5.6_Sol.pdf"
paper_title_2: "Erdős Problem 4: proof claims"
paper_url_2: "https://www.erdosproblems.com/forum/thread/4/proof-claims"
date: "2026-08-25"
date_2: "2026-08-31"
lab: "Independent / OpenAI"
lab_code: "INDEPENDENT"
system: "GPT-5.6 Sol"
ai_role: "The PDF's title block credits GPT 5.6 Sol, prompted by Alexander Wang, dated 25 August 2026. The argument builds on the Ford–Green–Konyagin–Maynard–Tao covering framework; the paper says its new work is the tilted preliminary law, its correlation estimates, and the simultaneous selection of the composite and prime layers. The attribution on the Erdős Problems pages was not verified here (pages unreachable)."
releases:
  - {"date":"2026-08-25","event":"The 48-page paper is dated"}
  - {"date":"2026-08-31","event":"Catalog date for the Erdős Problems proof-claims thread for problem 4; not verified here (page unreachable at check time)"}
authors:
  - "GPT 5.6 Sol (prompted by Alexander Wang)"
venue: "GitHub working paper; Erdős Problems forum; Lean repository; not journal-refereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 in a public repository (file ErdosProblems/Erdos4Tilted.lean), whose header says it formalizes the two main statements of the paper and that its final theorems have no analytic or covering hypotheses. Header read only; the build was not run."
status: "Reported improvement, with a Lean formalization in a public repository; no journal refereeing."
domain: "Prime numbers"
plate_url: "https://aimath.lookmom.art/v2/#erdos_rankin4"
dossier_url: "https://aimath.lookmom.art/v2/papers/erdos_rankin4.md"
mcp_resource: "aimath://paper/erdos_rankin4"
---

# Long gaps between primes: the tilted residue-class construction (Plate 28, "Wide Prime Canyons")

One-line result: The largest gap $G(T)$ between consecutive primes up to $T$ satisfies $G(T)\gg \log T\,\log_2T/\log_4T$, improving the Ford–Green–Konyagin–Maynard–Tao bound by a factor of $\log_3T/(\log_4T)^2$.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 28 (v2 sequence) |
| Plate title | Wide Prime Canyons |
| Date | 2026-08-25 (paper date) |
| Lab / system | Independent (A. Wang) / GPT 5.6 Sol |
| Field | Prime numbers |
| Venue / form | GitHub PDF (48 pages); Erdős Problems page; Lean repository |
| DOI | none |
| arXiv | none |
| Peer review | none (not journal-refereed) |
| Full text · working paper | https://raw.githubusercontent.com/DottedCalculator/ai-math/main/Erdos_4_GPT_5.6_Sol.pdf |
| Erdős Problems page | https://www.erdosproblems.com/forum/thread/4/proof-claims |
| Source guide | https://raw.githubusercontent.com/DottedCalculator/ai-math/main/Erdos_4_GPT_5.6_Sol.pdf#page=3 — covering theorem (1.2) and gap corollary (1.3) on p. 3; the covering is proved in Sections 2-7 and the Chinese-remainder transfer in Section 8. No figures or tables found in the extracted text (page images not inspected). |
| Lean 4 file | https://github.com/plby/lean-proofs/blob/main/src/latest/ErdosProblems/Erdos4Tilted.lean |
| Summary (third party, not inspected) | https://vibemathed.com/problem/tilted-residue-class-construction-for-long-prime-free-intervals |
| Authors (credited) | Alexander Wang (prompter); GPT 5.6 Sol |

## Abstract & Main Result

Write $\log_k$ for the $k$-fold iterated logarithm and $p_n$ for the $n$th prime. The paper calls the Ford–Green–Konyagin–Maynard–Tao scale $\log T\,\log_2T\,\log_4T/\log_3T$ for the largest prime gap up to $T$ "established", and claims the stronger bound $G(T)\gg\log T\,\log_2T/\log_4T$; the ratio of the two is $\log_3T/(\log_4T)^2\to\infty$. It also proves $Y(X)\gg X\log X/\log_3X$ for the associated residue-class covering problem, where $Y(z)$ is the longest initial run $1,\dots,N$ that can be covered by one residue class modulo each prime up to $z$. The paper's only external inputs are classical prime-distribution theorems (prime number theorem, Mertens, Bombieri–Vinogradov, a Maynard weight theorem) and two precisely stated results of Ford–Green–Konyagin–Maynard–Tao, whose hypotheses it says it verifies explicitly. The paper's abstract says the edition supplies the details in full. The Erdős-problem history (prizes, earlier records) is not taken from the paper and was not verified here.

## Formal Mathematical Statements

**Theorem (covering).** The maximum length $Y(X)$ of an interval of integers up to $X$ that can be covered by one residue class modulo each prime in a suitable range satisfies $Y(X)\gg X\log X/\log_3X$.

**Theorem (gaps).** $G(T)\gg\dfrac{\log T\,\log_2T}{\log_4T}$, where $G(T)$ is the largest gap between consecutive primes not exceeding $T$. Equivalently, there are infinitely many $n$ with $p_{n+1}-p_n\gg\dfrac{\log n\,\log_2n}{\log_4n}$.

## Proof & Construction Architecture

The method is a refined version of the Ford–Green–Konyagin–Maynard–Tao covering argument. A preliminary random sieve is biased toward the zero residue by a small Rankin-type tilt. For squarefree rough composites the tilt yields an exact survival law, which supports an all-fiber block construction for the composites; a Maynard-type weight and a quantitative hypergraph covering theorem treat the surviving primes. The Chinese remainder theorem converts a residue-class cover into a prime-free interval. External inputs are classical prime-distribution theorems and two stated results of Ford–Green–Konyagin–Maynard–Tao.

## Formalization & Verification Status

- The Lean file header says it formalizes the two main statements of the paper (transcribed from the paper's LaTeX), with the tilt $4\log_3x$, all fibre blocks and exact inverse survival weights, and that its final theorems have no analytic or covering hypotheses. A reader should check which parts, if any, of the Ford–Green–Konyagin–Maynard–Tao inputs are formalized there rather than assumed; this was not checked here.
- The Erdős Problems proof-claims thread could not be retrieved, so what it records is not confirmed here.
- No journal refereeing is reported.

## In-Browser Witness & Illustration

Studio illustration, not from the paper: a long prime-free interval can be produced by a covering with one residue class per small prime, so that every integer of a window is divisible by one of those primes. A small covering of a short window can be listed and checked by hand, but the asymptotic factor $\log_3T/(\log_4T)^2$ is invisible at any computable height.

## Caveats & Scope Boundaries

- The improvement is by a very slowly growing factor $\log_3T/(\log_4T)^2$.
- The statement is for the maximal gap up to $T$, not for gaps at every scale.
- The paper's title block credits an AI model prompted by a person; the Lean repository is by a different party.
- Sources read as extracted text only; Sections 2-8 of the paper were not checked.

## BibTeX

```bibtex
@misc{Wang2026TiltedResidue,
  author = {Wang, Alexander and {GPT 5.6 Sol}},
  title  = {A Tilted Residue-Class Construction for Long Prime-Free Intervals},
  year   = {2026},
  url    = {https://raw.githubusercontent.com/DottedCalculator/ai-math/main/Erdos_4_GPT_5.6_Sol.pdf}
}
```
