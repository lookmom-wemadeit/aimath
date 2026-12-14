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
ai_role: "The paper's AI-use statement credits an internal Claude research model with producing the proof and write-up. Anthropic researchers read and confirmed the argument. The release documents differences between the manuscript and its Lean development."
releases:
  - {"date":"2026-11-14","event":"Proof produced according to the AI-use statement"}
  - {"date":"2026-12-02","event":"Public release of manuscript and Lean development (PR 72, merged the same day)"}
authors:
  - "Claude (Anthropic)"
venue: "Preprint and Lean 4 formalization in the repository anthropics/formal-math, folder isp-hilbert-spaces (PR 72); unrefereed. The folder README labels it a research artifact that is not maintained."
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 development (Lean v4.34.1, Mathlib commit d13f23b7) with Statement, Challenge and Solution files. The paper reports a Lean kernel check plus con-leche and con-ron on the export of the main theorems; the README says CI runs Comparator with the independent kernel nanoda. Deviations from the paper are listed in DEVIATIONS.md. Formal scope is the statements in Statement.lean; a hosted checker run was not independently reproduced here."
status: "Claimed counterexample to the invariant subspace problem on separable Hilbert space; formalized in Lean; unrefereed, no journal or arXiv version."
domain: "Operator theory; invariant subspace problem; nilpotent blocks and limit constructions on l^2"
plate_url: "https://aimath.lookmom.art/#isp"
dossier_url: "https://aimath.lookmom.art/papers/isp.md"
mcp_resource: "aimath://paper/isp"
source_url: "https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf#page=1"
source_locator: "Paper pp. 1-5, Theorem 1.1 on p. 1; the paper has no figures or tables (full 5-page PDF and paper.tex inspected). Lean statements: Statement.lean; paper-vs-Lean differences: DEVIATIONS.md in the same folder."
---

# A counterexample to the invariant subspace problem on $\ell^2$ (Plate 8, "No Invariant Plane")

One-line result: a contraction $T$ on $\ell^2(\mathbb{N}, \mathbb{C})$ ($\|T\| \le 1$) whose only closed invariant subspaces are $\{0\}$ and $\ell^2$, built as an operator-norm limit of finite-dimensional nilpotent blocks, reported with a Lean 4 formalization of the statements.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 8 of 13 |
| Plate title | No Invariant Plane |
| Lab / system | Anthropic / Research Claude (internal research model) |
| Proof produced | 2026-11-14 (AI-use statement in the paper) |
| Public release | 2026-12-02 (pull request 72, opened and merged that day) |
| Venue | anthropics/formal-math, folder isp-hilbert-spaces (Apache-2.0) |
| Paper (5 pp.) | https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf |
| Full text · PDF | https://raw.githubusercontent.com/anthropics/formal-math/main/isp-hilbert-spaces/paper.pdf |
| Full text · TeX | https://raw.githubusercontent.com/anthropics/formal-math/main/isp-hilbert-spaces/paper.tex |
| LaTeX source | https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.tex |
| Deviations audit | https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/DEVIATIONS.md |
| Lean statement | https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/Statement.lean |
| Pull request | https://github.com/anthropics/formal-math/pull/72 |
| Folder | https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces |
| Third-party walkthrough | https://lowrank.github.io/latent-seminar/2026-Fall/on-a-counterexample-to-the-invariant-subspace-problem-on-Hilbert-space (secondary source by a different author; its illustration is its own, not the paper's) |
| Source guide | https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf#page=1 · The paper has no figures or tables: the complete 5-page PDF and the complete paper.tex were read and contain no figure, table or drawing environment. Theorem 1.1 is on p. 1; the AI-use statement is in the paper itself. |
| Inspiration cited | The paper states that on 5 Nov 2026 Claude took inspiration from OpenAI's manuscript "Backward intertwiners and a transitive commutant" (27 Sep 2026, in OpenAI's October 2026 release), as summarized in Y. Xie, arXiv:2610.17090, section 9.4.3, and contrasts the two constructions. |
| Peer review | None |

The paper records that Anthropic researchers read and confirmed the argument and helped improve the presentation. It also notes two conflicting 2023 preprints claiming a positive solution (Enflo, arXiv:2305.15442; Neville, arXiv:2307.08176).

## Abstract & Main Result

The invariant subspace problem (ISP) asks whether every bounded operator on a separable infinite-dimensional complex Hilbert space has a non-trivial closed invariant subspace. The paper answers no on $\ell^2$.

Theorem 1.1. There is a bounded linear operator $T$ on $\ell^2 = \ell^2(\mathbb{N}, \mathbb{C})$, with $\|T\| \le 1$, whose only closed invariant subspaces are $\{0\}$ and $\ell^2$.

