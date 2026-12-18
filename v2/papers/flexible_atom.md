---
id: "flexible_atom"
plate: 68
title: "Seven Against Seven"
paper_title: "A Proof of the Flexible Atom Conjecture"
paper_url: "https://arxiv.org/abs/2612.27020v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-15"
date_2: "2026-12-16"
lab: "Institute of Algebra, Dresden University of Technology"
lab_code: "ACADEMIC"
system: "ChatGPT 6.3 Astra (initial proof) and ChatGPT (Lean 4)"
ai_role: "Winkler credits ChatGPT 6.3 Astra with an initial proof. He revised it and credits ChatGPT with formalizing the revision. The earlier triangle-free graph construction adapted here is credited to GPT-6.2 Sol, with a simplification by Daniel Carter (p. 1)."
releases:
  - {"date":"2026-12-15","event":"Winkler publishes an earlier manuscript and Lean proof on GitHub at 12:03 UTC"}
  - {"date":"2026-12-16","event":"Paul Winkler submits arXiv:2612.27020v1 at 17:33:15 UTC"}
  - {"date":"2026-12-17","event":"Public arXiv announcement in Rings and Algebras (math.RA), dated in UTC"}
authors:
  - "Paul Winkler"
venue: "arXiv preprint (math.RA), v1, 3 pages"
doi: "10.48550/arXiv.2612.27020"
arxiv: "2612.27020"
peer_reviewed: false
formalization: "Winkler reports that ChatGPT formalized the revised proof in Lean 4. The v1 ancillary file FlexibleAtomConjecture.lean states the finite square representation theorem and quantitative bounds. No independent replay here."
status: "Preprint v1. Lean source accompanies the submission. No peer review reported."
domain: "Relation algebras & finite representations"
plate_url: "https://aimath.lookmom.art/v2/#flexible_atom"
dossier_url: "https://aimath.lookmom.art/v2/papers/flexible_atom.md"
mcp_resource: "aimath://paper/flexible_atom"
source_url: "https://arxiv.org/pdf/2612.27020v1#page=1"
source_locator: "arXiv v1: Theorem, AI credit, flexibility, cycle law and residue identities (1), p. 1; matrix test (2), pp. 1–2; labelling, condition (5) and composition claim, p. 2; completion of the claim, square representation and polynomial bound, p. 3; Lean proof in the v1 ancillary files."
---

# A Proof of the Flexible Atom Conjecture (Plate 68, "Seven Against Seven")

One-line result: Winkler reports a proof of Maddux’s 1994 conjecture: every finite integral relation algebra with a flexible atom has a square representation on a finite set of size O(n¹⁴), where n counts diversity atoms.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 68 of 72 |
| Plate title | Seven Against Seven |
| Authors | Paul Winkler, Institute of Algebra, Dresden University of Technology |
| Field | Relation algebras & finite representations |
| Submission | 2026-12-16, 17:33:15 UTC · arXiv:2612.27020v1 |
| Plate date | 2026-12-15, 12:03 UTC · public proof on GitHub |
| First public manuscript and Lean source | https://github.com/paulwinkler1/flexible-atom-conjecture/tree/394b95af2cdf8afc3ff93ccb8ffbc85d70189e61 |
| arXiv announcement | 2026-12-17 · the reader and the size bound below follow arXiv v1 |
| Status | Preprint · ancillary Lean source available · no peer review reported |
| arXiv DOI | 10.48550/arXiv.2612.27020 |
| Version record | https://arxiv.org/abs/2612.27020v1 |
| Full text · PDF, 3 pages | https://arxiv.org/pdf/2612.27020v1 |
| Theorem, AI credit and equation (1) | https://arxiv.org/pdf/2612.27020v1#page=1 |
| Composition witnesses | https://arxiv.org/pdf/2612.27020v1#page=2 |
| Representation and size bound | https://arxiv.org/pdf/2612.27020v1#page=3 |
| Lean 4 · ancillary proof | https://arxiv.org/src/2612.27020v1/anc/FlexibleAtomConjecture.lean |
| Lean toolchain | https://arxiv.org/src/2612.27020v1/anc/lean-toolchain |
| Carter · earlier graph construction | https://arxiv.org/abs/2611.38718v2 |
| TeX and ancillary source archive | https://arxiv.org/src/2612.27020v1 |
| Announcement schedule | https://info.arxiv.org/help/availability.html |
| Source licence · CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

Colour every ordered pair of points, including each point paired with itself. A multiplication table tells you which direct colours can accompany a two-step route. There are two obligations. No route may violate the table. And whenever the table permits a route between two particular endpoints, there must be an actual intermediate point.

Adding that point creates new pairs, which can demand more points. How can this process ever stop? Winkler starts with a finite supply of possible points, each carrying instructions for recognizing two kinds of neighbour. A flexible atom lets him label the remaining pairs without introducing a forbidden triangle.

## Formal Mathematical Statements

**Atoms and flexibility (p. 1).** An atom is a minimal nonzero element of the Boolean algebra underlying a relation algebra. The algebra is integral if the identity for composition, $\mathrm{Id}$, is an atom. The other atoms form the set $P$ of diversity atoms. A flexible atom is an $f\in P$ such that

$$
f\le a\circ b\qquad\text{for every }a,b\in P.
$$

A triple $(a,b,c)$ is allowed if $c\le a\circ b$. Taking converses shows that $\breve f$ is also flexible. By the cycle law, any triple of diversity atoms containing $f$ or $\breve f$ in any position is allowed.

