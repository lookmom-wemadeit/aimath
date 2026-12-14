---
id: "borsuk_63"
plate: 15
title: "Sixty-Four Corners"
source_url: "https://github.com/maaxgrin/borsuk-63-counterexample/blob/main/borsuk_63_counterexample.pdf"
source_locator: "Proof note (6 pages): Theorem 1 (p. 1), Lemma 1 finite facts (p. 2), Lemmas 3-4 construction (pp. 3-4), Lemmas 5-6 diameter and clique bound (pp. 5-6), Section 7 verification script. The note has no figures or tables in the text read; the Python and Sage verification scripts and certificates were not run or read"
paper_title: "A counterexample to Borsuk's conjecture in dimension 63 (repository with proof note and verification scripts)"
paper_url: "https://github.com/maaxgrin/borsuk-63-counterexample"
paper_title_2: null
paper_url_2: null
date: "2026-05-26"
date_2: null
lab: "Independent (author-posted repository)"
lab_code: "INDEPENDENT"
system: "GPT-5.5 Pro"
ai_role: "The author states that the construction and proof were obtained with assistance from GPT-5.5 Pro. The repository provides a human-readable proof note and an exact verification script; the extent of human versus model contribution is not specified in the sources read."
releases:
  - {"date":"2026-05-26","event":"Repository created on GitHub (last pushed 2026-05-27)"}
authors:
  - "Max Grinsztajn"
venue: "GitHub repository (proof PDF, scripts and certificates)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "No Lean formalization in the repository. The finite computations are checked by an exact script (finite-field and integer-bitset arithmetic) that the author provides, with exported DIMACS graph certificates, an optional Sage check and a CI workflow; the scripts were not independently run."
status: "Author-posted proof note with exact computational verification; not peer reviewed. A later unrefereed claim lowers the dimension further."
domain: "Discrete geometry"
plate_url: "https://aimath.lookmom.art/v2/#borsuk_63"
dossier_url: "https://aimath.lookmom.art/v2/papers/borsuk_63.md"
mcp_resource: "aimath://paper/borsuk_63"
---

# A counterexample to Borsuk's conjecture in dimension 63 (Plate 15, "Sixty-Four Corners")

