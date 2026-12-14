---
id: "exotic4"
plate: 9
title: "Exotic Four-Spheres"
paper_title: "Exotic four-spheres detected by Khovanov homology"
paper_url: "https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf"
paper_title_2: "An exotic 4-sphere (outline)"
paper_url_2: "https://github.com/manolesc/ExoticFourSphere/blob/main/outline.pdf"
date: "2026-12-04"
date_2: "2026-12-06"
lab: "OpenAI · Anthropic"
lab_code: "OPENAI · ANTHROPIC"
system: "openai/math · Claude / Alpöge"
ai_role: "OpenAI released the Khovanov route. Independently, Levent Alpöge used an internal Claude model for the gauge-theory manuscripts and Lean development posted by Ciprian Manolescu."
releases:
  - {"date":"2026-12-04","event":"OpenAI Math release, family 381"}
  - {"date":"2026-12-06","event":"Independent gauge-theoretic outline dated"}
  - {"date":"2026-12-07","event":"Independent repository posted"}
  - {"date":"2026-12-08","event":"Independent Lean audit updated"}
authors:
  - "OpenAI"
  - "Levent Alpöge"
  - "Claude (Anthropic)"
venue: "Route A: OpenAI Math Release preprints, Family 381 (2026-12-04, unrefereed). Route B: GitHub repository manolesc/ExoticFourSphere (outline dated 2026-12-06; repository posted 2026-12-07, unrefereed)."
doi: null
arxiv: null
peer_reviewed: false
formalization: "Two independent Lean 4 developments, both audited by an MIT reader: (O)/(H) in OpenAI's code (Lean v4.34.1, 2,545 modules) and (A) in the Alpöge/Claude code (Lean v4.33.1, 6,421 modules); no shared code; standard axioms only; Comparator passed. Broader papers (infinite families, Yamabe, Khovanov detection) are not formalized."
status: "Two independent routes to a smooth exotic S^4; the existence statements are machine-checked in Lean; the manuscripts (including infinite families) are unrefereed."
domain: "Low-dimensional topology; smooth 4-manifolds; Khovanov skein lasagna modules; monopole / gauge theory; Yamabe invariant"
plate_url: "https://aimath.lookmom.art/#exotic4"
dossier_url: "https://aimath.lookmom.art/papers/exotic4.md"
mcp_resource: "aimath://paper/exotic4"
---

# Exotic four-spheres (Plate 9, dual plate): two independent routes

One-line result: two independent groups of AI-assisted manuscripts, 4 and 6-7 December 2026, each assert a smooth 4-manifold homeomorphic (equivalently homotopy equivalent, by Freedman) to S^4 but not diffeomorphic to it, disproving the smooth 4-dimensional Poincare conjecture. Both existence statements have independent Lean 4 proofs.

Route A = OpenAI (Khovanov homology / skein lasagna modules; companion on polynomial monopole degrees). Route B = Alpöge, Manolescu-posted, with Claude (gauge-theoretic outline and Lean proof).

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 9 of 13 (dual plate) |
| Plate title | Exotic Four-Spheres |
| Plate date | 2026-12-04 (Route A); Route B outline dated 2026-12-06, posted 2026-12-07 |
| Lab / system | OpenAI (openai/math) and Anthropic (Claude, with Levent Alpöge) |
| Peer review | None; all manuscripts unrefereed |
| A1 paper (177 pp.) | https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf |
| TeX entry point | https://raw.githubusercontent.com/openai/math/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/build/main.tex |
| Release notes | https://raw.githubusercontent.com/openai/math/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/README.md |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/381.md |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md |
| Full text · route B outline (PDF) | https://raw.githubusercontent.com/manolesc/ExoticFourSphere/main/outline.pdf |
| Full text · route B manuscript (PDF) | https://raw.githubusercontent.com/manolesc/ExoticFourSphere/main/exotic4sphere.pdf |
| A2 companion (57 pp.) | https://github.com/openai/math/blob/main/preprints/Polynomial-monopole-degrees-and-infinitely-many-exotic-four-spheres-December-4-2026/paper.pdf |
| A3 Yamabe companion [E] | https://github.com/openai/math/blob/main/preprints/The-exact-Yamabe-invariant-of-an-exotic-four-sphere-December-4-2026/paper.pdf |
| A Lean scope | https://github.com/openai/math/blob/main/lean/docs/381.md ; release history https://github.com/openai/math/blob/main/history.md |
| B outline (35 pp.) | https://github.com/manolesc/ExoticFourSphere/blob/main/outline.pdf |
| B full write-up (259 pp.) | https://github.com/manolesc/ExoticFourSphere/blob/main/exotic4sphere.pdf |
| B Lean main file | https://github.com/manolesc/ExoticFourSphere/blob/main/ExoticFourSphere.lean (MonopoleEquations.existsExoticFourSphere) |
| B repository | https://github.com/manolesc/ExoticFourSphere |
| Independent audit | https://math.mit.edu/~drew/exotic4sphere/ (Andrew Sutherland, MIT, updated 2026-12-08) |
| News | https://www.nature.com/articles/d41586-026-03994-0 (Nature, 2026-12-05) |

