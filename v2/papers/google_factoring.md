---
id: "google_factoring"
plate: 54
title: "Smooth Resonance"
source_url: "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf"
source_locator: "Abstract and Theorem 1.1 (pp. 1-2); proof overview Sec. 1.2 (pp. 2-5); Table 1 of parameter scales (p. 6); AI footnote on p. 1. 54-page PDF; read through Sec. 2 in detail and searched the extracted text for figures (none found, only Table 1; not a guarantee for the PDF itself). Sections 3-6 and the appendices were not checked."
paper_title: "Unconditional Integer Factorization in Time L_N[1/3, O(1)]"
paper_url: "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-11-25"
date_2: null
lab: "Google"
lab_code: "GOOGLE"
system: "Cogentic (agentic framework on Gemini 4)"
ai_role: "The paper's footnote states it was entirely obtained by Cogentic, an agentic framework for mathematical discovery using Gemini 4 as base model, with no human interaction other than the initial prompt to generate a full proof; the framework's builders are named in the footnote."
releases:
  - {"date":"2026-11-25","event":"54-page paper available in the google-research repository (date as recorded for the plate; not independently confirmed from repository history)"}
authors:
  - "Cogentic (Google)"
venue: "Google Research repository (cogentic_research_papers/integer_factorization); not on arXiv"
doi: null
arxiv: null
peer_reviewed: false
formalization: "None; no Lean or other machine-checked proof is mentioned in the paper."
status: "Unrefereed, unverified AI-generated paper claiming an unconditional result; no independent check reported."
domain: "Computational number theory"
plate_url: "https://aimath.lookmom.art/v2/#google_factoring"
dossier_url: "https://aimath.lookmom.art/v2/papers/google_factoring.md"
mcp_resource: "aimath://paper/google_factoring"
---

# Unconditional Integer Factorization in Time $L_N[1/3,O(1)]$ (Plate 54, "Smooth Resonance")

One-line result: A Google research paper, produced by an AI agent framework, claims a classical zero-error Las Vegas algorithm that factors every integer $N\ge2$ in worst-case expected time $L_N[1/3,105]$ with no unproven hypotheses.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 54 of 65 (v2 catalog) |
| Plate title | Smooth Resonance |
| Plate date | 2026-11-25 (as recorded for the plate) |
| Lab / system | Google / Cogentic on Gemini 4 |
| Field | Computational number theory |
| Venue / form | Paper in the google-research repository, 54 pages |
| DOI | none |
| arXiv | none |
| Peer review | none |
| Paper | https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf |
| Full text · primary link | https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf |
| Authors (credited) | Cogentic (Google); harness builders named in the paper's footnote |
| Source guide | https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf (Thm 1.1 on p. 2; AI footnote on p. 1; overview Sec. 1.2) |
| Figures | The extracted text shows no figure captions; the only display item found is Table 1 (p. 6), a summary of parameter scales. This was checked on converted text, not on the page images. The paper carries no date on its first pages; the plate date is as recorded. |

Status: a claim in an unrefereed paper. No formal verification is mentioned and no independent confirmation was found in the sources read.

## Abstract & Main Result

The paper's abstract constructs an unconditional, zero-error Las Vegas algorithm on a uniform classical multitape Turing machine that computes the complete prime factorization of every integer $N\ge2$ in worst-case expected time $L_N[1/3,105]$ and worst-case deterministic workspace $L_N[1/3,40]$, where $L_x(\alpha,c)=\exp\big(c(\ln x)^{\alpha}(\ln\ln x)^{1-\alpha}\big)$. Every prime factor in the output is certified by the Agrawal-Kayal-Saxena test and the product is checked against $N$. All implied constants are claimed to be effectively computable and no unproven hypothesis is used.

It positions the result as establishing the number-field-sieve exponent $1/3$ unconditionally with a single explicit constant, improving the rigorous $L_N[1/2,1]$ bound of Lenstra and Pomerance (1992) and matching the asymptotic exponent of the heuristic General Number Field Sieve, whose time is $L_N[1/3,(64/9)^{1/3}]$ under unproven smoothness, splitting and full-rank heuristics.

## Formal Mathematical Statements

Theorem 1.1 of the paper: there exists a uniform probabilistic multitape Turing machine $M$ such that for every integer $N\ge2$, $M$ halts with probability one, outputs the exact prime factorization certified deterministically, and satisfies

$$\limsup_{N\to\infty}\frac{\ln\mathbb{E}_\omega[T_M(N;\omega)]}{(\ln N)^{1/3}(\ln\ln N)^{2/3}}\le105,$$

with deterministic workspace bounded in the same scale by constant $40$. The model is a single uniform machine with a read-once tape of fair coin flips; for small inputs it interleaves trial division so that termination is guaranteed.

## Proof & Construction Architecture

As stated in the paper's abstract and overview, the argument combines four ingredients: a hybrid smooth weight free of Siegel zeros in arithmetic progressions, a truncated discrete Laplace sampler for polynomials modulo $N$, smoothness-cancelling backward telescoping along a bounded-depth descent ladder, and Stark-Chebotarev square certification paired with $3$-adic Newton-Hensel square roots, Dixon-type fruitfulness and strong-induction self-reduction of cofactors. The overview frames the target as a congruence of squares $Z^2\equiv Y^2\pmod N$ with $Z\not\equiv\pm Y$, which gives a factor from $\gcd(Z-Y,N)$. This dossier has not checked the argument.

## Formalization & Verification Status

- No machine-checked formalization is mentioned; the paper says it was produced by an AI framework with no human interaction beyond the initial prompt.
- The paper is not refereed and no independent confirmation is reported in the sources read.
- A claim of an unconditional $L_N[1/3]$ bound would be a major result; the sources read provide no expert verification. Treat it as a claim.

## In-Browser Witness & Illustration

The mathematical distinction to display is between the exponents $\alpha$ in $L_N[\alpha,c]$: $\alpha=0$ is polynomial, $\alpha=1$ is exponential in $\ln N$, and $\alpha=1/2,\ 1/3$ are the sub-exponential regimes of Dixon-type and number-field-sieve methods. For a small semiprime, a congruence of squares $Z^2\equiv Y^2\pmod N$ with $Z\not\equiv\pm Y$ yields the factor $\gcd(Z-Y,N)$ exactly; this is the shared final step, and a toy example shows nothing about running time, smoothness probabilities or the paper's novel ingredients.

## Caveats & Scope Boundaries

- The claim concerns classical algorithms and is asymptotic; it states nothing about concrete key sizes, and does not by itself establish that any deployed cryptosystem is weakened. The constants $105$ and $40$ are explicit but not optimized.
- It would improve the best rigorous bound from $L_N[1/2]$ to $L_N[1/3]$ if correct, but has not been independently verified.
- No formalization, no peer review, and no human interaction in generation beyond the initial prompt, according to the paper.

## BibTeX

```bibtex
@misc{Cogentic2026Factoring,
  author = {{Cogentic (Google)}},
  title  = {Unconditional Integer Factorization in Time {$L_N[1/3,O(1)]$}},
  year   = {2026},
  note   = {Paper in the google-research repository, cogentic\_research\_papers/integer\_factorization},
  url    = {https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf}
}
```
