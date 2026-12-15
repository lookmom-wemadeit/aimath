---
id: "deepmind_knots"
plate: 2
title: "Slope & Signature"
source_url: "https://www.nature.com/articles/s41586-021-04086-x/figures/3"
source_locator: "Nature open-access article, main-text Figs. 1-5 (Fig. 3 knot attribution; Fig. 5 representation-theory attribution); theorem (2) in the Topology section; extended-data figures and supplementary information not inspected"
paper_title: "Advancing mathematics by guiding human intuition with AI"
paper_url: "https://www.nature.com/articles/s41586-021-04086-x"
paper_title_2: "The signature and cusp geometry of hyperbolic knots"
paper_url_2: "https://arxiv.org/abs/2111.15323"
date: "2021-12-01"
date_2: "2021-11-30"
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "DeepMind ML + Mathematicians"
ai_role: "Supervised networks were trained on computed knot invariants and on Bruhat-interval data; gradient-based attribution then indicated which inputs mattered, guiding mathematicians to a conjecture in each area. Humans formulated, refined and proved the theorems (knot theory); in representation theory the human-proved part is a hypercube decomposition and the main formula remains conjectural."
releases:
  - {"date":"2021-11-30","event":"Companion arXiv preprints 2111.15323 (knots) and 2111.15161 (Kazhdan-Lusztig polynomials) posted"}
  - {"date":"2021-12-01","event":"Nature paper published (open access)"}
authors:
  - "Alex Davies"
  - "Petar Veličković"
  - "Lars Buesing"
  - "Sam Blackwell"
  - "Daniel Zheng"
  - "Nenad Tomašev"
  - "Richard Tanburn"
  - "Peter Battaglia"
  - "Charles Blundell"
  - "András Juhász"
  - "Marc Lackenby"
  - "Geordie Williamson"
  - "Demis Hassabis"
  - "Pushmeet Kohli"
venue: "Nature 600, 70-74 (2021)"
doi: "10.1038/s41586-021-04086-x"
arxiv: null
peer_reviewed: true
formalization: "None. The knot theorem is proved by conventional mathematics in the companion paper; the Kazhdan-Lusztig statement is only partly proved. No Lean/Isabelle formalization is cited."
status: "Peer-reviewed (Nature 2021). Knot-theory theorem proved by the human authors (companion paper, Geom. Topol. 2024); the combinatorial-invariance route for symmetric groups is a conjecture supported by computation."
domain: "Knot theory & representation theory"
plate_url: "https://aimath.lookmom.art/v2/#deepmind_knots"
dossier_url: "https://aimath.lookmom.art/v2/papers/deepmind_knots.md"
mcp_resource: "aimath://paper/deepmind_knots"
---

# Machine-guided intuition: slope vs. signature of knots and Kazhdan-Lusztig polynomials (Plate 2, "Slope & Signature")

