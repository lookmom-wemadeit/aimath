---
id: "sphere6_complex"
source_url: "https://alpo.ge/s6.pdf#page=2"
source_locator: "Manuscript pp. 1-2: summary, Setup and Theorem (items 1-4); p. 3 abstract and contents (Sections 1-10; Section 7 topology, Section 10 relation to Campana-Demailly-Peternell). Engel's arXiv:2609.38442 has Figure 1 (rational elliptic surface with fibres IV*, III, I1; caption on p. 4) and Figure 2 (periodic tiling of the plane, p. 7). Text extraction only; manuscript pages 4 onward and page images not inspected, so figures in the 108-page manuscript are not ruled out."
plate: 27
title: "Complex Six-Sphere"
paper_title: "A compact complex threefold fibred by tori over the projective line, and the six-sphere"
paper_url: "https://alpo.ge/s6.pdf"
paper_title_2: "Complex structures on S^6"
paper_url_2: "https://arxiv.org/abs/2609.38442"
date: "2026-08-23"
date_2: "2026-09-29"
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude"
ai_role: "Engel's arXiv paper describes the 108-page manuscript as produced by Claude under the direction of Levent Alpöge, cites it as by Claude and Alpöge, and notes the precise nature of their interaction is not documented. Scientific American says Alpöge used an internal version of Claude. Engel's own paper discloses that exploration of the original and drafting of arguments and computations were done in collaboration with ChatGPT, with the mathematical content independently verified by him; he takes responsibility for it."
releases:
  - {"date":"2026-08-23","event":"Alpöge announces the manuscript"}
  - {"date":"2026-08-27","event":"Per Scientific American, Engel posts an expository explanation on his website and a Lean 4 formalization of the statement (plby/HopfProblem, by Boris Alexeev) appears around the same time"}
  - {"date":"2026-09-29","event":"Engel posts a self-contained proof on arXiv (2609.38442)"}
authors:
  - "Claude (Anthropic)"
  - "Levent Alpöge"
venue: "Working paper on the author's website; arXiv exposition by Philip Engel; not journal-refereed"
doi: null
arxiv: "2609.38442"
peer_reviewed: false
formalization: "Lean 4 repository plby/HopfProblem with a Comparator setup; its README states the six-sphere admits a complex manifold structure compatible with its standard topology, with the statement adapted from the Formal Conjectures MathOverflow 1973 entry. The Lean files and build were not inspected or run here."
status: "Working paper with a human exposition on arXiv and a Lean formalization; no journal refereeing. Scientific American (2026-09-24) quotes a mathematician as seeing an emerging consensus that the construction is plausible."
domain: "Differential geometry"
plate_url: "https://aimath.lookmom.art/v2/#sphere6_complex"
dossier_url: "https://aimath.lookmom.art/v2/papers/sphere6_complex.md"
mcp_resource: "aimath://paper/sphere6_complex"
---

# A complex structure on the six-sphere (Plate 27, "Complex Six-Sphere")

One-line result: A compact complex threefold fibred by complex 2-tori over $\mathbb{P}^1$ is constructed and shown to be diffeomorphic to $S^6$, answering the Hopf problem affirmatively.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 27 (v2 sequence) |
| Plate title | Complex Six-Sphere |
| Date | 2026-08-23 (announcement) |
| Lab / system | Anthropic / Claude |
| Field | Differential geometry |
| Venue / form | 108-page working paper; arXiv exposition |
| DOI | none |
| arXiv (exposition) | 2609.38442 |
| Peer review | none (not journal-refereed) |
| Full text · working paper | https://alpo.ge/s6.pdf |
| Human exposition | https://arxiv.org/abs/2609.38442 |
| Lean 4 repository | https://github.com/plby/HopfProblem |
| Source guide | https://alpo.ge/s6.pdf#page=2 — Theorem and Setup on pp. 1-2, abstract and contents on p. 3. Engel's arXiv paper (https://arxiv.org/pdf/2609.38442) has Figure 1 (rational elliptic surface, caption p. 4) and Figure 2 (tiling of the plane, p. 7); these are his figures, not the manuscript's. Text extraction only; images not inspected. |
| Press report | https://www.scientificamerican.com/article/ai-solves-79-year-old-math-mystery-of-six-dimensional-spheres |
| Authors (credited) | Claude, Levent Alpöge |

## Abstract & Main Result

