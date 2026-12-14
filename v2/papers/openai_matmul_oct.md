---
id: "openai_matmul_oct"
plate: 38
title: "October Tensor Bound"
paper_title: "An Upper Bound of 9/4 for the Matrix Multiplication Exponent"
paper_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf"
source_url: "https://github.com/openai/math/blob/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf#page=8"
source_locator: "Figure 1 (page 8 in the PDF's page order), the only figure caption found in the extracted text: degeneration of C(2,4) with a=2, h=1. Theorem 1.1; Proposition 3.1; Lemmas 4.1, 4.2 and 5.1 in Sections 3-5. Extracted text of the 13-page PDF read; figure image not inspected."
paper_title_2: "Exposition of OpenAI's Matrix Multiplication in Exponent 9/4 (and an explicit algorithm)"
paper_url_2: "https://eccc.weizmann.ac.il/report/2026/281/"
date: "2026-10-06"
date_2: "2026-10-27"
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "OpenAI's repository describes its manuscripts as raw research data produced by an unreleased internal model; the paper is credited to OpenAI as author. The exposition is by Amir Shpilka."
releases:
  - {"date":"2026-10-02","event":"Working paper dated (13 pages)"}
  - {"date":"2026-10-06","event":"Public release of the openai/math repository"}
  - {"date":"2026-10-27","event":"Exposition by Amir Shpilka posted as ECCC TR26-281"}
authors:
  - "OpenAI"
venue: "OpenAI working paper in the openai/math repository; ECCC technical report TR26-281 (exposition by Amir Shpilka)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "The repository's Lean documentation for this topic lists other papers (September and November 2026) as its accompanying documents, not this October paper; whether a Lean proof of this specific paper exists is not confirmed."
status: "Working paper released as raw research data; an independent, self-contained exposition with explicit algorithms exists; no journal refereeing."
domain: "Complexity theory"
plate_url: "https://aimath.lookmom.art/v2/#openai_matmul_oct"
dossier_url: "https://aimath.lookmom.art/v2/papers/openai_matmul_oct.md"
mcp_resource: "aimath://paper/openai_matmul_oct"
---

# An upper bound of $9/4$ for the matrix multiplication exponent (Plate 38, "October Tensor Bound")

One-line result: A 13-page OpenAI working paper (dated 2 October 2026) proves that $n\times n$ complex matrices can be multiplied in $O_\varepsilon(n^{9/4+\varepsilon})$ operations for every $\varepsilon>0$, that is, $\omega\le9/4$.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 38 of 65 |
| Plate title | October Tensor Bound |
| Plate date | 2026-10-06 (public repository release; paper dated 2026-10-02) |
| Lab / system | OpenAI / unnamed internal model |
| Field | Complexity theory |
| Venue / form | OpenAI working paper; ECCC exposition TR26-281 (27 October 2026) |
| DOI | none |
| arXiv | none |
| Peer review | no journal refereeing; an independent exposition by Amir Shpilka exists |
| Paper | https://raw.githubusercontent.com/openai/math/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf |
| Full text · primary link | https://raw.githubusercontent.com/openai/math/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf |
| Exposition (ECCC) | https://eccc.weizmann.ac.il/report/2026/281/ |
| Repository | https://github.com/openai/math |
| Source guide | https://github.com/openai/math/blob/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf#page=8 — Figure 1 (page 8), the only figure caption found in the extracted text: the degeneration of the tensor C(2,4) with a=2, h=1 (shaded weight-0 blocks, crossed weight +1 terms). The full extracted text was read; no other figure or table captions were found. Main statements: Theorem 1.1; Proposition 3.1; Lemmas 4.1, 4.2, 5.1. |
| Lean documentation for the topic family | https://github.com/openai/math/blob/main/lean/docs/107.md |
| Authors (credited) | OpenAI (paper); Amir Shpilka (exposition) |

Status sources: the repository README and contents list (for the release terms), the PDF itself, and the ECCC report. A distinct later OpenAI document, "The matrix multiplication exponent is nine fourths" (24 November 2026), concerns a matching lower bound in a formal-circuit model and is a different paper. This plate is separate from the Anthropic-linked 3SUM and APSP paper of the previous plate.

## Abstract & Main Result

Theorem 1.1 of the paper: for every $\varepsilon>0$, $n\times n$ complex matrices can be multiplied with $O_\varepsilon(n^{9/4+\varepsilon})$ arithmetic operations, so $\omega\le9/4$. The paper cites Dupont et al. (arXiv 2608.16884) for $\omega<2.371177$ as the previous bound. The bound is asymptotic and the paper gives no explicit algorithm.

