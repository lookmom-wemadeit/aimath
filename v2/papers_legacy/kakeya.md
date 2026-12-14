---
id: "kakeya"
plate: 6
title: "The Imaginary Searchlight"
paper_title: "Local smoothing for the Euclidean wave equation"
paper_url: "https://github.com/openai/math/tree/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026"
paper_title_2: null
paper_url_2: null
date: "2026-10-26"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model (openai/math, family 079)"
ai_role: "The openai/math README states that the manuscripts were produced by an unnamed internal OpenAI model and are best understood as raw research data. Lean targets for this family are supplied in the same repository."
releases:
  - {"date":"2026-10-25","event":"Manuscript date"}
  - {"date":"2026-10-26","event":"Release in openai/math (history.md)"}
authors:
  - "OpenAI"
venue: "openai/math repository preprint; manuscript dated 2026-10-25, released 2026-10-26; unrefereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Six Lean 4 Comparator challenge links for this family are listed in the repository's lean/docs/079.md (kakeya, Kakeya maximal, Bochner-Riesz, spherical restriction, Euclidean local smoothing, Stein square function); their scope against the paper's claims was not audited here."
status: "Claimed proof of sharp Euclidean local smoothing in all dimensions n >= 2 with consequences including the Kakeya and Nikodym maximal conjectures and Kakeya set dimension; unrefereed preprint."
domain: "Harmonic analysis; wave equation; Kakeya and Bochner-Riesz problems"
source_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf#page=19"
source_locator: "Fig. 1 on p. 19 (Section 5, fixed fiber in modulus coordinates); Fig. 2 on p. 22 (Section 6, the two comparisons). Only these two figures appeared in the extracted text; page images were not checked. Only part of the paper body was read beyond the table of contents, abstract and Sections 1.3-1.4 and 5-6."
plate_url: "https://aimath.lookmom.art/v2/#kakeya"
dossier_url: "https://aimath.lookmom.art/v2/papers/kakeya.md"
mcp_resource: "aimath://paper/kakeya"
---

# Local smoothing for the Euclidean wave equation ("The Imaginary Searchlight")

One-line result: the manuscript claims sharp local smoothing for the Euclidean wave equation in every dimension $n \ge 2$, and from it the Kakeya and Nikodym maximal conjectures, so that every Kakeya set in $\mathbb{R}^n$ has full Hausdorff dimension $n$.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 6 of 13 |
| Plate title | The Imaginary Searchlight |
| Plate date | 2026-10-26 (release in openai/math); manuscript dated 2026-10-25 |
| Lab / system | OpenAI / unnamed internal model; repository family 079 |
| Author | "OpenAI" (no individual authors listed) |
| Preprint directory | https://github.com/openai/math/tree/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026 |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf |
| Source guide | https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf#page=19 · Fig. 1 on p. 19 (Section 5) and Fig. 2 on p. 22 (Section 6) are the only figures seen in the extracted text; the paper has Sections 1 to 12 and Appendices A to E |
| Repository README | https://github.com/openai/math (states the raw-research-data framing, the three-hour average compute and the roughly 4,000 problems posed) |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md (entry for 26 October 2026) |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/079.md |
| Companion preprint (same family) | Critical local smoothing for the three-dimensional wave equation (24 September 2026), referenced in the Lean scope note |
| Peer review | None. Unrefereed preprint |
| Not inspected | Most of the proofs in Sections 2 to 4 and 7 to 12 and the appendices; the Lean sources themselves; page images of the PDF |

Repository statement (README): the repository contains manuscripts and supporting artifacts produced by an unnamed internal OpenAI model; results are at different stages of verification; some unformalized results could have issues; the manuscripts are "best understood as a form of raw research data, rather than polished academic papers"; the repository defers to the mathematical community on credit, precedence and concurrent work. On average each result used about three hours of ChatGPT Pro thinking compute, and the model was posed about 4,000 problems. The release history says that for this paper "we are releasing the model output directly".

## Abstract & Main Result

Local smoothing asks how much Sobolev regularity of $f$ in $L^p$ is needed for the free wave $U(T)f = e^{-iT|D|}f$ to lie in $L^p$ of spacetime on a time interval $[1,2]$. Sogge's local smoothing conjecture predicts the loss $s_+(p) = \max\{0, \tfrac{n-1}{2} - \tfrac{n}{p}\}$ up to $\varepsilon$ at and above the critical exponent $p_c = \tfrac{2n}{n-1}$. The abstract states that the manuscript proves this conjecture in all dimensions $n \ge 2$, and obtains from it:

- the Bochner-Riesz conjecture, Stein's square function estimates, and sharp restriction results for the sphere, paraboloid and cone;
- Schrödinger local smoothing;
- the Kakeya and Nikodym maximal conjectures, and hence that Kakeya sets have full Hausdorff dimension.

The paper's own numbered statements include Theorem 1.1 (sharp local smoothing), Theorem 1.2 (a critical annular estimate with a logarithmic loss), Proposition 5.1, Propositions 8.1 and 8.2, Corollary 7.1, Corollaries 9.1 and 9.3, Theorem 10.1, Theorem 11.1, Corollary 12.1 and Theorems A.1 and B.1 in the appendices.

