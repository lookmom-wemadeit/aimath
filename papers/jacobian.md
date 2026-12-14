---
id: "jacobian"
plate: 5
title: "Three Sheets, One Point"
paper_title: "Counterexample to the 3D Jacobian conjecture (Alpöge)"
paper_url: "https://x.com/__alpoge__/status/2079028340955197566"
paper_title_2: "Formal Verification of an Explicit Counterexample to the Jacobian Conjecture (Archive of Formal Proofs, Jacobian_Counterexample)"
paper_url_2: "https://isa-afp.org/entries/Jacobian_Counterexample.html"
date: "2026-07-19"
date_2: "2026-07-20"
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude Fable 5"
ai_role: "The announcement credits Claude Fable 5 with finding the map in response to a question from Akhil Mathew. The formal verifications are separate works."
releases:
  - {"date":"2026-07-19","event":"Discovery date used in the atlas"}
  - {"date":"2026-07-20","event":"Announcement citation date, Isabelle AFP entry and Lean submission"}
  - {"date":"2026-07-26","event":"Lean contribution merged"}
  - {"date":"2026-07-31","event":"Gao follow-up"}
authors:
  - "Levent Alpöge"
venue: "Announcement on X (19-20 July 2026); formal verification in the Archive of Formal Proofs (Isabelle/HOL), entry Jacobian_Counterexample, 20 July 2026"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Isabelle/HOL AFP entry Jacobian_Counterexample (det J = -2, 3-point fiber, no polynomial inverse, all n >= 3); Lean 4 in google-deepmind/formal-conjectures PR 4474 and alerad/alpoge-lean. The plate re-checks the identity and fiber in exact arithmetic."
status: "Elementary algebraic identity, machine-checked in Isabelle and Lean; refutes the Jacobian conjecture for every n >= 3 in characteristic 0. The planar case n = 2 remains open."
domain: "Algebraic geometry; polynomial automorphisms; Keller's Jacobian conjecture; Smale's 16th-type problems"
plate_url: "https://aimath.lookmom.art/#jacobian"
dossier_url: "https://aimath.lookmom.art/papers/jacobian.md"
mcp_resource: "aimath://paper/jacobian"
---

# Counterexample to the 3D Jacobian conjecture (Plate 5, "Three Sheets, One Point")

One-line result: an explicit polynomial map F : Q^3 -> Q^3 of degrees (7, 6, 4) has Jacobian determinant identically -2 yet sends three distinct points to one point, refuting the Jacobian conjecture in dimension 3 (and, by padding, in every dimension n >= 3).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 5 of 13 |
| Plate title | Three Sheets, One Point |
| Plate date | 2026-07-19 (discovery date used for the folio; AFP entry dated 2026-07-20; X post cited as 20 July 2026) |
| Lab / system | Anthropic / Claude Fable 5 |
| Announcement | Levent Alpöge on X (credits Akhil Mathew for prompting the question and Claude Fable 5 for the work leading to F) |
| Announcement URL | https://x.com/__alpoge__/status/2079028340955197566 |
| Isabelle/HOL entry | Archive of Formal Proofs, Jacobian_Counterexample (BSD licence), authors Arthur Freitas Ramos, David Barros Hulak, Ruy Jose Guerra Barretto de Queiroz |
| AFP entry URL | https://isa-afp.org/entries/Jacobian_Counterexample.html |
| Full text · AFP proof (PDF) | https://isa-afp.org/browser_info/current/AFP/Jacobian_Counterexample/document.pdf (19 pp.) |
| Peer review | None formal; elementary identity checked by exact algebra and by multiple proof assistants |
| Exposition | https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/ (Terence Tao, 2026-07-21); interactive: https://teorth.github.io/tao-web/apps/jacobian.html |
| Lean 4 (DeepMind) | https://github.com/google-deepmind/formal-conjectures/pull/4474 (opened 2026-07-20, merged 2026-07-26) |
| Lean 4 (structure theory) | https://github.com/alerad/alpoge-lean (DOI 10.5281/zenodo.21461528) |
| Follow-up | https://arxiv.org/abs/2608.00222 (Shuhong Gao, 2026-07-31) |

The AFP page notes that AI assistance was used for proof engineering and that the final definitions, statements and proofs are checked by Isabelle.

