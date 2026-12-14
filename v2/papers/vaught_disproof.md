---
id: "vaught_disproof"
plate: 65
title: "Same Structure, New Labels"
paper_title: "Vaught's conjecture is false"
paper_url: "https://hexagonmath.org/2612.01919v1"
paper_title_2: "Lean 4 formalization: from an infinitary sentence to a complete first-order theory"
paper_url_2: "https://github.com/MatthewHT/Vaughts-conjecture/"
date: "2026-12-14"
date_2: null
lab: "Independent research group (four mathematicians) / OpenAI model"
lab_code: "INDEPENDENT"
system: "ChatGPT 6.3 Astra (OpenAI model)"
ai_role: "The four credited mathematicians declare that ChatGPT 6.3 Astra, an OpenAI model, primarily generated the ideas, produced the write-up (with slight human edits) and was used to produce the Lean formalization; they state their most significant involvement was to suggest that the infinitary behaviour in Martin's conjecture could be simulated in first-order logic, and the normal form of the infinitary sentences. The paper is not an OpenAI-authored paper."
releases:
  - {"date":"2026-10-10","event":"Ackerman, Freer and Knight post an L_{omega_1,omega} counterexample with a Lean proof (arXiv 2610.15217)"}
  - {"date":"2026-12-11","event":"ChatGPT 6.3 Astra produces a counterexample to Martin's model-theoretic conjecture (per the declaration of AI use)"}
  - {"date":"2026-12-13","event":"ChatGPT shows the infinitary counterexample transfers to first-order logic; paper dated this day"}
  - {"date":"2026-12-14","event":"Preprint version 1 posted on Hexagon with a public Lean 4 formalization"}
authors:
  - "Gabriel Conant"
  - "James Freitag"
  - "Matthew Harrison Trainor"
  - "Caroline Terry"
venue: "Hexagon preprint hexagon:2612.01919v1, with a Lean 4 repository (MatthewHT/Vaughts-conjecture)"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Public Lean 4 formalization of the transfer theorem and of the application to the Ackerman-Freer-Knight sentence; its README states it refutes the perfect-set formulation and lists the build and axiom checks."
status: "Preprint v1 with a public Lean formalization; the Hexagon record labels the text primarily AI-generated with human understanding of some parts, and the authors plan a more readable version; no refereed publication."
domain: "Model theory"
plate_url: "https://aimath.lookmom.art/v2/#vaught_disproof"
dossier_url: "https://aimath.lookmom.art/v2/papers/vaught_disproof.md"
mcp_resource: "aimath://paper/vaught_disproof"
source_url: "https://hexagonmath.org/2612.01919v1"
source_locator: "Hexagon record (abstract, author comments, provenance statement); declaration of AI use on p. 1 and Theorem 1.1 on p. 2 of the 17-page paper. The LaTeX source (hexagon.tex) was searched and contains no figure environments or captions, so the paper has no figures or diagrams."
---

# Vaught's conjecture is false (Plate 65, "Same Structure, New Labels")

One-line result: A complete first-order theory in a countable language with exactly $\aleph_1$ countable models up to isomorphism and no perfect set of pairwise non-isomorphic countable models, obtained by a transfer theorem that turns the Ackerman–Freer–Knight $L_{\omega_1\omega}$ counterexample into a first-order one; this is stated to refute the perfect-set formulation of Vaught's conjecture. The credited authors are four mathematicians who declare that ChatGPT 6.3 Astra, an OpenAI model, produced the argument; it is not an OpenAI-authored paper.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 65 of 65 |
| Plate title | Same Structure, New Labels |
| Plate date | 2026-12-14 (Hexagon version 1; the paper itself is dated 13 December 2026) |
| Lab / system | Independent research group (the four credited mathematicians) / ChatGPT 6.3 Astra, an OpenAI model they used; OpenAI is the model provider, not the author |
| Field | Model theory |
| Venue / form | Hexagon preprint (17 pages) with a Lean 4 repository |
| DOI | none assigned (Hexagon identifier hexagon:2612.01919v1) |
| arXiv | none |
| Peer review | Not refereed; Hexagon labels the text primarily AI-generated with human understanding of some parts |
| Paper | https://hexagonmath.org/2612.01919v1 |
| Full text · primary link | https://hexagonmath.org/2612.01919v1 |
| Paper PDF (repository copy) | https://github.com/MatthewHT/Vaughts-conjecture/blob/main/Vaught.pdf |
| Lean 4 formalization | https://github.com/MatthewHT/Vaughts-conjecture/ |
| Source guide | https://hexagonmath.org/2612.01919v1 : Hexagon record with abstract, author comments and provenance statement; the PDF copy in the repository has the declaration of AI use on p. 1 (with funding and ChatGPT Pro access acknowledgements) and Theorem 1.1 on p. 2. The paper contains no figures or diagrams: the LaTeX source (hexagon.tex, the only source file) was searched for figure environments, graphics and captions and has none. The tikz package is loaded but unused. |
| Infinitary counterexample (Ackerman, Freer, Knight) | https://arxiv.org/abs/2610.15217 |
| Authors (credited) | Gabriel Conant, James Freitag, Matthew Harrison Trainor, Caroline Terry |

