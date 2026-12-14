---
id: "eternal_domination"
plate: 35
title: "Mobile Guards"
paper_title: "A Counterexample to an Eternal Domination Conjecture"
paper_url: "https://arxiv.org/abs/2609.11500"
source_url: "https://arxiv.org/pdf/2609.11500v1"
source_locator: "arXiv 2609.11500v1 (5 pages, with a Python program in the appendix): Conjecture 3.1, the construction and the spectrum and domination counts in the main text; contribution statement at the end. No figure or table captions found in the extracted text."
paper_title_2: null
paper_url_2: null
date: "2026-09-10"
date_2: null
lab: "Epoch AI / OpenAI"
lab_code: "EPOCH"
system: "GPT-6 Astra (pre-release)"
ai_role: "The counterexample graph was found by GPT-6 Astra in an experiment run by the first author, whose stated contribution was limited to setting up and conducting the experiment; the second author is a domination-theory expert."
releases:
  - {"date":"2026-09-10","event":"arXiv preprint 2609.11500 (v1) posted"}
authors:
  - "Tom Adamczewski"
  - "William F. Klostermeyer"
venue: "arXiv preprint 2609.11500 (math.CO)"
doi: null
arxiv: "2609.11500"
peer_reviewed: false
formalization: "No Lean formalization; the paper reports a computer search that verified dominating triples as eternal dominating sets."
status: "arXiv preprint (v1); computer-assisted verification described in the paper; no journal refereeing recorded."
domain: "Graph theory"
plate_url: "https://aimath.lookmom.art/v2/#eternal_domination"
dossier_url: "https://aimath.lookmom.art/v2/papers/eternal_domination.md"
mcp_resource: "aimath://paper/eternal_domination"
---

# A counterexample to an eternal domination conjecture (Plate 35, "Mobile Guards")

One-line result: A 243-vertex graph $G$ (the complement of the Berlekamp–van Lint–Seidel strongly regular graph) has $\gamma(G)=\gamma^\infty(G)=3<\theta(G)$, disproving the conjecture that $\gamma=\gamma^\infty$ forces $\gamma=\theta$.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 35 of 65 |
| Plate title | Mobile Guards |
| Plate date | 2026-09-10 (arXiv v1) |
| Lab / system | Epoch AI / pre-release GPT-6 Astra |
| Field | Graph theory |
| Venue / form | arXiv preprint |
| DOI | none |
| arXiv | 2609.11500 |
| Peer review | none recorded; computer-assisted checks reported in the paper |
| Paper | https://arxiv.org/abs/2609.11500 |
| Full text · primary link | https://arxiv.org/pdf/2609.11500v1 |
| Source guide | https://arxiv.org/pdf/2609.11500v1 — Fact 2.1 (inequality chain), Conjecture 3.1, the 243-vertex graph with its spectrum and the 1,987,821 dominating triples, contribution statement, and the appendix program. The full extracted text was read; no figure or table captions were found. |
| Authors (credited) | Tom Adamczewski, William F. Klostermeyer |

Status sources: the arXiv paper (including its contribution statement). The appendix program was not run for this dossier.

## Abstract & Main Result

In eternal domination, guards occupy vertices of a graph and must defend against an unending sequence of attacks at vertices, each defended by moving guards along edges. The paper constructs a 243-vertex graph $G$ with $\gamma(G)=\gamma^\infty(G)<\theta(G)$, which contradicts the conjecture of Klostermeyer and MacGillivray (called the Gamma–Theta conjecture in later work) that $\gamma(G)=\gamma^\infty(G)$ implies $\gamma(G)=\theta(G)$. The conjecture was known to hold for perfect graphs, triangle-free graphs, graphs of maximum degree at most 3 and planar graphs.

The graph $G$ is the complement of the strongly regular graph $H$ with parameters $(243,22,1,2)$ obtained from the perfect ternary Golay code. It is strongly regular with parameters $(243,198,199,200)$ and is $220$-regular. Finding smaller counterexamples is left open.

## Formal Mathematical Statements

Parameters of a graph $G$: $\gamma$ is the domination number, $\alpha$ the independence number, $\theta$ the clique cover number, and $\gamma^\infty$ the eternal domination number in the one-guard model: a set of guards on vertices must answer every attack at a vertex by moving exactly one guard along an edge so that the attacked vertex is occupied, and the new configuration must again be defendable, forever. Always

$$\gamma(G)\le\alpha(G)\le\gamma^\infty(G)\le\theta(G).$$

Refuted conjecture. If $\gamma(G)=\gamma^\infty(G)$ then $\gamma(G)=\theta(G)$.

Facts about the counterexample (from the paper). The spectrum of $G$ is $220^{(1)},\,4^{(110)},\,(-5)^{(132)}$. By the Delsarte–Hoffman bound the clique number satisfies $\omega(G)\le1+220/5=45$ (the paper's text writes this for $H$, apparently a typo for $G$); the paper concludes $\theta(G)\ge5$. No two vertices dominate $G$, and a computer search found $1{,}987{,}821$ dominating triples, each verified to be an eternal dominating set, so $\gamma(G)=\gamma^\infty(G)=3$.

## Proof & Construction Architecture

- Construction: start from the strongly regular graph on the $243$ vectors of the perfect ternary Golay code (parameters $(243,22,1,2)$) and take its complement.
- Lower bound for $\theta$: the spectrum and the Delsarte–Hoffman clique bound, giving $\theta(G)\ge5$ (since $243$ vertices cannot be covered by four cliques of size at most $45$).
- Upper bound for $\gamma^\infty$: for each of the found dominating triples a finite check that every attack at any vertex can be answered by moving one guard along an edge into a configuration that is again a dominating triple of the list.
- The paper notes that the complement of the Grötzsch graph on $11$ vertices already has $\gamma^\infty<\theta$; the new feature is $\gamma=\gamma^\infty$ with $\theta$ larger.

## Formalization & Verification Status

- No Lean or other proof-assistant formalization; the paper describes a short program that checks the dominating triples.
- Verification is a finite computation that can be repeated by a reader; the paper is an arXiv preprint without journal refereeing.
- The paper's contribution statement describes the AI role as finding the graph.

## In-Browser Witness & Illustration

A refutation needs a graph where the number of guards that suffice equals the domination number while the clique cover number is larger. The counterexample has $243$ vertices, so any drawing is necessarily a schematic of the definitions rather than the object. Equality of $\gamma$ and $\gamma^\infty$ with a strictly larger $\theta$ is the content of the counterexample.

## Caveats & Scope Boundaries

- Only the conjecture that $\gamma=\gamma^\infty$ implies $\gamma=\theta$ is refuted; related eternal-domination conjectures are not addressed.
- The exhaustive verification is computer-assisted and is not formalized in a proof assistant.
- The conclusion $\theta(G)\ge5$ is what the paper states; the exact value of $\theta(G)$ is not given here.
- Whether smaller counterexamples exist is left open by the paper.


## BibTeX

```bibtex
@misc{AdamczewskiKlostermeyer2026Eternal,
  author = {Adamczewski, Tom and Klostermeyer, William F.},
  title  = {A Counterexample to an Eternal Domination Conjecture},
  year   = {2026},
  eprint = {2609.11500},
  archivePrefix = {arXiv},
  primaryClass = {math.CO},
  url    = {https://arxiv.org/abs/2609.11500}
}
```
