---
id: "strassen_euclidean"
plate: 48
title: "Euclidean Spectrum"
source_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=2"
source_locator: "Theorem 1.1 and Fig. 1 (p. 2); proof-outline Fig. 2 (p. 4); Fig. 3 (p. 17), Fig. 4 (p. 42), Fig. 5 (p. 45), Fig. 6 (p. 61), Fig. 7 (p. 76). 86-page PDF read in extracted text through Sec. 3; figure captions located by search; Parts II-III proofs not read in detail."
paper_title: "Euclidean geometry in the asymptotic spectrum of tensors"
paper_url: "https://raw.githubusercontent.com/openai/math/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf"
paper_title_2: null
paper_url_2: null
date: "2026-11-24"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "Unnamed internal OpenAI model"
ai_role: "The OpenAI repository README states the manuscripts were produced by an unnamed internal OpenAI model, with a few hours of compute per result, and describes them as raw research data rather than polished academic papers."
releases:
  - {"date":"2026-11-24","event":"86-page preprint dated 24 November 2026, released in the openai/math repository with a Lean scope note for its paper group"}
authors:
  - "OpenAI"
venue: "86-page OpenAI working paper (openai/math repository)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Partial Lean, per the repository's scope note: Lean constructs prices for finite-dimensional Euclidean sites over every field and proves the mean-width price on a finite-dimensional convex Euclidean chart in a CAT(0) space with jointly convex diagonal prices; the extension to infinite-dimensional Hilbert space is stated there as unformalized. Not re-run here."
status: "Unrefereed preprint; partial Lean formalization."
domain: "Algebraic complexity theory"
plate_url: "https://aimath.lookmom.art/v2/#strassen_euclidean"
dossier_url: "https://aimath.lookmom.art/v2/papers/strassen_euclidean.md"
mcp_resource: "aimath://paper/strassen_euclidean"
---

# Euclidean geometry in the asymptotic spectrum of tensors (Plate 48, "Euclidean Spectrum")

One-line result: A preprint reports a family of "prices" for tensors with indices placed in a real Hilbert space, in which wires cost Euclidean distance and a diagonal tensor costs the mean width of its index points times $\log_2 q$, producing spectral points of Strassen's asymptotic spectrum.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 48 of 65 (v2 catalog) |
| Plate title | Euclidean Spectrum |
| Plate date | 2026-11-24 |
| Lab / system | OpenAI / internal model |
| Field | Algebraic complexity theory |
| Venue / form | Working paper, 86 pages |
| DOI | none |
| arXiv | none |
| Peer review | none |
| Paper | https://raw.githubusercontent.com/openai/math/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf |
| Full text · primary link | https://raw.githubusercontent.com/openai/math/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf |
| Further source 1 | https://github.com/openai/math/tree/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026 |
| Further source 2 | https://github.com/openai/math/blob/main/README.md |
| Authors (credited) | OpenAI |
| Source guide | https://raw.githubusercontent.com/openai/math/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=2 (Thm 1.1, Fig. 1 on p. 2; Thm 5.3 shared-label formula forced; Thm 1.2 existence of spectral flats); Lean scope: https://github.com/openai/math/blob/main/lean/docs/379.md |
| Figures | Fig. 1 (p. 2) a shared label versus three independent wires on a triangle; Fig. 2 (p. 4) proof-by-contradiction flow; Fig. 3 (p. 17) the two factorizations of Thm 4.1; Fig. 4 (p. 42) one axis of a tile; Fig. 5 (p. 45) signed displacements along tile arrows; Fig. 6 (p. 61) two placements of a supply graph; Fig. 7 (p. 76) two rails on a planar grid. Figures are in the PDF only; none reproduced here. |

Status: an unrefereed preprint in a repository whose README warns that the manuscripts are raw research data. The repository's Lean scope note (lean/docs/379.md) states what is formalized; it was read but the Lean code was not inspected.

## Abstract & Main Result

