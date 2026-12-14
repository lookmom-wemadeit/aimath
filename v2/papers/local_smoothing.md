---
id: "local_smoothing"
plate: 40
title: "Light-Cone Decoupling"
paper_title: "Local smoothing for the Euclidean wave equation"
paper_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf"
source_url: "https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf#page=19"
source_locator: "Figure 1 (p. 19) and Figure 2 (p. 22): schematic proof diagrams from the paper's analysis; Theorems 1.1 and 1.2 (pp. 1-3); Corollary 9.1 (Kakeya). Pages 1-11 and the figure and appendix sections were read; the remaining proof sections were not read closely."
paper_title_2: "OpenAI announcement: building scientific understanding with academic communities"
paper_url_2: "https://openai.com/index/building-scientific-understanding-with-academic-communities/"
date: "2026-10-26"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "OpenAI reports that an internal model produced the proof (output obtained 18 October 2026) and that a Lean formalization followed on 19 October; the paper is credited to OpenAI as author and released as raw research data."
releases:
  - {"date":"2026-10-18","event":"AI output obtained (per OpenAI announcement)"}
  - {"date":"2026-10-19","event":"Lean formalization completed (per OpenAI announcement)"}
  - {"date":"2026-10-25","event":"Paper dated"}
  - {"date":"2026-10-26","event":"Announced and released in the openai/math repository"}
authors:
  - "OpenAI"
venue: "59-page OpenAI working paper with Lean formalization (openai/math repository)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean formalization of the main local-smoothing estimate and its listed consequences, with comparator statements in the repository's Lean documentation (family 079)."
status: "Working paper released as raw research data with a Lean formalization; no independent peer review reported."
domain: "Harmonic analysis"
plate_url: "https://aimath.lookmom.art/v2/#local_smoothing"
dossier_url: "https://aimath.lookmom.art/v2/papers/local_smoothing.md"
mcp_resource: "aimath://paper/local_smoothing"
---

# Local smoothing for the Euclidean wave equation (Plate 40, "Light-Cone Decoupling")

One-line result: A 59-page OpenAI manuscript proves the Euclidean local smoothing estimate for the half-wave propagator in every dimension $n\ge2$ and every $2\le p<\infty$, up to an $\varepsilon$ loss, from which the paper deduces the Bochner–Riesz conjecture, the Kakeya and Nikodym maximal conjectures, and Fourier restriction estimates in the interior of the conjectured range.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 40 of 65 |
| Plate title | Light-Cone Decoupling |
| Plate date | 2026-10-26 (announcement; paper dated 2026-10-25) |
| Lab / system | OpenAI / unnamed internal model |
| Field | Harmonic analysis |
| Venue / form | OpenAI working paper (59 pages) with Lean formalization |
| DOI | none |
| arXiv | none |
| Peer review | none reported |
| Paper | https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf |
| Full text · primary link | https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf |
| OpenAI announcement | https://openai.com/index/building-scientific-understanding-with-academic-communities/ |
| Lean scope document | https://github.com/openai/math/blob/main/lean/docs/079.md |
| Repository history | https://github.com/openai/math/blob/main/history.md |
| Source guide | https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf#page=19 — the paper's figures: Figure 1 (p. 19, the fixed fiber in modulus coordinates, regions of the wave flux and the Gaussian-inversion centres) and Figure 2 (p. 22, the two comparisons on radii $s=|\tau|$, schematic). Statements: Theorem 1.1, Theorem 1.2, Section 1.1, Corollary 9.1 (Kakeya maximal estimate). Only these two figure captions were found in the extracted text; page numbers come from that extraction. Local smoothing is the main theorem; Kakeya is a deduction from it (Section 9). |
| Authors (credited) | OpenAI |

Status sources: the paper, OpenAI's announcement of 26 October 2026 (timeline and release terms), the repository's Lean documentation for the family, and its history log. The announcement says this result was released without a shepherding group of outside experts, following the 6 October release strategy, and the repository describes its manuscripts as raw research data. The announcement's wording ("resolves ... Stein's restriction conjecture") is broader than the paper, which claims restriction estimates throughout the interior of the conjectured range.

## Abstract & Main Result

