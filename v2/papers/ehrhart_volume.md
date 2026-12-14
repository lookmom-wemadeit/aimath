---
id: "ehrhart_volume"
plate: 21
title: "One Interior Point"
paper_title: "Ten advances in mathematics and theoretical computer science (Chapter 8: the sharp inequality in Ehrhart's volume conjecture)"
paper_url: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf"
paper_title_2: "The equality case of Ehrhart's volume conjecture"
paper_url_2: "https://arxiv.org/abs/2608.01040"
date: "2026-08-01"
date_2: "2026-08-02"
lab: "OpenAI"
lab_code: "OPENAI"
system: "GPT-6 Astra (unreleased)"
ai_role: "OpenAI reports that an internal Astra model produced the argument and formalized it in Lean; humans prepared the manuscript with the same model. A separate arXiv paper on the equality case states that its main result was obtained with generative AI, particularly GPT-5.6-sol, Fable 5 and the Danus system."
releases:
  - {"date":"2026-08-01","event":"OpenAI publishes ten manuscripts and a Lean 4 repository, including Chapter 8"}
  - {"date":"2026-08-02","event":"J. Liu posts a separate preprint on the equality case (arXiv:2608.01040)"}
authors:
  - "OpenAI"
venue: "OpenAI manuscript collection with Lean 4 repository; not journal-refereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 (4.32.0, Mathlib): EhrhartVolumeInequality.lean in the ten-proofs repository states ehrhart_volume_inequality_for_sets for n > 0 and defines the dilated simplex; a text search found no sorry. The Lean build and comparator were not run here."
status: "Lean-certified by the authors; a third-party audit of published reviews reports that one specialist review asks for major revision of compressed analytic passages and that no error has been confirmed; no journal refereeing."
domain: "Convex geometry"
plate_url: "https://aimath.lookmom.art/v2/#ehrhart_volume"
dossier_url: "https://aimath.lookmom.art/v2/papers/ehrhart_volume.md"
mcp_resource: "aimath://paper/ehrhart_volume"
source_url: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf#page=224"
source_locator: "Chapter 8, The Sharp Inequality in Ehrhart's Volume Conjecture (printed pages 219-227): Theorem 1.1 on PDF page 224 (about 4 above the printed number); slope bounds (2) on PDF page 225; Lemma 4.2 on PDF page 231. The chapter has no figure caption in the extracted text; page images were not inspected."
---

# The sharp inequality in Ehrhart's volume conjecture (Plate 21, "One Interior Point")

One-line result: A convex body with barycenter at the origin and the origin as its only interior lattice point has volume at most $(n+1)^n/n!$, the volume of the simplex $(n+1)\Delta_n-(1,\dots,1)$ that attains it.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 21 (v2 sequence) |
| Plate title | One Interior Point |
| Date | 2026-08-01 |
| Lab / system | OpenAI / internal Astra model |
| Field | Convex geometry |
| Venue / form | OpenAI manuscript (Chapter 8, pp. 219–227) with Lean 4 repository |
| DOI | none |
| arXiv | none for the main manuscript |
| Peer review | none (not journal-refereed) |
| Full text · OpenAI manuscripts | https://cdn.openai.com/pdf/ten-proofs-oai.pdf |
| Source guide | https://cdn.openai.com/pdf/ten-proofs-oai.pdf#page=224 — Chapter 8 (printed pages 219-227): Theorem 1.1 and idea of the proof on PDF pp. 224-225, Lemmas 2.1-2.2 on pp. 226-228, Proposition 3.2 on p. 230, Lemmas 4.1-4.2 on pp. 230-231. The chapter has no figure caption in the extracted text (text extraction only). Figures elsewhere in the collection: Chapter 2 Figures 1-4, Chapter 3 Figure 1, Chapter 10 Figure 1. |
| Announcement | https://openai.com/index/ten-advances-in-mathematics/ |
| Lean 4 repository | https://github.com/openai/ten-proofs |
| Lean file | https://raw.githubusercontent.com/openai/ten-proofs/main/EhrhartVolumeInequality.lean |
| Third-party audit of reviews | https://arxiv.org/abs/2608.14673 |
| Equality-case preprint | https://arxiv.org/abs/2608.01040 |
| Authors (credited) | OpenAI |

