---
id: "isp"
plate: 8
title: "No Invariant Plane"
paper_title: "Invariant subspaces in Hilbert space (formal-math)"
paper_url: "https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-12-02"
date_2: null
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Research Claude"
ai_role: "Anthropic credits an internal Claude research model with the proof and write-up. The release documents differences between the manuscript and its Lean development."
releases:
  - {"date":"2026-11-14","event":"Proof produced according to the AI-use statement"}
  - {"date":"2026-12-02","event":"Public release of manuscript and Lean development"}
authors:
  - "Claude (Anthropic)"
venue: "Preprint and Lean 4 formalization in the repository anthropics/formal-math, folder isp-hilbert-spaces (PR 72); unrefereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Complete Lean 4 development (Lean v4.34.1, Mathlib commit d13f23b7) with no custom axioms (propext, Classical.choice, Quot.sound only); checked by the kernel, Comparator/nanoda, con-leche and con-ron. Deviations from the paper are audited in DEVIATIONS.md. The plate checks one small rational nilpotent block exactly."
status: "Claimed counterexample to the invariant subspace problem on separable Hilbert space; formalized in Lean; internal Anthropic review only, not refereed."
domain: "Operator theory; invariant subspace problem; nilpotent blocks and limit constructions on l^2"
plate_url: "https://aimath.lookmom.art/#isp"
dossier_url: "https://aimath.lookmom.art/papers/isp.md"
mcp_resource: "aimath://paper/isp"
---

# A counterexample to the invariant subspace problem on l^2 (Plate 8, "No Invariant Plane")

One-line result: a contraction T on l^2(N, C) (||T|| <= 1) whose only closed invariant subspaces are {0} and l^2, built as an operator-norm limit of finite-dimensional nilpotent blocks, with a complete Lean 4 formalization.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 8 of 13 |
| Plate title | No Invariant Plane |
| Lab / system | Anthropic / Research Claude (internal research model) |
| Proof produced | 2026-11-14 (AI-use statement in paper.tex) |
| Public release | 2026-12-02 (PR 72, commit 9d13dac5, 18:08 UTC) |
| Plate date | 2026-12-02 |
| Venue | anthropics/formal-math, folder isp-hilbert-spaces (Apache-2.0) |
| Paper (5 pp.) | https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf |
| Full text · PDF | https://raw.githubusercontent.com/anthropics/formal-math/main/isp-hilbert-spaces/paper.pdf |
| Full text · TeX | https://raw.githubusercontent.com/anthropics/formal-math/main/isp-hilbert-spaces/paper.tex |
| LaTeX source | https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.tex |
| Deviations audit | https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/DEVIATIONS.md |
| Lean statement | https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/Statement.lean |
| Pull request | https://github.com/anthropics/formal-math/pull/72 |
| Folder | https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces |
| Walkthrough | https://lowrank.github.io/latent-seminar/2026-Fall/on-a-counterexample-to-the-invariant-subspace-problem-on-Hilbert-space |
| Inspiration cited | Y. Xie, arXiv:2610.17090, section 9.4.3 (hyperinvariant-subspace construction, October 2026) |
| Peer review | None; checks reported are internal to Anthropic plus formal-kernel checks |

The paper records that Anthropic researchers read and confirmed the argument and helped improve the presentation. It also notes two conflicting 2023 preprints claiming a positive solution (Enflo, arXiv:2305.15442; Neville, arXiv:2307.08176).

## Abstract & Main Result

The invariant subspace problem (ISP) asks whether every bounded operator on a separable infinite-dimensional complex Hilbert space has a non-trivial closed invariant subspace. The paper answers no on l^2.

Theorem 1.1 (Lean: IspMinimal.exists_no_invariant_subspace). There is a bounded linear operator T on l^2 = l^2(N, C), with ||T|| <= 1, whose only closed invariant subspaces are {0} and l^2.

Formal consequences in Statement.lean: onL2 (the existential on l^2), not_ISP (negation of ISP over all separable infinite-dimensional complex Hilbert spaces), hilbert_space_form (existential form over such spaces).