Status sources: the Hexagon record, the paper's declaration of AI use and the Lean repository README. The Wikipedia list "List of mathematical discoveries made with artificial intelligence" records the entry under OpenAI and GPT-6.3 Astra on 14 December 2026; here the lab field is the research group that posted the paper and the model provider is named separately. The paper's footnotes state that three of the four authors received ChatGPT Pro access through OpenAI's academic researcher support program.

## Abstract & Main Result

The Hexagon abstract: a counterexample to Vaught's conjecture in infinitary logic can be transferred to a counterexample in elementary first-order logic; applying this to the counterexample of Ackerman, Freer and Knight, Vaught's conjecture is false in first-order logic. The repository README states the result precisely: a complete first-order theory in a countable language with exactly $\aleph_1$ countable models up to isomorphism and no nonempty perfect set of pairwise non-isomorphic countable models.

The Hexagon record labels the text primarily AI-generated, with human understanding of some parts. The authors' comments say this is a ChatGPT-produced argument that is hard to read and that a more readable version is planned. The paper's commentary adds that the transfer theorem also gives a way to construct new examples of isomorphism equivalence relations of first-order theories (in the sense of Borel reducibility).

Provenance, from the paper's declaration: ChatGPT 6.3 Astra came up with a counterexample to Martin's model-theoretic conjecture on 11 December 2026; on 13 December it showed that the infinitary counterexample transfers to first-order theories; the ideas were primarily generated by ChatGPT; the authors' most significant contribution was to suggest that Martin's conjecture showed infinitary behaviour could be simulated in first-order logic and that the infinitary counterexample, after Morleyization, has axioms of two syntactic shapes; the write-up was produced by ChatGPT with slight edits; ChatGPT also produced the Lean formalization, built on Ackerman, Freer and Knight's own formalization.

## Formal Mathematical Statements

Let $I(T)$ be the number of isomorphism classes of countable models of a complete first-order theory $T$ in a countable language (the paper counts nonempty structures and includes finite ones).

- Cardinality form: $I(T)\le\aleph_0$ or $I(T)=2^{\aleph_0}$.
- Morley: $I(T)\le\aleph_0$, or $I(T)=\aleph_1$, or $I(T)=2^{\aleph_0}$. Under the continuum hypothesis the case $\aleph_1=2^{\aleph_0}$ makes the cardinality form hold, so the cardinality form cannot be refuted in ZFC alone by a theory with exactly $\aleph_1$ models.
- Perfect-set form (the form the paper uses): if $T$ has uncountably many countable models up to isomorphism, then there is a perfect set of pairwise non-isomorphic countable models. A class of countable structures is thin if it contains no perfect set of pairwise non-isomorphic structures.

Theorem 1.1 of the paper (transfer): let $K$ be the class of countable models of a sentence of $L_{\omega_1\omega}$; if $K$ is thin and has uncountably many isomorphism types, there is a complete first-order theory whose countable models are thin and have uncountably many isomorphism types; more precisely, outside a Borel invariant class with only countably many isomorphism types, the theory admits a Borel decoding inducing a bijection on isomorphism types with $K$.

Applied to the Ackerman–Freer–Knight sentence, which has exactly $\aleph_1$ countable models and no perfect set of pairwise non-isomorphic ones, the first-order theory also has exactly $\aleph_1$ countable models and no such perfect set. The paper notes that if the continuum hypothesis fails, this number lies strictly between $\aleph_0$ and $2^{\aleph_0}$. The Lean README states the proof makes no assumption about the continuum and that the separate cardinal formulation would require $\aleph_1\ne2^{\aleph_0}$ for this example to refute it.

The paper mentions Ehrenfeucht's theory with three countable models in its commentary, and Section 4 notes that the countable order with constants in its base theory has only three possibilities above the constants: empty, nonempty with a least element, or nonempty with no least element.

## Proof & Construction Architecture

From the paper's introduction and sections read (not an independent verification of the proof):