The Hopf problem asks whether the six-dimensional sphere $S^6$ admits a complex structure. Borel and Serre (1953) showed that the only spheres admitting an almost complex structure are $S^2$ and $S^6$; $S^2=\mathbb{P}^1$ admits a complex structure, and $S^6$ has an almost complex structure from the octonions that is not integrable. Engel's paper says the problem has acquired a certain notoriety. The manuscript constructs a $(3,4,\infty)$ modular family of complex 2-tori over the projective line, completes it at three special points, and shows the resulting compact complex threefold $X$ is simply connected with the integral homology of $S^6$, hence diffeomorphic to $S^6$; $X$ fibres holomorphically over $\mathbb{P}^1$. The manuscript states that $X$ contradicts Corollary 2.3 of an earlier paper by Campana, Demailly and Peternell, and its Section 10 locates where the two accounts diverge. Engel describes the result as a one-parameter family of compact complex threefolds diffeomorphic to $S^6$.

## Formal Mathematical Statements

**Theorem.** There is a compact complex 3-manifold diffeomorphic to $S^6$.

The manuscript's Theorem states that $X$ is a compact connected complex 3-manifold with a surjective holomorphic map $f:X\to\mathbb{P}^1$ whose fibres over the complement of three points are complex 2-tori; the fibre over $p_0$ is a reduced irreducible normal-crossings rational surface (a degree-six del Pezzo surface with opposite sides of its hexagon identified, Euler number 2); the fibres over $p_1,p_2$ are multiple, of multiplicities 3 and 4; $\pi_1(X)\cong\mathbb{Z}/|12\ell_0-4\ell_1-3\ell_2|$, which is trivial for the choice $(\ell_0,\ell_1,\ell_2)=(0,1,-1)$; the algebraic dimension is 1.

Engel's outline (his Section 1.2): start with a rational elliptic surface with singular fibres of Kodaira types $IV^*$, $III$, $I_1$; form a principal $\mathbb{G}_m$-bundle from a line bundle on it, quotient by a lift of translation along a section, and fill the fibre over $\infty$ by a Mumford construction.

## Proof & Construction Architecture

1. Construct the family of complex 2-tori over the punctured orbifold curve with monodromy given by the $(3,4,\infty)$ triangle group acting on a rank-four lattice.
2. Fill in the three special fibres: Kodaira logarithmic transforms at the two elliptic points and Mumford's toric degeneration at the cusp.
3. Compute $\pi_1$ by van Kampen and the integral homology by the Leray spectral sequence; the manuscript's formula for $\pi_1$ depends on integers $\ell_0,\ell_1,\ell_2$ and is trivial for suitable choices.
4. Conclude that the threefold is a simply connected homology sphere, hence diffeomorphic to $S^6$.

The manuscript states that the algebraic dimension of $X$ is 1, that $f$ is the algebraic reduction, and that the very general fibre has algebraic dimension 0.

## Formalization & Verification Status

- The Lean 4 repository plby/HopfProblem states (README) that it formalizes the six-sphere admitting a complex manifold structure compatible with its standard topology, with a Comparator setup and a statement adapted from the Formal Conjectures MathOverflow 1973 entry. Scientific American credits Boris Alexeev of OpenAI with the formalization. I did not inspect the Lean statement or run the build, so whether it matches the intended claim is not confirmed here.
- Engel's arXiv paper (2026-09-29) describes the geometric ideas and gives a self-contained proof; it is a human exposition, not a review of the original.
- No journal refereeing is reported.

## In-Browser Witness & Illustration

Studio illustration, not from the paper: the distinction between an almost complex structure and an integrable one. An almost complex structure is a fibrewise rotation $J$ with $J^2=-1$; integrability requires the Nijenhuis tensor to vanish, equivalently that holomorphic charts exist. The standard octonionic $J$ on $S^6$ is not integrable, so a finite computation of the Nijenhuis tensor at sample points cannot exhibit holomorphic charts on all of $S^6$.

## Caveats & Scope Boundaries

- The result is existence of some complex structure on $S^6$, constructed as a threefold not given by the octonionic almost complex structure.
- The 108-page manuscript has not been refereed; Engel's exposition and the Lean repository are the main supports, and neither is a journal review.
- Sources read as extracted text only: pages 1-3 of the manuscript (plus a search of the whole text for figure captions, which found none); Section 7 onward was not read. The manuscript's own author line is not visible in the extracted text.
- The announcement and Lean-repository dates in the front matter come from the catalog and from Scientific American (2026-08-23 post; 2026-08-27 Engel note), not from the X post itself.

## BibTeX

```bibtex
@misc{Alpoge2026S6,
  author = {Alp{\"o}ge, Levent and {Claude (Anthropic)}},
  title  = {A compact complex threefold fibred by tori over the projective line, and the six-sphere},
  year   = {2026},
  url    = {https://alpo.ge/s6.pdf}
}
```
