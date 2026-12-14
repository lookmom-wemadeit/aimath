---
id: "hadwiger_cover_3d"
plate: 53
title: "Eight Homothetic Shells"
source_url: "https://arxiv.org/pdf/2611.32334#page=3"
source_locator: "Theorem 1.1 (p. 2); Fig. 1.1, the 2+6 illumination scheme (p. 3); AI disclosure (p. 3). Figures 2.1-2.2 (pp. 5-6), 3.1 (p. 7), 3.2 (p. 9), 3.3 (p. 10), 3.4 (p. 12), 3.5 (p. 13), read in extracted text of the v3 PDF through p. 13; later pages and appendices not read. Lean files are arXiv ancillary files, not inspected here."
paper_title: "Hadwiger's Covering Conjecture in Three Dimensions"
paper_url: "https://arxiv.org/abs/2611.32334"
paper_title_2: null
paper_url_2: null
date: "2026-11-24"
date_2: "2026-11-25"
lab: "Google / UIUC"
lab_code: "GOOGLE"
system: "Gemini 4 Carbon"
ai_role: "The paper's AI disclosure says an experimental Google harness on Gemini 4 Carbon discovered the proof with minimal human steering from two authors, and an agentic harness on Gemini 4 Carbon produced the Lean 4 formalization; the three authors verified the mathematics and prepared the presentation."
releases:
  - {"date":"2026-11-24","event":"arXiv v1 submitted"}
  - {"date":"2026-11-25","event":"arXiv v2 revised, with Lean 4 ancillary files"}
  - {"date":"2026-11-27","event":"arXiv v3 revised"}
authors:
  - "Dror Aiger"
  - "Sariel Har-Peled"
  - "Goran Zuzic"
venue: "arXiv preprint (math.MG) with Lean 4 ancillary files"
doi: null
arxiv: "2611.32334"
peer_reviewed: false
formalization: "Lean 4 (Lean 4.33.1, Mathlib v4.33.1), 34 files; reported zero sorry and only the standard axioms; a short challenge file states the theorem with no custom definitions."
status: "Preprint with a Lean formalization; not refereed."
domain: "Convex geometry"
plate_url: "https://aimath.lookmom.art/v2/#hadwiger_cover_3d"
dossier_url: "https://aimath.lookmom.art/v2/papers/hadwiger_cover_3d.md"
mcp_resource: "aimath://paper/hadwiger_cover_3d"
---

# Hadwiger's Covering Conjecture in Three Dimensions (Plate 53, "Eight Homothetic Shells")

One-line result: Every convex body in $\mathbb{R}^3$ can be covered by eight smaller positive homothetic copies of itself, which resolves Hadwiger's covering conjecture in dimension three.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 53 of 65 (v2 catalog) |
| Plate title | Eight Homothetic Shells |
| Plate date | 2026-11-24 (arXiv v1); v2 on 2026-11-25; v3 on 2026-11-27 |
| Lab / system | Google / University of Illinois / Gemini 4 Carbon |
| Field | Convex geometry |
| Venue / form | arXiv preprint with Lean 4 ancillary files |
| DOI | none |
| arXiv | 2611.32334 (math.MG) |
| Peer review | none |
| Paper | https://arxiv.org/abs/2611.32334 |
| Full text · primary link | https://arxiv.org/pdf/2611.32334 |
| Further source 1 | https://arxiv.org/src/2611.32334v2/anc/README.txt |
| Further source 2 | https://research.google/pubs/hadwigers-covering-conjecture-in-three-dimensions |
| Authors (credited) | Dror Aiger, Sariel Har-Peled and Goran Zuzic |
| Source guide | https://arxiv.org/pdf/2611.32334#page=3 (Thm 1.1 on p. 2; Fig. 1.1 and AI disclosure on p. 3); Lean ancillary files: https://arxiv.org/src/2611.32334v2/anc/README.txt (not inspected here) |
| Figures | Fig. 1.1 (p. 3) the 2+6 illumination scheme; Fig. 2.1 (p. 5) illumination and covering; Fig. 2.2 (p. 6) a square pyramid and its central symmetral; Fig. 3.1 (p. 7) covering a short arc; Fig. 3.2 (p. 9) segment-free directions; Fig. 3.3 (p. 10) mean width in John's position; Fig. 3.4 (p. 12) polyhedral shadow-boundary average; Fig. 3.5 (p. 13) length transfer. Pages are from the v3 PDF (stamped 27 Nov 2026, title-page date 30 November 2026); figures are in the PDF only and none are reproduced here. Later pages were not read. |

Status: a preprint with a Lean 4 formalization published as arXiv ancillary files. Not refereed. The v3 PDF's title-page date (30 November 2026) is later than its arXiv stamp (27 Nov 2026).

## Abstract & Main Result

Theorem 1.1: let $K\subset\mathbb{R}^3$ be a compact convex set with nonempty interior. There exist a scalar $\lambda\in(0,1)$ and translation vectors $v_1,\dots,v_8\in\mathbb{R}^3$ with

$$K\subseteq\bigcup_{i=1}^{8}(\lambda K+v_i).$$

