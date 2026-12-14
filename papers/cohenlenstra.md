---
id: "cohenlenstra"
plate: 7
title: "Average Five-Torsion"
paper_title: "The average 5-torsion in class groups of imaginary quadratic fields"
paper_url: "https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-12-02"
date_2: null
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "Gemini 4 / Aletheia 2 (with the Cogentic harness)"
ai_role: "Pagano reports that Gemini 4 in Cogentic developed the core argument and formalized it in Lean. Aletheia 2 helped generalize the ideas and revise the exposition."
releases:
  - {"date":"2026-12-02","event":"Research index listing"}
  - {"date":"2026-12-03","event":"Dated manuscript and initial repository release"}
  - {"date":"2026-12-12","event":"Lean archives released"}
authors:
  - "Carlo Pagano"
venue: "Preprint and Lean 4 release, google-deepmind/superhuman (cohen_lenstra); 191-page PDF dated 2026-12-03"
doi: null
arxiv: null
peer_reviewed: false
formalization: "End-to-end Lean 4 (v4.33.1) formalization of Theorem 1.1 and eq. (1.1), 4,534 .lean files, about 3.87M lines, no custom axioms; Corollary 1.2 (D_5 quintic fields) is formalized only as a rescaled asymptotic limit."
status: "Unrefereed preprint awaiting independent peer review; no arXiv identifier yet."
domain: "Analytic number theory; Cohen-Lenstra heuristics; class groups of imaginary quadratic fields; Bhargava cubes; ergodic theory and measure rigidity"
plate_url: "https://aimath.lookmom.art/#cohenlenstra"
dossier_url: "https://aimath.lookmom.art/papers/cohenlenstra.md"
mcp_resource: "aimath://paper/cohenlenstra"
---

# Average 5-torsion in class groups of imaginary quadratic fields (Plate 7, "Average Five-Torsion")

One-line result: the average size of the 5-torsion subgroup Cl(K)[5] over imaginary quadratic fields K, ordered by discriminant, tends to 2, exactly the Cohen-Lenstra prediction of 1984. This is the first unconditional asymptotic average for a prime l >= 5 over Q. The work was obtained semi-autonomously with AI systems and formalized end to end in Lean 4.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 7 of 13 |
| Plate title | Average Five-Torsion |
| Plate date | 2026-12-02 (listing in the `cogentic_research_papers` index of google-research); PDF title page dated 2026-12-03; initial release commit 2026-12-03; Lean tarballs committed 2026-12-12 |
| Lab / system | Google DeepMind / Gemini 4 (internal version), Aletheia 2, Cogentic harness |
| Sole listed author | Carlo Pagano |
| Peer review | No (unrefereed preprint). The plate states: the release is awaiting peer review |
| DOI / arXiv | none assigned as of 2026-12-13 (the paper states a planned arXiv upload after exposition polish) |
| Paper (191-page PDF) | https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf |
| Full text · PDF | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/average_5_torsion.pdf |
| Release notes | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/README.md |
| Companion · second moment of 3-torsion | https://raw.githubusercontent.com/google-deepmind/superhuman/main/cohen_lenstra/second_moment_3_torsion.pdf |
| Release directory | https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra |
| Index entry | https://github.com/google-research/google-research/blob/master/cogentic_research_papers/README.md |
| Companion PDF | `second_moment_3_torsion.pdf` in the same directory: the second moment of the 3-torsion in class groups of quadratic fields is bounded |

Note on the title: the PDF title begins with "The"; the plate's short form omits it.

### Collaboration and credit (explicit)

