---
id: "vp_neq_vnp"
plate: 46
title: "Determinant vs Permanent"
source_url: "https://github.com/anthropics/formal-math/blob/main/vp-vnp/paper.pdf"
source_locator: "Anthropic paper: Theorem 1.1 and Corollary 1.2 (p. 1-2); proof map Fig. 1 (p. 5); Lean section 3. OpenAI preprint: Theorem 1.1 and Corollary 1.2; Figs. 1-3 on pp. 15, 18, 23. Appendices M, N, Q of the Anthropic paper and Sections 5-9 of the OpenAI preprint were not read in full; no Lean source inspected."
paper_title: "VP != VNP over every field (Anthropic) and VP and VNP are different (OpenAI)"
paper_url: "https://github.com/anthropics/formal-math/blob/main/vp-vnp/paper.pdf"
paper_title_2: "VP and VNP are different (OpenAI)"
paper_url_2: "https://raw.githubusercontent.com/openai/math/refs/heads/main/preprints/VP-and-VNP-are-different-November-23-2026/paper.pdf"
date: "2026-11-23"
date_2: null
lab: "Anthropic & OpenAI"
lab_code: "DUAL"
system: "Claude (Anthropic) / unnamed internal OpenAI model"
ai_role: "Anthropic's paper is credited to Claude; it says the proofs were found and written by AI and not checked by a human mathematician, and that every numbered statement except one remark has a Lean counterpart. The OpenAI repository README says its manuscripts come from an unnamed internal OpenAI model; its history file says this result was obtained on 2026-11-06, and its formalization catalogue lists a Lean comparator challenge named vp_ne_vnp."
releases:
  - {"date":"2026-11-06","event":"OpenAI's history file states its result was obtained on this date (not public until 2026-11-23)"}
  - {"date":"2026-11-23","event":"Anthropic paper with Lean repository and OpenAI preprint both posted"}
  - {"date":"2026-11-24","event":"OpenAI's history file says two later papers (on Valiant's hierarchy and on Hamiltonian cycle and permanent lower bounds) subsume this preprint, which remains available unchanged"}
authors:
  - "Claude (Anthropic)"
  - "OpenAI (preprint credited to the organization)"
venue: "Two unrefereed preprints with Lean 4 formalizations: Anthropic (70 pages, lean/ in anthropics/formal-math) and OpenAI (30 pages, openai/math repository)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Anthropic: Lean 4.33.1 with Mathlib, no sorry outside the challenge file, standard axioms only, every numbered statement except Remark N.6 (as the paper reports; not re-run here). OpenAI: its formalization catalogue lists a Lean comparator challenge for the class separation; the preprint text does not discuss it and the Lean source was not inspected."
status: "Two reported results in unrefereed preprints, each with Lean claims; no independent human review."
domain: "Algebraic complexity theory"
plate_url: "https://aimath.lookmom.art/v2/#vp_neq_vnp"
dossier_url: "https://aimath.lookmom.art/v2/papers/vp_neq_vnp.md"
mcp_resource: "aimath://paper/vp_neq_vnp"
---

# VP != VNP over every field (Plate 46, "Determinant vs Permanent")

