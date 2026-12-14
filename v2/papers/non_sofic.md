---
id: "non_sofic"
plate: 20
title: "Unapproximable Group"
paper_title: "Ten advances in mathematics and theoretical computer science (Chapter 3: a non-sofic group)"
paper_url: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf"
paper_title_2: "Ten advances in mathematics and theoretical computer science (announcement)"
paper_url_2: "https://openai.com/index/ten-advances-in-mathematics/"
date: "2026-08-01"
date_2: null
lab: "OpenAI"
lab_code: "OPENAI"
system: "GPT-6 Astra (unreleased)"
ai_role: "OpenAI reports that an internal Astra model produced the arguments, humans prepared the manuscripts with the same model, and the model then formalized each argument in Lean."
releases:
  - {"date":"2026-08-01","event":"OpenAI publishes ten manuscripts and a Lean 4 repository"}
  - {"date":"2026-08-06","event":"OpenAI updates the manuscript PDF"}
  - {"date":"2026-08-03","event":"Sienicki and Sienicki post an audit of the published reviews of the ten results (arXiv:2608.14673; later versions exist and were not compared)"}
authors:
  - "OpenAI"
venue: "OpenAI manuscript collection with Lean 4 repository; not journal-refereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Lean 4 (4.32.0, Mathlib): the ten-proofs repository's NonSoficGroup.lean states that the rank-9 elementary group over the binary Leavitt algebra is not sofic and that a finitely presented non-sofic group exists; a comparator challenge configuration is provided. The Lean build and comparator were not run here."
status: "Lean-certified by the authors; a third-party audit of the published reviews of this chapter reports no substantive error; no journal refereeing."
domain: "Group theory"
plate_url: "https://aimath.lookmom.art/v2/#non_sofic"
dossier_url: "https://aimath.lookmom.art/v2/papers/non_sofic.md"
mcp_resource: "aimath://paper/non_sofic"
source_url: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf#page=97"
source_locator: "Chapter 3, Nonsofic groups exist (book pages 78-94). Figure 1, in Section 3.3, appears on PDF page 97: a block diagram of binary-string cylinders showing the supports of Gamma and J and the prefix replacements u and v. PDF page numbers run about 4 above the printed ones. Chapter 3 has this one figure."
---

# A non-sofic group from the binary Leavitt algebra (Plate 20, "Unapproximable Group")

One-line result: The unit group of the binary Leavitt algebra $L_{\mathbb{F}_2}(1,2)$ is not sofic, so a non-sofic group exists, answering the question of whether every countable group is sofic.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 20 (v2 sequence) |
| Plate title | Unapproximable Group |
| Date | 2026-08-01 (announcement); manuscript updated 2026-08-06 |
| Lab / system | OpenAI / internal Astra model |
| Field | Group theory |
| Venue / form | OpenAI manuscript (Chapter 3, pp. 78–94) with Lean 4 repository |
| DOI | none |
| arXiv | none (audit: 2608.14673) |
| Peer review | none (not journal-refereed) |
| Full text · OpenAI manuscripts | https://cdn.openai.com/pdf/ten-proofs-oai.pdf |
| Source guide | https://cdn.openai.com/pdf/ten-proofs-oai.pdf#page=97 — Chapter 3 (printed pages 78-94). Figure 1 (PDF page 97, in Section 3.3): block diagram of the cylinders [0], [10], [11] and the sets Gamma and J = V_1000, with the prefix replacements u and v. Theorem 1.1 is on PDF page 83 (Introduction); Proposition 2.3 (expander-matching criterion) on PDF pp. 89-90. Whole-collection figures: Chapter 2 Figures 1-4 (binary and spherical codes) and Chapter 10 Figure 1 (graphs J_0 and K_0); Chapters 7, 8 and 9 contain no figure caption in the extracted text. The lines were read from a text extraction, not from page images. |
| Announcement | https://openai.com/index/ten-advances-in-mathematics/ |
| Lean 4 repository | https://github.com/openai/ten-proofs |
| Lean file | https://raw.githubusercontent.com/openai/ten-proofs/main/NonSoficGroup.lean |
| Third-party audit of reviews | https://arxiv.org/abs/2608.14673 |
| Authors (credited) | OpenAI |

