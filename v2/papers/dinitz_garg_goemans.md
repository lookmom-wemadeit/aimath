---
id: "dinitz_garg_goemans"
plate: 18
title: "Five-Eighths Flow"
paper_title: "Formal counterexample to the Dinitz–Garg–Goemans cost-preserving rounding question"
paper_url: "https://isa-afp.org/entries/Dinitz_Garg_Goemans_Counterexample.html"
paper_title_2: "Announcement of the cost-58 versus cost-60 counterexample"
paper_url_2: "https://x.com/DmitryRybin1/status/2079904005652893709"
date: "2026-07-22"
date_2: null
lab: "Independent / OpenAI"
lab_code: "INDEPENDENT"
system: "GPT-5.6 Pro"
ai_role: "Dmitry Rybin reports finding the instance by prompting GPT-5.6 Pro (four prompts, under 60 words in total, about 5.5 hours, per New Scientist). Formalization in Isabelle/HOL was written by other authors with AI assistance for proof engineering."
releases:
  - {"date":"2026-07-22","event":"Rybin announces a 7-vertex instance with fractional cost 58 and unsplittable cost at least 60"}
  - {"date":"2026-07-22","event":"Isabelle AFP entry (dated July 22, 2026; later AFP releases on 2026-08-07 and 2026-10-26) with a machine-checked proof of the instance property"}
authors:
  - "Dmitry Rybin"
venue: "Announcement on X; Isabelle Archive of Formal Proofs entry; New Scientist report; not journal-refereed"
doi: null
arxiv: null
peer_reviewed: false
formalization: "Isabelle/HOL formal proof in the Archive of Formal Proofs (Freitas Ramos, Barros Hulak, de Queiroz). A separate Lean 4 check repository by another author exists; its README says it was written with Claude and that a further independent Lean formalization exists."
status: "Finite counterexample, machine-checked in Isabelle; no journal paper."
domain: "Combinatorial optimization"
plate_url: "https://aimath.lookmom.art/v2/#dinitz_garg_goemans"
dossier_url: "https://aimath.lookmom.art/v2/papers/dinitz_garg_goemans.md"
source_url: "https://x.com/DmitryRybin1/status/2079904005652893709/photo/1"
source_locator: "Image of the 7-vertex graph attached to Rybin's 2026-07-22 announcement post (image itself not decoded here); instance data and proof in the Isabelle AFP entry, Sections 2-4 (outline PDF pp. 4-11). The AFP entry has no figure."
mcp_resource: "aimath://paper/dinitz_garg_goemans"
---

# A finite counterexample to cost-preserving unsplittable rounding (Plate 18, "Five-Eighths Flow")

One-line result: A directed graph with 7 vertices, 9 arcs and 3 terminals has a fractional single-source flow of cost 58 while every unsplittable flow whose arc loads exceed the fractional loads by at most the maximum demand has cost at least 60.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 18 (v2 sequence) |
| Plate title | Five-Eighths Flow |
| Date | 2026-07-22 |
| Lab / system | Independent (D. Rybin) / GPT-5.6 Pro |
| Field | Combinatorial optimization |
| Venue / form | Announcement on X; Isabelle AFP entry |
| DOI | none |
| arXiv | none for the instance itself |
| Peer review | none (not journal-refereed) |
| Full text · Isabelle AFP entry | https://isa-afp.org/entries/Dinitz_Garg_Goemans_Counterexample.html |
| Announcement | https://x.com/DmitryRybin1/status/2079904005652893709 |
| Source guide | https://x.com/DmitryRybin1/status/2079904005652893709/photo/1 — graph image attached to the announcement post (original figure; not reproduced here). Instance data: AFP proof outline, Section 3 (arcs, demands 15/10/15, capacities, costs, fractional flow of cost 58), https://isa-afp.org/browser_info/current/AFP/Dinitz_Garg_Goemans_Counterexample/outline.pdf#page=7 ; the cost-at-least-60 argument is Section 4, p. 10. The AFP entry itself contains no figure. |
| Press report | New Scientist, 2026-07-23: https://www.newscientist.com/article/2580932-extremely-basic-ai-prompt-cracks-decades-old-maths-problem |
| Lean check (independent, written with Claude) | https://github.com/jyh/dinitz-verify |
| Related analysis (Ge, Xie, Li, Li) | https://arxiv.org/abs/2611.23244 |
| Authors (credited) | Dmitry Rybin (instance); Freitas Ramos, Barros Hulak, de Queiroz (Isabelle entry) |

