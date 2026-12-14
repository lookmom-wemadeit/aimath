---
id: "quantum_lattices"
plate: 55
title: "Reciprocal Grids"
paper_title: "Galactic quasi-polynomial quantum algorithms for integral and module lattices"
paper_url: "https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf"
paper_title_2: "Anthropic announcement of four lattice papers (X post)"
paper_url_2: "https://x.com/AnthropicAI/status/2127538548119339339"
date: "2026-11-30"
date_2: null
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Unreleased Claude model"
ai_role: "Anthropic states that the results were found with unreleased Claude models; the repository README says an internal research Claude model discovered them and AI models wrote the Lean formalization."
releases:
  - {"date":"2026-11-16","event":"Anthropic shares the results with several members of the Cryptography Incident Review Group (per the group's statement); the announcement adds that a draft also went to the US government"}
  - {"date":"2026-11-30","event":"Announcement on X, statement by the Cryptography Incident Review Group, and release of four papers with a Lean 4 formalization"}
authors:
  - "Anthropic"
venue: "Anthropic research paper (PDF, dated November 2026) in the anthropics/formal-math repository, with a Lean 4 formalization; announced on X"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 formalization of the four papers' statements in the same repository, written by AI models; Comparator checks are described in the repository README. Some bounds differ from the printed ones by logarithmic factors and two remarks are not formalized (departures listed in the repository)."
status: "Released research paper with an initial assessment by an outside group; no journal peer review reported."
domain: "Lattice-based cryptography"
plate_url: "https://aimath.lookmom.art/v2/#quantum_lattices"
dossier_url: "https://aimath.lookmom.art/v2/papers/quantum_lattices.md"
mcp_resource: "aimath://paper/quantum_lattices"
source_url: "https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf#page=3"
source_locator: "Paper 1 PDF: abstract p. 1, Overview p. 3, Limitations p. 13; main-text figures are Figure 1 (p. 12), Figure 10.1 (p. 54) and Figure 16.1 (p. 105). Papers 2 to 4 and the Lean files were not read."
---

# Galactic quasi-polynomial quantum algorithms for integral and module lattices (Plate 55, "Reciprocal Grids")

One-line result: Quantum algorithms with quasi-polynomial running time $2^{\log^{O(1)} m}$ that sample discrete Gaussians on duals of integral lattices and, for module lattices of polylogarithmic rank over power-of-two cyclotomic rings, approximate SVP, SIVP and CVP within a factor $O(kn)$; the paper calls them galactic and not practical for ML-KEM or ML-DSA parameters.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 55 of 65 |
| Plate title | Reciprocal Grids |
| Plate date | 2026-11-30 (X post timestamp, UTC; the Wikipedia list gives 1 December 2026) |
| Lab / system | Anthropic / unreleased Claude model (Anthropic is both lab and model provider) |
| Field | Lattice-based cryptography |
| Venue / form | Paper 1 of 4 in the formal-math lattices repository (dated November 2026); announcement on X |
| DOI | none |
| arXiv | none |
| Peer review | No journal peer review reported. Initial assessment by the Cryptography Incident Review Group, dated 30 November 2026 |
| Paper | https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf |
| Full text · primary link | https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf |
| Announcement | https://x.com/AnthropicAI/status/2127538548119339339 |
| Repository and Lean 4 formalization | https://github.com/anthropics/formal-math/tree/main/lattices |
| Outside assessment | https://cirg.org/statements/1/ |
| Source guide | https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf#page=3 : Overview of results p. 3 and Tables 1 and 2 pp. 6 to 7; Limitations p. 13. Main-text figures in this PDF: Figure 1, dependence of the main statements of Parts 1 to 4 (p. 12); Figure 10.1, an orthogonal-basis example with its slope plot (p. 54); Figure 16.1, a schematic of bounds in Part 3 (p. 105). Linked, not reproduced. Papers 2 to 4 and the Lean source were not inspected. |
| Authors (credited) | Anthropic |

Status sources: the announcement thread, the repository README, and the Cryptography Incident Review Group statement. The X announcement text was read on its public page; the post carries no figure that was inspected for this dossier.