## Abstract & Main Result

Ehrhart conjectured in the 1960s that a convex body $K\subset\mathbb{R}^n$ whose barycenter is the unique interior lattice point has $\mathrm{vol}(K)\le(n+1)^n/n!$. Ehrhart proved it in the plane and for simplices; weaker constants were known in general (for example of order $4^n$ via Milman–Pajor-type arguments, and later improvements). Berman and Berndtsson (2017) used complex-analytic transport methods on related problems. Chapter 8 of the OpenAI collection proves the sharp inequality in all dimensions.

The example showing sharpness is the simplex $T=(n+1)\Delta_n-(1,\dots,1)$: it has barycenter 0, contains no other interior lattice point, and has volume $(n+1)^n/n!$ (for $n=2$ this is $9/2$).

## Formal Mathematical Statements

**Theorem 1.1 (Chapter 8).** Let $K\subset\mathbb{R}^n$ be a full-dimensional compact convex set with barycenter 0 and $\mathrm{int}(K)\cap\mathbb{Z}^n=\{0\}$. Then
$$\mathrm{vol}(K)\le\frac{(n+1)^n}{n!}.$$

The classification of all equality cases (conjecturally unimodular images of the simplex above) is not part of this theorem; a separate preprint studies it.

## Proof & Construction Architecture

The argument uses a Berman–Berndtsson transport potential and weighted holomorphic function spaces on the torus $(\mathbb{C}^*)^n$, with Laurent monomials indexed by interior lattice points of dilates $kK$; the unique-interior-lattice-point hypothesis forces the space for $k=1$ to be the constants. A vanishing-order filtration at $(1,\dots,1)$ produces a ray of potentials $\psi_t$, and Berndtsson positivity gives convexity of $L(t)=-\log Z(t)$. Slope bounds $\frac{n}{n+1}c_K\le L'_+(0)\le n$ then yield $c_K\le n+1$, where $c_K=(n!\,\mathrm{vol}K)^{1/n}$.

## Formalization & Verification Status

- The ten-proofs repository's EhrhartVolumeInequality.lean contains a theorem `ehrhart_volume_inequality_for_sets` stated for $n>0$ and a definition of the dilated standard simplex; a text search found no sorry. The statement was not compared line by line and the build was not run here.
- Sienicki and Sienicki (arXiv:2608.14673) audit published reviews and single this chapter out as the strongest reservation: two assessments agree that no mathematical error has been confirmed, but one recommends minor revision and the other major revision because compressed analytic arguments (uniform Bergman/Laplace asymptotics and related steps) need fuller exposition. The audit says related equality-case results do not verify this analytic inequality proof.
- This reservation concerns the human-readable proof, separate from the Lean certificate.
- No journal refereeing is reported.

## In-Browser Witness & Illustration

The mathematical distinction is between volume and lattice constraint. In the plane, bodies with barycenter 0 and the origin as the only interior lattice point have area at most $9/2$, attained by the triangle with vertices $(-1,-1)$, $(2,-1)$, $(-1,2)$; a fat convex body without the lattice constraint has unbounded area. In general, shifting a simplex to put the barycenter at 0 and checking that no other lattice point lies in its interior gives the extremal volume $(n+1)^n/n!$. A finite example verifies the bound for the chosen body only and says nothing about the equality cases.

## Caveats & Scope Boundaries

- The theorem is the inequality; equality cases are not determined by this chapter.
- Lean certifies the formal statement; readers should compare its hypotheses (compact convex, full-dimensional, barycenter 0, unique interior lattice point) with the informal ones.
- The reviewers' reservations about the compressed analytic proof are unresolved in the sources read.

## BibTeX

```bibtex
@misc{OpenAI2026Ehrhart,
  author = {{OpenAI}},
  title  = {Ten advances in mathematics and theoretical computer science},
  year   = {2026},
  url    = {https://cdn.openai.com/pdf/ten-proofs-oai.pdf}
}
```
