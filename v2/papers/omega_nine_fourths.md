---
id: "omega_nine_fourths"
plate: 49
title: "Nine Fourths Exact"
source_url: "https://raw.githubusercontent.com/openai/math/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf#page=1"
source_locator: "Theorem 1.1 (p. 1); Corollaries 1.2-1.3 (p. 2); Figs. 1-2 (pp. 3-4); Theorems 2.1-2.2 (p. 7); Prop. 2.3 and Lemma 2.4 (pp. 8-9). Figs. 3-11 on pp. 29, 29, 54, 72, 76, 82, 90, 93, 98. 111-page PDF; Parts I-IV (pp. 15-109) not read in detail."
paper_title: "The matrix multiplication exponent is nine fourths"
paper_url: "https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026"
paper_title_2: null
paper_url_2: null
date: "2026-11-24"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "The OpenAI repository README states the manuscripts were produced by an unnamed internal OpenAI model and presents them as raw research data. The paper credits the 9/4 upper bound to an earlier OpenAI preprint over the complex numbers (dated 2 October 2026 in its reference list) and to Amanov, van den Berg and Zuiddam over every field, following Lu."
releases:
  - {"date":"2026-11-24","event":"111-page preprint dated 24 November 2026, released in the openai/math repository with a Lean scope note for its paper group"}
authors:
  - "OpenAI"
venue: "111-page OpenAI working paper with partial Lean formalization (openai/math repository)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Partial Lean, per the repository's scope notes (not re-run here): the square exponent 9/4 over every field for division-free formal programs; the notes say Lean also proves that allowing division preserves the square exponent, and that the paper's explicit bound of n^(9/4)/2 gates at each size n is not formalized."
status: "Unrefereed preprint; partial Lean formalization."
domain: "Algebraic complexity theory"
plate_url: "https://aimath.lookmom.art/v2/#omega_nine_fourths"
dossier_url: "https://aimath.lookmom.art/v2/papers/omega_nine_fourths.md"
mcp_resource: "aimath://paper/omega_nine_fourths"
---

# The matrix multiplication exponent is nine fourths (Plate 49, "Nine Fourths Exact")

One-line result: In the model of formal arithmetic circuits, whose inputs are independent variables and where equalities are identities of rational functions, the exponent of square matrix multiplication is exactly $9/4$ over every field; the lower bound is the new part.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 49 of 65 (v2 catalog) |
| Plate title | Nine Fourths Exact |
| Plate date | 2026-11-24 |
| Lab / system | OpenAI / internal model |
| Field | Algebraic complexity theory |
| Venue / form | Working paper, 111 pages, with Lean documentation |
| DOI | none |
| arXiv | none |
| Peer review | none |
| Paper | https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026 |
| Full text · primary link | https://raw.githubusercontent.com/openai/math/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf |
| Further source 1 | https://github.com/openai/math/blob/main/README.md |
| Further source 2 | https://github.com/openai/math/tree/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026 |
| Authors (credited) | OpenAI |
| Source guide | https://raw.githubusercontent.com/openai/math/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf#page=1 (Thm 1.1, Cors 1.2-1.3, Figs. 1-2); Lean scope: https://github.com/openai/math/blob/main/lean/docs/379.md and https://github.com/openai/math/blob/main/lean/docs/107.md |
| Figures | Fig. 1 (p. 3) two descriptions of the matrix multiplication tensor; Fig. 2 (p. 4) implication flow for the lower bound; Fig. 3 (p. 29) collision of the fourth tip; Fig. 4 (p. 29) five arms at a generic point of the parameter disk; Fig. 5 (p. 54) collision supplying a fusion map; Fig. 6 (p. 72) one radix pass; Fig. 7 (p. 76) station table; Fig. 8 (p. 82) a moving insertion; Fig. 9 (p. 90) an equality wire; Fig. 10 (p. 93) routing during a reset; Fig. 11 (p. 98) two units leaving a frozen station. Figures are in the PDF only; none reproduced here. |

Status: an unrefereed preprint. The repository's Lean scope notes describe what is formalized; the Lean code was not inspected.

## Abstract & Main Result

Theorem 1.1: over every field $F$, the exponent $\omega_F$ of square matrix multiplication, measured in the model of **formal arithmetic circuits**, is exactly $9/4$. In that model the inputs are independent variables, gates add, subtract, multiply, or divide by a nonzero rational function, and the output must equal the matrix product as an identity of rational functions.