## Abstract & Main Result

The paper's abstract gives quasi-polynomial-time quantum algorithms for several lattice problems. The main tool samples discrete Gaussians, at widths down to $O(\sqrt m)$, on the dual of any integral lattice of rank $m$. Consequences stated in the abstract: finding an orthonormal basis of any rotation of $\mathbb{Z}^m$; decomposing lattices into indecomposable orthogonal summands; approximating shortest vectors in ideals of cyclotomic fields within polynomial factors; for module lattices of polylogarithmic rank over power-of-two cyclotomic rings, approximating SVP, SIVP and CVP within a factor linear in the dimension; solving random instances of search Module-LWE with short secret and error for suitable polynomial-size moduli; and, for NTRU lattices modulo $q$ with a key of norm below $\sqrt q$, finding the densest rank-one submodule, which contains the key.

The paper states the algorithms are galactic: the running-time bounds are asymptotic and the algorithms are not practical for ML-KEM and ML-DSA parameter sets. Its limitations section gives an example: at rank $m=1024$, one execution of the circuit in its Part 1 decoder prepares about $2^{840}$ copies of a quantum state.

The announcement states that the results have no practical consequences for today's systems, that for real-world key sizes the method is dramatically slower than existing methods, and that it lowers the authors' long-term confidence in structured lattices while raising it for unstructured ones (through the other three papers). The outside group's statement gives the running time for module lattices of rank $k$ over power-of-two cyclotomic rings of degree $n$ as $n^{\mathrm{poly}(k)\log n}$ up to polynomial factors in the input length, and notes that ML-KEM and ML-DSA raise security by increasing the rank $k$ with $n=256$ fixed, whereas the asymptotic gain applies as $n$ grows.

## Formal Mathematical Statements

Definitions as used in the paper. A lattice is integral if all inner products of its vectors are integers. The width of a discrete Gaussian is the number $s$ in $\exp(-\pi\|y\|^2/s^2)$. A bound is quasi-polynomial in $m$ if it is at most $2^{\log^{O(1)} m}$. For a power of two $n$, a module lattice of ring degree $n$ and rank $k$ is a Euclidean lattice of rank $kn$ over $\mathbb{Z}$, with rational inner products, that is a module over $\mathbb{Z}[x]/(x^n+1)$ on which $x$ acts as an isometry.

Statements recorded in the paper's summary (constants and exact hypotheses are in the paper):

- Part 1: search lattice isomorphism for $\mathbb{Z}^m$ (find an orthonormal basis of a lattice isometric to $\mathbb{Z}^m$), and approximate sampling of discrete Gaussians of width at least $C\sqrt m$ on duals of integral lattices of rank $m$.
- Part 2: for module lattices of rank $k\le\log^{O(1)} n$ over $\mathbb{Z}[x]/(x^n+1)$, computation of the canonical filtration and SVP, SIVP, CVP with approximation factors $O(kn)$; search Module-LWE of rank $d\le\log^{O(1)} n$ with $d$ samples, independent secret and error coefficients in $[-\sigma,\sigma]$ with $\sigma\ge1$, modulo primes $q$ with $Cd\sigma^2 n\le q\le 2^n$, for all sufficiently large $n$.
- Part 4: for ideals of degree-$n$ number fields Galois over a totally real subfield, approximate SVP and SIVP within factors $n^{O(1)}$ times the root discriminant.
- Excluded: decoding, sampling, LWE, SIS and lattice isomorphism for general lattices are not treated; the Module-LWE theorems exclude noise ratios $\sigma/q\ge n^{-1/2}$.

## Proof & Construction Architecture

From the paper's overview of methods (not a verification of the proofs):