## Abstract & Main Result

In single-source unsplittable flow, each terminal $i$ with demand $d_i$ must send all of $d_i$ along one path. Dinitz, Garg and Goemans (Combinatorica 1999) proved that any fractional flow can be rounded to an unsplittable flow whose arc loads exceed the fractional loads by at most the maximum demand $d_{\max}$. The cost-preserving version asks that the rounding also not increase the total cost. It is attributed to Goemans (a personal communication, according to the Lean repository's provenance notes) and is not stated in the 1999 paper; it appears as Conjecture 1.3 of Traub, Vargas Koch and Zenklusen (arXiv:2308.02651). The reported instance shows that cost cannot be preserved when the additive congestion allowance is $d_{\max}$.

The specific instance has 7 vertices, 9 arcs and 3 terminals with demands 15, 10, 15; a saturating fractional flow has cost 58, but any unsplittable flow with arc load at most the fractional load plus 15 must use at least two positive-cost routes of cost 30 each, so its cost is at least 60.

## Formal Mathematical Statements

Let $G=(V,A)$ be a directed graph with arc costs $c_a\ge0$, a source $s$ and terminals $t_i$ with demands $d_i>0$. A fractional flow $x\ge0$ routes $d_i$ units to each $t_i$; an unsplittable flow routes each $d_i$ along a single $s$–$t_i$ path. Let $d_{\max}=\max_i d_i$.

**Theorem (Dinitz–Garg–Goemans).** For every fractional flow $x$ there is an unsplittable flow $y$ with $y_a\le x_a+d_{\max}$ for all arcs $a$.

**Question (Goemans).** May one additionally require $\sum_a c_a y_a\le\sum_a c_a x_a$?

**Counterexample.** On the instance above the answer is no: the minimal cost of any unsplittable flow with $y_a\le x_a+15$ is at least $60>58$.

## Proof & Construction Architecture

The proof is a finite check on a fixed instance. The fractional flow saturates the three demands at total cost 58. Per the Isabelle entry's description, any unsplittable routing whose arc loads are at most the fractional load plus 15 must use at least two positive-cost routes, each of cost 30, so its cost is at least 60. The entry encodes the graph, the load constraint and the cost computation and proves the inequality mechanically.

## Formalization & Verification Status

- The Archive of Formal Proofs entry (dated 2026-07-22) gives a machine-checked proof of the 7-vertex, 9-arc statement; its authors report using AI for proof engineering.
- A separate Lean 4 check is hosted on GitHub; its README says it refutes the wording of Conjecture 1.3 in arXiv:2308.02651, that it was written with Claude, and that another Lean formalization exists whose agreement is therefore not fully independent. A later arXiv paper (2611.23244, Ge, Xie, Li and Li) analyses how the example arises.
- There is no journal refereeing of the announcement.
- The announcement links a shared ChatGPT conversation, which was not read; the prompt count and duration are taken from the New Scientist report.

## In-Browser Witness & Illustration

The distinction is between a fractional flow, which may split a demand over several paths, and an unsplittable flow, which may not. On a fixed small graph the cost gap is computable by comparing the best fractional cost with the cheapest unsplittable routing that respects a load allowance. Here the gap is $58$ versus at least $60$ when the allowance is $d_{\max}=15$. The finite instance shows that no cost-preserving version of the theorem with allowance $d_{\max}$ is possible; it does not address variants with larger allowances, different cost models, or the original congestion bound by itself.

## Caveats & Scope Boundaries

- The Dinitz–Garg–Goemans congestion theorem itself is untouched.
- The counterexample addresses the additive $d_{\max}$ allowance with cost not increased; other trade-offs between cost and congestion remain separate questions.
- Instance data (demands and arc costs) should be taken from the Isabelle entry, not recomputed from press summaries.

## BibTeX

```bibtex
@misc{Rybin2026DGG,
  author = {Rybin, Dmitry},
  title  = {A counterexample to cost-preserving unsplittable rounding (announcement)},
  year   = {2026},
  url    = {https://x.com/DmitryRybin1/status/2079904005652893709}
}
```
