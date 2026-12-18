---
id: "openai_prime_gaps"
source_url: "https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/short_gaps.pdf#page=1"
source_locator: "Page 1: abstract, Theorem 1.1 (DHL[40,2]), the 40-element tuple (1.3), Corollary 1.2 (H1 <= 186); pp. 1-3 outline of the argument; Proposition 2.3 (dense-divisibility conditions) on p. 4; Appendix A, Lemma A.4 (the exponential-sum inputs). Text extraction only; no figure or table captions found in the extracted text, page images not inspected. The separate numerical-certificate PDF was not read."
plate: 30
title: "Short Prime Clusters"
paper_title: "Improved short gaps between primes"
paper_url: "https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/short_gaps.pdf"
paper_title_2: "Prime Gaps at Most 186 (Lean 4 formalization)"
paper_url_2: "https://github.com/openai/PrimeGaps186"
date: "2026-08-30"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "GPT 6 Astra"
ai_role: "The paper's abstract states that the proof is due to GPT 6 Astra; the author line is OpenAI and the paper is dated 30 August 2026. The Lean formalization, a Python-FLINT certificate and a separate numerical-certificate PDF accompany it."
releases:
  - {"date":"2026-08-30","event":"OpenAI releases the short-gaps paper and a Lean 4 repository"}
authors:
  - "OpenAI"
venue: "OpenAI PDF with a Lean repository and numerical certificate; not journal-refereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 formalization (Lean 4.34.0-rc2) of the deduction of DHL[40,2] and the gap bound, conditional on three explicit axioms: a Kloosterman-sum bound and a two-variable Kloosterman correlation bound (both cited from the literature, from Deligne and from Fouvry-Kowalski-Michel) and a block of 104 outer and 45 inner numerical integral bounds plus three cap bounds. A Python-FLINT program recomputes the numerical bounds. Stated by the repository README; not run here."
status: "Reported proof with a conditional Lean formalization; the README reports a comparator match for the conditional proofs; no independent verification found in the sources read; no journal refereeing."
domain: "Number theory"
plate_url: "https://aimath.lookmom.art/v2/#openai_prime_gaps"
dossier_url: "https://aimath.lookmom.art/v2/papers/openai_prime_gaps.md"
mcp_resource: "aimath://paper/openai_prime_gaps"
---

# Bounded gaps between primes: H_1 at most 186 (Plate 30, "Short Prime Clusters")

One-line result: There are infinitely many pairs of consecutive primes with gap at most 186, improving Polymath 8b's bound of 246, by proving that every admissible 40-tuple has infinitely many translates containing at least two primes.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 30 (v2 sequence) |
| Plate title | Short Prime Clusters |
| Date | 2026-08-30 |
| Lab / system | OpenAI / GPT 6 Astra |
| Field | Number theory |
| Venue / form | OpenAI paper (PDF) with Lean repository and numerical certificate |
| DOI | none |
| arXiv | none |
| Peer review | none (not journal-refereed) |
| Full text · OpenAI paper | https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/short_gaps.pdf |
| Lean 4 repository | https://github.com/openai/PrimeGaps186 |
| Source guide | https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/short_gaps.pdf#page=1 — Theorem 1.1, tuple (1.3), Corollary 1.2 on p. 1; Proposition 2.3 on p. 4; Appendix A Lemma A.4. No figure or table captions found in the extracted text (page images not inspected). Repository: README.md and PrimeGaps186.lean (main declarations dhl_40_2, primeGapLiminf_le_186). |
| Authors (credited) | OpenAI |

## Abstract & Main Result

Write $H_m=\liminf_{n\to\infty}(p_{n+m}-p_n)$. The paper recounts Zhang's first unconditional bound $H_1<70{,}000{,}000$, Polymath 8a's 4680, the multidimensional Selberg sieve of Maynard and Tao giving 600 and $H_m<\infty$ for every $m$, and Polymath 8b's $H_1\le246$. It claims $H_1\le186$, combining the Polymath 8a and Stadlmann equidistribution estimates with complementary factorization conditions on the divisor products (including least common multiples) that make them triply densely divisible, allowing a larger support for the multidimensional Selberg sieve and an improved numerical optimization. It notes that Stadlmann proves $H_1\le240$ in independent concurrent work.

## Formal Mathematical Statements

An integer set is admissible if it omits a residue class modulo every prime. $\mathrm{DHL}[k,j]$ is the assertion that every admissible $k$-tuple has infinitely many translates containing at least $j$ primes.

**Theorem 1.1.** $\mathrm{DHL}[40,2]$ holds.

**Corollary 1.2.** $H_1\le186$. The tuple
$\{0,2,6,12,20,26,30,32,36,42,48,50,56,60,68,72,78,86,90,92,98,102,110,116,120,126,132,138,140,146,152,156,158,162,168,170,176,180,182,186\}$
is admissible, has 40 elements and diameter 186.

## Proof & Construction Architecture

For an admissible tuple $\mathcal{H}$, the paper's outline (Section 1.2) uses a multidimensional Selberg sieve with one outer sum and, for each coordinate, two inner sums with nested divisor supports. Smooth profile functions define the sieve coefficients after finite-band approximation, and the correction is a difference of inner sums rather than a second outer weight. The larger inner sum uses a prime minorant from Stadlmann's construction. A numerical optimization over the larger support, with the numerical certificate, is said to establish the required positivity ($S_2>S_1$) for $k=40$. The moduli estimates ultimately rest on Deligne's results on the Riemann hypothesis over finite fields.

## Formalization & Verification Status

- The Lean 4 repository states that its results are conditional on three explicit input axioms: the Kloosterman-sum bound `kloosterman3_bound`, the correlation bound `kloosterman2_correlation_bound`, and `physical_integral_bounds` (numerical integral and cap bounds). It says these are established in the literature or computed, but not proved in Lean. Under them it derives $\mathrm{DHL}[40,2]$ (`dhl_40_2`) and the gap bound (`primeGapLiminf_le_186`). Its README says the comparator matched the results to the statement file and the Nanoda and Lean kernels accepted the conditional proofs; that verifies the conditional proofs, not the inputs.
- A Python-FLINT program and a separate numerical certificate PDF are said to check the numerical bounds; a successful run does not discharge any Lean axiom. I did not run them or read the certificate PDF.
- No independent verification of the analytic argument is reported in the sources read, and there is no journal refereeing.

## In-Browser Witness & Illustration

Studio illustration, not a figure from the paper: for each prime $p$, the offsets must miss at least one residue class modulo $p$. For a set of 40 offsets it suffices to check primes up to 40, since 40 numbers cannot fill more than 40 classes. This checks admissibility, not the conclusion of $\mathrm{DHL}[40,2]$: infinitely many translates $n+\mathcal{H}$ contain at least two primes. The pair $\{0,2\}$ is admissible too, but whether infinitely many of its translates consist of two primes is the open twin prime conjecture.

## Caveats & Scope Boundaries

- The gap bound $186$ is a $\liminf$ statement about some pair of consecutive primes, not about all gaps and not the twin prime conjecture.
- The formalization is conditional on its stated inputs, so it does not certify the full analytic proof.
- Stadlmann's $H_1\le240$ is described in the paper as independent concurrent work; I did not read it.
- Sources read as extracted text: pages 1-4 of the paper and structural scans of the rest, the repository README; the Lean file and numerical certificate were not read.

## BibTeX

```bibtex
@misc{OpenAI2026PrimeGaps,
  author = {{OpenAI}},
  title  = {Improved short gaps between primes},
  year   = {2026},
  url    = {https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/short_gaps.pdf}
}
```