Local smoothing for the wave equation (Sogge's conjecture) predicts a gain of regularity when the half-wave propagator is averaged in time. Prior work includes Guth–Wang–Zhang for $n=2$, Bourgain–Demeter decoupling, and Wang–Zahl on Kakeya sets in $\mathbb R^3$.

Theorem 1.1 of the paper (restated): for $n\ge2$, $2\le p<\infty$ and $\varepsilon>0$ there is $C$ such that

$$\|U(T)f\|_{L^p(\mathbb R^n\times[1,2])}\le C\,\|J^{\,s_+(p)+\varepsilon}f\|_{L^p(\mathbb R^n)},\qquad s_+(p)=\max\Bigl\{0,\ \frac{n-1}{2}-\frac np\Bigr\},$$

where $U(T)=e^{-iT\sqrt{-\Delta}}$ and $J^s=(1-\Delta)^{s/2}$.

The paper lists as consequences: the Bochner–Riesz conjecture and maximal Bochner–Riesz means, Stein's square function bounds, Fourier restriction and extension estimates for the sphere, the compact paraboloid and the truncated cone in the interior of the conjectured range, Schrödinger local smoothing, and the Kakeya and Nikodym maximal conjectures; in particular every Euclidean Kakeya set has full Hausdorff dimension.

## Formal Mathematical Statements

Local smoothing estimate. The inequality above, with the critical exponent $p_c=2n/(n-1)$ at which the loss $s_+$ starts to be positive.

Theorem 1.2 (critical annular estimate). At $p=p_c=2n/(n-1)$ and for frequency-localized data $P_Nf$ at scale $N$,

$$\|U(T)P_Nf\|_{L^{p}}\le C\,[\log(2+N)]^{2/p}\,\|f\|_{L^{p}}.$$

Kakeya consequence (Lean scope). Every subset of $\mathbb R^n$ containing a unit segment in each direction has Hausdorff dimension $n$.

## Proof & Construction Architecture

From the paper's introduction:

- A conserved current is constructed for a superposition of waves, together with an auxiliary PDE; an imaginary translation along light rays produces Gaussian weights.
- A quaternionic Hermitian Monge–Ampère determinant equation, solved on fibers, is related to the Aubin–Mabuchi energy.
- Serre's compensated integrability and a scalar differential inequality $\Delta_{T,\tau}F\le Cs^{-2}e^{-cs/h}F$ yield the logarithmic loss at the critical exponent.

OpenAI's announcement describes the proof as using a novel auxiliary PDE; the paper's own introduction contrasts its approach with decoupling methods.

## Formalization & Verification Status

- OpenAI reports that the Lean formalization was completed one day after the AI output (18 and 19 October 2026).
- The repository's Lean scope document for family 079 lists the half-wave local smoothing bound, Bochner–Riesz bounds uniform in the radius, spherical extension estimates, Stein's square-function bound, the Kakeya maximal estimate with $\delta^{-\varepsilon}$ loss and full Hausdorff dimension of Kakeya sets, each with a comparator statement.
- The same family covers a related September manuscript on critical local smoothing in three dimensions.
- No independent peer review or expert committee is reported; the repository warns that unformalized results may contain issues.

## In-Browser Witness & Illustration

A finite model of the mechanism: a wave packet of frequency $N$ travels along a light ray in the direction of its frequency vector, and local smoothing says that a time-averaged superposition of such packets is more spread out in space than their sum of norms would allow; the sharp exponent $s_+(p)$ arises from counting how many tubes can overlap at a point. The estimate holds for all frequencies and all $n$; a finite family of tubes or a discretized wave illustrates the geometry but proves nothing about the uniform constants.

## Caveats & Scope Boundaries

- This is a working paper; no independent expert verification is reported, and the Lean statements, not the PDF, are the audited objects.
- The theorem is for Euclidean space; it does not address variable-coefficient or manifold wave equations.
- The implications to Bochner–Riesz, Kakeya and restriction are those the paper asserts, in the ranges it lists; the full restriction conjecture is not claimed.
- The output of the 18 October run and later dates come from OpenAI's own announcement.

## BibTeX

```bibtex
@misc{OpenAI2026LocalSmoothing,
  author = {{OpenAI}},
  title  = {Local smoothing for the {E}uclidean wave equation},
  year   = {2026},
  month  = oct,
  howpublished = {Working paper, openai/math repository},
  url    = {https://raw.githubusercontent.com/openai/math/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf}
}
```