Theorem 1.1 (the paper's Euclidean prices): over any field $k$ and for any real Hilbert space $K$ there is a compatible assignment of prices $H(T;x)$ to tensors $T$ whose indices are placed at points $x$ in $K$, such that

- a binary wire (a matrix of two indices) costs $\|u-v\|$ for endpoints $u,v$;
- the diagonal (unit) tensor $\Delta_S(q)$ on a finite point set $S$ has $H(\Delta_S(q))=W(S)\log_2 q$, where $W(S)=\sqrt{2\pi}\,\mathbb{E}\max_{s\in S}\langle g,s\rangle$ ($g$ a standard Gaussian vector) is the mean width of the convex hull of $S$ (half the perimeter for a triangle);
- for each finite $S$ of positive diameter there is a spectral point $F_S$ with $H=W(S)\log_2 F_S$.

The paper relates these to earlier spectral points (Strassen's support functionals and the quantum functionals of Christandl, Vrana and Zuiddam) and shows the shared-label formula is forced on Euclidean flats (its Theorem 5.3). Its abstract says companion papers use these costs for arithmetic-circuit lower bounds and a sunflower bound; the matrix multiplication exponent preprint is one of them.

## Formal Mathematical Statements

The asymptotic spectrum of tensors (Strassen) is the set $\Delta$ of monotone, multiplicative, additive, normalized maps $F$ on tensors under the restriction preorder, with $F(\langle q\rangle)=q$ for the diagonal unit tensor $\langle q\rangle$. Strassen's duality theorem expresses the asymptotic rank (and the asymptotic subrank) as an extremum of $F(T)$ over $\Delta$. A tensor network is a contraction pattern in which tensors are joined by wires. The paper's Hilbert-space prices give an explicit family of members of $\Delta$ indexed by point configurations; the displayed mean-width formula above is the key computation.

## Proof & Construction Architecture

Per the introduction (Sec. 1.3), the proof has two questions: which tensor prices a Euclidean flat in a spectral space forces, and why such flats exist in every dimension (Theorem 1.2). Part I derives the geometry from the algebra: wire prices satisfy the triangle inequality, sites can be inserted along an interval (Theorem 3.1), an exterior-algebra identity makes prices convex along motions of indices, and a crossing identity gives nonpositive curvature in Alexandrov's sense (Theorem 4.3). The shared-label price on a flat is then determined by approximating support functions of polytopes by triangle ones (Sec. 5), and Sec. 6 builds one isometry-invariant system on a Hilbert space. Parts II-III prove existence of flats by contradiction from a largest flat dimension (cube exclusion, Sec. 7), through compressing wire networks with tagged-permutation gates and a diagonal argument (Fig. 2 on p. 4 is the paper's own outline). The repository's Lean scope note says that on a finite-dimensional convex Euclidean chart in a CAT(0) space with jointly convex diagonal prices Lean proves the mean-width formula, and that the paper's infinite-dimensional Hilbert extension is unformalized.

## Formalization & Verification Status

- Partial Lean formalization as described in the repository's scope notes for this paper group and for the matrix multiplication exponent; these are the repository's own statements and were not re-run here.
- The preprint is not refereed; no independent expert verification is reported in the sources read.
- The README says the collection holds results at different stages of verification and that about 42 percent of top-line results across the whole repository are formalized.

## In-Browser Witness & Illustration

The mathematical distinction to display is between three length measures on points of a finite set $S$ in Euclidean space: a wire joining two points costs their distance; a diagonal tensor on three or more points does not cost a sum of edge lengths but the mean width of the convex hull, which for two points $u,v$ equals $\|u-v\|$ (consistent with the wire cost) and for a triangle is half its perimeter. For a small point set the mean width can be computed exactly as the normalized Gaussian average of the support function of $S$. A picture illustrates this definition only; it does not construct a spectral point, which needs the multiplicativity, additivity and monotonicity checks of the paper.

## Caveats & Scope Boundaries

- The theorem produces points of the asymptotic spectrum; it is not itself a matrix multiplication bound. The $9/4$ result is a separate preprint.
- The Lean statement covers a finite-dimensional case. The infinite-dimensional Hilbert statement rests on the paper's written proof.
- Unrefereed, with a repository-level caveat from its own README.
- The preprint is dated 24 November 2026 and credited to "OpenAI"; the README says the repository's manuscripts come from an unnamed internal model.

## BibTeX

```bibtex
@misc{OpenAI2026Euclidean,
  author = {{OpenAI}},
  title  = {Euclidean geometry in the asymptotic spectrum of tensors},
  year   = {2026},
  month  = nov,
  note   = {Preprint dated 24 November 2026},
  url    = {https://github.com/openai/math/tree/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026}
}
```
