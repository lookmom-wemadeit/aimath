---
id: "quantum_ip"
plate: 47
title: "Entangled Verifier"
source_url: "https://arxiv.org/pdf/2611.31236#page=4"
source_locator: "Theorem 1.1 (p. 2); proof overview with Fig. 1 (local consistency, Watrous) and Fig. 2 (global consistency, this work) on p. 4; Table 1 on p. 7; AI disclosure in the acknowledgments. Read from the v2 PDF (11 Dec 2026); Sections 3 onward read only for figure and disclosure search."
paper_title: "Two messages suffice for quantum interactive proof systems"
paper_url: "https://arxiv.org/abs/2611.31236"
paper_title_2: null
paper_url_2: null
date: "2026-11-23"
date_2: null
lab: "Independent academic author (EPFL); OpenAI models used as tools"
lab_code: "INDEPENDENT"
system: "Large language model tools; the acknowledgments credit access to OpenAI models through the ChatGPT for Academic Researchers program"
ai_role: "The author-written disclosure says large language model tools were used interactively at all stages of preparing the manuscript, from exploratory research to exposition; the author substantially revised the final manuscript and remains solely responsible for all mathematical claims, proofs, references and conclusions. OpenAI is credited only for model access, not as an author."
releases:
  - {"date":"2026-11-23","event":"arXiv preprint 2611.31236 (v1) listed as published"}
  - {"date":"2026-12-11","event":"arXiv version v2 stamped on the PDF"}
authors:
  - "Yupan Liu"
venue: "arXiv preprint (quant-ph, cs.CC)"
doi: null
arxiv: "2611.31236"
peer_reviewed: false
formalization: "None; a conventional mathematical proof."
status: "Preprint; not yet peer reviewed."
domain: "Quantum complexity theory"
plate_url: "https://aimath.lookmom.art/v2/#quantum_ip"
dossier_url: "https://aimath.lookmom.art/v2/papers/quantum_ip.md"
mcp_resource: "aimath://paper/quantum_ip"
---

# Two messages suffice for quantum interactive proof systems (Plate 47, "Entangled Verifier")

One-line result: The preprint proves that every quantum interactive proof system can be parallelized to two messages, giving $\mathrm{qq\text{-}QAM}=\mathsf{QIP}(2)=\mathsf{QIP}=\mathsf{PSPACE}$.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 47 of 65 (v2 catalog) |
| Plate title | Entangled Verifier |
| Plate date | 2026-11-23 (arXiv submission) |
| Lab / system | Independent author (EPFL); LLM tools used, with access to OpenAI models via an academic program |
| Field | Quantum complexity theory |
| Venue / form | arXiv preprint |
| DOI | none |
| arXiv | 2611.31236 |
| Peer review | none yet |
| Paper | https://arxiv.org/abs/2611.31236 |
| Full text · primary link | https://arxiv.org/pdf/2611.31236 |
| Further source 1 | https://yupanliu.info/papers-by-release-year |
| Authors (credited) | Yupan Liu |
| Source guide | https://arxiv.org/pdf/2611.31236#page=4 (Thm 1.1 on p. 2; proof overview, Figs. 1 and 2 on p. 4; Table 1 on p. 7; disclosure in the acknowledgments) |
| Figures | Fig. 1 (p. 4) local consistency of sum-check claims in the earlier three-message system; Fig. 2 (p. 4) global consistency in this paper; Table 1 (p. 7) the three types of response sets in the O(log n) response proof system. These are small schematic diagrams in the PDF; none reproduced here. Version read: v2, dated 11 Dec 2026 on the PDF. |

Status: a preprint whose author states that LLM tools were used at all stages and that he is solely responsible for the content. No journal or Lean verification.

## Abstract & Main Result

Kitaev and Watrous (STOC 2000) showed that quantum interactive proofs can be parallelized to three messages, in contrast with classical interactive proofs. Jain, Ji, Upadhyay and Watrous (JACM 2011) proved $\mathsf{QIP}(3)=\mathsf{QIP}=\mathsf{PSPACE}$. The preprint strengthens this: any quantum interactive proof system can be parallelized to two messages, with the verifier sending halves of EPR pairs ("quantum public coins"), and