- Class states. Parts 1 and 5 use a quantum state that is a superposition over bases of a lattice $L$; the state hides the group of automorphisms of $L/2^\kappa N$ induced by isometries of $L$ that preserve a sublattice $N$. Generators of the hidden subgroup are computed from copies of the state using the subgroup-state conversion of Imran and Ivanyos, an analogue of Kuperberg's sieve. A vector of norm less than $1$ in a coset of an integral lattice $\Lambda$ in its dual corresponds to a reflection in this group, which yields decoders; the quantum step of Regev's reduction is applied with this decoder in place of an LWE oracle, and an analogue of Regev's iterative step produces short dual vectors and then discrete Gaussian samples.
- Canonical filtrations. Parts 2 and 3 regard a module lattice over $\mathbb{Z}[x]/(x^n+1)$ as a Hermitian vector bundle over the ring of integers of the maximal real subfield and compute the Stuhler–Grayson canonical filtration (the analogue of the Harder–Narasimhan filtration) using integral forms on Weyl modules, with certificates of polynomial bit length; decoding then follows from an embedding lattice in the style of Kannan.
- Part 4 treats list decoding up to distance one and short vectors in ideals, using sums of Hermitian scaled trace forms. Part 5 treats orthogonal decompositions and isometries, including Barnes–Wall lattices.

## Formalization & Verification Status

- The repository README states that the results were discovered by an internal research Claude model and that the Lean 4 formalization was written by AI models. For all four papers together it lists 132 main statements and 190 further statements checked by the Comparator tool (paper 1: 81 main and 104 further), and says only the challenge statements contain proof placeholders.
- The README states what a reader must trust (the statements and definitions) and that AI readers compared them with the text. The README also states that some printed bounds differ from the Lean ones by logarithmic factors, that a program executing a printed algorithm means it records the printed values and calls, and that two remarks are not formalized. The build and Comparator results are as reported there; this dossier does not report an independent build or proof check.
- The Cryptography Incident Review Group, to whom Anthropic shared the results on 16 November 2026 (the announcement adds that a draft also went to the US government), published an initial assessment on 30 November 2026: it expects improvements to the attack, notes the attack requires large-scale quantum computation and vastly more computation than the best previously known attacks on ML-KEM and ML-DSA, and recommends continuing the transition to post-quantum cryptography. Its footnote also states that AI models were used to help optimize the attack and estimate its cost.
- No journal peer review is reported.

## In-Browser Witness & Illustration

The mathematical distinction the witness must respect: a two-dimensional lattice is a toy for a problem whose difficulty appears only in high dimension. In dimension $2$ the shortest vector is found exactly by Gauss reduction in polynomial time, classically, so nothing drawn at rank $2$ can show the paper's quantum advantage. The algorithms concern rank $m$ growing, and the structured results concern module lattices of degree $n$ a power of two with $n$ growing; ML-KEM and ML-DSA use $n=256$ and grow security by raising the rank $k$, where the paper's bounds give no practical gain.

A discrete Gaussian of width $s$ on a lattice $\Lambda$ assigns weight $\exp(-\pi\|y\|^2/s^2)$ to each $y\in\Lambda$; at width $O(\sqrt m)$ on the dual of an integral lattice this is the object the paper samples. A drawn Gaussian density over a small lattice illustrates the definition, not the quantum circuit, the class state, or the running time. Exact enumeration of short vectors in a small lattice is a classical computation and says nothing about the quasi-polynomial quantum bound. Any primal and dual grid shown here is a studio illustration; it is not one of the paper's figures (Figure 10.1 of the paper concerns a canonical-filtration example, not a primal and dual lattice pair).

## Caveats & Scope Boundaries

- The result is asymptotic and galactic; the paper and announcement state it does not threaten ML-KEM or ML-DSA parameter sets.
- Only integral lattices, module lattices of rank at most polylogarithmic in $n$ over $\mathbb{Z}[x]/(x^n+1)$, and ideals of the fields described are covered; general lattices, LWE, SIS and the general lattice isomorphism problem are not treated.
- The Module-LWE statements are search versions with short secret and error and exclude large noise ratios.
- The Wikipedia list records the date as 1 December 2026; the X post is timestamped 30 November 2026 (UTC).

## BibTeX

```bibtex
@misc{Anthropic2026GalacticLattices,
  author = {{Anthropic}},
  title  = {Galactic quasi-polynomial quantum algorithms for integral and module lattices},
  year   = {2026},
  month  = nov,
  note   = {Paper 1 of four on lattices, with a Lean 4 formalization; announced 30 November 2026},
  url    = {https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf}
}
```