One-line result: Two separate AI-produced preprints posted on 2026-11-23 report that Valiant's algebraic class VNP is not contained in (border) VP, giving superpolynomial lower bounds for Hamiltonian-cycle polynomial circuits and, outside characteristic 2, for the permanent.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 46 of 65 (v2 catalog) |
| Plate title | Determinant vs Permanent |
| Plate date | 2026-11-23 |
| Lab / system | Anthropic and OpenAI |
| Field | Algebraic complexity theory |
| Venue / form | Two preprints with Lean 4 formalizations |
| DOI | none |
| arXiv | none |
| Peer review | none |
| Paper | https://github.com/anthropics/formal-math/blob/main/vp-vnp/paper.pdf |
| Full text · primary link | https://github.com/anthropics/formal-math/blob/main/vp-vnp/paper.pdf |
| Further source 1 | https://github.com/anthropics/formal-math/tree/main/vp-vnp |
| Further source 2 | https://raw.githubusercontent.com/openai/math/refs/heads/main/preprints/VP-and-VNP-are-different-November-23-2026/paper.pdf |
| Further source 3 | https://github.com/openai/math/blob/main/README.md |
| Authors (credited) | Claude (Anthropic) for the Anthropic paper; OpenAI for its preprint |
| Source guide | https://github.com/anthropics/formal-math/blob/main/vp-vnp/paper.pdf (Anthropic: Thm 1.1 and Cor 1.2, proof map Fig. 1 on p. 5; Lean scope in Sec. 3 and the Lean-versus-paper comparison near the end of the paper); https://raw.githubusercontent.com/openai/math/refs/heads/main/preprints/VP-and-VNP-are-different-November-23-2026/paper.pdf (OpenAI: Thm 1.1 and Cor 1.2) |
| Figures | Anthropic paper (70 pp.): main text Fig. 1 (p. 5, structure of the proof), Fig. 2 (p. 7, identity for two crossing wires), Fig. 3 (p. 9, a balanced set in the complete network); appendix Figs. 4-12 (pp. 19, 26, 29, 34, 36, 39, 42, 46, 50) and Tables 1-3 (pp. 17, 52, 67). OpenAI preprint (30 pp.): Fig. 1 (p. 15, what gets replayed), Fig. 2 (p. 18, one cycle cut open), Fig. 3 (p. 23, two terms for a packet). Figures are in the PDFs only; none are reproduced here. |
| Repository | https://github.com/openai/math (README, history.md, lean/formalization.yaml, lean/docs/379.md); https://github.com/anthropics/formal-math/tree/main/vp-vnp |

Status: two distinct results posted the same day, each with its own statement. Neither is peer reviewed.

## Abstract & Main Result

**Anthropic, "VP != VNP over every field", 70 pages.** The paper (author line "Claude Anthropic") states that circuits computing the Hamiltonian cycle polynomial $\mathrm{HC}_m$, and the permanent $\mathrm{PER}_m$ when the characteristic is not $2$, need more than $m^{c(\log m)^{1/3}}$ gates (that is, $2^{\Omega((\log m)^{4/3})}$) for $m\ge m_0$ (Theorem 1.1). Corollary 1.2 gives $\mathrm{VP}\subsetneq\mathrm{VNP}$ over every field, and Theorem 1.4 states that $\mathrm{VNP}$ is not contained in the closure (border) of $\mathrm{VP}$. In characteristic $2$ the permanent equals the determinant, so the permanent statement does not apply there.

**OpenAI, "VP and VNP are different", 30 pages.** Its Theorem 1.1 states that border arithmetic circuits for a family $f_n$ need $\exp(\Omega((\log n)^{5/4}))$ gates over every field, and Corollary 1.2 transfers this to the Hamiltonian cycle polynomial and, outside characteristic $2$, the permanent, and to determinantal complexity. The OpenAI history file says that two later papers, "Paths, trees and grids separate Valiant's hierarchy" and "Circuit lower bounds for Hamiltonian cycle and the permanent" (both dated 2026-11-24), subsume this preprint; their bounds were not read here.

Neither paper settles P versus NP or says anything about Boolean circuits.

## Formal Mathematical Statements

Valiant's classes: VP is the class of polynomial families $(f_n)$ over a field $F$ of polynomially bounded degree computable by arithmetic circuits of polynomial size; VNP is the class of families $g_n(x)=\sum_{e\in\{0,1\}^{k}}f(x,e)$ with $(f)\in\mathrm{VP}$ and $k$ polynomial in the size. The permanent and the Hamiltonian cycle polynomial are

$$\mathrm{PER}_m=\sum_{\sigma\in S_m}\prod_{i=1}^{m}x_{i,\sigma(i)},\qquad \mathrm{HC}_m=\sum_{\sigma\ \text{an}\ m\text{-cycle}}\prod_{i=1}^{m}x_{i,\sigma(i)}.$$

Border-VP allows the polynomial to be a limit of polynomials computable by small circuits, so lower bounds against border circuits are stronger than lower bounds against circuits. Valiant's conjecture is $\mathrm{VP}\ne\mathrm{VNP}$; for the permanent, an unconditional circuit lower bound of the form "superpolynomial in $m$" is the claimed result. Exact quantifiers (all fields, the threshold $m_0$, the constant $c$) are as stated in each paper's main theorem.

## Proof & Construction Architecture