## Abstract & Main Result

The Jacobian conjecture (Keller, 1939): a polynomial map F : k^n -> k^n over a field k of characteristic 0 whose Jacobian determinant is a nonzero constant has a polynomial inverse. Alpöge's map in dimension 3 has det J constant (equal to -2) but is not injective, so it has no inverse at all. Consequences:

- Disproves the conjecture for n = 3 over Q, hence over every field of characteristic 0 containing Q (including C).
- Identity padding extends the counterexample to every finite n >= 3.
- The two-dimensional (planar) conjecture is NOT affected and remains open.
- F is also non-surjective: a triple-root curve of the target is omitted (see structure below).

## Formal Mathematical Statements

With a = 1 + x*y, the map F = (F1, F2, F3) is

    F1(x,y,z) = a^3 z + y^2 a (4 + 3xy)         = (1+xy)^3 z + y^2 (1+xy)(4+3xy)
    F2(x,y,z) = y + 3x a^2 z + 3x y^2 (4 + 3xy)
    F3(x,y,z) = 2x - 3x^2 y - x^3 z

Total degrees (deg F1, deg F2, deg F3) = (7, 6, 4).

Constant Jacobian: det( d(F1,F2,F3) / d(x,y,z) ) = -2 identically in Z[x,y,z].

Determinant-one normalization (AFP section 4): F~ = (-F1/2, F2, F3) has det J(F~) = 1 over any field of characteristic 0.

Non-injectivity, rational witness (t = 1):

    F(0, 0, -1/4) = F(1, -3/2, 13/2) = F(-1, 3/2, 13/2) = (-1/4, 0, 0)
    (under F~ all three map to (1/8, 0, 0))

Weighted-scaling family used by the plate (t != 0):

    p_0(t) = (0, 0, -1/(4 t^2))
    p_+(t) = ( t, -3/(2t), 13/(2 t^2))
    p_-(t) = (-t,  3/(2t), 13/(2 t^2))
    F(p_0(t)) = F(p_+(t)) = F(p_-(t)) = (-1/(4 t^2), 0, 0)

Higher dimensions (AFP section 5): for n >= 3, (x1,x2,x3,w1,...,w_{n-3}) -> (F~(x1,x2,x3), w1,...,w_{n-3}) has det J = 1 (block determinant) and keeps the 3-point collision, so the conjecture fails in every dimension n >= 3.

Structure (Tao, 2026-07-21; formalized in alerad/alpoge-lean): consider multiplication Sym^1(C^2) x Sym^2(C^2) -> Sym^3(C^2), (L,Q) -> LQ, generically 3-to-1 (which linear factor was marked). Fix the resultant Res(L,Q) = 1, making the map étale on a 4-fold; restrict to the 3-dimensional slice X cut out by the affine condition for "one double root and one simple root" (with L = az + bw, Q = cz^2 + dzw + ew^2: a^2 e - a b d + c b^2 = 1 and a d + b c = 1). X is polynomially isomorphic to A^3 (an A^1-bundle over A^2); composing gives F up to a linear coordinate change. Fibers over target (a,b,c) correspond to simple projective roots of P(T) = c T^3 - 2 T^2 + b T - 2 a with discriminant -4W, where W = 27 a^2 c^2 - 18 a b c + 16 a + b^3 c - b^2. Over an algebraically closed field of characteristic 0: fiber size 3 off V(W); size 1 on V(W) away from the singular curve; size 0 on the omitted triple-root curve s -> (s^2/12, s, 4/(3s)), i.e. {12a = b^2, 3bc = 4}.

## Proof & Construction Architecture