In particular $c(K)\le 8$, where $c(K)$ is the smallest number of smaller positive homothetic copies covering $K$. Hadwiger and, independently, Gohberg and Markus conjectured $c(K)\le 2^d$ in $\mathbb{R}^d$, with equality only for affine cubes. The planar case is due to Levi; before this paper the best bound in $\mathbb{R}^3$ was $c(K)\le14$ (Prymak), following $34$ and $20$ (Lassak) and $16$ (Papadoperakis).

## Formal Mathematical Statements

An affine cube (an invertible affine image of $[0,1]^d$) has $c(K)=2^d$, since a smaller positive homothet can contain at most one of its $2^d$ vertices. Boltyanski's equivalent formulation uses illumination: $c(K)$ equals the smallest number of nonzero directions $u_1,\dots,u_m$ such that for every boundary point $x\in\partial K$ some open ray $\{x+tu_i:t>0\}$ meets $\operatorname{int}K$. The central symmetral of $K$ is $\Delta=\tfrac12(K-K)$, with norm $\|\cdot\|_\Delta$. The shadow boundary $\operatorname{sh}(K,\xi)$ for a unit direction $\xi$ is the set of boundary points where a line parallel to $\xi$ is tangent to $K$.

## Proof & Construction Architecture

As described in the paper (v3):

1. Use Boltyanski's illumination form, which is affine-invariant. For any unit direction $\xi$, the directions $\pm\xi$ illuminate every boundary point outside the shadow boundary $\operatorname{sh}(K,\xi)$.
2. For almost every $\xi$ (a theorem of Ewald et al.) no segment of $\partial K$ is parallel to $\xi$, so $\operatorname{sh}(K,\xi)$ is a simple closed curve; six further directions are left for it.
3. Any boundary arc of $\Delta$-length strictly less than $2$ fits inside a smaller positive homothet of $K$ (Lemma 3.1, even when $K$ is asymmetric) and is therefore illuminated by one direction. It suffices to find a segment-free $\xi$ whose shadow boundary has $\Delta$-length strictly less than $12$, so it can be split into six arcs.
4. Place $\Delta$ in John's position, so $\|\cdot\|_\Delta\le\|\cdot\|_2$. By Schechtman-Schmuckenschlager and Barthe the mean width satisfies $w(\Delta)\le3$ with equality only for affine cubes; affine cubes are handled directly. Cauchy's perimeter formula shows that the average Euclidean length of $\operatorname{sh}(P,\xi)$ over $\xi$ is $4w(P)$ for polytopes, and the bound $4w(\Delta)<12$ is transferred to $K$ via outer polytopes and lower semicontinuity of curve length.

The count is $2+6=8$ directions. The paper remarks that the argument stops at $8$ because of nearly cubical bodies, and leaves open whether $c(K)\le7$ for every convex body in $\mathbb{R}^3$ other than an affine cube. It does not extend to $\mathbb{R}^4$, where the shadow boundary is a $2$-dimensional sphere.

## Formalization & Verification Status

- Per the dossier's earlier reading of the arXiv ancillary bundle README (not re-inspected in this pass; Lean was not re-run), the v2 bundle contains a Lean 4 formalization (Lean 4.33.1 with Mathlib v4.33.1): 34 `.lean` files, 13,725 total lines, zero `sorry`, standard axioms only (`propext`, `Classical.choice`, `Quot.sound`). `Challenge.lean` is an 18-line standalone statement `hadwiger_covering_3d` with no custom definitions, and `ChallengeAudit.lean` records equivalence to non-uniform ratios and sharpness on $[0,1]^3$. The bundle includes a configuration for the `comparator` tool and a static check script.
- The paper's AI disclosure states that an agentic harness on Gemini 4 Carbon produced the formalization.
- The preprint is not refereed. No external verification was performed for this dossier beyond reading the paper and the bundle's description.

## In-Browser Witness & Illustration

A cube in $\mathbb{R}^3$ is the extremal case: a smaller positive homothet of $[0,1]^3$ can contain at most one of the eight vertices, so eight copies are needed and suffice, giving $c([0,1]^3)=8$. The paper cites that every smooth convex body in $\mathbb{R}^d$ satisfies $c(K)\le d+1$, so $c(K)\le4$ in $\mathbb{R}^3$. The distinction to display is between a smooth body (at most $4$) and a cube (exactly $8$), with the theorem asserting that no convex body in $\mathbb{R}^3$ needs more than $8$. Computing one cover for one body is a finite check; the theorem is the claim for all convex bodies in $\mathbb{R}^3$, which is proved by the illumination argument above, not by examples.

## Caveats & Scope Boundaries

- The result is for $\mathbb{R}^3$ and the bound $8$; it says nothing new for $\mathbb{R}^d$, $d\ge4$, and does not prove the stronger claim that non-cubes need at most $7$.
- The Lean file checks the formal statement stated in `Challenge.lean`; its match with the informal conjecture is a reading task.
- Not refereed. The date convention for this plate: the arXiv first submission is 2026-11-24; the revision of 2026-11-25 added the Lean files.

## BibTeX

```bibtex
@misc{AigerHarPeledZuzic2026Hadwiger,
  author = {Aiger, Dror and Har-Peled, Sariel and {\v{Z}}u{\v{z}}i{\'c}, Goran},
  title  = {Hadwiger's Covering Conjecture in Three Dimensions},
  year   = {2026},
  eprint = {2611.32334},
  archivePrefix = {arXiv},
  primaryClass = {math.MG},
  url    = {https://arxiv.org/abs/2611.32334}
}
```