**Anthropic (Secs. 1-2; Fig. 1 on p. 5 is the paper's own map).** The proof splits into a "flat" case and a "contracting" case (Theorem 2.2). In the flat case a lower bound of the form $2^{c(\log m)^{4/3}}$ is proved for a network polynomial $f_{k,\ell}$, via a balanced cut of a complete network and an identity for crossing wires (Figs. 2-3). In the contracting case a bound of the form $2^{c(\log m)^2/\log\log m}$ is proved with a universal automaton, "accelerators" and a diagonal argument. The geometry uses "prices" on tensors from Strassen's asymptotic spectrum, in a CAT(0) space. The permanent and Hamiltonian-cycle statements follow from these polynomials by reductions in the paper.

**OpenAI.** The preprint states two branches: if no strict shortening exists, a direct bound follows from an expander argument; if strict shortening exists, a stretch theorem (Theorem 3.1) is used, together with replay of computations, Cartier operators, boundary evaluation and residues. Figs. 1-3 (pp. 15, 18, 23) illustrate replay, a cycle and packet bit counts.

## Formalization & Verification Status

- Anthropic: the paper says its proofs were found and written by AI and that no human mathematician has checked them. It states that every numbered statement except Remark N.6 has a Lean counterpart (Lean 4.33.1, Mathlib), with no `sorry` outside the challenge file and only the standard axioms. Its closing appendix lists differences between the printed text and the Lean statements (for example some lemmas proved in more general forms, and some steps existing only under library names), and says comments in the Lean files are informal. These checks are the paper's own report; they were not re-run here.
- OpenAI: the preprint text read does not discuss Lean. The repository's formalization catalogue lists a comparator challenge whose declaration is named vp_ne_vnp, and the Lean scope note lean/docs/379.md (whose paper list covers the 2026-11-24 papers, not this preprint) states that Lean proves the separation of exact VP and VNP over every field and a border-circuit bound of the form $2^{c(\log_2 n)^{5/4}}$ for a signed path-count polynomial. Whether the Lean statements match this preprint's Theorem 1.1 was not checked. The README says the repository's manuscripts are at different stages of verification, are best understood as raw research data, and that about 42 percent of top-line results across the repository are formalized.
- Neither is refereed. A Lean check certifies the formal statement, so a reader must still check that the formalized definitions of VP, VNP, border-VP and circuit size match the intended ones.

## In-Browser Witness & Illustration

The statement is a lower bound for all circuits of all sizes, so no finite computation proves it. A finite exhibit can show the objects: $\mathrm{PER}_m$ and $\mathrm{HC}_m$ for small $m$ (for $m=3$, $\mathrm{PER}_3$ has $6$ monomials and $\mathrm{HC}_3$ has $2$), the signed sum defining the determinant against the unsigned sum defining the permanent, and the fact that the determinant is computable in polynomial time while no polynomial-size circuit is known for the permanent. In characteristic $2$ the two coincide, which is why the separation excludes that case. What a small example cannot show is a superpolynomial gap, which is an asymptotic statement; the quasi-polynomial bounds here ($2^{\Omega((\log m)^{4/3})}$) are far below exponential and are not displayed by any small $m$.

## Caveats & Scope Boundaries

- Two different papers with different bounds appear under one plate; do not merge their statements. The OpenAI history file describes the preprint as subsumed by later papers of 2026-11-24.
- Characteristic $2$ is excluded for the permanent. The result is about algebraic circuits, not Boolean circuits, and does not settle P versus NP.
- Both are unrefereed preprints. The Anthropic paper says explicitly that no human has checked the proofs; verification rests on Lean.
- Appendices M, N and Q of the Anthropic paper, the later sections of the OpenAI preprint and all Lean code were not inspected.

## BibTeX

```bibtex
@misc{Claude2026VPVNP,
  author = {{Claude (Anthropic)}},
  title  = {{VP} $\neq$ {VNP} over every field},
  year   = {2026},
  note   = {Paper and Lean 4 formalization in the formal-math repository},
  url    = {https://github.com/anthropics/formal-math/tree/main/vp-vnp}
}

@misc{OpenAI2026VPVNP,
  author = {{OpenAI}},
  title  = {{VP} and {VNP} are different},
  year   = {2026},
  month  = nov,
  note   = {Preprint dated 23 November 2026},
  url    = {https://github.com/openai/math/tree/main/preprints/VP-and-VNP-are-different-November-23-2026}
}
```
