---
id: "openai_unit_distance"
plate: 13
title: "One Unit Apart"
source_url: "https://cdn.openai.com/pdf/74c24085-19b0-4534-9c90-465b8e29ad73/unit-distance-proof.pdf#page=2"
source_locator: "OpenAI proof PDF: abstract p. 1, Theorem 1.1 and Statement on AI Use pp. 2-3, final response of the internal model pp. 3-6, geometric criterion Section 2 (pp. 6-9), field construction Section 3 (from p. 10). Pages 1-12 were read; no figures appeared in them; later pages and Appendix A were not read. The announcement page shows an unnumbered grid illustration and a success-rate chart"
paper_title: "Planar Point Sets with Many Unit Distances"
paper_url: "https://cdn.openai.com/pdf/74c24085-19b0-4534-9c90-465b8e29ad73/unit-distance-proof.pdf"
paper_title_2: "Remarks on the disproof of the unit distance conjecture"
paper_url_2: "https://arxiv.org/abs/2605.20695"
date: "2026-05-20"
date_2: "2026-05-20"
lab: "OpenAI"
lab_code: "OPENAI"
system: "Internal OpenAI Model"
ai_role: "An internal OpenAI reasoning model produced the proof essentially in one shot, according to OpenAI. Human mathematicians then verified, simplified and generalized the argument in an independent companion paper. The paper credits OpenAI as author."
releases:
  - {"date":"2026-05-20","event":"OpenAI announcement with the proof PDF and a remarks document"}
  - {"date":"2026-05-20","event":"arXiv:2605.20695 (Alon, Bloom, Gowers, Litt, Sawin, Shankar, Tsimerman, Wang, Wood) and arXiv:2605.20579 (Sawin, explicit exponent) posted"}
authors:
  - "OpenAI"
venue: "Company-released proof PDF; no journal publication found"
doi: null
arxiv: null
peer_reviewed: false
formalization: "No formalization is stated in the announcement, proof PDF or companion paper as read; the proof is checked by human mathematicians, not by a proof assistant."
status: "Proof verified and extended by independent human mathematicians in an arXiv companion paper; not peer reviewed in a journal in the sources checked."
domain: "Combinatorial geometry"
plate_url: "https://aimath.lookmom.art/v2/#openai_unit_distance"
dossier_url: "https://aimath.lookmom.art/v2/papers/openai_unit_distance.md"
mcp_resource: "aimath://paper/openai_unit_distance"
---

# Disproof of the Erdős unit distance conjecture (Plate 13, "One Unit Apart")

One-line result: There are planar point sets with $n^{1+\delta}$ unit distances for some fixed $\delta>0$ and arbitrarily large $n$, contradicting Erdős's 1946 conjecture of $n^{1+o(1)}$, by a number-field construction first produced by an OpenAI model.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 13 of 65 |
| Plate title | One Unit Apart |
| Plate date | 2026-05-20 |
| Lab / system | OpenAI / internal reasoning model |
| Field | Combinatorial geometry |
| Venue / form | Company announcement, proof PDF, arXiv companions |
| DOI / arXiv | none for the proof PDF; companions arXiv:2605.20695 and 2605.20579 |
| Peer review | No journal peer review found |
| Paper | https://cdn.openai.com/pdf/74c24085-19b0-4534-9c90-465b8e29ad73/unit-distance-proof.pdf |
| Full text · primary link | https://cdn.openai.com/pdf/74c24085-19b0-4534-9c90-465b8e29ad73/unit-distance-proof.pdf |
| Announcement | https://openai.com/index/model-disproves-discrete-geometry-conjecture/ |
| Human-verified companion | https://arxiv.org/abs/2605.20695 |
| Explicit exponent | https://arxiv.org/abs/2605.20579 |
| Source guide | https://cdn.openai.com/pdf/74c24085-19b0-4534-9c90-465b8e29ad73/unit-distance-proof.pdf#page=2 : OpenAI proof PDF, Theorem 1.1 on p. 2; the model's original output reproduced on pp. 3-6; the human-edited proof in Sections 2 (point sets from number fields) and 3 (fields from an unramified pro-3 tower). The PDF text read (pp. 1-12) shows no figures; later pages and Appendix A were not read. The announcement page (https://openai.com/index/model-disproves-discrete-geometry-conjecture/) carries an unnumbered illustration of the rescaled square-grid construction and an unnumbered chart of the model's success rate at varying test-time compute; neither has a figure number. The companion remarks (https://arxiv.org/pdf/2605.20695) were read to p. 12 of 17 only (Theorem 1.1 and Sections 1-2 on pp. 1-7, remarks by contributors from p. 7). |
| Authors (credited) | OpenAI (proof PDF); companions by Alon, Bloom, Gowers, Litt, Sawin, Shankar, Tsimerman, Wang, Wood and by Sawin alone |