Route A: Family 381 has six preprints, all dated 4 December 2026 (openai/math commits 14ea6cac and 231fff3d): [X] Khovanov detection; [D] polynomial monopole degrees; [E] exact Yamabe invariant of an exotic four-sphere (homotopy sphere E with nonzero monopole count and Y(E) = -8 sqrt(2) pi); [F] gluing, sweep operators and skein width in dimension four; [K] a smoothly knotted two-sphere with infinite cyclic knot group; [M] the connected-sum monoid of smooth homotopy four-spheres. Authorship is attributed institutionally to OpenAI.

Route B: the Lean code was produced by Levent Alpöge at Anthropic using an internal version of Claude; both PDFs were produced using Claude and carry no individual author line. Ciprian Manolescu posted the repository on behalf of a group of topologists with Alpöge's permission, with the statement that they do not claim to understand the documents yet. Commits 3d0ac0d3 to 5845c7a2 are dated 2026-12-07.

## Abstract & Main Result

Smooth 4-dimensional Poincare conjecture: every smooth 4-manifold homeomorphic to S^4 is diffeomorphic to S^4. Both routes disprove it.

Route A, paper [X] (Theorems 1.1 and 1.2): from knots K_0, K_1 form "knot bars" (exterior of two parallel strands of a long knot, times S^1) and assemble closed homotopy 4-spheres X(K_0,K_1) (Prop. 2.3). With satellites K(p) having (2,p)-torus-knot companions and prime pairs (p_i1, p_i2) (Prop. 3.3), put X_i = X(K(p_i1), K(p_i2)). For every X_i:

1. A normally framed oriented torus in X_i (core torus of the cap on polygon 0) gives, for each j >= 0, surfaces of j oppositely oriented parallel pairs (+j - j = 0 in H_2) that are linearly independent in the rational gl_2 skein lasagna module of X_i. In standard S^4 the empty surface spans that module.
2. For every oriented smooth homotopy 4-sphere S, X_i # S is homeomorphic but not diffeomorphic to S^4, and every handle decomposition of X_i # S needs both a 1-handle and a 3-handle (negative answer to Kirby Problem 4.18).
3. Puncturing gives an exotic compact 4-ball admitting no smooth embedding in standard S^4.

Route A, paper [D] (Theorem 1.1): infinitely many pairwise non-diffeomorphic smoothings X of S^4 (and of the spin of L(n,1), n positive odd) with

    Y(X) <= -8 sqrt(2) pi,   || R_g^- ||_{L^2} >= 8 sqrt(2) pi   for every Riemannian metric g,

where Y(M) = sup over conformal classes [g] of inf over u > 0 of ( integral_M (6 |du|_g^2 + R_g u^2) dV_g ) / ( integral_M u^4 dV_g )^(1/2).

Route B (outline, Section 1.1; Lean: MonopoleEquations.existsExoticFourSphere): there exists a compact, Hausdorff, second-countable smooth 4-manifold X homotopy equivalent to S^4 in R^5 but not diffeomorphic to it. Homeomorphism to S^4 follows from Freedman's theorem and is outside the Lean statement.

## Formal Mathematical Statements

### Route A (OpenAI)

Squared-trace mechanism (paper [X], section 1.2, Part III). On a 3D cut S^1 x U, an oppositely oriented pair of copies of S^1 x gamma evaluates on the PGL_2-character variety of pi_1(U) to

    t(gamma) = tr(G) tr(G^(-1)) = tr(G)^2 / det G.