- Carlo Pagano is the sole listed author of the paper. His role: reformulated the strategy through index-l sublattices of Z^N, steered the AI systems towards extensions, and rewrote the exposition with assistance from Aletheia 2.
- Cogentic: a multi-agent orchestration harness (arXiv:2609.40324, "Cogentic: Multi-Agent Orchestration for Automated Proof Discovery", by Yang Cai, Vineet Gupta, Yanchen Jiang, Christopher Liaw, Aranyak Mehta, Grigoris Velegkas, Di Wang and collaborators). The release states the result was obtained semi-autonomously and formalized in Lean 4 with an internal version of Gemini 4 running in the Cogentic harness. The paper classifies the work as type [A] ("essentially autonomous" in the taxonomy of arXiv:2602.10177): Cogentic independently achieved the three core breakthroughs (from an O((log X)^C) surplus to O(1), then to a bound exceeding 1, then to the ergodic-theoretic asymptotic).
- Aletheia 2: an internal sequel to Aletheia (arXiv:2602.10177, "Towards Autonomous Mathematics Research", T. Feng et al.), from Google DeepMind's Superhuman Reasoning team. Used to digest intermediate progress, generalize Cogentic's ideas (including the companion 7-torsion bound) and help rewrite the text.
- Gemini 4: the underlying internal model.
- Discovery Strike: the effort under which this was done, led by Thang Luong (Google DeepMind Superhuman Reasoning).
- The plate itself says only that the repository's published attribution names Cogentic and Carlo Pagano among the collaborators; exact roles are in the repository.

## Abstract & Main Result

Cohen and Lenstra (1984) conjectured averages of l-torsion in class groups. Before this work the only proved case over Q was l = 3 (Davenport-Heilbronn, 1971). For l = 5 the best earlier upper bound was sum |Cl(K)[5]| << X^{5/4 + epsilon} (Soundararajan, 2000). Notation: F^-(X) is the set of negative fundamental discriminants -D with 0 < D <= X, and K_{-D} = Q(sqrt(-D)); #F^-(X) = (3/pi^2) X + O(X^{1/2}).