Source note: the proof itself was not independently checked here; statements about it are those of the OpenAI proof PDF, the announcement and the arXiv companion. The model that produced the proof is described only as an internal OpenAI general-purpose reasoning model; the AI-use statement in the PDF says the problem was solved in a completely automated fashion, after which an AI grading pipeline, then internal and external mathematicians, examined the output.

## Abstract & Main Result

For a finite planar set $P$ let $\nu(P)$ be the number of pairs at distance exactly 1 and $\nu(n)$ its maximum over $n$-point sets. The proof PDF proves $\nu(n)\ge n^{1+\delta}$ for some fixed $\delta>0$ and infinitely many $n$, with no explicit $\delta$. Erdős conjectured $\nu(n)\le n^{1+o(1)}$ in 1946; the previous best lower bound was $n^{1+c/\log\log n}$ from the square grid, and the upper bound is $O(n^{4/3})$ (Spencer, Szemerédi, Trotter 1984). Sawin's note gives $\nu(n)>n^{1.014}$ for arbitrarily large $n$.

## Formal Mathematical Statements

Theorem (OpenAI; human-verified in arXiv:2605.20695): there exist $\varepsilon>0$ and planar sets $P_i$ with $|P_i|\to\infty$ and at least $|P_i|^{1+\varepsilon}$ unit-distance pairs. The classical square grid (Gaussian integers) gives only $n^{1+c/\log\log n}$ unit distances, which is what the new construction beats.

## Proof & Construction Architecture

Per the proof PDF abstract: an infinite unramified tower of totally real number fields with 3-power Galois groups of growing degree, in which a fixed finite set of rational primes splits completely. After adjoining $i$, the fields give high-dimensional lattices with many elements all of whose complex embeddings have absolute value 1; Golod-Shafarevich theory ensures the tower is infinite; a pigeonhole argument produces many such unit-modulus elements, which are projected to the plane. This generalizes the Gaussian-integer grid. The remarks paper reports that humans digested, simplified and generalized the argument (for example using a pro-2 rather than pro-3 tower and a single split rational prime, an idea credited to Sawin), and that exposition was refined with Codex. OpenAI also links an abridged chain-of-thought document, which was not examined here.

## Formalization & Verification Status

- Human verification: nine named mathematicians produced the arXiv companion confirming the argument.
- Lean: no formalization is mentioned in the sources read; the correctness evidence is expert human checking (the announcement says the proof was checked by external mathematicians).
- Not peer reviewed in a journal; no acceptance found.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: a finite point set always has a computable number of unit distances, but the theorem is about a sequence of sets of unbounded size whose count beats every $n^{1+C/\log\log n}$ bound; no small picture can show the asymptotic gain. The number-field sets live in high-dimensional lattices before being projected to the plane.

## Caveats & Scope Boundaries

- The original theorem has no explicit exponent; $0.014$ comes from a separate note by Sawin.
- The AI contribution was producing the original argument; the human-verified companion is by independent mathematicians and is the stronger reference.
- The upper bound $O(n^{4/3})$ is unchanged, so the true growth rate is still open.
- Peer-review and formalization claims are scoped as above.

## BibTeX

```bibtex
@misc{OpenAI2026UnitDistance,
  author       = {{OpenAI}},
  title        = {Planar Point Sets with Many Unit Distances},
  year         = {2026},
  howpublished = {\url{https://cdn.openai.com/pdf/74c24085-19b0-4534-9c90-465b8e29ad73/unit-distance-proof.pdf}},
  note         = {Announcement: https://openai.com/index/model-disproves-discrete-geometry-conjecture/. Companion: Alon, Bloom, Gowers, Litt, Sawin, Shankar, Tsimerman, Wang, Wood, arXiv:2605.20695}
}
```
