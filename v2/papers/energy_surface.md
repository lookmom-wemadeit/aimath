---
id: "energy_surface"
plate: 95
title: "The Return Sleeve"
paper_title: "A strictly convex C² energy hypersurface in ℝ⁴ without elliptic Reeb orbits"
paper_url: "https://arxiv.org/abs/2612.21436v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-15"
date_2: "2026-12-14"
lab: "Taisuke Shibata"
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT6 Astra"
ai_role: "Taisuke Shibata credits ChatGPT6 Astra with most of the mathematical ideas and proofs, with details given at the end of the introduction."
releases:
  - {"date":"2026-12-14","event":"arXiv:2612.21436v1 submitted at 03:46:27 UTC"}
  - {"date":"2026-12-15","event":"Public arXiv announcement in Symplectic Geometry (math.SG) · UTC date"}
authors:
  - "Taisuke Shibata"
venue: "arXiv preprint (math.SG), v1, 17 pages"
doi: "10.48550/arXiv.2612.21436"
arxiv: "2612.21436"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Symplectic Geometry"
plate_url: "https://aimath.lookmom.art/v2/#energy_surface"
dossier_url: "https://aimath.lookmom.art/v2/papers/energy_surface.md"
mcp_resource: "aimath://paper/energy_surface"
source_url: "https://arxiv.org/pdf/2612.21436v1#page=1"
source_locator: "Abstract, §1 including the use-of-AI statement, and §2 on convex hypersurfaces and disk Hamiltonians."
---

# A strictly convex C² energy hypersurface in ℝ⁴ without elliptic Reeb orbits (Plate 95, "The Return Sleeve")

One-line result: The author constructs a compact strictly convex C² hypersurface in ℝ⁴ on which all periodic Reeb orbits are hyperbolic.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 95 of 121 |
| Plate title | The Return Sleeve |
| Author | Taisuke Shibata |
| Field | Symplectic Geometry |
| Edition | arXiv preprint (math.SG), v1, 17 pages |
| Timeline date | 2026-12-15 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 17 pages | https://arxiv.org/pdf/2612.21436v1 |
| Edition and citation | https://arxiv.org/abs/2612.21436v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

Strict convexity is a statement about the shape of an energy surface. Ellipticity describes what happens to nearby trajectories after one circuit. The paper separates those two kinds of stability.

## Formal Mathematical Statements

The construction gives a compact, strictly convex C² hypersurface in ℝ⁴ on which every periodic Reeb orbit is hyperbolic. In particular it has no elliptic closed characteristic.

## Proof & Construction Architecture

The proof reduces the construction to two time-dependent Hamiltonians on a disk. Their time-one maps must have only hyperbolic periodic points while the Hessians retain the lower bounds needed to preserve convexity when the pieces are assembled.

## Formalization & Verification Status

Taisuke Shibata credits ChatGPT6 Astra with most of the mathematical ideas and proofs, with details given at the end of the introduction.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

A small displacement from a periodic orbit lives in a transverse section. The linear map after one circuit is called the monodromy. The drawing cuts the circuit open and carries a unit circle through two linear oscillators. The first is a quarter turn (q,p) → (p,−q). The second has angular frequency 2 and runs for θ/2. The ruler gives s = sin θ, with 0 ≤ θ ≤ π/2.

Writing c = cos θ, the product has rows (−s/2,c) and (−c,−2s). The determinant stays 1. The discriminant of its characteristic polynomial is (5s/2)² − 4. At s = 0.8 the double eigenvalue −1 has one eigenline. At s = 1 the two multipliers are −2 and −1/2. Both reverse direction; their absolute values show expansion and contraction. The elliptical shape alone does not tell the two regimes apart.

This is a transverse model, not a reconstruction of a hypersurface in four dimensions. It displays the test for a single linear return. It cannot establish strict convexity, count periodic orbits or show that every orbit in a particular construction is hyperbolic.

## Caveats & Scope Boundaries

No elliptic orbit does not mean no periodic orbit. The example is stated at C² regularity and does not by itself settle a version requiring a smoother surface.

## BibTeX

```bibtex
@misc{energysurface2026,
  author       = {Taisuke Shibata},
  title        = {{A strictly convex C² energy hypersurface in ℝ⁴ without elliptic Reeb orbits}},
  year         = {2026},
  eprint       = {2612.21436v1},
  archivePrefix = {arXiv},
  primaryClass = {math.SG},
  url          = {https://arxiv.org/abs/2612.21436v1}
}
```
