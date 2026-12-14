---
id: "sendov"
plate: 23
title: "Critical Disks"
paper_title: "A Computer-Assisted Proof of Sendov's Conjecture"
paper_url: "https://www.proofatlas.ai/papers/sendov-conjecture/SENDOV_CONJECTURE_PROOF_AUGUST_5_2026.pdf"
paper_title_2: "A digestion of the proof of Sendov's conjecture"
paper_url_2: "https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture"
date: "2026-08-05"
date_2: "2026-08-12"
lab: "Independent / OpenAI"
lab_code: "INDEPENDENT"
system: "GPT-5.6 Pro"
ai_role: "Lech Mazur reports that GPT-5.6 Pro played a substantial role in the discovery and derivation of the proof; he acted as curator and prompter, designed the orchestration and verification workflow, and takes responsibility for the result."
releases:
  - {"date":"2026-08-05","event":"Mazur's 19-page proof manuscript and a Lean 4 formalization are released on ProofAtlas"}
  - {"date":"2026-08-12","event":"Terence Tao posts a digestion of the proof and an AI-assisted Lean formalization"}
authors:
  - "Lech Mazur"
venue: "ProofAtlas manuscript; Tao blog digestion; Lean repositories; not journal-refereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Two Lean 4 formalizations: Mazur's package (Sendov.sendov_conjecture), whose ProofAtlas page says its correspondence to the informal statement and its accepted-result review are still pending, and Tao's separate AI-assisted repository (about 15,000 lines, stating both Sendov and Phelps–Rodriguez). The Mazur manuscript says Lean does not verify its supplementary certificate programs. Lean builds were not run here."
status: "Proof manuscript with two Lean formalizations and an independent expert digestion; no journal refereeing."
domain: "Complex analysis"
plate_url: "https://aimath.lookmom.art/v2/#sendov"
dossier_url: "https://aimath.lookmom.art/v2/papers/sendov.md"
mcp_resource: "aimath://paper/sendov"
source_url: "https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture/"
source_locator: "Tao's post shows two region plots: the polar-inequality region (after Proposition 10, which he says was generated with Gemini) and the origin-inequality region (after Proposition 11), plotted in the (alpha, beta(1)) plane. Mazur's 19-page PDF states Theorem 1.1 on page 2 and has no figure or table in its extracted text. ProofAtlas's formalization page carries an author-supplied infographic that is not part of the PDF. Images were not decoded here."
---

# Sendov's conjecture (Plate 23, "Critical Disks")