An annular Khovanov tensor category is identified with graded representations of the arc group of PGL_2; gluing by bar-complex sewing, K_U (x)^L_{C(M)} K_U', preserves linear independence of 1, t, t^2, ...

Airy monopole equations (paper [D], section 2). Gauge group G = SU(2)_A x SU(2)_B x SU(2)_C x SU(2)_D (dim G = 12) acting on W = (U_A (x)_C U_B (x)_C U_C) (x)_R R^3_D (three defining doublets and one adjoint):

    D_A psi = 0,   F_A^+ = mu(psi),   <mu(psi), u (x) xi> = (1/4) Re <c(u) xi psi, psi>.

Index and sharp moment inequality (section 2.2, Theorem 3.1). With second Chern numbers q = (q_A, q_B, q_C, q_D), Fredholm index d(q) = -12 - 4(q_A + q_B + q_C) - 24 q_D, vanishing at q_* = (-1,-1,-1,0). For r = 3,

    |mu(psi)|^2 >= (1/24) |psi|^4;   general r >= 1: min over |psi| = 1 of |mu_r(psi)|^2 = (1/8) max{4/r - 1, 0}.

Polynomiality (Theorem 4.1, Corollary 4.2). A rational oriented-diffeomorphism invariant nu agrees with the signed clean-endpoint monopole count at q_* and is polynomial in multiplicities (n_1,...,n_k) -> nu(M # (#^{n_1} Z_1) # ... # (#^{n_k} Z_k)) (cylindrical-end currents Phi, B, H with dB = B^2 and d Phi = B Phi - Phi B; at most 4 stabilizer tags). With nu(E) != 0 from [E] and nu(S^4) = 0, r -> nu(#^r E) is a nonconstant polynomial, so there are infinitely many pairwise non-diffeomorphic smoothings. The Lichnerowicz-Chern-Weil identity (eq. 4.1) gives (3/32) integral_X (R_g^-)^2 - 12 pi^2 >= 0, hence the L^2 bound above.

### Route B (Alpöge / Manolescu-posted / Claude)

Construction (outline section 2).
1. Open complex surface U = { (u_1,u_2) in C^2 : u_1 != 0, u_2 != 1, u_1 u_2 != 1, (1+u_1) u_2 != 1 } (partial compactification of the complete quadrilateral complement; Z/4 biholomorphism sigma; 8 tube ends V_j, H_j; 12 corners).
2. Glue two truncated copies M^+, M^- along pairs/folds (Stages 1-2); cap four corner cycles with four copies of T^2 x D^2 (Stage 3) to get a closed smooth 4-manifold Y with chi(Y) = 4.
3. An exchange involution iota fixes a single smooth torus T in Y; Q = Y / iota is a closed 4-manifold with double branched cover Y -> Q.
4. Multiplicity-3 torus surgery (Definition 2.8): a logarithmic transformation of Q along T/iota with gluing matrix

       A = [[0, -1], [1, 3]] in SL_2(Z),  det A = 1,  A^(-1) = [[3, 1], [-1, 0]],

   sending the new meridian to t_2^{A_01} mu^{A_11} = t_2^(-1) mu^3, i.e. A (0,1)^T = (-1, 3)^T.
5. Theorem 2.10: for A in GL_2(Z) with A_11 + 4 A_01 = +-1, X_A is a homotopy 4-sphere (pi_1 trivial via holonomy jump tables with t_2 = zeta^(+-4), mu = zeta^(+-1); chi(X_A) = chi(Y)/2 = 2). For this A: A_11 + 4 A_01 = 3 - 4 = -1.

Gauge theory (sections 3-6). G = Sp(1)_1 x Sp(1)_2 x U(1)_1 x U(1)_2, dim_R G = 8 (compare dim 12 in Route A). Representation V = (H (x) R^2 (x) R^3) (+) (H (x) R^2) = H^6 (+) H^2, dim_R V = 32, in two variants rho_1, rho_2 according to whether Sp(1)_1 or Sp(1)_2 acts on the doublet H^2. Diagonal bundle (Definition 3.4): both Sp(1) bundles equal S^+, circle bundles trivial, charges kappa_{Sp,1} = kappa_{Sp,2} = 1 and kappa_{U,1} = kappa_{U,2} = 0; the deformation complex has real index 0.

Equations (Definition 3.5): D_A Phi = 0 and F_A^+ = t (.) mu(Phi) + eta.

Quartic lower bound (Proposition 3.3): at t^o = (1, 1/2; 2, 3), |mu_{rho_1}(v)|^2_{t^o} >= (1/3) |v|^4 and |mu_{rho_2}(v)|^2_{t^o} >= (1/9) |v|^4 (explicit sum-of-squares identities).

Energy identity (Proposition 4.1(d), eta = 0):

    integral_X |nabla_A Phi|^2 + integral_X (s/4) |Phi|^2 + sum_f (1/t_f) integral_X |F_f^-|^2 = -8 pi^2 sum_f kappa_f(A) / t_f,

which rules out solutions on any positive-scalar-curvature metric when all kappa_f > 0, in particular on the round S^4.

## Proof & Construction Architecture

Route A (OpenAI).
1. Topology: build X_i from knot bars of satellite knots with (2,p)-torus companions; they are homotopy (hence, by Freedman, homeomorphic) 4-spheres.
2. Detection in [X]: the torus in X_i and its j oppositely oriented parallel pairs produce linearly independent classes in the rational gl_2 skein lasagna module via the squared-trace evaluation t(gamma); on S^4 all these classes would be multiples of the empty surface, so X_i is not diffeomorphic to S^4.
3. Infinite families in [D], [E]: Airy SU(2)^4 monopole count with polynomial dependence on stabilization multiplicities and the exact Yamabe value from [E].
4. The Lean proof for Family 381 differs from the papers: it uses torus fillings and a nonabelian monopole count to get existence of an exotic S^4 (homeomorphic, homotopy equivalent, not diffeomorphic), without formalizing Khovanov skein lasagna proofs, the Yamabe value, or the infinite family / monoid results.

Route B (Alpöge / Claude).
1. Topology: construct Y from two quadrilateral-complement pieces, quotient by the exchange involution, do multiplicity-3 torus surgery with A = [[0,-1],[1,3]] to obtain a homotopy 4-sphere X_A.
2. Obstruction: monopole-type equations with gauge group Sp(1)^2 x U(1)^2. Theorem 6.2: embedding rho_1, rho_2 into a larger theory G^ = Sp(1)^2 x U(1)^3 on H^6 (+) H^2 (+) H^2 shows every comparison path (conditions CP0 to CP3) on any manifold diffeomorphic to S^4 has equation degree 0. Theorems 6.4 and 6.5: near a thin tube end around the core torus (cone angle 3 pi, reflecting multiplicity 3, Theorem 2.12(c)) solutions near the seed v_0 with |v_0|^2 = 3 reduce to planar vortex models split by charge conjugation sigma into two classes, each with an odd count, so the total degree is twice an odd integer and hence nonzero. Contradiction: X cannot be diffeomorphic to S^4.
3. Remark 6.6: the non-vanishing is established under the hypothesis X ~ S^4, so the argument is by contradiction and does not produce a standalone diffeomorphism invariant of X.

## Formalization & Verification Status

Independent audit by Andrew Sutherland (MIT; https://math.mit.edu/~drew/exotic4sphere/, updated 2026-12-08). Both developments passed: sandboxed build, axiom check (propext, Classical.choice, Quot.sound only), Lean kernel replay, lean4lean, con-leche, con-ron, nanoda, byte-identical exports on two machines, and lake comparator (v4.36.0), result "Your solution is okay!".

- OpenAI development: Lean v4.34.1, Mathlib commit d13f23b7 (24 Sep 2026), 2,545 modules, 417,326 lines. Verified (O) OAI.Geometry.SmoothPoincare.smooth_dimension_four_false (not SmoothConjectureFor 4, adapted from Formal Conjectures) and (H) OAI.Yamabe.exotic_four_sphere_exists (homeomorphic to S^4 and not diffeomorphic). lean4lean used Lean's duplicate-auto-theorem skip rule on 47 modules.
- Alpöge/Claude development: Lean v4.33.1, Mathlib commit 0df444a3 (21 Aug 2026), 6,421 modules, 722,721 lines; shares no code with OpenAI's. Verified (A) MonopoleEquations.existsExoticFourSphere: a compact Hausdorff second-countable smooth 4-manifold M homotopy equivalent to S^4 with IsEmpty (M diffeomorphic to S^4).
- Cross-relations proved by Sutherland in Lean from Mathlib alone: (O) iff (A); (H) implies (A); (A) implies (H) using OpenAI's smooth Freedman theorem. Both developments therefore establish (O) and (A); OpenAI's also establishes homeomorphism (H).
- Not formalized: the Khovanov skein lasagna detection, the Yamabe invariant value, infinite-family and connected-sum monoid theorems (OpenAI); the 259-page write-up's full text and the outline's omitted proofs (sections 2, 5, 6 marked in red in the outline).
- Peer review: none of the manuscripts.

## In-Browser Witness & Illustration

Source of truth: the plate's getNotesHTML().

What the page computes (exact arithmetic, bookkeeping only):

- Left register (Route A): for j pairs of parallel oriented torus copies (j = 1..8) it generates 2j components and sums signed homology multiplicities, +j - j = 0. The page says this cancellation illustrates bookkeeping and is not a proof; independence in the skein module is a result of the OpenAI paper.
- Right register (Route B): with A = [[0,-1],[1,3]] (Definition 2.8 of the outline) it computes det A = 1, the integer inverse [[3,1],[-1,0]], the new meridian A(0,1) = (-1, 3), and the holonomy exponent 3 + 4(-1) = -1. It counts real dimensions dim SU(2)^4 = 12 and dim SU(2)^2 x U(1)^2 = 8.
- The page states that no monopole or Khovanov invariant is computed. It is not a witness of exoticness.

Illustration only (not a proof object):

- Act I stacks razor-thin toroidal wafers in oppositely oriented pairs; a bright seam marks one oriented meridian.
- Act II is a separate shot of a heavier torus with the curve winding once negatively in longitude and three times positively in meridian; the two shots are never morphed together.
- This is a local torus construction. It is not an embedding of an exotic 4-sphere in three dimensions, which cannot exist as a picture. Dragging the seam runs the winding parameter theta from 0 to 2 pi.

Sonification (illustration): voices at 660 and 440 Hz are 55 Hz times the two gauge-group dimensions (12 and 8); a 165 Hz voice joins at alignment; the quadrature sine part of the two upper voices flips sign while the seam crosses a negatively oriented sheet, magnitude unchanged.

## Caveats & Scope Boundaries

- Two unrefereed manuscript families. The machine-checked content is the existence statement; the full papers (Khovanov detection, infinite families, Yamabe value, knotted S^2, connected-sum monoid) are not Lean-verified.
- OpenAI's own Lean documentation states that the formalized proof differs from the arguments in the accompanying papers.
- The Alpöge/Claude documents carry the poster's explicit disclaimer that the group does not yet claim to understand them; the outline marks omitted proofs, and its non-vanishing argument is by contradiction assuming X is diffeomorphic to S^4 (Remark 6.6).
- Lean statement (A) gives homotopy equivalence plus non-diffeomorphism; homeomorphism comes from Freedman's theorem (formalized in OpenAI's code, outside Route B's Lean statement).
- Dual-plate dating: Route A 2026-12-04 (plate date); Route B outline 2026-12-06, repository posted 2026-12-07. The two routes are independent and share no code.
- The plate's cancellation, determinant and dimension counts are bookkeeping checks only and are not evidence for exoticness.

## BibTeX

```bibtex
@misc{OAI:Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026,
  author       = {{OpenAI}},
  title        = {{Exotic four-spheres detected by Khovanov homology}},
  howpublished = {OpenAI Math Release preprint (Family 381)},
  year         = {2026},
  month        = dec,
  note         = {Dated 4 December 2026, 177 pp.},
  url          = {https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf}
}

@misc{AlpogeClaudeManolescu2026ExoticFourSphere,
  author       = {Levent Alp{\"o}ge and {Claude (Anthropic)}},
  title        = {{An Exotic Four-Sphere from Monopole Equations (outline) and An Exotic 4-Sphere}},
  howpublished = {GitHub repository \texttt{manolesc/ExoticFourSphere} (posted by Ciprian Manolescu)},
  year         = {2026},
  month        = dec,
  note         = {Outline dated 6 December 2026 (35 pp.), full write-up (259 pp.), and Lean 4 proof posted 7 December 2026},
  url          = {https://github.com/manolesc/ExoticFourSphere}
}
```