## Formal Mathematical Statements

Block. A block (K, t) is a finite-dimensional complex Hilbert space K of dimension d >= 1 with t in B(K), t^d = 0, and a cyclic vector e.

Ideal. I(t) = t^2 C[t]; each A in I(t) is uniquely A = p_A(t) t^2 with p_A(z) = sum_{i<d-2} c_i z^i. Let I_1(t) = { A in I(t) : ||A|| <= 1 } and L(t) = max(1, max over A in I_1(t) of sum (i+1)|c_i|). For contractions X, Y and A in I_1(t):

    ||p_A(X)|| <= L,   ||p_A(X) - p_A(Y)|| <= L ||X - Y||,   ||p_A(X) X^2 - p_A(Y) Y^2|| <= 2 L ||X - Y||.      (1)

On K^D (D >= 3), for v = (v_0,...,v_{D-1}): [b]_j places b in slot j; V^- v = sqrt(2) v_0; V^+ v = sqrt(2) v_{D-1}; E_-, E_+ project onto slots 0 and D-1; A_- (+) 0 (+) ... (+) 0 (+) A_+ sends v to [A_- v_0]_0 + [A_+ v_{D-1}]_{D-1}.

Lemma 3.1 (multipliers). For d >= 1 and tau in (0,1] there exist D >= 2d+1, u_0 = -1, u_{D-1} = 1 and |u_j| <= tau for 0 < j < D-1 such that

    prod_{j=0}^{D-1} (1 - u_j z) = 1  (mod z^d).

Construction: truncate (1 - z^2)^(-1/nu) below degree d for an integer nu >= d tau^(-d); factor g = prod_{i=1}^{d-1} (1 - lambda_i z) with |lambda_i| <= tau; take nu copies of each lambda_i plus 2d-1 zeros, so D = nu (d-1) + 2d + 1.

Lemma 3.2 (inductive nilpotent block step; the "block lemma"). Let (K,t) be a block of dimension d, L = L(t), tau > 0 with ||t|| + tau <= 1. Then there exist D >= 3, a block (K^D, S) of dimension Q = dD, and mu > 0 such that:

- Construction: x = t (x) 1 and (y v)_j = u_j t v_j + tau v_{j-1} (v_{-1} = 0). Then x y = y x, and prod_i (y - u_i x) = 0 gives y^D = 0 via Lemma 3.1 and x^d = 0. Cyclic basis g_{ij} = x^i y^j [e]_0 (0 <= i < d, 0 <= j < D). Define R g_{d-1,j} = g_{0,j+1} and R g_{ij} = 0 for i < d-1. Choose eps > 0 with eps ||R|| <= tau and set S = x + eps R. Then S^{i+dj} [e]_0 = eps^j g_{ij}, S^d = eps y, S^Q = 0.
- (a) Perturbation: ||S - t (x) 1|| <= tau, so ||S|| <= 1.
- (b) Reach: if ||v||, ||w|| <= 2 and ||V^- v||, ||V^+ w|| >= 1/2, some A in I_1(S) has Re <A v, w> >= mu.
- (c) Split: for any A_+- in I_1(t) some G in I_1(S) has ||G - (A_- (+) 0 (+) ... (+) 0 (+) A_+)|| <= 24 L tau. (Via Z = x (E_+ - E_-), ||y - Z|| <= 2 tau, W_+- = (y^2 +- S y)/2 = (eps^(-2) S^(2d) +- eps^(-1) S^(d+1))/2 in I(S), G_0 = sum_+- p_{A_+-}(S) W_+-, G = G_0 / (1 + 12 L tau).)

Tower and limit. K_0 = C, T_0 = 0, tau_0 = mu_0 = 1. Choose tau_{n+1} <= tau_n / 2 with gamma_{n+1} := 24 L_n tau_{n+1} <= 2^(-n-3) min(mu_0,...,mu_n), so sum_{m>n} gamma_m <= mu_n / 4 (2). Embed K_{m-1} into K_m by b -> ([b]_0 + [b]_{D-1}) / sqrt(2), so V_m^+- b = b and (1/2) sum_+- ||V_m^+- v||^2 <= ||v||^2 (3). T = lim T^_n in operator norm with ||T|| <= 1 and ||T - T^_n|| <= 2 tau_{n+1} (4).