The ECCC exposition by Shpilka gives an elementary, self-contained proof and explicit algorithms with exponent below $9/4+\varepsilon$ and base size at most $2^{(1/\varepsilon)^{O(1)}}$, also with rectangular bounds ($\omega(1,\tfrac{2}{3\log3},1)=2$ and $\omega(1,0.539,2)=3$ in its notation), and an appendix describing the original asymptotic-spectrum argument.

The repository states that its manuscripts are raw research data from an unreleased internal model, that about 4,000 problems were posed with about three hours of ChatGPT Pro thinking each on average, and that only about 42% of top-line results had Lean formalization as of 7 October 2026.

## Formal Mathematical Statements

The matrix multiplication exponent over $\mathbb C$ is

$$\omega=\inf\{\tau:\ n\times n\ \text{matrices can be multiplied with}\ O(n^{\tau})\ \text{arithmetic operations}\}.$$

Main theorem. $\omega\le9/4$.

Tool: Strassen's asymptotic spectrum of tensors. A spectral point $\lambda$ is additive, multiplicative on tensor products, monotone under restriction and normalized with $\lambda(1)=1$; the paper proves a detecting-character lemma using the Schauder–Tychonoff fixed-point theorem.

## Proof & Construction Architecture

From the paper:

- Proposition 3.1 (finite separation): for a tensor $A=\sum_hA_h$ whose $Y$ and $Z$ sectors are disjoint across $h$, $5M$ copies of $A$ degenerate to a direct sum of tensors $A_h$ tensored with a dot-product tensor $B_X(M)$, via a Fourier projection onto $M$-th roots of unity and weights $w(X_{a,g})=g^2$, $w(Y_{h,b,u})=hu-h^2$, $w(Z_{h,c,v})=-hv$. Corollary 3.2 turns this into an entropy inequality. Lemma 2.2 (detecting characters, Appendix A) and Lemma 2.3 (interpolation) supply the spectral and interpolation steps.
- A polynomial multiplication tensor $C(a,b)$ with a profile $P(a,b)$ satisfies discrete concavity $2P(a,b)\ge P(a,b+1)+P(a,b-1)$ from a determinant filtration and a shifted tripling inequality $P(a,3h+a-1)\ge3P(a,h)$. With $P(1,b)=b$ these force $P(a,a)\ge a^{4/3}$, which yields $t\le3/4$ and $3t\le9/4$.
- The paper's introduction says it combines explicit tensor degenerations with the spectral viewpoint, while interpolation, word counting and balancing keep roles familiar from earlier tensor-power methods.

## Formalization & Verification Status

- The Lean documentation for the matrix-multiplication family (family 107) covers exact exponents over every field and lists September and November 2026 papers as accompanying documents; the October paper is not among them, and this dossier does not claim a Lean proof of this specific manuscript.
- The paper is a PDF in a repository, not a journal article. The exposition is independent and mathematically self-contained; it is not peer review by a journal.
- No independent refereeing of the 13-page paper is recorded.

## In-Browser Witness & Illustration

The definition is concrete in small cases: multiplying $2\times2$ matrices needs $8$ products naively and $7$ by Strassen's identity, and the exponent $\omega$ measures how this saving scales with size. Asymptotic improvements of the type $\omega\le9/4$ come from tensor degeneration and interpolation at astronomically large block sizes; they say nothing about practical algorithms, and an exponent $9/4$ means $n^{9/4}$ only up to $n^{\varepsilon}$ factors and constants depending on $\varepsilon$. A finite computation can verify an identity such as Strassen's but cannot verify an asymptotic bound.

## Caveats & Scope Boundaries

- The theorem is over $\mathbb C$. The later OpenAI paper "The matrix multiplication exponent is nine fourths" (family 379 in the repository) concerns an exponent of $9/4$ over every field in a formal-circuit model and is a separate result.
- The OpenAI manuscripts are released as raw research data; the repository warns that unformalized results may contain issues.
- The 2 October paper is not the November paper and is not the Anthropic-linked 3SUM paper. Its Figure 1 is the authors' (OpenAI's) own diagram; no other drawing is attributed to it here.

- "Independent exposition" is not "peer review": Shpilka rewrote the argument in elementary terms and supplied explicit algorithms.

## BibTeX

```bibtex
@misc{OpenAI2026NineFourths,
  author = {{OpenAI}},
  title  = {An Upper Bound of 9/4 for the Matrix Multiplication Exponent},
  year   = {2026},
  month  = oct,
  howpublished = {Working paper, openai/math repository},
  url    = {https://raw.githubusercontent.com/openai/math/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf}
}

@techreport{Shpilka2026Exposition,
  author = {Shpilka, Amir},
  title  = {Exposition of {OpenAI}'s Matrix Multiplication in Exponent 9/4 (and an explicit algorithm)},
  institution = {Electronic Colloquium on Computational Complexity},
  number = {TR26-281},
  year   = {2026},
  url    = {https://eccc.weizmann.ac.il/report/2026/281/}
}
```