## Formal Mathematical Statements

**Sobolev threshold.** $s_+(p) = \max\{0, \tfrac{n-1}{2} - \tfrac{n}{p}\}$.

**Theorem 1.1 (local smoothing).** For $n \ge 2$, $2 \le p < \infty$ and $\varepsilon > 0$,
$$\|U(T)f\|_{L^p(\mathbb{R}^n\times[1,2])} \le C_{n,p,\varepsilon}\,\|J^{s_+(p)+\varepsilon}f\|_{L^p(\mathbb{R}^n)},$$
where $J = (1-\Delta)^{1/2}$ (the case $\varepsilon = 0$ at $p = 2$ is the trivial energy bound).

**Theorem 1.2 (critical annular estimate).** At $p = p_c$, for data frequency-localized to an annulus at scale $N \ge 2$, the same quantity is bounded by a constant times $[\log(2+N)]^{2/p_c}\|f\|_{L^{p_c}}$. Only the existence of a logarithmic loss at this exponent is relied on here; check the paper for the exact constants and the discussion of sharpness in Section 8 and Appendix B.

The statements of the remaining theorems and corollaries are not reproduced here; they are listed in the table of contents under the headings given in the next section.

**Imaginary-translation idea (Section 1.4).** Translating the spacetime variables by an imaginary multiple of a null direction multiplies a plane-wave mode of frequency $\xi$ by a factor like $\exp(-\ell|\xi|(1-\omega\cdot\nu))$ with $\nu = \xi/|\xi|$, a Gaussian in the angle between $\nu$ and a chosen direction $\omega$; this is the sense in which directions are filtered.

## Proof & Construction Architecture

Paper structure: 1 Introduction, including 1.3 An estimate on one frequency annulus and 1.4 A conserved current and two circles; 2 Conserved current for a superposition of waves; 3 The determinant and integration by parts; 4 The determinant energy and its boundary flux; 5 Estimating the energy on a fixed fiber; 6 Propagation across a thin cylinder; 7 Passage to Euclidean space and Sobolev estimates; 8 Two obstructions to endpoint smoothing; 9 Spherical extension and Kakeya tubes; 10 Bochner-Riesz means; 11 Stein's square function; 12 The paraboloid and Schrödinger evolution; Appendices A to E.

What was read in the body:

- Section 5 (Fig. 1, p. 19) concerns the wave flux through a boundary region, the separation between a heavy arc and the centre, and Gaussian decay estimates on a fixed fiber, with Proposition 5.1 as the main energy statement.
- Section 6 (Fig. 2, p. 22) compares the energy on two circles through radial harmonic functions, which the text describes as probabilities that planar Brownian motion leaves an annulus; each passage costs one logarithm.
- The history entry says the proof uses an auxiliary partial differential equation.

The mechanism in Sections 2 to 4 and 7 to 12 was not inspected in detail, so no further description of it is given here.

## Formalization & Verification Status

- The Lean scope note (`lean/docs/079.md`) lists six Comparator challenge links in `lean/ComparatorChallenges/LocalSmoothing.lean` for this family; it also records a three-dimensional tube-volume lower bound with a logarithmic exponent 66 that is attributed to the companion three-dimensional preprint's setting. This guide did not read the Lean sources.
- The repository states that not all manuscripts have Lean formalizations and that some unformalized results could have issues. This guide does not claim that any Lean check matches every informal claim of the paper.
- Peer review: none. This is separate from the formalization status.
- No independent audit of this family's Lean files was located.

## In-Browser Witness & Illustration

This section describes the studio plate, not the paper.

- The page is a finite illustration of directional filtering: a unit-sphere direction $\omega$ and an aperture are chosen by handles, and tracers are weighted by a Gaussian in the angle to $\omega$, following the filter idea of Section 1.4.
- The page does not simulate the conserved current, the determinant energy, the logarithmic loss or the Kakeya conclusion; no bound is proven numerically.
- Sonification: harmonics of 110 Hz with paired frequencies around 48, standing for a carrier. This is decoration, not data.

## Caveats & Scope Boundaries

- Unrefereed raw research data, with the repository deferring on credit and precedence.
- Resolving the sharp local smoothing and Kakeya conjectures in all dimensions would be a major result; the statement here is a claim in an unrefereed preprint, not an accepted theorem.
- Lean challenge links exist for six statements. The scope of those links against the paper's full set of consequences was not audited, for example for Schrödinger local smoothing, the logarithmic Sobolev refinement or the sharpness propositions.
- The preprint was only partially read for this guide.
- The logarithmic exponent $2/p_c$ in Theorem 1.2 is not claimed to be optimal.

## BibTeX

```bibtex
@misc{OAI:Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026,
  author       = {{OpenAI}},
  title        = {{Local smoothing for the Euclidean wave equation}},
  howpublished = {OpenAI Math Release preprint, \url{https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf}},
  month        = oct,
  year         = {2026},
  note         = {Unrefereed preprint; repository https://github.com/openai/math}
}
```