One-line result: If all roots of a polynomial of degree $n\ge2$ lie in the closed unit disk, then every root has a critical point of the polynomial within distance 1 of it.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 23 (v2 sequence) |
| Plate title | Critical Disks |
| Date | 2026-08-05 (manuscript) |
| Lab / system | Independent (L. Mazur) / GPT-5.6 Pro |
| Field | Complex analysis |
| Venue / form | ProofAtlas manuscript (19 pages); Tao blog; Lean repositories |
| DOI | none |
| arXiv | none |
| Peer review | none (not journal-refereed) |
| Full text · Mazur manuscript | https://www.proofatlas.ai/papers/sendov-conjecture/SENDOV_CONJECTURE_PROOF_AUGUST_5_2026.pdf |
| Source guide | https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture/ — two images in Tao's post: the polar-inequality feasibility region (after Proposition 10; Tao says it is Gemini-generated) and the competing origin-inequality region (after Proposition 11), both in terms of alpha and beta(1). Mazur's PDF (https://www.proofatlas.ai/papers/sendov-conjecture/SENDOV_CONJECTURE_PROOF_AUGUST_5_2026.pdf#page=2): Theorem 1.1 on page 2, Appendix A (certificates) on pages 17-19; no figure or table appears in its extracted text. The ProofAtlas page also shows an author-supplied infographic (https://www.proofatlas.ai/papers/sendov-conjecture/sendov-infographic-final.png) that is not part of the paper. |
| Tao digestion | https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture |
| Mazur formalization page | https://www.proofatlas.ai/formalizations/sendov-conjecture/ |
| Tao Lean repository | https://github.com/teorth/sendov |
| Authors (credited) | Lech Mazur |

## Abstract & Main Result

Sendov's conjecture (1958) states: if $p$ has degree $n\ge2$ with all roots in $|z|\le1$, then for each root $a$ the disk $|z-a|\le1$ contains a root of $p'$. Earlier results: Brown and Xiang for $n\le8$, Rubinstein for the case $|a|=1$, Tao (2020) for $n$ sufficiently large; the general case was open. The reported proof settles all degrees $n\ge2$, and Tao notes it also resolves the Phelps–Rodriguez variant.

## Formal Mathematical Statements

**Theorem 1.1 (Mazur).** Let $p$ be a complex polynomial of degree $n\ge2$ with all roots in the closed unit disk. For every root $a$ of $p$, the closed disk $\{z:|z-a|\le1\}$ contains a critical point of $p$.

## Proof & Construction Architecture

By scaling and rotation one assumes a normalized obstruction (a root $a$ with no critical point in the disk). The manuscript uses reciprocal critical-point coordinates, a defect bound, a cleared polar factorization, and a fifth-order exponential comparison; an obstruction would satisfy an inequality of the form $1+\lambda\le(m+1)E_m(\lambda)$ for degree $m+1\ge6$, contradicted by a master error theorem. The finite part is certified by exact rational arithmetic for $5\le m\le499$, with a compact exact certificate for a large-degree auxiliary integral. Degrees 2–5 follow from a weighted AM–GM comparison.

Tao's digestion records that the argument is elementary (the fundamental theorem of algebra, basic Möbius facts and a special case of the Maclaurin inequality), based on centroid, polar and origin identities. With $\alpha=\frac{n-1}{2}(1-a^2)$, a polar inequality competes with an origin inequality (forcing $\alpha\le17$); medium degrees need machine certificates.

## Formalization & Verification Status

- Mazur's Lean 4 package checks `Sendov.sendov_conjecture` (about 92,800 lines of first-party Lean per the ProofAtlas page) but, as the manuscript says, not line by line from the manuscript; the supplementary certificate programs are not verified by Lean. The ProofAtlas page says the alignment of the formal statement with the informal conjecture has not been reviewed, accepted-result review is pending, and the retained audit is a summary rather than a full build transcript.
- Tao's separate AI-assisted formalization (about 15,000 lines, versus about 90,000 for the original, per his post) is described by its repository as formalizing his digestion, including the Phelps–Rodriguez form, with no sorry or added axiom apart from the statement file used by the comparator. Per the repository, degrees 5–100 use per-degree Bernstein certificates and degrees 101 and above use an analytic reduction plus a single Bernstein certificate. The builds were not run here.
- No journal refereeing is reported.

## In-Browser Witness & Illustration

The mathematical distinction is between existence of a critical point in a disk centred at a root and the stronger statement for every root. The sharpness examples are $p(z)=z^n-1$ with $a=1$ (critical point at 0, distance exactly 1) and the degree-2 case $z^2-1$, where the critical point 0 lies at distance 1 from each root. A finite computation of a given polynomial's critical points checks the conjecture for that polynomial only; the theorem is a statement for all polynomials of all degrees and is not demonstrated by finite sampling.

## Caveats & Scope Boundaries

- The conjecture is for polynomials with all roots in the closed unit disk and distance measured from a root.
- The manuscript's finite checks (degrees 5 to 499) depend on exact arithmetic certificates; the Lean formalizations differ in how much of that is formalized.
- The AI-role statement is the author's disclosure; Tao's digestion and formalization were themselves made with heavy AI assistance, as his post states.

## BibTeX

```bibtex
@misc{Mazur2026Sendov,
  author = {Mazur, Lech},
  title  = {A Computer-Assisted Proof of Sendov's Conjecture},
  year   = {2026},
  url    = {https://www.proofatlas.ai/papers/sendov-conjecture/SENDOV_CONJECTURE_PROOF_AUGUST_5_2026.pdf}
}
```
