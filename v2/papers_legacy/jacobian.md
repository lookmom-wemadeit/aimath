---
id: "jacobian"
plate: 5
title: "Three Sheets, One Point"
paper_title: "Counterexample to the Jacobian conjecture in dimension 3 (announcement by Levent Alpöge)"
paper_url: "https://x.com/__alpoge__/status/2079028340955197566"
paper_title_2: "Formal Verification of an Explicit Counterexample to the Jacobian Conjecture (Archive of Formal Proofs, Jacobian_Counterexample)"
paper_url_2: "https://isa-afp.org/entries/Jacobian_Counterexample.html"
date: "2026-07-19"
date_2: "2026-07-20"
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude Fable (named as \"Fable\" in the announcement and \"Claude Fable\" in the AFP entry)"
ai_role: "The announcement thanks Akhil Mathew and Fable. The Isabelle entry credits Akhil Mathew and Claude Fable and states that AI assistance was used for proof engineering. The formal verifications are separate works by other authors."
releases:
  - {"date":"2026-07-19","event":"Date on which Alpöge refuted the conjecture, as stated in Gao's arXiv:2608.00222"}
  - {"date":"2026-07-20","event":"Announcement post on X (02:19 UTC), AFP entry date, Lean pull request opened"}
  - {"date":"2026-07-26","event":"Lean contribution merged"}
  - {"date":"2026-07-31","event":"Gao follow-up on arXiv"}
authors:
  - "Levent Alpöge"
venue: "Announcement on X (20 July 2026 UTC); formal verification in the Archive of Formal Proofs (Isabelle/HOL), entry Jacobian_Counterexample, dated 20 July 2026"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Isabelle/HOL AFP entry Jacobian_Counterexample; Lean 4 pull request 4474 in google-deepmind/formal-conjectures (merged 2026-07-26) and the alerad/alpoge-lean repository. Proof documents of the AFP entry were not read here."
status: "Announced counterexample with machine-checked formalizations by other authors; no journal refereeing located. The planar case n = 2 is not addressed."
domain: "Algebraic geometry; polynomial automorphisms; Keller's Jacobian conjecture"
source_url: "https://x.com/__alpoge__/status/2079028340955197566"
source_locator: "Announcement post (timestamp 2026-07-20 02:19 UTC) giving the map, Jacobian determinant -2 and the three points mapping to (-1/4,0,0). AFP entry page and Tao's 2026-07-21 post are the main secondary sources; AFP proof PDFs not read; no figures seen in the sources inspected."
plate_url: "https://aimath.lookmom.art/v2/#jacobian"
dossier_url: "https://aimath.lookmom.art/v2/papers/jacobian.md"
mcp_resource: "aimath://paper/jacobian"
---

# Counterexample to the Jacobian conjecture in dimension 3 ("Three Sheets, One Point")

One-line result: an explicit polynomial map $F : \mathbb{C}^3 \to \mathbb{C}^3$ with rational coefficients has Jacobian determinant identically $-2$ yet sends three distinct points to one point, so it has no inverse and the Jacobian conjecture fails in dimension 3 (and, by padding with identity coordinates, in every dimension $n \ge 3$).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 5 of 13 |
| Plate title | Three Sheets, One Point |
| Plate date | 2026-07-19 (the refutation date given in Gao's arXiv:2608.00222); the announcement post is timestamped 2026-07-20 02:19 UTC and the AFP entry is dated 2026-07-20 |
| Lab / system | Anthropic / Fable (Claude Fable in the AFP entry) |
| Announcement | Levent Alpöge on X; thanks Akhil Mathew and Fable |
| Announcement URL | https://x.com/__alpoge__/status/2079028340955197566 |
| Isabelle/HOL entry | Archive of Formal Proofs, Jacobian_Counterexample, authors Arthur Freitas Ramos, David Barros Hulak, Ruy Jose Guerra Barretto de Queiroz; BSD licence; releases 2026-07-21 (Isabelle2025-2) and 2026-10-26 (Isabelle2026) |
| AFP entry URL | https://isa-afp.org/entries/Jacobian_Counterexample.html |
| Full text · AFP entry | https://isa-afp.org/entries/Jacobian_Counterexample.html (the entry links proof documents, not read here) |
| Source guide | https://x.com/__alpoge__/status/2079028340955197566 · the post states the map, the determinant $-2$ and the three preimages of $(-\tfrac14,0,0)$; the 2026-07-21 Tao post is text with no figures seen |
| Peer review | None located. The elementary identity is checkable by hand or by computer algebra, and formalizations exist |
| Exposition | https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/ (Terence Tao, 2026-07-21; includes an AI-use disclosure and credits a geometric explanation to a post by davikrehalt) |
| Lean 4 (DeepMind) | https://github.com/google-deepmind/formal-conjectures/pull/4474 (opened 2026-07-20, merged 2026-07-26; follow-up PR 4635 aligns with the repository's `answer(sorry)` convention and states all characteristics) |
| Lean 4 (structure theory) | https://github.com/alerad/alpoge-lean (README: 11 files, no `sorry`, DOI 10.5281/zenodo.21461528) |
| Follow-up | https://arxiv.org/abs/2608.00222 (Shuhong Gao, 2026-07-31; reports Alpöge's refutation on 19 July 2026, an infinite family by Gallagher on 20 July and a geometric explanation by Speyer on 23 July) |
| Not inspected | AFP proof PDFs (`outline.pdf`, `document.pdf`); the Lean sources beyond the repository README and pull request text |

The AFP entry states that AI assistance was used for proof engineering and that its abstract mentions stable Lean and independent verification repositories appearing the same day.

## Abstract & Main Result

The Jacobian conjecture (Keller, 1939) says that a polynomial map $F : k^n \to k^n$ over a field $k$ of characteristic 0 whose Jacobian determinant is a nonzero constant has a polynomial inverse. Alpöge's map in dimension 3 has constant Jacobian determinant $-2$ but is not injective. Consequences:

- The conjecture fails for $n = 3$ over $\mathbb{Q}$ and $\mathbb{C}$.
- Padding with identity coordinates gives counterexamples in all dimensions $n \ge 3$.
- The planar case $n = 2$ is a separate statement and is not addressed.

## Formal Mathematical Statements

With $a = 1 + xy$, the map as given in the announcement is

$$F_1 = a^3 z + y^2 a (4 + 3xy),\quad F_2 = y + 3x a^2 z + 3x y^2 (4 + 3xy),\quad F_3 = 2x - 3x^2 y - x^3 z.$$

Total degrees are $(7,6,4)$.

Constant Jacobian: $\det \partial(F_1,F_2,F_3)/\partial(x,y,z) = -2$ identically.

Three-point fiber: $F(0,0,-\tfrac14) = F(1,-\tfrac32,\tfrac{13}{2}) = F(-1,\tfrac32,\tfrac{13}{2}) = (-\tfrac14, 0, 0)$, as the announcement states. A scaling family of such triples is also checkable by direct substitution.

Normalization: $(-F_1/2, F_2, F_3)$ has determinant 1.

Higher dimensions: $(\tilde F(x_1,x_2,x_3), w_1,\dots,w_{n-3})$ has Jacobian determinant 1 and keeps the three-point collision, because the Jacobian matrix is block triangular.

Structure (Tao's post): consider the multiplication map $\mathrm{Sym}^1 \times \mathrm{Sym}^2 \to \mathrm{Sym}^3$ of binary forms. Fixing the resultant of the two factors equal to 1 makes it étale on a 4-fold; a slice cut out by an affine condition is a 3-fold with an explicit polynomial chart, and the map $F$ arises from it by a coordinate change. The three preimages of a generic cubic correspond to choosing one of its three linear factors as the marked one.

Fiber structure (from the `alerad/alpoge-lean` README, not from Tao's post): fibers have 3, 1 or 0 points over strata given by a discriminant wall and an omitted curve; the README attributes the slice reduction to Will Sawin.

## Proof & Construction Architecture

1. Verification of the main claim is polynomial algebra: expand the $3\times3$ Jacobian and see that every non-constant term cancels, then evaluate $F$ at the three rational points.
2. Isabelle/HOL (AFP): formalizes the map, the determinant, the three-point fiber, non-invertibility and the higher-dimensional version; the proof documents were not read here.
3. Lean 4 (pull request 4474): refutes the statement in the formal-conjectures repository and, per the pull request text, was authored by Paul-Lez with golfing by deancureton.
4. Geometric explanation: Tao's post and the `alerad/alpoge-lean` README, as above; Gao's arXiv note cites a further tangent-sweep explanation by Speyer.

## Formalization & Verification Status

- Isabelle/HOL: AFP entry Jacobian_Counterexample (dated 2026-07-20; releases 2026-07-21 and 2026-10-26).
- Lean 4: formal-conjectures pull request 4474 merged 2026-07-26; `alerad/alpoge-lean` has no `sorry` according to its README.
- These formalizations are works of other authors. This guide did not rebuild or audit them.
- Peer review: no journal refereeing located. This is separate from the machine-checked status above.

## In-Browser Witness & Illustration

This section describes the studio plate, not the sources.

Witness (computed by the page, exact):

- The page builds $F_1, F_2, F_3$ as integer polynomials, expands the Jacobian determinant symbolically and shows that it equals $-2$ (degrees $(7,6,4)$).
- It evaluates exactly in rational arithmetic at a scaling family of three points and shows that all three map to the same point with zero residual.
- This re-checks the stated identity and witness family only; it is not an independent proof of the surrounding claims.

Illustration only (not a proof object):

- Three horn mouths are the images of small ellipses around each preimage under the actual polynomial; the horn bodies and three-throat layout are illustrative interpolation and not the polynomial. A local-Jacobian panel shows three skewed boxes of equal volume; this is a local picture and does not show a three-sheeted covering.
- Sonification: pitches tied to the degrees 7, 6, 4. This is decoration, not data.

## Caveats & Scope Boundaries

- The planar Jacobian conjecture is not addressed.
- The announcement is a social-media post; the archival formal statement is the AFP entry, with Lean developments alongside.
- Dates: the announcement post is timestamped 2026-07-20 02:19 UTC, while Gao reports that the refutation took place on 19 July 2026; the AFP entry is dated 2026-07-20.
- The plate re-checks only the identity and a witness family, not the AFP or Lean proofs or the geometric structure.
- Tao's post and the Lean README are the sources for the geometric explanation; they should be cited for it, not the announcement.
- The announcement says "Fable"; the AFP entry says "Claude Fable".

## BibTeX

```bibtex
@misc{Alpoge2026Jacobian,
  author       = {Levent Alp{\"o}ge},
  title        = {{Counterexample to the Jacobian conjecture in dimension 3}},
  howpublished = {Announcement on X},
  year         = {2026},
  month        = jul,
  note         = {Post timestamped 20 July 2026 02:19 UTC},
  url          = {https://x.com/__alpoge__/status/2079028340955197566}
}

@article{RamosHulakQueiroz2026AFP,
  author  = {Arthur Freitas Ramos and David Barros Hulak and Ruy Jose Guerra Barretto de Queiroz},
  title   = {{Formal Verification of an Explicit Counterexample to the Jacobian Conjecture}},
  journal = {Archive of Formal Proofs},
  year    = {2026},
  month   = jul,
  note    = {Formal proof development, dated 20 July 2026},
  url     = {https://isa-afp.org/entries/Jacobian_Counterexample.html}
}
```