- Normal form. Morleyize the infinitary sentence so axioms are universal closures of quantifier-free infinitary formulas together with finitary $\forall\bar x\exists\bar y\,Q_i$; only countably many isomorphism types of finite induced structures occur (Lemma 1.2, via uniformization, Kuratowski–Ulam and Mycielski's theorem).
- Three steps. Replace a model $M$ by an infinite join-semilattice with finite principal ideals whose labels recover $M$ (Section 2); recover these semilattices, up to countably many finite possibilities, as limits along paths in a countable first-order base; specify a path indirectly so that all failures to recover one contribute only countably many isomorphism types.
- First-order base (Sections 3 and 4). A dense linear order with constants, a tree of representatives with partial maps along edges, and an integer-valued function $d$ on finite sets of representatives that is submodular and defines "strong" subsets in the style of Hrushovski constructions (the paper notes the resemblance); blocks carry finite admissible diagrams; extension axioms give uniqueness of the countable model over a fixed order (Proposition 4.2), so the base has only countably many countable models.
- Decoding (Sections 5 and 6). Cofinal paths decode to diagrams corresponding to $K$ (Corollary 5.4); extra sorts and an ultrametric similarity recover a single path, and Proposition 6.3 shows the remaining countable models have only countably many isomorphism types. The passage from many sorts to one sort adds only a countable choice of the size of the set outside all sorts.

## Formalization & Verification Status

- The Lean 4 repository states a general transfer theorem, one preserving the number of isomorphism classes, applied to the Ackerman–Freer–Knight sentence by deriving its hypotheses from their Lean proof; the result is a complete first-order theory with exactly $\aleph_1$ countable models and a proof of the original challenge statement.
- Its README states the project pins Lean 4.36.0 and Mathlib, that a challenge-comparison check compares the definitions with the original challenge statement with only the axioms `propext`, `Classical.choice` and `Quot.sound` permitted, that a separate kernel replay is provided, and that the work builds on the Ackerman–Freer–Knight Lean formalization. The build output is as reported there; this dossier does not report an independent build or proof check.
- A formalization certifies the stated Lean theorem; whether the Lean statement says what Vaught's conjecture says is a question for logicians, and the README's description of the refuted formulation is the perfect-set one.
- No refereed publication is reported.

## In-Browser Witness & Illustration

The mathematical distinction the witness must respect: the number $I(T)$ of countable models is a cardinal that, by Morley, can only be countable, $\aleph_1$ or $2^{\aleph_0}$, while the perfect-set form is a statement about Borel structure, namely whether the isomorphism classes contain a Cantor set of pairwise non-isomorphic models. The new theory has $\aleph_1$ classes and no Cantor set of them. Whether $\aleph_1$ is below $2^{\aleph_0}$ is independent of ZFC, so the picture must not claim a gap between $\aleph_1$ and the continuum: the example refutes the perfect-set form in ZFC, and refutes the cardinality form only in models where $\aleph_1<2^{\aleph_0}$.

A tree of countable-model types is a schematic of the spectrum, and Scott-style or branching pictures illustrate the difference between countably many branches, a Cantor set of branches and an intermediate thin uncountable set. No drawing enumerates models of the constructed theory or reflects its dense order, tree of representatives, or strong-closure combinatorics; the only literal example from the paper itself is Ehrenfeucht's theory with three countable models.

## Caveats & Scope Boundaries

- The refuted statement is the perfect-set form of Vaught's conjecture for complete first-order theories in countable languages; the cardinality form is refuted only if $\aleph_1<2^{\aleph_0}$.
- The first-order counterexample depends on the Ackerman–Freer–Knight infinitary counterexample, which is by those authors; the new step is the transfer to first-order logic.
- The credited authors are the four mathematicians; the paper is stated to be ChatGPT-produced text, and the Hexagon record marks only some parts as checked and understood by a human. OpenAI is the provider of the model, not an author of the paper.
- Preprint version 1; no refereed publication; the Lean statement's fidelity to the conjecture is open to independent review.

## BibTeX

```bibtex
@misc{ConantFreitagHarrisonTrainorTerry2026Vaught,
  author = {Conant, Gabriel and Freitag, James and Harrison Trainor, Matthew and Terry, Caroline},
  title  = {Vaught's conjecture is false},
  year   = {2026},
  howpublished = {Hexagon preprint hexagon:2612.01919v1},
  note   = {Declared AI tool: OpenAI ChatGPT 6.3 Astra; Lean 4 formalization at github.com/MatthewHT/Vaughts-conjecture},
  url    = {https://hexagonmath.org/2612.01919v1}
}
```