## Abstract & Main Result

Chapter 3 defines a countable group as sofic if every finite portion of its multiplication table can be modeled by permutations of a finite set, with errors on an arbitrarily small fraction of points and with nonidentity elements moving almost every point. Gromov introduced the property, Weiss named it, and Pestov highlighted the question of whether every group is sofic. The chapter proves that the unit group $L_{\mathbb{F}_2}(1,2)^{\times}$ of the binary Leavitt algebra is not sofic, and exhibits a finitely generated non-sofic subgroup $G=EL_D(R)\le R^\times$, where $D$ is a nine-word prefix code and $G$ has property (T) by the Ershov–Jaikin-Zapirain theorem. It notes that every sofic group is surjunctive (Gromov, Weiss) and leaves open whether $R^\times$ is surjunctive.

## Formal Mathematical Statements

**Theorem 1.1 (Chapter 3).** The unit group $L_{\mathbb{F}_2}(1,2)^{\times}$ is not sofic.

**Lean statement.** In the repository's NonSoficGroup.lean, `SoficGroups.SourceTopLevelCompressionFinal.binaryLeavittElementaryGroup_not_sofic` states that the elementary group of rank 9 over the binary Leavitt algebra is not sofic, and `exists_finitelyPresented_nonsofic_group` states $\exists G,\ G\text{ finitely presented}\wedge\neg\,\mathrm{Sofic}(G)$. The collection's abstract speaks only of a non-sofic group; the finitely presented form is a consequence stated in the Lean file, not in the Chapter 3 text that was read.

## Proof & Construction Architecture

The chapter builds on Kun's expander decomposition for property-(T) groups (Theorem 2.1 there) and the Kun–Thom centralizer obstruction (Theorem 2.2). Its new ingredient is an expander-matching criterion (Proposition 2.3): for a property-(T) subgroup $\Gamma$ that is compressed into itself by finitely many elements, and a finitely generated subgroup $J$ commuting with $\Gamma$, an expanding sofic approximation would force $J$ to be locally embeddable into finite groups (LEF). In the elementary group over the binary Leavitt algebra, $J$ is a copy of Thompson's group $V$, which is not LEF; that is the contradiction. Section 3 constructs $\Gamma$, $J$ and the prefix replacements $u$ and $v$ (Figure 1).

## Formalization & Verification Status

- The ten-proofs repository (Lean 4.32.0, Mathlib) provides a comparator challenge configuration; its README describes the Lean formalizations and how to run the checks, which were not run here. A text search of NonSoficGroup.lean found no sorry or axiom declaration.
- Sienicki and Sienicki (arXiv:2608.14673) audit 18 published reviews of the ten results rather than reconstructing the proofs; their text reports no confirmed substantive error in Chapter 3 and notes that one review emphasizes matching conventions in imported results.
- That audit cites later work that reuses the mechanism: Fournier-Facio's torsion-free non-sofic group (arXiv:2608.02025) and Kun and Thom's non-sofic generalized wreath products.
- No journal refereeing is reported. OpenAI states it takes responsibility for correctness.

## In-Browser Witness & Illustration

The distinction is between approximability and exact structure. A group is sofic when its multiplication table can be approximated, to any accuracy, by actions on finite sets. For a finite group the approximation is exact (the regular action), so only infinite groups can fail. Asking whether the multiplication relations of a finitely generated group, e.g. a short relation among generators, can be nearly satisfied by permutations of a large finite set illustrates the notion, but a finite computation can only show approximability to a fixed tolerance; it cannot prove non-soficity, which is the content of the theorem.

## Caveats & Scope Boundaries

- The proof is a deep argument over a Leavitt algebra; no finite model captures non-soficity.
- The Lean certificate covers the formal statement of non-soficity; readers should check that its definition of Sofic matches the literature.
- The audit and follow-ups are not journal peer review.

## BibTeX

```bibtex
@misc{OpenAI2026NonSofic,
  author = {{OpenAI}},
  title  = {Ten advances in mathematics and theoretical computer science},
  year   = {2026},
  url    = {https://cdn.openai.com/pdf/ten-proofs-oai.pdf}
}
```