One-line result: Machine-learning attribution guided mathematicians to a relation between the signature and the geometric slope of a hyperbolic knot, which humans proved with an error term depending on volume and injectivity radius, and to a conjectural recursion for Kazhdan-Lusztig polynomials of symmetric groups.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 2 of 65 |
| Plate title | Slope & Signature |
| Plate date | 2021-12-01 (Nature publication) |
| Lab / system | Google DeepMind with university mathematicians / DeepMind ML + Mathematicians |
| Field | Knot theory & representation theory |
| Venue / form | Nature 600, 70-74 (2021) |
| DOI | 10.1038/s41586-021-04086-x |
| arXiv | none for the Nature paper; the proofs are in the companion preprints below |
| Peer review | Yes (Nature; the knot companion is listed in Geom. Topol. 28 (2024), issue 5; the Kazhdan-Lusztig companion's journal reference was not re-checked) |
| Paper | https://www.nature.com/articles/s41586-021-04086-x |
| Full text · primary link | https://www.nature.com/articles/s41586-021-04086-x |
| Knot theorem and proof | https://arxiv.org/abs/2111.15323 |
| Kazhdan-Lusztig companion | https://arxiv.org/abs/2111.15161 |
| Source guide | https://www.nature.com/articles/s41586-021-04086-x#Fig1 : main-text figures of the open-access Nature paper, each with a full-size page at https://www.nature.com/articles/s41586-021-04086-x/figures/N. Fig. 1 flowchart of the framework; Fig. 2 examples of invariants for three hyperbolic knots; Fig. 3 knot theory attribution (a: attribution values for the inputs, b: real part of the meridional translation against signature, coloured by the longitudinal translation); Fig. 4 two example dataset elements, one from $S_5$ and one from $S_6$; Fig. 5 representation theory attribution (a: heatmap of reflection frequency in salient subgraphs, b: observed edge types over 10 retrainings, c: the interval 021435-240513 in $S_6$ with the subgraph, hypercube and $S_{N-1}$ components). Extended data figures and the Supplementary Information were not inspected. |

Source note: the Nature article is open access; the theorem statements and publication data of the two companion papers are those of their arXiv abstracts and journal references.

## Abstract & Main Result

The Nature paper presents a workflow in which a mathematician forms a hypothesis that two quantities are related, a network is trained to predict one from the other, and attribution techniques show which inputs the network uses, so that the mathematician can refine the conjecture. It reports two applications.

Knot theory. For a hyperbolic knot $K$ the paper compared geometric invariants of the complement (hyperbolic volume, injectivity radius, the meridional and longitudinal translations $\mu,\lambda$ of the cusp) with algebraic ones. A network predicting the signature $\sigma(K)$ from geometry, with attribution, drew attention (Fig. 3a) to three cusp-geometry invariants, taken from the real and imaginary parts of the meridional and longitudinal translations, which are best understood through the quantity the paper calls the natural slope $\mathrm{slope}(K)=\mathrm{Re}(\lambda/\mu)$. The paper's data include knots up to 16 crossings (about 1.7 million), around a million random knots with up to 80 crossings generated through SnapPy, and braid-closure families. A three-hidden-layer network (300 units each) trained on a subset reached about 78 percent accuracy at classifying signature, against a 25 percent baseline, as reported in the paper.

Representation theory. For the Kazhdan-Lusztig (KL) polynomials, a graph neural network was trained on Bruhat intervals of symmetric groups, and attribution pointed to a hypercube-like substructure of the interval, leading to a conjectural way of computing KL polynomials from that substructure.

## Formal Mathematical Statements

Knot theory (theorem proved in arXiv 2111.15323, later in Geometry & Topology): for a hyperbolic knot $K$ with volume $\mathrm{vol}(K)$ and injectivity radius $\mathrm{inj}(K)$ there is a universal constant $c$ with

$$\bigl|\,2\sigma(K)-\mathrm{slope}(K)\,\bigr|\le c\,\mathrm{vol}(K)\,\mathrm{inj}(K)^{-3}.$$

The Nature paper's initial conjecture had error bound $c_1\mathrm{vol}(K)+c_2$; the paper reports that counterexamples exist (constructed from special braid closures on 4, 5 and 6 strands), which is why the injectivity radius appears. The paper reports from data that $c\ge 0.23392$ and conjectures $c\le 0.3$; these are empirical.

Representation theory. For permutations $x\le w$ in $S_n$ with Bruhat interval $[x,w]$ the KL polynomial $P_{x,w}(q)$ is defined recursively through the Hecke algebra. The combinatorial invariance conjecture (Lusztig, Dyer) states that $P_{x,w}$ depends only on the isomorphism class of the poset $[x,w]$. The Nature paper reports: a canonical hypercube decomposition of an interval (along extremal reflections) exists and is proved; the KL polynomial can be computed from it using KL polynomials of smaller intervals; and the conjecture that any such decomposition gives the same value was checked on about $3\times10^6$ intervals up to $S_7$ and on more than $1.3\times10^5$ sampled non-isomorphic intervals in $S_8$ and $S_9$. The paper states that this would settle the combinatorial invariance conjecture for symmetric groups, but it remains unproved in that generality.

## Proof & Construction Architecture

- Knot theory: the neural network and attribution pointed the authors to the cusp-geometry invariants; the authors then introduced the natural slope and proved the inequality above in arXiv 2111.15323 (Davies, Juhász, Lackenby, Tomašev). The arXiv abstract states the inequality was discovered using machine learning to detect relationships between invariants.
- Representation theory: the network was a message-passing model on the interval graph (the paper describes four message-passing steps of width 128). The attribution showed that the information concentrated on the hypercube structure of the interval, and mathematicians (Blundell, Buesing, Davies, Velickovic, Williamson) then defined the decomposition and proved its basic properties in arXiv 2111.15161.
- Follow-up literature read at the level of the abstract: Barkley and Gaetz (arXiv 2412.10256) prove the BBDVW conjecture for lower intervals $[e,v]$, which they describe as the first non-trivial class of intervals for which it has been established. The full invariance conjecture for symmetric groups was not found resolved in the sources checked.

## Formalization & Verification Status

- Peer review: Nature (2021); the knot companion paper in Geom. Topol. 28 (2024).
- Knot theorem: proved by human authors on paper. No machine-checked proof was found.
- KL conjecture: supported by checks on about $3\times10^6$ intervals up to $S_7$ and on samples in $S_8,S_9$ as reported in the paper; not a proof.
- Numerical accuracy figures and data sizes were taken from the paper and are as reported by the authors.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep is between a computed invariant of one knot and a theorem about all hyperbolic knots. For a specific knot, the signature and the slope are computable numbers; an inequality like $|2\sigma-\mathrm{slope}|\le c\,\mathrm{vol}\,\mathrm{inj}^{-3}$ for that knot is a check of one instance and carries no proof. The finite checks for the Kazhdan-Lusztig conjecture are of the same type: agreement of every hypercube decomposition on every interval examined does not establish agreement on all intervals. A trained model's accuracy and saliency are exploratory evidence about which variables to look at; they are not part of the theorem.

## Caveats & Scope Boundaries

- The AI did not discover or prove the theorems. It directed attention; the statements and proofs are human work.
- The knot inequality has an injectivity-radius term; the simpler volume-only bound was refuted. The constants $0.23392$ and $0.3$ are empirical.
- Combinatorial invariance for symmetric groups is not established by this work.
- Training-set accuracy numbers are properties of a dataset and model, not of knots.
- Data sizes and network widths are taken from the open-access paper's Methods; they were not independently reproduced.

## BibTeX

```bibtex
@article{Davies2021Advancing,
  author  = {Davies, Alex and Veli{\v{c}}kovi{\'c}, Petar and Buesing, Lars and Blackwell, Sam and Zheng, Daniel and Tomasev, Nenad and Tanburn, Richard and Battaglia, Peter and Blundell, Charles and Juh{\'a}sz, Andr{\'a}s and Lackenby, Marc and Williamson, Geordie and Hassabis, Demis and Kohli, Pushmeet},
  title   = {Advancing mathematics by guiding human intuition with {AI}},
  journal = {Nature},
  year    = {2021},
  volume  = {600},
  pages   = {70--74},
  doi     = {10.1038/s41586-021-04086-x},
  url     = {https://www.nature.com/articles/s41586-021-04086-x}
}
```