**Theorem (p. 1) and bound (p. 3).** Every finite integral relation algebra with a flexible atom admits a square representation on a finite set $B$. This is an injective interpretation by binary relations preserving the Boolean operations, identity, converse and composition. Square means the top element is **all** of $B\times B$. For $n=|P|$, the construction gives

$$
|B|\le 29\cdot24^6\cdot n^2\cdot7^2\cdot(n+53)^{12}.
$$

## Proof & Construction Architecture

1. **Arrange the directions.** In $W=\mathbb Z/29\mathbb Z$ take $D=\{1,7,16,20,23,24,25\}$. Every residue is a difference of two members of $D$, but no sum of one, two or three members is zero. Draw an arrow from $u$ to $v$ when $u-v\in D$. Any two residues have a common predecessor, yet no directed cycle closes in three or fewer steps.
2. **Make points that can recognize other points.** A candidate in $X$ is a constrained $3\times8$ matrix. Its top row stores a residue and seven cell addresses. Each lower row stores a diversity atom and seven expected values. A row points to a target if the addressed cells of the target match all seven values. The two tests differ, and the first address enforces the residue rule. A successful test gives the forward label, its converse gives the reverse, and the diagonal gets $\mathrm{Id}$. Use $f$ and $\breve f$ in a fixed order on pairs with no arrow.
3. **Discard bad sources.** A forbidden triangle on distinct points would need an arrow on every pair. With no directed three-cycle it must have a source pointing to both other points. They cannot match the same row: they would have identical leading residues and could not be adjacent. Keep as $B$ precisely the sources whose two rows, for every possible pair of matches in $X$, make an allowed triangle (condition 5).
4. **Supply the missing point.** Given distinct $x,y$ and allowed labels out to them, choose a common predecessor residue. When neither direction is possible by the residue rule, one differing cell suffices to distinguish the targets. Otherwise orient the pair so only a forward arrow is possible. The remaining six addresses can record the cells responsible for failed tests: the address, the expected value and the target cell for each failure. If one test succeeds, preserve its label and record the failure of the other. The selected matrix then passes condition (5) even for other targets matching its rows (pp. 2–3).
5. **Read composition both ways.** Write $\lambda(x,y)$ for a pair’s label. To realize $\lambda(x,y)\le a\circ b$ for distinct endpoints and diversity atoms, the cycle law asks for a source $z$ with outgoing labels $\breve a,b$. Reversing the first edge gives the required route $x\to z\to y$ in the represented relations. The diagonal uses converse pairs. Every atom occurs, and interpreting $u$ by the pairs with $\lambda(x,y)\le u$ yields the representation.

## Formalization & Verification Status

Winkler credits ChatGPT 6.3 Astra with finding an initial proof, which he revised. He credits ChatGPT with the Lean formalization of the revised argument. The separate credit to GPT-6.2 Sol is for a construction of finite triangle-free graphs, later simplified by Daniel Carter, which this paper adapts (abstract and p. 3).

The v1 submission includes `FlexibleAtomConjecture.lean` and a toolchain file specifying Lean 4.33.0. The source imports `Std`. Its final results include `FAC.RA.flexibleAtomBound`, `FAC.RA.flexibleAtomPolynomial` and `FAC.RA.flexibleAtom`. Availability of the source does not constitute independent replay or peer review. This is a preprint.

## In-Browser Witness & Illustration

**Trace a pair.** Each bank carries the same seven members of $D$. The middle rail has a tooth for each residue from 0 to 28. The study counts all 49 ordered pairs, including repetitions, and follows one pair at a time, reversing direction on alternate rows. The starting positions of the two banks advance by one and three places each turn. The order changes, not the totals.

**Subtract.** The tooth for $(d,e)$ is $d-e$ modulo 29. All 29 teeth receive a route. Seven pairs land on zero, one for each $d=e$. For endpoints with residues $x,y$, choose a pair giving $d-e=y-x$. Then $x+d=y+e$ is a common predecessor. This is exactly the difference condition used to start building a witness.

**Add.** Hold H or press and hold the drawing for $d+e$ modulo 29. The opening pair $(1,1)$ moves from 0 to 2; $(7,24)$ and $(24,7)$ also reach 2. Only 21 teeth receive a route. The eight missing residues are $0$ and the seven members of $-D$: $4,5,6,9,13,22,28$. Missing zero rules out a two-step return. Missing every $-d$ rules out closing a three-step return with a final step $d$.

The calculation tests the arithmetic in equation (1). The two banks, scan and teeth are our way of reading it. They do not construct the matrices or a representation of an input algebra.

**Listen for the holes.** The two cuts sound on opposite sides. Their tooth answers on one of 29 pitches and rings longer when more pairs lead to it. Switching to addition removes eight pitches from the answers.

## Caveats & Scope Boundaries

- The 29 residues govern directions. They are not the claimed size of a representation for every algebra. The absence of short directed cycles concerns the auxiliary arrows, not the complete system of labelled pairs.
- The bound is an upper bound on the number of base points, not a minimum, a count of relations or a running-time bound. The parameter counts diversity atoms, excluding the identity.
- Finiteness, integrality and a flexible diversity atom are hypotheses. The theorem makes no such assertion for arbitrary finite relation algebras.

## BibTeX

```bibtex
@misc{Winkler2026FlexibleAtom,
  author        = {Winkler, Paul},
  title         = {{A Proof of the Flexible Atom Conjecture}},
  year          = {2026},
  eprint        = {2612.27020v1},
  archivePrefix = {arXiv},
  primaryClass  = {math.RA},
  doi           = {10.48550/arXiv.2612.27020},
  url           = {https://arxiv.org/abs/2612.27020v1}
}
```
