---
id: "renorm"
plate: 70
title: "A Second Ruler"
paper_title: "A renorming of c₀ with the fixed point property"
paper_url: "https://arxiv.org/abs/2612.25339v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-17"
date_2: "2026-12-15"
lab: "Federal University of Ceará"
lab_code: "ACADEMIC"
system: "OpenAI GPT-6.3 Astra and OpenAI Codex"
ai_role: "Barroso directed the investigation, set questions and contributed arguments. He reports using GPT-6.3 Astra for the mathematical investigation, substantial generative AI contributions to designing norms and developing the proof, and Codex assistance with Lean and manuscript revision (p. 20)."
releases:
  - {"date":"2026-12-15","event":"Cleon S. Barroso submits arXiv:2612.25339v1 at 19:02:38 UTC"}
  - {"date":"2026-12-17","event":"Public arXiv announcement in Functional Analysis (math.FA), dated in UTC"}
authors:
  - "Cleon S. Barroso"
venue: "arXiv preprint (math.FA), v1, 20 pages"
doi: "10.48550/arXiv.2612.25339"
arxiv: "2612.25339"
peer_reviewed: false
formalization: "Barroso reports Lean 4 and Mathlib verification of the existence statement of Theorem 1.1. Section 8 excludes the full dichotomy in Corollary 7.3 and the additional conclusions in §9. The v1 abstract announces a separate code release. No independent replay here."
status: "Preprint v1. Author-reported Lean verification of Theorem 1.1. No peer review reported."
domain: "Functional analysis & fixed point theory"
plate_url: "https://aimath.lookmom.art/v2/#renorm"
dossier_url: "https://aimath.lookmom.art/v2/papers/renorm.md"
mcp_resource: "aimath://paper/renorm"
source_url: "https://arxiv.org/pdf/2612.25339v1#page=2"
source_locator: "arXiv v1: Shift example, p. 1; Theorem 1.1 and (1.1), p. 2; the two norms, (2.3)–(2.7), p. 4; limit formulas, Lemma 2.1, p. 5; extension, Proposition 4.2, p. 10; subdivision, Proposition 7.1, p. 16; Corollary 7.3 and conclusion, pp. 17–18; Lean scope, §8, p. 18; Corollary 9.1, p. 19; AI declaration, p. 20."
---

# A renorming of c₀ with the fixed point property (Plate 70, "A Second Ruler")

One-line result: Barroso reports that real c₀ admits a norm arbitrarily close to the supremum norm for which every nonexpansive self-map of every nonempty bounded closed convex set has a fixed point.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 70 of 72 |
| Plate title | A Second Ruler |
| Authors | Cleon S. Barroso, Federal University of Ceará |
| Field | Functional analysis & fixed point theory |
| Submission | 2026-12-15, 19:02:38 UTC · arXiv:2612.25339v1 |
| Plate date | 2026-12-17 · public arXiv announcement, UTC |
| Status | Preprint · author-reported Lean verification of Theorem 1.1 · no peer review reported |
| arXiv DOI | 10.48550/arXiv.2612.25339 |
| Version record | https://arxiv.org/abs/2612.25339v1 |
| Full text · PDF, 20 pages | https://arxiv.org/pdf/2612.25339v1 |
| Theorem 1.1 | https://arxiv.org/pdf/2612.25339v1#page=2 |
| Construction of the norms | https://arxiv.org/pdf/2612.25339v1#page=4 |
| Lemma 2.1 · limiting distances | https://arxiv.org/pdf/2612.25339v1#page=5 |
| Proof and Lean scope | https://arxiv.org/pdf/2612.25339v1#page=18 |
| Declaration of AI use | https://arxiv.org/pdf/2612.25339v1#page=20 |
| TeX source archive | https://arxiv.org/src/2612.25339v1 |
| Announcement schedule | https://info.arxiv.org/help/availability.html |
| Non-exclusive distribution licence granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Put a 1 at the front of a sequence and shift everything else one place to the right. On the usual closed unit ball of $c_0$, the space of real sequences tending to zero, this preserves distances. A fixed point would have to start with 1. Then its second entry would be 1, then its third, and so on. The only candidate is the constant sequence of ones, which is outside the space.

Barroso changes the way distance is measured. The new ruler can be as close to the old one as desired and still detect an expansion by the shift. The harder part is to deal with **every** map that never increases the new distances, using the same ruler for all of them.

## Formal Mathematical Statements

**Theorem 1.1 (p. 2).** For every $\eta>0$ there exists a norm $N$ on real $c_0$ satisfying

$$
\|x\|_\infty\le N(x)\le (1+\eta)\|x\|_\infty.
$$

For every nonempty bounded closed convex set $C\subset c_0$ and every $T:C\to C$ with $N(Tx-Ty)\le N(x-y)$ for all $x,y\in C$, some $x\in C$ satisfies $Tx=x$. The norm is chosen **before** the domain and the map. No strict contraction factor or weak compactness of $C$ is required.

**Two norms (§§2.2–2.3).** On the larger space $\ell_\infty$ of bounded sequences, let $g_k$ run through the finitely supported rational linear tests with sum of absolute coefficients at most one. Every test must recur at arbitrarily late indices. With $d_k=2^{-k^2}$, define

$$
L(x)=\sup_k\{(1-d_k^2)\|x\|_\infty+d_k|g_k(x)|\}.
$$