$$\mathrm{qq\text{-}QAM}=\mathsf{QIP}(2)=\mathsf{QIP}=\mathsf{PSPACE}.$$

The equality holds also for two restricted variants: $\mathrm{qq\text{-}QAM}[1]$, where the prover's response is a single qubit and whose inverse-polynomial promise gap cannot be made constant unless $\mathsf{BQP}=\mathsf{PSPACE}$, and $\mathrm{qq\text{-}StoqAM}$, where the verifier uses only stoquastic verification after the response.

## Formal Mathematical Statements

A quantum interactive proof with $k$ messages is a protocol between a polynomial-time quantum verifier and an unbounded prover; $\mathsf{QIP}(k)$ is the class of promise problems with such protocols of $k$ messages and completeness $c$, soundness $s$ with $c-s$ at least inverse polynomial. Known: $\mathsf{IP}=\mathsf{PSPACE}$ (Lund-Fortnow-Karloff-Nisan; Shamir) and $\mathsf{QIP}(3)=\mathsf{QIP}=\mathsf{PSPACE}$. Since $\mathsf{QIP}(2)\subseteq\mathsf{QIP}\subseteq\mathsf{PSPACE}$ is classical, the new content is the hardness direction:

$$\mathsf{PSPACE}\subseteq\mathrm{qq\text{-}QAM}\subseteq\mathsf{QIP}(2).$$

The technical problem is Close Image to Uniform (CIUniform): given an efficient sampler, decide whether its image distribution is close to uniform or far from it.

## Proof & Construction Architecture

CIUniform is naturally in the stoquastic version of qq-QAM (Sec. 1.2). The paper shows it is $\mathsf{PSPACE}$-hard by turning the sum-check protocol for true quantified Boolean formulas (Shamir, Shen) into a CIUniform instance: an efficient sampler, built from a one-step sum-check transition on a tuple (round, evaluation point, claimed value), whose image distribution is exactly uniform for some input distribution when the formula is true. Where Watrous's three-message system checks local consistency of successive claims within a transcript (Fig. 1), this construction checks global consistency across rounds (Fig. 2). For false formulas every input distribution leaves the output at an inverse-polynomial total-variation distance from uniform. The verifier then uses the sampler circuit inverse and a SWAP test, with parallel repetition to reach a constant gap. A further construction (Sec. 1.3, Table 1) reduces the prover response to a single qubit while keeping perfect completeness. Quantitative details are in the paper.

## Formalization & Verification Status

- Not formalized; the proof is a conventional paper proof.
- A preprint with no reported independent verification or refereeing.
- The author's disclosure states that LLM tools were used at all stages of preparation and that he is responsible for the claims. This dossier did not verify the proofs.

## In-Browser Witness & Illustration

The theorem concerns complexity classes, so it cannot be checked by finite examples. A finite exhibit can illustrate the protocol shape: the verifier prepares entangled pairs, keeps one half of each and sends the other half; the prover applies an operation and returns a message; the verifier measures. For one EPR pair, measuring both halves in the same basis gives perfectly correlated outcomes, which is the basic entanglement correlation behind "quantum public coins". This illustrates a basic fact, not the PSPACE-hardness argument, and says nothing about completeness or soundness gaps.

## Caveats & Scope Boundaries

- The result concerns promise-problem classes with inverse-polynomial gaps; constant-gap single-qubit variants are explicitly limited by the $\mathsf{BQP}=\mathsf{PSPACE}$ caveat.
- It strengthens the number of messages, not the class: the class is still $\mathsf{PSPACE}$, as known.
- Unrefereed preprint; the AI role is the author's own description. Access to OpenAI models is acknowledged, but the paper does not credit any AI system as an author or as the source of the proof.

## BibTeX

```bibtex
@misc{Liu2026TwoMessages,
  author = {Liu, Yupan},
  title  = {Two messages suffice for quantum interactive proof systems},
  year   = {2026},
  eprint = {2611.31236},
  archivePrefix = {arXiv},
  url    = {https://arxiv.org/abs/2611.31236}
}
```