Formal consequences declared in Statement.lean (README): onL2 (the existential on $\ell^2$), ISP (the problem over all separable infinite-dimensional complex Hilbert spaces), and hilbert_space_form (existential form over such spaces). Solution.lean proves onL2, not_ISP and hilbert_space_form; the Challenge file keeps sorry in place of proofs.

## Formal Mathematical Statements

Block. A block $(K, t)$ is a finite-dimensional complex Hilbert space $K$ of dimension $d \ge 1$ with $t \in B(K)$, $t^d = 0$, and a cyclic vector $e$.

Ideal. $I(t) = t^2 \mathbb{C}[t]$; each $A \in I(t)$ is uniquely $A = p_A(t)\, t^2$ with $p_A(z) = \sum_{i<d-2} c_i z^i$. Let $I_1(t) = \{A \in I(t) : \|A\| \le 1\}$ and $L(t) = \max\big(1, \max_{A \in I_1(t)} \sum (i+1)|c_i|\big)$. For contractions $X, Y$ and $A \in I_1(t)$:

$$\|p_A(X)\| \le L, \qquad \|p_A(X) - p_A(Y)\| \le L \|X - Y\|, \qquad \|p_A(X) X^2 - p_A(Y) Y^2\| \le 2 L \|X - Y\|. \qquad (1)$$

On $K^D$ ($D \ge 3$), for $v = (v_0,\dots,v_{D-1})$: $[b]_j$ places $b$ in slot $j$; $V^- v = \sqrt{2}\, v_0$; $V^+ v = \sqrt{2}\, v_{D-1}$; $E_-, E_+$ project onto slots $0$ and $D-1$; $A_- \oplus 0 \oplus \cdots \oplus 0 \oplus A_+$ sends $v$ to $[A_- v_0]_0 + [A_+ v_{D-1}]_{D-1}$.

Lemma 3.1 (multipliers). For $d \ge 1$ and $\tau \in (0,1]$ there exist $D \ge 2d+1$, $u_0 = -1$, $u_{D-1} = 1$ and $|u_j| \le \tau$ for $0 < j < D-1$ such that

$$\prod_{j=0}^{D-1} (1 - u_j z) \equiv 1 \pmod{z^d}.$$

Construction: truncate $(1 - z^2)^{-1/\nu}$ below degree $d$ for an integer $\nu \ge d \tau^{-d}$; factor $g = \prod_{i=1}^{d-1} (1 - \lambda_i z)$ with $|\lambda_i| \le \tau$; take $\nu$ copies of each $\lambda_i$ plus $2d-1$ zeros, so $D = \nu (d-1) + 2d + 1$.

Lemma 3.2 (inductive nilpotent block step; the "block lemma"). Let $(K,t)$ be a block of dimension $d$, $L = L(t)$, $\tau > 0$ with $\|t\| + \tau \le 1$. Then there exist $D \ge 3$, a block $(K^D, S)$ of dimension $Q = dD$, and $\mu > 0$ such that:

- Construction: $x = t \otimes 1$ and $(y v)_j = u_j t v_j + \tau v_{j-1}$ ($v_{-1} = 0$). Then $xy = yx$, and $\prod_i (y - u_i x) = 0$ gives $y^D = 0$ via Lemma 3.1 and $x^d = 0$. Cyclic basis $g_{ij} = x^i y^j [e]_0$ ($0 \le i < d$, $0 \le j < D$). Define $R g_{d-1,j} = g_{0,j+1}$ and $R g_{ij} = 0$ for $i < d-1$. Choose $\varepsilon > 0$ with $\varepsilon \|R\| \le \tau$ and set $S = x + \varepsilon R$. Then $S^{i+dj} [e]_0 = \varepsilon^j g_{ij}$, $S^d = \varepsilon y$, $S^Q = 0$.
- (a) Perturbation: $\|S - t \otimes 1\| \le \tau$, so $\|S\| \le 1$.
- (b) Reach: if $\|v\|, \|w\| \le 2$ and $\|V^- v\|, \|V^+ w\| \ge \tfrac12$, some $A \in I_1(S)$ has $\mathrm{Re}\langle A v, w\rangle \ge \mu$.
- (c) Split: for any $A_\pm \in I_1(t)$ some $G \in I_1(S)$ has $\|G - (A_- \oplus 0 \oplus \cdots \oplus 0 \oplus A_+)\| \le 24 L \tau$. (Via $Z = x (E_+ - E_-)$, $\|y - Z\| \le 2\tau$, $W_\pm = (y^2 \pm S y)/2 = (\varepsilon^{-2} S^{2d} \pm \varepsilon^{-1} S^{d+1})/2 \in I(S)$, $G_0 = \sum_\pm p_{A_\pm}(S) W_\pm$, $G = G_0 / (1 + 12 L \tau)$.)