The upper bound $9/4$ was already known: the paper credits it over $\mathbb{C}$ to an earlier OpenAI preprint ("An Upper Bound of 9/4 for the Matrix Multiplication Exponent", dated 2 October 2026 in its reference list), and over every field to Amanov, van den Berg and Zuiddam, following Lü's extension to arbitrary characteristic. The new content is the **lower bound**: every formal circuit for $n\times n$ matrix multiplication needs at least $\lceil n^{9/4}/2\rceil$ multiplication or division gates, the geometric border rank of the matrix multiplication tensor $T_n$ is at least $n^{9/4}$, and its asymptotic rank equals $n^{9/4}$. Corollary 1.3: the geometric border rank of the rectangular tensor $T_{a,b,c}$ is at least $\max\{ab,\,bc,\,ca,\,(abc)^{3/4}\}$, and the dual exponent satisfies $1/2\le\alpha_F\le 2/3$. (The repository's Lean notes state the dual exponent as exactly $1/2$, which is stronger than this corollary and is attributed there to other manuscripts.)

## Formal Mathematical Statements

Matrix multiplication tensor: $T_n=\sum_{i,j,k}e_{ij}\otimes e_{jk}\otimes e_{ki}$, of dimensions $n^2\times n^2\times n^2$. The exponent in the formal-circuit model is

$$\omega_F=\inf\{\tau:\ \text{formal circuits with }O(n^{\tau})\ \text{gates compute }n\times n\text{ matrix multiplication over }F\}.$$

The paper proves $\omega_F=9/4$ in this model. The theorem is stated for this model. Its relation to results about $\omega$ in other models (for example numerical or Boolean models, or algorithms that use special values of the entries) is a question for the paper's own discussion; this dossier does not rely on any earlier numerical bound for $\omega$.

## Proof & Construction Architecture

As described in the paper (Secs. 1.2-1.4 and 2): if $\omega_k<9/4$ over a finite field, a trivalent tensor network of size at most $n^{1.05}$ can be compressed (Theorem 2.1) so that repeated compression drives the volume per input bit below a lower bound for testing distinctness of lists of words (Theorem 2.2, of the form $\operatorname{vol}_k(D_w^{\otimes t})>t\,n_w\,w^{\sigma}$), a contradiction (Prop. 2.3). A lemma (2.4) turns a formal circuit with $q$ nonscalar gates into a rank bound $2q$, and Lemma 2.5 specializes a strict saving to a finite field. The geometric input is a "tripod" with unit arms and pairwise distances $2$, which gives the ratio $6/(8/3)=9/4$ and is excluded under a strict saving; it uses spectral prices from the companion Euclidean-geometry preprint. Parts I-IV (sphere tensors and prices, sorting and table lookup, concentrating arity, network volume) carry out the compression; they were not read in detail here.

## Formalization & Verification Status

- The repository's Lean scope note for this paper group (lean/docs/379.md) states that Lean proves the square exponent $9/4$ for division-free circuits computing formal polynomial identities over every field, the dual exponent $\alpha(F)=1/2$, and the rectangular formula $\omega(F;a,b,c)=x+y+\big[\max(0,(x+y)z-xy)\big]^2/(4xyz)$ in its stated normalization, and that Lean also proves allowing division preserves the square exponent and that the gate count is at least half the tensor rank over the algebraic closure. It states that the paper's explicit lower bound $\lceil n^{9/4}/2\rceil$ at each side length $n$ is not formalized. A separate scope note (lean/docs/107.md) covers the exponent statements. Neither was re-run here.
- The preprint is not refereed, and the README describes the repository as raw research data.

## In-Browser Witness & Illustration

The distinction to display is between counting multiplications for a fixed small size and an asymptotic exponent. For $2\times2$ matrices, the schoolbook algorithm uses $8$ multiplications and Strassen's algorithm uses $7$; these are exact finite computations. They illustrate how tensor rank is counted, not how the asymptotic exponent $9/4$ arises. For the exponent the relevant objects are tensor networks and distances in a geometry; a drawing of a tripod with pairwise distance $2$ and of the ratio $9/4$ shows only the arithmetic of the extremal configuration. The statement is about the formal-circuit model only; it is not shown here to apply to every model of computation.

## Caveats & Scope Boundaries

- The result is $\omega_F=9/4$ in the formal arithmetic-circuit model, as stated in the paper; the plain word "exponent" must be read with that model attached.
- The upper bound is not new; the lower bound is.
- The paper's circuits allow division. The Lean exponent statement is for division-free programs; per the scope note, Lean separately proves that division does not change the square exponent, but the explicit per-size gate bound is not formalized.
- Unrefereed.

## BibTeX

```bibtex
@misc{OpenAI2026NineFourths,
  author = {{OpenAI}},
  title  = {The matrix multiplication exponent is nine fourths},
  year   = {2026},
  month  = nov,
  note   = {Preprint dated 24 November 2026},
  url    = {https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026}
}
```