Write $e_i^*(x)=x_i$. Enumerate all $(1-d_k^2)e_i^*\pm d_k g_k$ as $h_j$, starting at $j=1$. Then $L(x)=\sup_j|h_j(x)|$. Put $b_j=2^{-j}\min\{1/50,\eta\}$ and take

$$
N(x)=\sup_j\{(1-b_j/2)\|x\|_\infty+b_j|h_j(x)|\}.
$$

The paper restricts this second norm to $c_0$. Its terms approach the ordinary supremum norm, and $\|h_j\|_1\le 2$ gives the upper bound in the theorem.

## Proof & Construction Architecture

1. **Separate the coordinates from the tail.** Suppose a bounded sequence of vectors $v_n$ tends coordinate by coordinate to $v$ while $\|v_n\|_\infty\to A$. A spike moving out along the coordinates can keep $A$ larger than $\|v\|_\infty$. Lemma 2.1 gives $\lim N(v_n)=A+\sup_j b_j(|h_j(v)|-A/2)$. The correction vanishes exactly when $L(v)\le A/2$.
2. **Allow more possible fixed points.** Take the coordinatewise closure $K$ of $C$ in $\ell_\infty$. To extend $T$, the paper averages truncations of a point in $K$, approximates the averages by points in $C$, applies $T$ there and takes iterated coordinatewise ultralimits. This gives a nonexpansive extension $F:K\to K$ (Proposition 4.2). Normal structure on coordinatewise compact convex sets gives a fixed point of $F$ (Corollary 3.2).
3. **Suppose the fixed point lies outside.** Such a point $z$ has a tail that stays a positive distance from $c_0$. Two comparisons involving that tail convert the bound for $N$ into tests on differences near $z$. By subdividing segments at scales between successive weights $d_k$, the argument isolates each recurring test. Differences of images along these segments must be scalar multiples of the original differences, with multiplier in $[-1,1]$ (Proposition 7.1).
4. **Return to the original domain.** Comparing with approximants in $C$ forces the multiplier to equal one on the short segments from $z$ in Lemma 7.2. Propagating this towards points of $C$ forces $T$ to be the identity. Otherwise all fixed points of $F$ already belong to $C$, so the one obtained on $K$ works (Corollary 7.3).

## Formalization & Verification Status

Barroso says he posed the intermediate questions, contributed arguments and directed the work. His declaration on p. 20 names OpenAI’s GPT-6.3 Astra for the investigation and Codex for help with Lean and revision. He credits generative AI with substantial contributions to designing candidate norms and developing the proof.

Section 8 reports a Lean 4 and Mathlib formalization, both version 4.37.0-rc2. The declaration `FPPc0.main_theorem` concerns the existence assertion of Theorem 1.1, not the full dichotomy for $F$ or the later conclusions about fixed sets. The v1 abstract describes a future public release of the code. This preprint’s report is not an independent replay.

## In-Browser Witness & Illustration

**Move the spike out of sight.** Take $v_n=a e_1+e_n$ for $n\ge 2$ and $0\le a\le1$, with $e_n$ the unit vector in coordinate $n$. Every vector has supremum norm one. Each fixed coordinate eventually sees only $v=a e_1$.

**Choose a first test.** The study takes $\eta=1/50$, $g_1=e_1^*$ and $h_1=5e_1^*/4$. These choices are allowed by the construction. Since $1-d_k^2+d_k\le5/4$, no $h_j$ does better on $v$, so $L(v)=5a/4$. The first weight $b_1=0.01$ is largest. When every correction is negative their supremum is zero, since they tend to zero. Equation (2.9) therefore reduces to

$$
\lim_n N(v_n)=1+0.01\max\{0,5a/4-1/2\}.
$$

**Read the split.** The tips magnify only the excess above one, which reaches $0.0075$ at $a=1$. During each twelve-second sweep $c=\cos(2\pi t/12)$ and $a=0.4+0.5c+0.1c^2$. The tips meet at three seconds, stay together while $a\le 0.4$, and part after nine. Hold H or press and hold the drawing to use the supremum norm, which reads one throughout.

The value is the limit of the norms, not the norm of the coordinatewise limit. At $a=0$ those numbers are one and zero. The study evaluates a formula; it does not iterate a map or find a fixed point.

**Listen to the distance.** Two reeds start a major third apart. Their separation is four semitones times the excess divided by $0.0075$. They meet in unison on the flat part, or throughout the sweep when held. A thumb piano follows the moving tip.

## Caveats & Scope Boundaries

- This is an existence result for a family of equivalent norms on **real** $c_0$. It does not give the property to the usual supremum norm or to every nearby norm.
- Neither uniqueness nor convergence of successive iterates is asserted. The identity on a nontrivial domain already rules out uniqueness.
- Corollary 9.1 concerns convex subsets of the fixed point set of a nonidentity map. It does not assert that the entire fixed point set is convex.

## BibTeX

```bibtex
@misc{Barroso2026Renorming,
  author        = {Barroso, Cleon S.},
  title         = {{A renorming of $c_0$ with the fixed point property}},
  year          = {2026},
  eprint        = {2612.25339v1},
  archivePrefix = {arXiv},
  primaryClass  = {math.FA},
  doi           = {10.48550/arXiv.2612.25339},
  url           = {https://arxiv.org/abs/2612.25339v1}
}
```