Tower and limit. $K_0 = \mathbb{C}$, $T_0 = 0$, $\tau_0 = \mu_0 = 1$. Choose $\tau_{n+1} \le \tau_n / 2$ with $\gamma_{n+1} := 24 L_n \tau_{n+1} \le 2^{-n-3} \min(\mu_0,\dots,\mu_n)$, so $\sum_{m>n} \gamma_m \le \mu_n / 4$ (2). Embed $K_{m-1}$ into $K_m$ by $b \mapsto ([b]_0 + [b]_{D-1}) / \sqrt{2}$, so $V_m^\pm b = b$ and $\tfrac12 \sum_\pm \|V_m^\pm v\|^2 \le \|v\|^2$ (3). $T = \lim \hat T_n$ in operator norm with $\|T\| \le 1$ and $\|T - \hat T_n\| \le 2 \tau_{n+1}$ (4).

Contradiction step (section 5). Suppose $\{0\} \ne M \ne \ell^2$ is closed and $T$-invariant; take a unit vector $\xi \in M$ and $\zeta$ orthogonal to $M$, so $\langle q(T) \xi, \zeta\rangle = 0$ for every polynomial $q$. Fibers: averaging over sign patterns of $V^s$, with a Chebyshev-type count plus Reach, yields $C$ with $\mathrm{Re}\langle C P_N \xi, P_N \zeta\rangle \ge \mu_n / 2$. Splitting: iterate Lemma 3.2(c) to approximate $C$ by $A = p_A(T_N) T_N^2 \in I_1(T_N)$ within $\rho_N = \sum_{n<m\le N} \gamma_m$. Limit: with $q(z) = z^2 p_A(z)$,

$$\mathrm{Re}\langle q(T) \xi, \zeta\rangle \ge \mu_n/2 - \rho_N - \gamma_{N+1} - \delta_N \ge \mu_n/4 - \delta_N > 0$$

for large $N$ ($\delta_N = \|\xi - P_N \xi\| + \|\zeta - P_N \zeta\| \to 0$), a contradiction.

## Proof & Construction Architecture

1. Finite building block: a nilpotent block $(K,t)$ is replaced by a larger nilpotent block $(K^D, S) = x + \varepsilon R$ that is a small perturbation of $t \otimes 1$ yet "reaches" any two sufficiently non-degenerate vectors through some element of $I_1(S)$ (Reach) and can emulate any pair of ideal elements placed at the two end slots (Split).
2. The multiplier lemma (Lemma 3.1) makes $y^D = 0$ with all interior multipliers small, so the perturbation stays within $\tau$.
3. Tower: nested blocks $K_0 \to K_1 \to \cdots$ embedded isometrically in orthogonal sums; the limit $T$ on $\ell^2$ inherits Reach and Split at every scale because corrections shrink geometrically (inequalities (2) to (4)).
4. Contradiction: any proper nonzero closed invariant subspace would force a polynomial $q$ with $\mathrm{Re}\langle q(T) \xi, \zeta\rangle > 0$ against orthogonality, using Fibers, Splitting and Limit.
5. The Lean development packages the tower as an abstract record with Split in bilinear-form form, with $\tau_{n+1} = \min\big(\tau_n / 2,\ 2^{-n-3} \mu_{\min,n} / (24 L_n)\big)$ (DEVIATIONS.md).

## Formalization & Verification Status