- Theorem 1.1: lim_{X -> infinity} (1/#F^-(X)) sum_{-D in F^-(X)} #Cl(K_{-D})[5] = 2.
- Equivalent subgroup count (eq. 1.1): N_5(X) = #{ (-D, G) : -D in F^-(X), G <= Cl(K_{-D}), #G = 5 } = (3/(4 pi^2)) X + o(X), because a subgroup of order 5 has 4 non-identity elements.
- Corollary 1.2: counting quintic fields F with Disc(F) <= Y whose Galois closure has group D_5 (dihedral of order 10), imaginary quadratic resolvent subfield and unramified over it: N_{D5}(Y) = (3/(4 pi^2)) Y^{1/2} + o(Y^{1/2}), consistent with Malle's exponent 1/2.
- Theorem 5.3(i), proved on the way: sum #Cl(K_{-D})[5] <= C_lin X (first unconditional linear bound).
- Announced extensions (Theorem 1.3): (a) bounded second moment of 3-torsion over imaginary quadratic fields (limsup of the mean of #Cl[3]^2 is finite; formalized in a second Lean package); (b) 3 divides h(K_{-D}) for a positive proportion of imaginary quadratic fields; (c) for 7-torsion, sum #Cl(K_{-D})[7] = O(X^{6379/5000}) (obtained by Aletheia 2).

## Formal Mathematical Statements

Definition. For a negative fundamental discriminant Delta = -D, Cl(K)[5] = { g in Cl(K) : g^5 = 1 }. By Cohen-Lenstra, the expected average of #Cl[l] for imaginary quadratic fields is 2 (trivial class plus 1 non-trivial on average) for odd l.

Theorem 1.1. As above, the limit is exactly 2.

Why the answer is 2 (Section 4, Corollary 4.17): the main term is a Tamagawa-type product

    (archimedean factor) x prod_p sigma_p(V) = (pi^4/36) * (27/128) * (8/pi^2)^3 = 3/pi^2.

Dividing by the density 3/pi^2 of negative fundamental discriminants gives 1 non-trivial 5-torsion class per field on average; adding the trivial class gives 1 + 1 = 2.

Parametrization objects:

- Relation lattice (Section 2, Theorem 2.17): instead of the single degree-5 equation a^5 = (alpha), which causes an X^{5/4} surplus of candidates, use an index-l sublattice Lambda of Z^N. For l = 5, N = 2, tracking (c, c^2) gives the index-5 sublattice generated by two degree-3 relations 2x - y = 0 and x + 2y = 0, i.e. alpha O = I_q^2 I_{qbar'} and beta O = I_{q'}^2 I_q. For D > 4, reduced relation data cover Pic(O_{-D})[l] with exact fibre size 2^N (4 sign choices of (+-alpha, +-beta)).
- Bhargava cubes (Section 3): a doubly symmetric cube F = (v, k, m, l, n, p) carries binary quadratic forms q_1(F) = (vn + kl, lm - vp, kp + mn) and q_2(F) = (vm + k^2, lm + vp - 2kn, lp + n^2) of common discriminant -D = b^2 - 4yc, with generator alpha(F) = (u + v sqrt(-D))/2, u = bv + 2yk, u^2 + D v^2 = 4 y^2 z. Pairs (F, F') in A^12 glued by the 6 equations q_2(F) = q_1(F'), q_2(F') = q_1(F) define a 7-dimensional affine variety V whose integral points with reduced forms parametrize pairs (c, c^2) with c^5 = 1 (4-to-1 for D > 4).
- Pluecker lift (Section 3.4): with s = k'v + lv' and r = l'v - kv', one has z v^2 - y v'^2 = s r, reducing lifting to two congruences y = vbar^2 s^2 (mod v') and y v'^2 = vbar'^2 v^2 r^2 - s r (mod v^3).

## Proof & Construction Architecture

1. Parametrize 5-torsion classes by integral points of V in a fundamental domain (relation lattice and Bhargava cubes, Sections 2-3).
2. Smooth over the cusp with an incomplete Eisenstein series E_T(tau_C) E_T(tau_{C^2}) and replace congruence counts by expected local densities to get the main term (Section 4).
3. Bound four error regions (Sections 5-6, Appendices A-E):
   - window/cusp smoothing, error O(T^{-1/4} X), using an a priori collar bound (Thm 5.3(ii), Thm 5.4, App. D);
   - thin sets: small D, degenerate shapes, large gcd(v, v'), non-fundamental D (Thm 5.5, App. A), controlled by elementary counting and the linear bound Thm 5.3(i);
   - atypical shapes (Thm 5.6, App. C): exponential sums, 4-dimensional symplectic lattice duality, Erdos/Shiu-type divisor bounds at polynomial values;
   - generic bulk cancellation (Thms 5.7-5.8, App. C.7 and E): iterated Poisson summation, Gauss sums and quadratic reciprocity convert the error into quintic Dickson theta sums S(H; Psi) with phase Q_u(h, lambda) = h^2 u^5 - (2^{-1}) h lambda u^3 + (20^{-1}) lambda^2 u (mod k), inverses taken mod k, tied to the Dickson polynomial D_5(x, a) = x^5 - 5 a x^3 + 5 a^2 x. Proving S(H; Psi) = o(H^2) is recast as an integral against a limiting measure on an S-arithmetic homogeneous space with hidden Hecke symmetries, and vanishing follows from measure rigidity (Lindenstrauss, Ratner, Margulis-Tomanov) with a self-joining and relative-entropy dichotomy (App. E.6-E.10).

## Formalization & Verification Status

- Formalization: yes, end to end in Lean 4, produced by the Cogentic Lean harness and released 2026-12-12.
  - Package `cohen_lenstra_5_torsion.tar.gz` in `google-deepmind/superhuman/cohen_lenstra`, SHA-256 196f7f85a9b1f14df5cba214877a454edf187d3d9100b1d0b3f3517f47ecc99f.
  - Toolchain Lean v4.33.1 with Mathlib at commit 0df444a360eaa60ab8c11dca51a86af692955474; 4,534 `.lean` files, about 3.87 million lines.
  - Axioms: no custom axioms; only the standard kernel axioms propext, Classical.choice, Quot.sound.
  - Theorem 1.1 and eq. (1.1) are proved unconditionally (`Cl5ExactAsymptotic.thm_main_asymptotic`).
  - Boundary: `Cl5ExactAsymptotic.cor_d5_quintic_asymptotic` proves the rescaled asymptotic limit; the classical global class-field-theory bijection between the relevant class-group subgroups and D_5 quintic fields (Corollary 1.2) is not formalized.
- Companion package `cohen_lenstra_3_torsion_second_moment.tar.gz`: Lean v4.33.0, 279 files, about 151k lines, theorem `Cl3SecondMoment.cl3_second_moment_upper`.
- Peer review: none yet; the paper is an unrefereed preprint.
- Independent third-party review has not yet published an audit verifying that the Lean theorem statements match every informal claim in the manuscript.

## In-Browser Witness & Illustration

Source of truth for this section: the plate's `getNotesHTML()`.

What the page computes (exact, finite; not the theorem):

- Enumerates all negative fundamental discriminants Delta with |Delta| <= 4096 (Delta = 1 mod 4 squarefree, or Delta = 4d with d = 2, 3 mod 4 squarefree); the count N is computed at load.
- For each, lists every primitive reduced positive-definite form [a, b, c] with b^2 - 4ac = Delta and |b| <= a <= c.
- Composes classes as ideals in the quadratic order using a 2x2 integer Hermite normal form and canonical reduction.
- Counts a class g exactly when g^5 is the principal class; it does not infer the count from whether 5 divides the class number.
- Anchors printed: Delta = -3, Delta = -23, Delta = -47 (for example, Cl(Q(sqrt(-47))) is cyclic of order 5, so |Cl[5]| = 5 there, which is why the first rosette appears at -47).
- Displayed statistic: sum |Cl[5]| / N = SUM[N] / N for the chosen cutoff.
- Page boundary: this is a finite, exact mean over a prefix of fields. It is not the theorem's limit and does not prove it.

Illustration only (not a proof object):

- A bowed rod has one position per discriminant, rescaled to the cutoff. A bead alone marks a field with no five-torsion beyond the identity. Every cyclic subgroup of order five is a five-petal rosette tied to its field; the first blooms at Delta = -47.
- The mint trace and silk are the running mean; the white line is the fixed value 2. The ruler (or dragging the mint handle) moves the knife-edge.

Sonification (illustration): harmonics of 110 Hz at 0.16, 0.14, 0.08 (mean - 1), 0.04 (n = 1, 2, 5, 10). Voices at 275 and 550 Hz, an octave apart, encode the limit 2, not a claim that the sample has reached it; a 55 Hz voice marks the reference. The 275 Hz voice receives five evenly spaced accents only when the current field has a nontrivial 5-cycle.

## Caveats & Scope Boundaries

- Unrefereed preprint; no DOI or arXiv number. Do not cite as a published theorem.
- The o(X) error term is ineffective: the bulk step uses measure rigidity (Lindenstrauss, Ratner, Margulis-Tomanov), so there is no power saving or level of distribution yet.
- Lean covers Theorem 1.1 and eq. (1.1); Corollary 1.2 (D_5 quintic field count) is formalized only in rescaled-limit form, not the field-theoretic bijection.
- Only l = 5 over imaginary quadratic fields is an asymptotic; for l = 7 only the upper bound O(X^{6379/5000}) is announced, and real quadratic fields and l >= 7 asymptotics are open.
- Partial finite averages from the plate are not evidence for the limit; slow convergence is expected.
- The authorship line lists one human; substantial roles of Cogentic, Aletheia 2, Gemini 4 and the Discovery Strike effort are documented above and must be cited together with the author.
- The dates differ by source: listing 2026-12-02, PDF 2026-12-03, Lean packages 2026-12-12.

## BibTeX

```bibtex
@misc{Pagano2026Average5Torsion,
  author       = {Pagano, Carlo},
  title        = {The average 5-torsion in class groups of imaginary quadratic fields},
  year         = {2026},
  month        = dec,
  howpublished = {Preprint and Lean 4 formalization, Google DeepMind (\texttt{google-deepmind/superhuman})},
  note         = {Obtained semi-autonomously and formalized in Lean 4 using an internal version of Gemini 4 with the Cogentic harness (arXiv:2609.40324) and Aletheia 2},
  url          = {https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf}
}
```
