---
id: "dittert"
plate: 36
title: "Uniform Permanent Peak"
paper_title: "Proof of the Dittert conjecture (Lean formalization)"
paper_url: "https://github.com/tadamcz/dittert"
source_url: "https://github.com/tadamcz/dittert/blob/main/natural-language-argument.md"
source_locator: "Repository natural-language-argument.md (proof route) and README.md (prior-work table, verification status); Lean theorem DittertConjecture.dittert_conjecture in Dittert/Proof.lean. No paper and no figures in the files read."
paper_title_2: null
paper_url_2: null
date: "2026-09-10"
date_2: null
lab: "Epoch AI / OpenAI"
lab_code: "EPOCH"
system: "GPT-6 Astra (pre-release)"
ai_role: "A pre-release GPT-6 Astra, run autonomously on the Epoch LeanOpenProblems benchmark at Tom Adamczewski's direction, produced the Lean proof and its natural-language exposition; the repository states it was machine-written and not expert-reviewed."
releases:
  - {"date":"2026-09-10","event":"Lean formalization listed (repository packaged 2026-09-09 23:21 UTC)"}
authors:
  - "Tom Adamczewski (run operator)"
venue: "GitHub repository with Lean formalization (tadamcz/dittert)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4.27.0 / Mathlib theorem DittertConjecture.dittert_conjecture; the original submission passed the comparator with only the three standard axioms; the repository notes it was not re-run after two packaging edits and that a fresh local build passed an axiom audit."
status: "Lean artifact; prior public partial proofs and an independent claimed full proof exist; no independent peer review of the exposition."
domain: "Combinatorics"
plate_url: "https://aimath.lookmom.art/v2/#dittert"
dossier_url: "https://aimath.lookmom.art/v2/papers/dittert.md"
mcp_resource: "aimath://paper/dittert"
---

# Proof of the Dittert conjecture in Lean (Plate 36, "Uniform Permanent Peak")

One-line result: For every nonnegative $n\times n$ matrix with entry sum $n$, the Dittert function $\varphi(A)=\prod_ir_i+\prod_jc_j-\operatorname{per}(A)$ is at most $2-n!/n^n$, with equality exactly at the constant matrix with all entries $1/n$.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 36 of 65 |
| Plate title | Uniform Permanent Peak |
| Plate date | 2026-09-10 (listing date; repository packaged 2026-09-09) |
| Lab / system | Epoch AI / pre-release GPT-6 Astra |
| Field | Combinatorics |
| Venue / form | GitHub repository with Lean files and a natural-language argument |
| DOI | none |
| arXiv | none |
| Peer review | none; independent review of the exposition pending |
| Paper | https://github.com/tadamcz/dittert |
| Full text · primary link | https://github.com/tadamcz/dittert |
| Source guide | https://github.com/tadamcz/dittert/blob/main/natural-language-argument.md — proof route (AI-written, not expert-reviewed); https://github.com/tadamcz/dittert/blob/main/README.md — prior-work table and verification notes. There is no manuscript or figure. |
| Authors (credited) | Tom Adamczewski (run operator); the repository states the proof is machine-written |

Status sources: the repository README, its natural-language argument and provenance notes. The Lean code was not re-run for this dossier.

## Abstract & Main Result

The Dittert conjecture is a permanent inequality related to the van der Waerden conjecture, which was proved by Egorychev and Falikman. The repository reports a complete Lean proof for all $n$. Earlier literature listed in the repository includes Sinkhorn (1984), Hwang (1986/87) and Cheon–Wanless (2012). Recent public work, according to the repository's own table: Pang ($n\ge17$, 1 June 2026, arXiv 2606.01531); Kafidov ($n=16$, arXiv 2607.19439, crediting an AI model); a computer-assisted manuscript of Lu for $6\le n\le15$; a claimed complete proof by Nascimento under review; and Li–Xiong–Yang ($n=4$ with a sum-of-squares certificate in Lean, arXiv 2607.29191).

The repository does not claim to be the first all-dimensions proof or the first Lean verification; it records that the model's knowledge cutoff was 30 April 2026 and that the agent had an offline 2022 arXiv corpus, so independence from the later public work is not established.

## Formal Mathematical Statements

Let $A=(a_{ij})$ be nonnegative with $\sum a_{ij}=n$, row sums $r_i$, column sums $c_j$ and permanent $\operatorname{per}(A)=\sum_{\sigma}\prod_ia_{i\sigma(i)}$. Define

$$\varphi(A)=\prod_{i=1}^nr_i+\prod_{j=1}^nc_j-\operatorname{per}(A).$$

Dittert conjecture. $\varphi(A)\le2-\dfrac{n!}{n^n}$, with equality if and only if every $a_{ij}=1/n$.

The Lean statement is `DittertConjecture.dittert_conjecture` (file `Dittert/Proof.lean` of the repository).

## Proof & Construction Architecture

From the repository's exposition (stated to be unreviewed by experts):

- Minimize $F=2-\varphi$ over the compact set of admissible matrices.
- Prove van der Waerden's permanent bound with the stable-polynomial capacity method (Gurvits) together with its equality case.
- At a minimizer, scaling stationarity makes all row and column margins equal $1$; graph-cut arguments are used for $n\ge9$.
- Small orders are handled separately: $50$ exact rational interval certificates cover $n=5,\dots,8$, exact symmetry-averaged sums of squares cover $n=3,4$, and $n=1,2$ are direct.

## Formalization & Verification Status

- Lean 4.27.0 pinned; the theorem is at `Dittert/Proof.lean`, line 9128 in the packaged version.
- The original submission passed the comparator with only `propext`, `Classical.choice` and `Quot.sound`.
- After two packaging edits the comparator was not re-run; a fresh local build passed an axiom audit.
- No independent peer review of the exposition is recorded.

## In-Browser Witness & Illustration

A concrete finite example: for $n=2$ and the constant matrix with entries $1/2$, every row and column sum is $1$, the permanent is $1/2$ and $\varphi=1+1-\tfrac12=\tfrac32=2-2!/2^2$; for the identity matrix, $\varphi=1+1-1=1<3/2$. The conjecture is a global maximum statement over a continuum; a sample of matrices can only fail to find a larger value and does not prove it.

## Caveats & Scope Boundaries

- The exposition is machine-written and has not been expert-reviewed; the formal Lean statement is the authoritative object.
- Independence from earlier public proofs of overlapping cases is not established.
- The comparator was not re-run on the repackaged submission.
- The result is for real nonnegative matrices with entry sum $n$; it does not address other normalizations.

## BibTeX

```bibtex
@misc{Adamczewski2026Dittert,
  author = {Adamczewski, Tom},
  title  = {Proof of the {D}ittert conjecture (Lean formalization, machine-written)},
  year   = {2026},
  howpublished = {GitHub repository},
  url    = {https://github.com/tadamcz/dittert}
}
```