- Lean 4 v4.34.1, Mathlib commit d13f23b723b8a846827a245b89c10fc7d3f11612 (folder README).
- Checks as reported by the sources: the paper states a Lean kernel check plus con-leche and con-ron on the export of the main theorems. The README states that CI runs Comparator with the independent kernel nanoda (comparator-check.sh, Linux). A third-party walkthrough reports its own rebuild, statement comparison and nanoda recheck of the commit it examined and links a verification run. This dossier did not rerun any of these.
- Written by an internal Claude research model; pull request 72 in anthropics/formal-math was opened 2026-12-02 and merged the same day.
- DEVIATIONS.md (R1-R7 paper-vs-Lean refinements, F1-F5 structural differences). Key items:
  - F1 (main structural difference): Lean does not build the isometric extensions $\hat A$ or $\hat T_n$ by completion. It embeds $K_n$ into $\ell^2(\mathbb{N}, \mathbb{C})$ through nested orthonormal bases $J_n$, defines $T$ as the strong limit of $J_m T_m J_m^*$ ($T_m$ extended by zero), proves $\|T(J_n b) - J_n(T_n b)\| \le 2 \tau_{n+1} \|b\|$ on $K_n$, and bounds $\|q(T)\| \le 1 + \gamma_{N+1} \le 2$.
  - R6 (limit constant): because $\hat A$ is not built, Lean's Limit step reaches $\mu/4 \le 2 \delta_N$ ($2 \delta_N$ in place of the paper's $\delta_N$). Harmless since $\delta_N \to 0$.
  - R1 (Lemma 3.1 bound): uses only even powers $N' = \lfloor (d-1)/2 \rfloor$, threshold $N' \tau^{-2N'}$ instead of $d \tau^{-d}$, keeping only nonzero $\lambda_i$.
  - R3 (Reach): $\mu = 1/(n+1)$ from a finite open subcover of a compact set, rather than the minimum of $\varphi(v,w) = \max_{A \in I_1(S)} \mathrm{Re}\langle A v, w\rangle$.
  - R5 (Fibers): the Chebyshev count is folded into a pointwise inequality $\mathrm{Re}\langle A_s V^s v, V^s w\rangle \ge \mu\big(1 - 16 \|V^s v - a\|^2 - 16 \|V^s w - b\|^2\big).$
  - F2-F5: tower record, Split packaging, explicit tau schedule; nothing beyond Theorem 1.1 is claimed.
- Not refereed in a journal; the formal check is the main assurance, and it covers the Lean statements, not the paper's prose.

## In-Browser Witness & Illustration

Witness (computed by the page, exact):

- It implements one small rational instance of the block lemma, not an arbitrary matrix: $d = 2$ with $t e_0 = e_1/2$ and $t e_1 = 0$, $D = 5$ copies, $\tau = 1/2$, $u = (-1, 0, 0, 0, 1)$.
- On $\mathbb{R}^{10}$ it sets $x = t \otimes I$ and $(y v)_j = u_j t v_j + \tau v_{j-1}$, builds the cyclic basis $g_{ij} = x^i y^j [e_0]_0$, and defines $R$ by $R g_{1j} = g_{0,j+1}$ (zero at the end).
- The largest dyadic $\varepsilon \le 1$ with $\varepsilon^2 \|R\|_F^2 \le \tau^2$ is displayed (the page also displays $\|R\|_F^2$). With $S = x + \varepsilon R$, exact BigInt rational arithmetic gives $y^5 = 0$, $S^2 = \varepsilon y$, $S^{10} = 0$ and $S^9 \ne 0$.
- For $h = g_{00}^* + (r/8)\, g_{10}^*$, $hS$ is proportional to $h$ only for $r = 0$ (exact $2\times 2$ minors). For $r > 0$ the page exhibits a vector $v = (r/8)\, g_{00} - g_{10}$ in $\ker h$ at which $h(S v) = (r/8)^2$ (readout "h S v = (r/8)^2"), a leaking-candidate demonstration.
- Readouts: $S^2 = \varepsilon y$; $S^{10} = 0$; $h S v = (r/8)^2$.

Illustration only (a studio drawing, not the paper's figure and not a proof object; the paper has no figures):

- Five offset leaves stand for the five copies of $\mathbb{R}^2$, each with a pair of cyclic-basis markers. The pink veil is a chart of $\ker h$; its height shows the magnified value of h along the segment from $v$ to $S v$. At $r = 0$ the segment stays in the veil. Dragging the pink bead changes $r$.
- A white thread follows the ten steps $g_{00} \to S g_{00} \to \cdots \to S^9 g_{00} \to 0$.
- The page itself states: every finite nilpotent example has invariant subspaces, so a finite block cannot prove the theorem; the reported result lives in infinite-dimensional $\ell^2$ and uses the limit argument. The nested spaces are inclusions into orthogonal sums, not mutually orthogonal nested spaces.

Sonification (illustration): voices at 165 and 275 Hz alternate at block boundaries; weight uses the chain factor $\varepsilon^j$ of the current leaf, mapped to $0.35 + 0.65\,\varepsilon^j$; a 550 Hz voice appears only while a leaking candidate is shown; no feedback loop.

## Caveats & Scope Boundaries

- Status: claimed solution with a formalization reported by its authors, but unrefereed; the review described in the paper is internal to Anthropic. Independent community assessment is not part of this dossier.
- Two earlier, conflicting 2023 preprints (Enflo; Neville) claim a positive answer; the paper records them.
- The page verifies only one small finite nilpotent block ($d = 2$, $D = 5$). Every finite nilpotent operator has invariant subspaces, so this cannot demonstrate the theorem; it illustrates the Lemma 3.2 mechanism ($S^2 = \varepsilon y$, $S^{10} = 0$, leakage for $r > 0$).
- Lean deviates from the paper in structure (strong limit of embedded operators instead of completion); the Limit constant is $2 \delta_N$, not $\delta_N$. Both prove Theorem 1.1 only.
- Dates: proof produced 2026-11-14; released 2026-12-02.
- Scope: operators on $\ell^2$ (hence on every separable infinite-dimensional complex Hilbert space by unitary equivalence); nothing on Banach spaces, hyperinvariant subspaces or other operator classes is claimed.
- The paper itself has no figures. Any picture accompanying a third-party walkthrough belongs to that author.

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