One-line result: An author-posted note and exact verification scripts claim a set of 321 points in $\mathbb{R}^{63}$ that cannot be split into 64 parts of smaller diameter, lowering the dimension in which Borsuk's conjecture is known to fail from 64 to 63.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 15 of 65 |
| Plate title | Sixty-Four Corners |
| Plate date | 2026-05-26 (repository creation) |
| Lab / system | Independent author / GPT-5.5 Pro assistance (author's statement) |
| Field | Discrete geometry |
| Venue / form | GitHub repository with proof PDF and scripts |
| DOI / arXiv | none |
| Peer review | No |
| Paper | https://github.com/maaxgrin/borsuk-63-counterexample |
| Full text · primary link | https://github.com/maaxgrin/borsuk-63-counterexample |
| Optimization-problems tracker | https://teorth.github.io/optimizationproblems/constants/28a.html |
| Source guide | https://github.com/maaxgrin/borsuk-63-counterexample/blob/main/borsuk_63_counterexample.pdf : the author's 6-page proof note: Theorem 1 on p. 1, the finite model and Lemma 1 (verified finite facts) on pp. 1-2, the standard Euclidean representation (Lemma 2) on pp. 2-3, the codimension-two subspace (Lemma 3) on pp. 3-4, the additional point (Lemma 4) on pp. 4-5, the diameter and clique bound (Lemmas 5-6) on pp. 5-6, computational verification (Section 7) on p. 6. No figures or tables appear in the note's text as read; the repository page has none either. The scripts and certificates were not opened or run. |
| Authors (credited) | Max Grinsztajn |

Source note: the proof note names Max Grinsztajn as author and states that GPT-5.5 Pro assisted; the README and the note were read; the scripts and certificates were not. The repository creation date shown above is the GitHub creation date and could not be seen on the page text read. The tracker page lists a later, still unconfirmed claim in dimension 9; see the caveats.

## Abstract & Main Result

Borsuk (1933) asked whether every bounded set in $\mathbb{R}^d$ can be partitioned into $d+1$ sets of smaller diameter. It is true for $d\le3$ and false for large $d$ (Kahn and Kalai 1993, $d=1325$). The best earlier counterexample dimension was 64 (Jenrich and Brouwer 2014, building on Bondarenko's 65-dimensional example from the $G_2(4)$ graph). The repository claims a counterexample in dimension 63: 321 points in $\mathbb{R}^{63}$ with squared diameter 192 such that every subset of smaller diameter has at most 5 points, so at least $\lceil321/5\rceil=65>64$ parts are needed.

## Formal Mathematical Statements

Let $d_B$ be the least dimension in which Borsuk's conjecture fails. The claim is $d_B\le63$. The $G_2(4)$ graph on 416 vertices is strongly regular with parameters $(416,100,36,20)$ and eigenvalues $100,20,-4$ with multiplicities $1,65,350$, and clique number 5. The matrix $G=96I+24A-6J$ is a Gram matrix of rank 65 for 416 vectors, giving Bondarenko's 65-dimensional example. The note also records that the 320 chosen points are orthogonal to three sums $S_1,S_2,S_3$ over the 32-vertex components of $B$, which span only a two-dimensional space (the source of the codimension-two subspace).

## Proof & Construction Architecture

As described in the repository's note: take the 320 vertices of a set $C$ (the complement of a 96-vertex set $B$ whose induced graph has three 32-vertex components) and use that their vectors are orthogonal to $S_1,S_2,S_3$, the sums over those components; these span a 2-dimensional space, so the points lie in a 63-dimensional subspace. Then adjoin one extra point $p=t z_b$ with $t=(\sqrt{222}-1)/13$ (the positive root of $78t^2+12t=102$), where $z_b$ is the projection of a vertex vector from one component. The result has 321 points in $\mathbb{R}^{63}$ with the stated diameter and clique structure. The note derives the diameter and the clique bound 5 from finite facts about the graph, which it attributes to the accompanying verification script.

## Formalization & Verification Status

- Exact computational verification only: `verify_borsuk63.py` (finite-field and integer-bitset arithmetic), exported certificates with SHA256 hashes, a Sage script and a CI workflow. They were not independently run.
- Not peer reviewed; not formalized in Lean in the repository.
- The optimization-problems tracker lists 63 as "current best" with a separate, asterisked entry for dimension 9 from an OpenAI preprint dated 2026-09-23, which the tracker says awaits confirmation by a second party beyond one reported replay of its Lean files. That claim was not evaluated here.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: a counterexample to Borsuk's conjecture is a finite point set whose diameter and the maximum size of its smaller-diameter subsets can be computed exactly, so the claim is verifiable by computation, but the set sits in 63 dimensions and no planar picture shows it. Borsuk's conjecture is true in dimensions 1 to 3, where a small picture does show a partition into $d+1$ pieces.

## Caveats & Scope Boundaries

- This is a repository, not a refereed paper; the AI's role is as stated by the author.
- "Smallest dimension for which a counterexample is known" is wrong: the smallest failing dimension is unknown (between 4 and 63, or lower if later claims hold).
- The proof depends on finite facts about the $G_2(4)$ graph (parameters, clique number 5, the partition sizes and degrees) that the note says are checked by the author's script; the scripts were not rerun here.

## BibTeX

```bibtex
@misc{Grinsztajn2026Borsuk63,
  author       = {Grinsztajn, Max},
  title        = {A counterexample to {B}orsuk's conjecture in dimension 63},
  year         = {2026},
  howpublished = {\url{https://github.com/maaxgrin/borsuk-63-counterexample}},
  note         = {Repository with proof note and verification scripts; obtained with assistance from GPT-5.5 Pro per the author}
}
```