Contradiction step (section 5). Suppose {0} != M != l^2 is closed and T-invariant; take a unit vector xi in M and zeta orthogonal to M, so <q(T) xi, zeta> = 0 for every polynomial q. Fibers: averaging over sign patterns of V^s, with a Chebyshev-type count plus Reach, yields C with Re <C P_N xi, P_N zeta> >= mu_n / 2. Splitting: iterate Lemma 3.2(c) to approximate C by A = p_A(T_N) T_N^2 in I_1(T_N) within rho_N = sum_{n<m<=N} gamma_m. Limit: with q(z) = z^2 p_A(z),

    Re <q(T) xi, zeta> >= mu_n/2 - rho_N - gamma_{N+1} - delta_N >= mu_n/4 - delta_N > 0

for large N (delta_N = ||xi - P_N xi|| + ||zeta - P_N zeta|| -> 0), a contradiction.

## Proof & Construction Architecture

1. Finite building block: a nilpotent block (K,t) is replaced by a larger nilpotent block (K^D, S) = x + eps R that is a small perturbation of t (x) 1 yet "reaches" any two sufficiently non-degenerate vectors through some element of I_1(S) (Reach) and can emulate any pair of ideal elements placed at the two end slots (Split).
2. The multiplier lemma (Lemma 3.1) is what makes y^D = 0 with all interior multipliers small, so that the perturbation stays within tau.
3. Tower: nested blocks K_0 -> K_1 -> ... embedded isometrically in orthogonal sums; the limit T on l^2 inherits Reach and Split at every scale because corrections shrink geometrically (inequalities (2) to (4)).
4. Contradiction: any proper nonzero closed invariant subspace would force a polynomial q with Re <q(T) xi, zeta> > 0 against orthogonality, using Fibers + Splitting + Limit.
5. Formalization shape: the Lean proof factors through an abstract record Tower (Minimal/Tower.lean) with Split in bilinear-form packaging, tau_{n+1} = min(tau_n / 2, 2^(-n-3) mu_min,n / (24 L_n)).

## Formalization & Verification Status

