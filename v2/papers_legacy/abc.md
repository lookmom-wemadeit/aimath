---
id: "abc"
plate: 11
title: "The Three Marks"
paper_title: "The abc conjecture"
paper_url: "https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026"
paper_title_2: null
paper_url_2: null
date: "2026-12-12"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "openai/math F383"
ai_role: "The repository attributes its results to an unnamed internal OpenAI model; the paper states that arithmetic tensor geometry was developed with AI. An outside audit reports different outcomes for the four abc-group Lean challenges."
releases:
  - {"date":"2026-12-11","event":"Manuscript date"}
  - {"date":"2026-12-12","event":"OpenAI Math release, family 383; independent audit updated"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint (repository openai/math, Family 383); manuscript dated 2026-12-11, released 2026-12-12; unrefereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4: 4 abc-group Comparator challenges (ClassicalABC, EffectiveABC, SharpHigherABC, MinimalFourTermException). An outside audit page by Andrew Sutherland (MIT, checks run with Claude Code, 2026-12-12) reports 3 of 4 pass lake comparator and all kernel checkers; MinimalFourTermException fails Comparator on an auxiliary type-class proof term but passes all kernels and statement comparators. Not independently rerun here."
status: "Claimed effective proof of the abc conjecture with a tower-type constant; Lean statements mostly audited (3 of 4 pass Comparator in the outside audit); unrefereed preprint"
domain: "Diophantine geometry; abc conjecture; Vojta-type inequalities; arithmetic tensor geometry"
plate_url: "https://aimath.lookmom.art/#abc"
dossier_url: "https://aimath.lookmom.art/papers/abc.md"
mcp_resource: "aimath://paper/abc"
source_url: "https://raw.githubusercontent.com/openai/math/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf#page=1"
source_locator: "Theorems A to D on pp. 1-3; Section 1.4 (exponent of the radical, IUT remark) p. 3; Section 1.5 (earlier work) p. 4; Section 13.2 (least multiplier). Main-text figures 1 to 5 on pp. 36, 40, 51, 55, 57 (schematic diagrams in the paper itself). Inspected: introduction, contents, Section 13.2 statement and caption list, not every proof."
---

# The abc conjecture (Plate 11, "The Three Marks")

One-line result: an effective abc inequality $c \le \max\{\operatorname{tow}_6(10^{15}N),\ \operatorname{rad}(abc)^{1+\varepsilon}\}$ for all coprime positive integers $a + b = c$, with $N = 1 + \lceil 1/\varepsilon\rceil$, claimed in an unrefereed OpenAI preprint as a direct proof independent of inter-universal Teichmüller theory.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 11 of 13 |
| Plate title | The Three Marks |
| Lab / system | OpenAI / openai/math, Family 383 (Diophantine problems) |
| Author | OpenAI (the repository attributes the work to an unnamed internal model) |
| Dates | Manuscript dated December 11, 2026 (title page); release history entry 2026-12-12 |
| Paper (PDF) | https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf |
| Preprint directory | https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026 |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf |
| Full text · TeX | https://raw.githubusercontent.com/openai/math/main/preprints/The-abc-conjecture-December-11-2026/build/main.tex |
| Release notes | https://raw.githubusercontent.com/openai/math/main/preprints/The-abc-conjecture-December-11-2026/README.md |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/383.md |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md |
| Independent audit | Andrew Sutherland (MIT), https://math.mit.edu/~drew/abc/ , updated 2026-12-12 21:39 UTC |
| Source guide | https://raw.githubusercontent.com/openai/math/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf#page=36 · Main-text figures: Figure 1 (p. 36, a word for u with prefix F followed by e(t)); Figure 2 (p. 40, transport for one label and channel); Figure 3 (p. 51, indices of W_i and heavy edges); Figure 4 (p. 55, two cuts of the same error tensor, schematic); Figure 5 (p. 57, the case m = 4, entry at (j,k)). No tables were found. The paper's figures are the authors' own schematic diagrams and are not reproduced here. Page numbers come from the PDF text, captions matched against main.tex. |
| Peer review | None. Unrefereed preprint. |

Repository-wide provenance and disclaimers (openai/math README): the manuscripts are described as raw research data rather than polished academic papers, and the repository defers to the mathematical community completely on credit, precedence and concurrent work. The results are attributed to an unnamed internal OpenAI model (reported average: about three hours of ChatGPT Pro thinking compute per result, across roughly 4,000 posed problems). The README reports about 42% of top-line results as formalized. No manuscript in the repository has been through journal peer review.

Concurrent work, as stated in the paper (Section 1.5): Alpöge announced proofs of the abc conjecture over number fields using Claude; the Lean files in the archive of 7 December 2026 state the results without proofs. OpenAI says its work was conducted independently of any knowledge of those proofs and makes no priority claims.

## Abstract & Main Result

The abc conjecture asserts that for every $\varepsilon > 0$ there is $K_\varepsilon$ with $c \le K_\varepsilon\operatorname{rad}(abc)^{1+\varepsilon}$ for all coprime positive $a + b = c$, where $\operatorname{rad}(m) = \prod_{p\mid m}p$. The manuscript claims an explicit tower-type constant (Theorem A) and moving-divisor height inequalities over number fields and on marked curves (Theorems B, C), with abc over every fixed number field as a consequence. A separate direct proof of the classical statement bounds the number of dyadic height ranges that contain exceptional triples (Theorem D). That proof encodes a list of widely separated exceptional triples into integral matrices via Witt-vector jet polynomials and derives a contradiction from a comparison using geometric tensor functionals (the authors' arithmetic tensor geometry). The explicit constant uses the effective truncated Vojta inequality of a companion OpenAI manuscript, specialized to the line marked at $0, 1, \infty$. The paper states that its proof is independent of Mochizuki's inter-universal Teichmüller theory.

## Formal Mathematical Statements

**Tower notation.** $\operatorname{tow}_0(t) = t$, $\operatorname{tow}_{j+1}(t) = 2^{\operatorname{tow}_j(t)}$.

**Theorem A (Effective abc).** Let $\varepsilon > 0$ and $N = 1 + \lceil1/\varepsilon\rceil$. For all coprime positive integers $a,b,c$ with $a + b = c$,
$$c \le \max\big\{\operatorname{tow}_6(10^{15}N),\ \operatorname{rad}(abc)^{1+\varepsilon}\big\}.$$
In particular $c \le K_\varepsilon\operatorname{rad}(abc)^{1+\varepsilon}$ with $K_\varepsilon = \operatorname{tow}_6(10^{15}N)$. For rational $\varepsilon > 0$ the least possible $K_\varepsilon$ is computable. In Section 13.2 the search is cut off at $B_\varepsilon = \max\{\operatorname{tow}_6(10^{15}(1+\lceil2/\varepsilon\rceil)),\ 2^{\lceil2+\varepsilon\rceil}\}$.

**Theorem B (Moving binary forms).** Fix integers $d \ge 1$, $r \ge 3$ and real $\eta > 0$. For every number field $K$ with $[K:\mathbb{Q}] \le d$, every squarefree binary form $F$ of degree $r$ over $K$ and every $P \in \mathbf{P}^1(K)$ off the zero divisor of $F$,
$$(r - 2 - \eta)\,h(P) \le N_K^{(1)}(F,P) + C_{d,r,\eta}\big(1 + h(F) + \delta_K\big),$$
where $\delta_K = \frac{\log|\operatorname{Disc}K|}{[K:\mathbb{Q}]}$ and $N_K^{(1)}(F,P) = \frac1{[K:\mathbb{Q}]}\sum_{\mathfrak p:\ \bar F(\bar P) = 0}\log N\mathfrak p$ counts each prime once. Taking $F = XY(X+Y)$ gives abc over any fixed number field.

**Theorem C (Uniform heights on curves).** For a smooth geometrically integral curve $C \subset \mathbf{P}^m_K$ of degree $N$ and genus $g$, cut out by $F_1,\dots,F_u$, with a finite Galois-stable mark set $D$, $\mathcal{H} = 1 + \sum_ih(F_i) + \sum_{Q\in D}h(Q)$, and any $\eta > 0$, for every $P \in C(K)\setminus D$:
$$\Big(\frac{2g-2+\#D}{N} - \eta\Big)h(P) \le N^{(1)}_{D,K}(P) + O(\mathcal{H} + \delta_K),$$
the implied constant depending only on $\eta$ and upper bounds for $[K:\mathbb{Q}], m, N, u, \#D$ and the degrees of the $F_i$. The paper does not claim effective error constants in Theorems B and C.

**Theorem D (Exceptional ranges).** Put $I_j = [2^{2^j}, 2^{2^{j+1}})$ for $j \ge 0$. For $0 < \eta < 1$ call $j$ exceptional if some triple as in Theorem A has $c \in I_j$ and $\log\operatorname{rad}(abc) \le (1-\eta)\log c$. The number of exceptional $j$ is at most $\exp(\exp(\exp(C/\eta)))$ for an effectively computable absolute constant $C$; the paper says one can take $C = 10^{12}$. Theorem D alone gives no bound on the indices of the exceptional ranges.

**Sharpness remarks (Section 1).**

- For $1 + (2^m - 1) = 2^m$, $\operatorname{rad}(abc) \le 2c$, which rules out any exponent below 1.
- For $m = 2^j$ ($j\ge1$), $3^m - 1$ is divisible by $2^{j+2}$, so the coprime triple $1 + (3^{m}-1) = 3^{m}$ satisfies $c/\operatorname{rad}(abc) \ge 2^{j+1}/3$, ruling out exponent 1 with any fixed constant.
- For $P = (a:b)\in\mathbf{P}^1(\mathbb{Q})$ and $F = XY(X+Y)$: $N_\mathbb{Q}^{(1)}(F,P) = \log\operatorname{rad}(abc)$ and $h(P) \ge \log c - \log 2$ (the heights of $(a:b)$ and $(a:b:a+b)$ differ by at most $\log 2$).

**Lean variant of the effective bound.** The EffectiveABC challenge file uses its own explicit tower: $\eta(\delta) = \delta/(1+2\delta)$, wittLength $= 2^{\lceil64000/\eta\rceil}$, digitCount $= 2^{\text{wittLength}^{50}}$, heightThreshold $= 2^{\text{digitCount}^3}$, cutoff $= 3^{\text{heightThreshold}(\eta(\delta))}$, and the theorems primrec_maximizers and primrec_optimum.

## Proof & Construction Architecture

Sections: 1 Introduction (Theorems A-D; 1.1 Moving divisors, 1.2 Marked curves, 1.3 Exceptional ranges of height, 1.4 The exponent of the radical, 1.5 Earlier work, 1.6 Outline of the direct proof); 2 A finite obstruction for integral probes (Theorem 2.1); 3 Simultaneous vanishing in Witt coordinates; 4 From a finite list of triples to integral matrices; 5 Polarization of Witt polynomials; 6 Packets of jets and robust decoding; 7 Rational transport of packets; 8 A common input for all labels; 9 Arithmetic tensor geometry; 10 Moving indices and copying a shared label; 11 Geometric tensor functional with a distinguished position; 12 Testing the distinguished position; 13 Exceptional ranges and the least multiplier; 14 Moving linear factors and integer parameters; 15 Eliminating the algebraic coordinates; 16 The local minimum for moving divisors; 17 Uniform heights on marked curves; Appendix A Effective choices for a finite list.

Direct proof (Theorem D and classical abc), following the paper's outline in Section 1.6:

1. A list of widely separated exceptional triples is encoded by digit tuples. For each triple, three integral probe matrices are built with a local saving $\frac1T\sum_v\min_\ell\log\|S_{i,\ell}\|_v \le -\frac{\eta H_i}{4}$ in the paper's notation.
2. The probes are related modulo large primes via Witt-vector jet polynomials (Section 3), polarization and Koszul complexes (Section 5), upper unitriangular packets and rational Hermite transport (Sections 6 to 8).
3. A comparison using a geometric tensor functional with a distinguished position (Sections 9 to 12), together with the finite obstruction of Theorem 2.1, rules out lists of the stated length.

Effective bound (Theorem A): the paper invokes the effective truncated Vojta inequality and its numerical specialization on the three-marked line from a companion manuscript, and carries out the deduction and the search for the least multiplier in Section 13.2. Theorem B is proved by modifying the probes for moving divisors (Sections 14 to 16) and Theorem C by projecting to the line (Section 17).

## Formalization & Verification Status

**OpenAI Lean scope (lean/docs/383.md).** Four challenges concern abc and higher abc (of 14 Comparator links for the family):

1. ClassicalABC: 3 theorems (abc, abc.variants.lt_constant_mul, abc.variants.quality); 507 modules, 104,499 lines.
2. EffectiveABC: 6 theorems (log_radical_bound, explicit_abc_bound, strict_cutoff, optimal_multiplier, primrec_maximizers, primrec_optimum); 569 modules, 117,320 lines.
3. SharpHigherABC: 1 theorem (sharp_higher_abc); 883 modules, 192,941 lines.
4. MinimalFourTermException: 1 theorem (minimal_four_term_exception); 850 modules, 177,368 lines.

**Outside audit by Andrew Sutherland (MIT, checks run with Claude Code), updated 2026-12-12 21:39 UTC.** Commit 0a7d702ba75d, Lean v4.34.1, Mathlib d13f23b7; 1,189 modules and 248,201 lines across the 4 challenges.

- Reported: ClassicalABC, EffectiveABC and SharpHigherABC pass every check, including lake comparator (v4.36.0), standalone Comparator (v4.34.0), leanchecker, lean4lean, con-leche, con-ron, nanoda (OpenAI's configuration disables nanoda; the auditor ran it anyway) and leanchecker-paranoid.
- MinimalFourTermException fails lake comparator and standalone Comparator with "Const does not match between challenge and target" on an auxiliary type-class proof term for a polynomial-ideal primality instance (7,881 characters in the challenge versus 7,688 in the solution): same statement, different instance-search proof term. The auditor notes that by proof irrelevance this does not alter the theorem statement, and that con-leche and con-ron statement comparison, leanchecker, lean4lean, nanoda and leanchecker-paranoid all pass.
- 11 of 11 theorems depend only on propext, Classical.choice, Quot.sound.
- Auditor's stated limit: the statements checked are those in OpenAI's challenge files; whether they say what the papers claim is a separate question.
- This dossier did not rerun these checks.

## In-Browser Witness & Illustration

This section describes a studio example and is not taken from the paper.

**Exact, computed in the page (integer arithmetic at load, $j = 1..5$):** $a = 1$, $b = 3^{2^j} - 1$, $c = 3^{2^j}$, using $3^{2^j} - 1 = 2\prod_{k<j}(3^{2^k}+1)$. The page checks $a + b = c$, $\gcd(a,b) = 1$, the prime factorisation $b = \prod p^{v_p}$, and the family bound $c/\operatorname{rad}(abc) \ge 2^{j+1}/3$. At $j = 3$: $1 + 6560 = 6561$, $6560 = 2^5\cdot5\cdot41$, $\operatorname{rad}(abc) = 1230$, $c/\operatorname{rad} \approx 5.3341 \ge 16/3 \approx 5.3333$. Starting from the primes 2 and 3, the distinct primes introduced as $j$ increases are 5 ($j=2$); 41 ($j=3$); 17 and 193 ($j=4$); 21523361 ($j=5$), the new odd prime factors of $3^{2^k}+1$.

**Exact endpoints of the blend parameter $\mu$:** $\mu = 0$ is ordinary multiplicity ($\log(abc)$); $\mu = 1$ is the truncated count $N_Q^{(1)}$ ($\log\operatorname{rad}(abc)$). Sheath cross-section $\propto\sum_{p\mid x}[(1-\mu)v_p(x) + \mu]\log p$, outer radius $(0.24 - 0.193\mu)\sqrt{A/\log c}$ with $A$ that sum.

**Illustration only:**

- Three rings. The three marked points of $XY(X+Y)$ on $\mathbf{P}^1$ ($0,-1,\infty$ in $X/Y$) are multiplied by an $SU(2)$ matrix $[\cos\theta, b; -\bar b, \cos\theta]$, $b = e^{i\beta}\sin\theta$, with $\theta = \pi/4 + 0.455\sin2\phi$, $\beta = \pi/2 + 0.88\sin\phi$ over a reel $\phi \in [0,2\pi]$; phase circles are stereographically projected from $\operatorname{Im}V = 1$, with radii $0.48/|U|$ and pairwise linking number one. The page states that this Hopf link is a geometric picture of the three marked points, not a computation about them.
- Values of $\mu$ strictly between 0 and 1 are a visual blend; $j$ is never interpolated. The ring for $a = 1$ is an empty sky thread (no prime divisors).
- Sound: prime $p$ has weight $\log p$ and pitch $110p/2^{\lfloor\log_2p\rfloor}$ Hz; 193 beats against 3 at 0.859375 Hz; only 2 and 3 repeat in the bass/comb layers.
- The page proves nothing about Theorems A to D; it tests only the elementary extremal family (finitely many $j$).

## Caveats & Scope Boundaries

- Unrefereed raw research data; the repository defers on credit and precedence. Formal checking is not journal peer review.
- The audit exception is a comparator-level proof-term mismatch for MinimalFourTermException; the auditor reports all other checkers pass. The abc family is therefore not 4 of 4 Comparator-verified in that audit.
- Theorem A is effective but of tower type ($\operatorname{tow}_6$); it implies no practical bound. Theorems B and C are not claimed effective in their error terms.
- The Lean constants in EffectiveABC use a different explicit tower packaging from the paper statement; compare both before quoting a constant.
- The extremal family shows exponent 1 cannot be taken with a uniform constant; it does not bear on $\varepsilon > 0$.
- The paper says its argument is independent of inter-universal Teichmüller theory, noting that the argument for Corollary 3.12 of Part III is disputed (Scholze-Stix; Mochizuki's reply); it takes no position beyond that.
- The proof relies on companion OpenAI tensor-geometry manuscripts, whose general bounds are outside the Comparator statements (see the tensors dossier).
- Figures were located by caption in the PDF text and TeX source; images were not inspected pixel by pixel.

## BibTeX

```bibtex
@misc{OAI:The-abc-conjecture-December-11-2026,
  author       = {{OpenAI}},
  title        = {{The abc conjecture}},
  howpublished = {OpenAI Math Release preprint, \url{https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf}},
  month        = dec,
  year         = {2026},
  note         = {Unrefereed preprint; repository https://github.com/openai/math}
}
```