1. Discovery: Claude Fable 5 produced the explicit polynomial map in response to Akhil Mathew's question; Alpöge announced it on 19-20 July 2026.
2. Verification of the main claim is pure polynomial algebra: expand the 3x3 Jacobian of F in Z[x,y,z], observe every non-constant coefficient cancels leaving -2, then evaluate F at three explicit rational points.
3. Isabelle/HOL (AFP): encodes alpoge-map as polynomial expressions (poly-expr); proves formal partials equal complex field derivatives (alpoge-jacobian-entry-has-field-derivative); proves det J = -2 (alpoge-jacobian-det); verifies the three-point fiber (alpoge-collision); normalizes to det J = 1 (normalized-alpoge-jacobian-det); proves non-injectivity and no polynomial inverse (normalized-alpoge-map-not-polynomially-invertible); proves padding gives all n >= 3 (complex-jacobian-conjecture-counterexample-in-higher-dimension).
4. Geometric explanation (Tao): F is a coordinatization of the 3-to-1 multiplication map restricted to the double-root-plus-simple-root slice; the three preimages correspond to choosing which of the three linear factors of a cubic is marked.
5. Lean 4 (alerad/alpoge-lean, 11 files, no sorry): refutes the verbatim formal-conjectures statement (jacobian_conjecture_false) and proves the incidence structure theorem, the omitted triple-root curve, the discriminant wall stratification (fiber counts 3 -> 1 -> 0), finite-field statistics, Tao's double-root slice isomorphism and generic S_3 monodromy.

## Formalization & Verification Status

- Isabelle/HOL, Archive of Formal Proofs entry Jacobian_Counterexample (20 July 2026; document rebuilt 26 October 2026): full chain listed above, including all n >= 3.
- Lean 4, google-deepmind/formal-conjectures PR 4474 "add Jacobian disproof": merged 2026-07-26.
- Lean 4, alerad/alpoge-lean (created 2026-07-20): no sorry; refutes the formal-conjectures statement and proves structural results.
- Same-day independent Lean repositories cited by the AFP entry: deancureton/jacobian and DrAlexHarrison/jacobian-anatomy.
- Not formally refereed; correctness rests on the exact algebra and the multiple independent machine proofs.

## In-Browser Witness & Illustration

Source of truth: the plate's getNotesHTML().

Witness (computed by the page, exact):

- Builds F1, F2, F3 as sparse integer polynomials in Z[x,y,z] with a = 1 + xy, differentiates them, expands det J symbolically, and verifies every non-constant coefficient cancels. Result: constant -2; total degrees (7, 6, 4).
- For t = k/32, k = 16..64, evaluates the expanded polynomials in exact BigInt rational arithmetic at p_0 = (0, 0, -1/(4t^2)) and p_+- = (+-t, -+3/(2t), 13/(2t^2)); all three map to (-1/(4t^2), 0, 0) with zero residual.
- The page states it is a re-check of the stated identity and witness family, not an independent proof of the surrounding claims.

Illustration only (not a proof object):

- Each horn mouth is the image under the actual polynomial F of a small source-space ellipse around one preimage (chosen so the image is a round tilted ring, enlarged for legibility; patch size set by a measured nonlinearity of about 10%). The three rings share one centre, the pin.
- The horn bodies and three-throat layout are illustrative interpolation between source and output charts and are not the polynomial.
- Act III separates the three frames around the pin and draws, to one common scale, the image of a unit cube under each local Jacobian: three differently skewed parallelepipeds of equal volume. This is a local picture and does not show a three-sheeted covering. Dragging the pin changes the coordinate q1 = -1/(4t^2).
- The 19 July date is the discovery date requested for the folio; the AFP entry is dated 20 July.

Sonification (illustration): voices at 385, 330 and 220 Hz are 55 Hz times the degrees (7, 6, 4); they fade while a 110 Hz voice rises as the mouths coincide; a constant second harmonic stands for |det J| = 2.

## Caveats & Scope Boundaries

- Dimension 2 (the planar Jacobian conjecture) is open; this result does not touch it.
- The announcement is a social-media post; the archival formal statement is the AFP entry (and the Lean developments).
- The plate re-checks identity and witness family only; it does not verify the AFP/Lean proofs, Tao's geometric structure, or the omitted-curve statements.
- Using F~ = (-F1/2, F2, F3) changes the constant from -2 to 1 at the cost of non-integral coefficients; both forms are equivalent counterexamples over Q.
- The plate date (2026-07-19) differs from the AFP date (2026-07-20) by design.

## BibTeX

```bibtex
@misc{Alpoge2026Jacobian,
  author       = {Levent Alp{\"o}ge},
  title        = {{An Explicit Counterexample to the Jacobian Conjecture}},
  howpublished = {Announcement on X (crediting Akhil Mathew and Claude Fable 5)},
  year         = {2026},
  month        = jul,
  note         = {Announced 19--20 July 2026},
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
