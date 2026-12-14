---
id: "tensors"
plate: 13
title: "Same Rank, Different Cost"
paper_title: "Arithmetic tensor geometry"
paper_url: "https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026"
paper_title_2: null
paper_url_2: null
date: "2026-12-12"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "openai/math F382"
ai_role: "OpenAI attributes the work to an unnamed internal model. The Lean targets for other papers in the family do not cover these general tensor bounds."
releases:
  - {"date":"2026-12-09","event":"Manuscript date"}
  - {"date":"2026-12-11","event":"Preprint edition"}
  - {"date":"2026-12-12","event":"OpenAI Math release, family 382"}
authors:
  - "OpenAI"
venue: "OpenAI Math Release preprint (repository openai/math, Family 382); manuscript dated 2026-12-09, edition 2026-12-11, released 2026-12-12; unrefereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "None: lean/docs/382.md states the Comparator statements do not cover the paper's general tensor bounds; no independent audit page exists for this paper"
status: "Foundational unrefereed preprint on geometric spectral functionals and two-error rigidity for tensors; no direct Lean/Comparator coverage; the plate illustrates the unit-triangle comparison only"
domain: "Algebraic complexity; asymptotic spectrum of tensors; arithmetic geometry"
plate_url: "https://aimath.lookmom.art/#tensors"
dossier_url: "https://aimath.lookmom.art/papers/tensors.md"
mcp_resource: "aimath://paper/tensors"
---

# Arithmetic tensor geometry (Plate 13, "Same Rank, Different Cost")