- Lean 4 v4.34.1, Mathlib commit d13f23b723b8a846827a245b89c10fc7d3f11612. No sorry (except in the challenge file), no custom axioms; depends only on propext, Classical.choice, Quot.sound.
- Checks reported: Lean kernel, CI Comparator (nanoda dual-kernel), external kernel export checkers con-leche and con-ron.
- Written by an internal Claude research model; PR 72 in anthropics/formal-math.
- DEVIATIONS.md (R1-R7 paper-vs-Lean refinements, F1-F5 structural differences). Key items:
  - F1 (main structural difference): Lean does not build the isometric extensions A^ or T^_n by completion. It embeds K_n into l^2(N, C) through nested orthonormal bases J_n, defines T as the strong limit of J_m T_m J_m^* (T_m extended by zero), proves ||T(J_n b) - J_n(T_n b)|| <= 2 tau_{n+1} ||b|| on K_n, and bounds ||q(T)|| <= 1 + gamma_{N+1} <= 2.
  - R6 (limit constant): because A^ is not built, Lean's Limit step reaches mu/4 <= 2 delta_N (2 delta_N in place of the paper's delta_N). Harmless since delta_N -> 0.
  - R1 (Lemma 3.1 bound): uses only even powers N' = floor((d-1)/2), threshold N' tau^(-2N') instead of d tau^(-d), keeping only nonzero lambda_i.
  - R3 (Reach): mu = 1/(n+1) from a finite open subcover of a compact set, rather than the minimum of phi(v,w) = max over A in I_1(S) of Re <A v, w>.
  - R5 (Fibers): the Chebyshev count is folded into a pointwise inequality Re <A_s V^s v, V^s w> >= mu (1 - 16 ||V^s v - a||^2 - 16 ||V^s w - b||^2).
  - F2-F5: Tower record, Split packaging, explicit tau schedule; nothing beyond Theorem 1.1 is claimed.
- Not refereed in a journal; the formal check is the main assurance.

## In-Browser Witness & Illustration

Source of truth: the plate's getNotesHTML().

Witness (computed by the page, exact):

- It implements one small rational instance of the block lemma, not an arbitrary matrix: d = 2 with t e_0 = e_1/2 and t e_1 = 0, D = 5 copies, tau = 1/2, u = (-1, 0, 0, 0, 1).
- On R^10 it sets x = t (x) I and (y v)_j = u_j t v_j + tau v_{j-1}, builds the cyclic basis g_{ij} = x^i y^j [e_0]_0, and defines R by R g_{1j} = g_{0,j+1} (zero at the end).
- The largest dyadic eps <= 1 with eps^2 ||R||_F^2 <= tau^2 is displayed (the page also displays ||R||_F^2). With S = x + eps R, exact BigInt rational arithmetic gives y^5 = 0, S^2 = eps y, S^10 = 0 and S^9 != 0.
- For h = g_00^* + (r/8) g_10^*, h S is proportional to h only for r = 0 (exact 2x2 minors). For r > 0 the page exhibits a vector v = (r/8) g_00 - g_10 in ker h at which h(S v) = (r/8)^2 (readout "h S v = (r/8)^2"), i.e. the leaking-candidate demonstration.
- Readouts: S^2 = eps y; S^10 = 0; h S v = (r/8)^2.

Illustration only (not a proof object):

- Five offset leaves stand for the five copies of R^2, each with a pair of cyclic-basis markers. The pink veil is a chart of ker h; its height shows the magnified value of h along the segment from v to S v. At r = 0 the segment stays in the veil. Dragging the pink bead changes r.
- A white thread follows the ten steps g_00 -> S g_00 -> ... -> S^9 g_00 -> 0.
- The page itself states: every finite nilpotent example has invariant subspaces, so a finite block cannot prove the theorem; the reported result lives in infinite-dimensional l^2 and uses the limit argument. The nested spaces are inclusions into orthogonal sums, not mutually orthogonal nested spaces.

Sonification (illustration): voices at 165 and 275 Hz alternate at block boundaries; weight uses the chain factor eps^j of the current leaf, mapped to 0.35 + 0.65 eps^j; a 550 Hz voice appears only while a leaking candidate is shown; no feedback loop.

## Caveats & Scope Boundaries

- Status: claimed solution with machine-checked formalization, but unrefereed; the review described is internal to Anthropic. The research community's independent assessment is not part of this dossier.
- Two earlier, conflicting 2023 preprints (Enflo; Neville) claim a positive answer; the paper records them.
- The plate verifies only one small finite nilpotent block (d = 2, D = 5). Every finite nilpotent operator has invariant subspaces, so this cannot demonstrate the theorem; it illustrates the Lemma 3.2 mechanism (S^2 = eps y, S^10 = 0, leakage for r > 0).
- Lean deviates from the paper in structure (strong limit of embedded operators instead of completion); the Limit constant is 2 delta_N, not delta_N. Both versions prove Theorem 1.1 only.
- Dates: proof produced 2026-11-14; released 2026-12-02 (plate date).
- Scope: operators on l^2 (hence on every separable infinite-dimensional complex Hilbert space by unitary equivalence); nothing on Banach spaces, hyperinvariant subspaces or reflexive/other operator classes is claimed.

## BibTeX

```bibtex
@misc{ClaudeAnthropic2026ISP,
  author       = {{Claude (Anthropic)}},
  title        = {{A counterexample to the invariant subspace problem on $\ell^2$}},
  howpublished = {Anthropic Formal Math repository preprint and Lean 4 formalization},
  year         = {2026},
  month        = dec,
  note         = {Produced 14 November 2026; released 2 December 2026 at anthropics/formal-math (isp-hilbert-spaces)},
  url          = {https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf}
}
```