One-line result: a geometric (planar) spectral cost $w(Y) = \sum_\nu\Delta(I_\nu)\log_2d_\nu$ for products of shared-index diagonals is rigid under approximation with two kinds of error (small Frobenius error plus a coarse $2^q$-lattice error), and it separates tensors that every cut rank fails to separate, e.g. the diagonal $Y$ and the little Coppersmith-Winograd tensor $U$ on a unit triangle.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 13 of 13 |
| Plate title | Same Rank, Different Cost |
| Plate subtitle | Shared diagonal $Y$ and little Coppersmith-Winograd $U$ on the unit triangle |
| Plate date | 2026-12-12 (release to `openai/math`); `main.tex` `\date` 2026-12-09; directory/README edition 2026-12-11 |
| Lab / system | OpenAI / `openai/math F382` (Family 382, *Arithmetic tensor geometry, periods and transcendence*) |
| Author | `OpenAI` (unnamed internal model) |
| Preprint directory | `preprints/Arithmetic-tensor-geometry-December-11-2026/` (`README.md`, `paper.pdf`, `build/main.tex`, 8,156 lines) |
| Preprint URL | https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026 |
| Full text · PDF | https://raw.githubusercontent.com/openai/math/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf |
| TeX entry point | https://raw.githubusercontent.com/openai/math/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex |
| Release notes | https://raw.githubusercontent.com/openai/math/main/preprints/Arithmetic-tensor-geometry-December-11-2026/README.md |
| Formalization scope | https://raw.githubusercontent.com/openai/math/main/lean/docs/382.md |
| Release history | https://raw.githubusercontent.com/openai/math/main/history.md |
| Role in the batch | Foundational manuscript feeding *Adelic comparison for tensors and Hodge filtrations*, *Monodromy and algebraic relations among periods*, *Schanuel's conjecture*, *The abc conjecture* and *The extended Riemann hypothesis for Dedekind zeta functions*. Extends *Euclidean geometry in the asymptotic spectrum of tensors* (Family 379, 2026-11-24) |
| Lean documentation | `lean/docs/382.md` (no standalone Comparator target for this paper's general bounds) |
| Independent audit | None specific to this paper. The MIT pages (Andrew Sutherland) cover Schanuel, abc and ERH challenge statements, not this paper's tensor theorems |
| Peer review | None. Unrefereed preprint. |

Repository-wide provenance and disclaimers: The `openai/math` repository states that its manuscripts are best understood as raw research data rather than polished academic papers, and that it defers to the mathematical community completely on matters of credit, precedence and concurrent work. The results were produced by an unnamed internal OpenAI model (reported average: about three hours of ChatGPT Pro thinking compute per result, across roughly 4,000 posed problems). Not every manuscript has a Lean formalization, and `history.md` records withdrawn and revised manuscripts. No manuscript in the repository has been through journal peer review.

## Abstract & Main Result

The paper builds *arithmetic tensor geometry*: a family of spectral functionals attached to finite placements $S \subset \mathbb{R}^k$ that interpolate between flattening ranks and the asymptotic spectrum of tensors, and a rigidity theorem saying that tensors close to a product of shared-index diagonals, in either an archimedean (norm) sense or a modular (lattice) sense, cannot have smaller spectral cost than the product itself. A transfer theorem for number fields (Part IV) lifts this across archimedean and $p$-adic places by a field-trace argument. These are the engines behind the Stepanov-Bombieri-style tensor arguments in the ERH and abc manuscripts and the period-relations bound used for Schanuel.

Key facts for agents:

- Claim type: structural/technical foundation paper, not a headline conjecture; its theorems are inputs to the ERH, abc and Schanuel manuscripts.
- Lean/Comparator coverage of the general tensor bounds: none, per `lean/docs/382.md`.
- Example numbers: for $d = 2^m$ the certified gap $w(Y) - B_U$ grows like $\tfrac12\log_2d$ asymptotically ($\tfrac32\log_2d - \log_2(d-1)\sim\tfrac12\log_2d$).
- Status: unrefereed; the plate shows only the unit-triangle $Y$ versus $U$ comparison.

## Formal Mathematical Statements

**Setup (Section 1.1).** Let $S \subset \mathbb{R}^2$ (or $\mathbb{R}^k$) be a finite nonempty placement of tensor factors. For $\varnothing\ne I\subseteq S$, $\Delta(I)$ is half the perimeter of $\operatorname{conv}(I)$ (segment length when $|I| = 2$, $0$ when $|I| = 1$). The *shared-index diagonal* is $D_I(d) = \sum_{j=1}^d\bigotimes_{x\in I}e_j$, called a *wire* when $|I| = 2$. For $Y = \bigotimes_\nu D_{I_\nu}(d_\nu)$ the cost (binary logarithms) is
$$w(Y) = \sum_\nu\Delta(I_\nu)\log_2d_\nu.$$

**Theorem 1.1 (Planar spectral functionals and the two-error bound; `thm:geometric-cost`).**
- There exist compatible ordinary complex spectral functionals $H$ on nonempty finite subsets $S\subset\mathbb{R}^2$ with $H(D_I(d)) = \Delta(I)\log_2d$. When $\Delta(S) > 0$, $H = \Delta(S)\log_2\varphi_S$, where $\varphi_S$ is $1$ on nonzero simple tensors, $0$ on zero, monotone under tensor restriction, multiplicative under tensor products, additive on direct sums, and satisfies $\varphi_S(V\otimes\mathbf{1}_{S\setminus I}) = \varphi_I(V)^{\Delta(I)/\Delta(S)}$.
- Let $\mathcal{P} = \mathcal{P}_2$ be the pointwise supremum of $H$ over all such systems on $\mathbb{R}^2$. For every product $Y$ of shared indices on subsets of $S$, every such $H$ satisfies $H(Y) = w(Y)$.
- For any decomposition $Y = Z + G + L$ with $Z\in2^{-b}\mathbb{Z}$ and $G\in2^q\mathbb{Z}$ entrywise ($b\ge0$, $q\ge1$), put $\alpha = \log_2(1 + 3\|L\|_F/\|Y\|_F)$ and $\beta = b/(b+q)$. Whenever $\alpha + \beta < 1$,
$$(1-\alpha-\beta)\big(\mathcal{P}(Y) - \mathcal{P}(Z)\big) \le (\alpha+\beta)\operatorname{diam}(S)\log_2D_Y + \Delta(S)\log_23,$$
where $D_Y$ is the total number of entries of $Y$, zeros included.

**Corollary 1.2 (Lower bound per copy; `cor:no-saving`).** If $Y^{\otimes n} = Z_n + G_n + L_n$ with $b_n/q_n\to0$ and $\|L_n\|_F/\|Y\|_F^n\to0$, then $\liminf_n\mathcal{P}(Z_n)/n \ge w(Y)$. If $Z_n$ is a sum of $2^{o(n)}$ tensor restrictions of wire products on $S$, some wire product has weighted wire length at least $nw(Y) - o(n)$. In particular, copying $n$ bits among the three vertices of a unit equilateral triangle needs at least $\tfrac32n - o(n)$ bits of wire capacity.

**Unit-triangle comparison (Section 1.2, lines 310-334).** On the unit equilateral triangle $\{x,w,y\}$ (half-perimeter $\Delta = 3/2$, edge lengths 1), for $d\ge2$:
$$Y = D_{\{x,w,y\}}(d) = \sum_{j=1}^de_j^{\otimes3},\qquad U = \sum_{j=2}^d\big(e_1\otimes e_j\otimes e_j + e_j\otimes e_1\otimes e_j + e_j\otimes e_j\otimes e_1\big).$$
For $d\ge3$, $U$ is the little Coppersmith-Winograd tensor ($k = 3$, $q = d-1$). **Every nontrivial cut rank agrees:** $Y$ and $U$ both have flattening rank $d$ across all three 1-versus-2 cuts. **The spectral cost differs:** $U$ is a sum of three wires of dimension $d-1$ (each with a fixed vector at the third vertex), so
$$w(Y) = \tfrac32\log_2d,\qquad \mathcal{P}(U) \le \log_2(d-1) + \tfrac32\log_23,$$
and the gap $w(Y) - \mathcal{P}(U) \ge \tfrac32\log_2d - \log_2(d-1) - \tfrac32\log_23 \to +\infty$ as $d\to\infty$. Cut ranks therefore miss the geometric obstruction. (Arithmetic check: for $d = 2^m$ the lower bound on the gap is $\approx0.168$ at $m = 5$, $\approx1.628$ at $m = 8$ and $\approx2.624$ at $m = 10$.)

**Theorem 8.1 (Modular approximation of shared labels; `modular:thm:modular-hyper`).** For any $k$-dimensional modular spectral flat, any even modulus $D\ge2$ and $Y = Z + L + G$ with $Z\in D^{-B}\mathbb{Z}$, $G\in D^Q\mathbb{Z}$, set $\epsilon = \|L\|_F/\|Y\|_F$, $\alpha = \log_2(1+3\epsilon)$, $\beta = B/(B+Q)$, $\theta = 1-\alpha-\beta > 0$. Then
$$\theta\big(w - \mathcal{P}_k(Z)\big) \le \alpha K_L + \beta K_G + \Delta(S)\,\mathsf{h}(\theta,\alpha,\beta),\qquad K_A = \max\{0,\mathcal{P}_k(A) - w\},$$
with $\mathsf{h}$ the Shannon entropy in bits. In particular $\mathcal{P}_k(Z)\ge w$ for every integer tensor $Z\equiv Y\pmod2$ with no norm error.

**Part IV transfer theorems (Section 16).**
- *Definition 16.1 (polynomial certificate with bound $u$):* $V = \Phi(z)$ for a polynomial tensor $\Phi$ over $\mathbb{Z}$ with $\mathcal{P}(\Phi(z'))\le u$ for every complex assignment $z'$; uniformity lets parameters vary onto a dyadic grid.
- *Theorem 16.4 (Archimedean transfer):* rules out a sequence of tensors $T$ over a number field $K$ (size $\le H$, universal certificate bound $w+1$ at all embeddings, within $2^{-P^{1/5}}$ of $X$ at a special embedding $\iota$) that admits $Q$-bit approximations with certificate bound $w-g$ at archimedean places of total weight $\rho>0$ when $\rho Q\ge H/g^4$, using the field trace $\operatorname{Tr}_{K/\mathbb{Q}}(\xi T)$ to produce a two-error decomposition $G = Y + A + R$.
- *Theorem 16.7 (transfer through a finite prime):* the analogous obstruction when $T$ is approximated to $2^{-Q}$ at a set $\Sigma$ of $p$-adic places by polynomial tensors $F_v(\theta_v)$ whose complex sheets admit $(w-g)$-certified approximations.

## Proof & Construction Architecture

Sections: 1 Introduction (1.1 Copying an index in the plane; 1.2 Two simultaneous errors, Theorem 1.1 and Corollary 1.2; 1.3 Diophantine approximation and the field trace). **Part I, spectral functionals and shared indices:** 2 A rank bound with two errors; 3 Spectral points and distances between points; 4 Copying an index within a Euclidean region. **Part II, comparing tensors with two kinds of error:** 5 Modular comparison and Euclidean flats; 6 A lower bound for shared indices at high precision; 7 Recovering a lower bound from boundary data; 8 The two-error bound for products of shared indices (Theorem 8.1). **Part III, existence of modular spectral flats:** 9 Induction on the dimension of a flat; 10 Compressing the internal wires of a replicated network; 11 Reducing compression to exact permutation calls; 12 Local distance tests for permutation routing; 13 Routing tagged permutations with shorter calls; 14 Iterating the compression step; 15 Recovering the identity on the original rails. **Part IV, tensor approximation over number fields:** 16 Spectral bounds and approximation across places (Definition 16.1, Theorems 16.4 and 16.7); 17 Spectral bounds for matrix products. Appendix A: the Gaussian cut formula for abelian codes. Appendix B: spectral values of scored exterior powers.

Skeleton of the argument:

1. Construct, by induction on the dimension of the flat (Part III), spectral functionals whose values on wire products equal the geometric cost $w$; the construction uses compression of replicated networks and routing of tagged permutations with short exact-permutation calls.
2. Show that approximating $Y$ by a lattice-quantised tensor $Z$ plus a $2^q$-divisible error $G$ and a small norm error $L$ (Section 2 and Section 8) can lower $\mathcal{P}$ only by an amount controlled by $\alpha,\beta$ and an entropy term.
3. Transfer across places by a field-trace trick (Part IV), producing the numerical obstructions used by the ERH, abc and Schanuel manuscripts.

## Formalization & Verification Status

- **Explicit gap in Comparator coverage.** `lean/docs/382.md` states: "The Comparator statements do not cover the papers' general tensor bounds, adelic comparison of Hodge filtrations, monodromy theorem for period relations, or the Mumford-Tate conjecture for abelian varieties."
- This paper therefore has **no standalone Comparator target** and **no independent audit page**. Whether and how its machinery is used inside the Lean libraries behind the Family 382, 383 and 384 theorems is not confirmed from public pages alone; downstream Comparator results verify the stated downstream conclusions, not the tensor bounds as such.
- Peer review: none; unrefereed preprint.

## In-Browser Witness & Illustration

From the plate's `getNotesHTML()` (source: lines 310-334). Parameter $m\in\{5,\dots,10\}$ sets $d = 2^m$.

**Exact (page states):**

1. The planar unit triangle, the supports of $Y$ and $U$, the cut ranks ($=d$ for both) and the cost $w(Y) = \tfrac32\log_2d$.
2. Squared singular values of a one-versus-two flattening: $d$ ones for $Y$; $(d-1,2,\dots,2)$ for $U$. The first row carries power fraction $f = 1/d$ (for $Y$) or $1/3$ (for $U$).

**Bound, not value:** $B_U = \log_2(d-1) + \tfrac32\log_23$ is an *upper bound* on $\mathcal{P}(U)$, not its computed value. Hence $C_Y - B_U$ is a *lower* bound on the gap; displayed digits are rounded outward. The pink upper bound above the base and the bright mint interval show the *certified* gap, not the unknown exact gap.

**Illustration / encoding:**

- The 3D extrusion is a visual encoding: the upper crown rises to $C_Y$ and three pink wire-sails hang to $-B_U$ on a common vertical scale. The ruler sets $d$; dragging selects an index level $j = \operatorname{round}(2^{hm})$ (with $h$ the dragged height) and its section $h_j = \log_2(j)/m$. A travelling bow changes only intermediate cross-sections, never the base or the two cost planes.
- Sound: one bit equals one semitone. Two cosines at $220\cdot2^{C/12}$ Hz with $C = w(Y)$ and $C = B_U$ (not the unknown exact cost of $U$), weights $0.9\sqrt y$ and $0.9\sqrt u$ ($y = (1+v)/2$, $u = 1-y$), pans $\mp0.18$. A 55 Hz cosine and a harmonic bank use the first-row power fraction $f$ and a tail with $r_n = \exp(-(n-q)^2/2)$ (on $Y$, $q = 2+8x$) or $\exp(-(n-q)^2)$ (on $U$, $q = 2+x$), $x = (\log_2j-1)/(m-1)$. Pitch position encodes the index, not a tensor cost.
- The page states that the repository note says the Comparator statements do not cover the general tensor bounds, and that **the plate does not simulate the two-error modular theorem (Theorem 1.1)**.
- Historical context only: compare the small finite bilinear ranks of the AlphaTensor plate (rank 47 over $\mathbb{F}_2$) and the AlphaEvolve plate (rank 48 over $\mathbb{C}$); the page cautions against equating finite matrix-multiplication ranks with the asymptotic arithmetic tensor cost studied here.

## Caveats & Scope Boundaries

- Unrefereed raw research data; the repository defers on credit and precedence.
- The paper's general tensor bounds (Theorem 1.1, Theorem 8.1, Theorems 16.4 and 16.7), adelic comparison of Hodge filtrations, monodromy theorem for period relations and the Mumford-Tate result are explicitly outside OpenAI's Comparator statements. Nothing here has Lean/Comparator coverage or independent audit.
- The cost gap in the unit-triangle example is a *lower bound* from an upper bound on $\mathcal{P}(U)$; the exact value of $\mathcal{P}(U)$ is not computed in the plate or quoted here.
- Equal cut ranks and different spectral cost is specific to this geometric functional; it does not by itself yield new matrix-multiplication exponents.
- The statements above reproduce the manuscript's definitions; consult the paper for hypotheses on modular spectral flats (Section 5) before applying Theorem 8.1.
- Downstream manuscripts (ERH, abc, Schanuel) inherit this paper's verification status for any step that uses these bounds.

## BibTeX

```bibtex
@misc{OAI:Arithmetic-tensor-geometry-December-11-2026,
  author       = {{OpenAI}},
  title        = {{Arithmetic tensor geometry}},
  howpublished = {OpenAI Math Release preprint, \url{https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf}},
  month        = dec,
  year         = {2026},
  note         = {Unrefereed preprint; repository https://github.com/openai/math}
}
```
