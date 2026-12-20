---
id: "birkhoff"
plate: 112
title: "The Fifth Landing"
paper_title: "Every Reeb flow on a closed three-manifold has a Birkhoff section"
paper_url: "https://arxiv.org/abs/2612.27157v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-17"
date_2: "2026-12-16"
lab: "Dan Cristofaro-Gardiner et al."
lab_code: "ACADEMIC"
system: "OpenAI Astra 6.2"
ai_role: "Cristofaro-Gardiner and Edtmair credit Astra 6.2 with a decisive argument involving curves through periodic orbits and the Weyl law. The authors wrote the paper and distinguish this step from their earlier work."
releases:
  - {"date":"2026-12-16","event":"arXiv:2612.27157v1 submitted at 18:38:55 UTC"}
  - {"date":"2026-12-17","event":"Public arXiv announcement in Symplectic Geometry (math.SG) · UTC date"}
authors:
  - "Dan Cristofaro-Gardiner"
  - "Oliver Edtmair"
venue: "arXiv preprint (math.SG), v1, 20 pages"
doi: "10.48550/arXiv.2612.27157"
arxiv: "2612.27157"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Symplectic Geometry"
plate_url: "https://aimath.lookmom.art/v2/#birkhoff"
dossier_url: "https://aimath.lookmom.art/v2/papers/birkhoff.md"
mcp_resource: "aimath://paper/birkhoff"
source_url: "https://arxiv.org/pdf/2612.27157v1#page=1"
source_locator: "Theorem 1, §1.3 on AI and §2 on definitions; Theorem 8 and its proof in §5."
---

# Every Reeb flow on a closed three-manifold has a Birkhoff section (Plate 112, "The Fifth Landing")

One-line result: The authors report that every Reeb flow on a closed three-manifold admits a Birkhoff section.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 112 of 121 |
| Plate title | The Fifth Landing |
| Authors | Dan Cristofaro-Gardiner · Oliver Edtmair |
| Field | Symplectic Geometry |
| Edition | arXiv preprint (math.SG), v1, 20 pages |
| Timeline date | 2026-12-17 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 20 pages | https://arxiv.org/pdf/2612.27157v1 |
| Edition and citation | https://arxiv.org/abs/2612.27157v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |

## Abstract & Main Result

A flow fills three dimensions. A Birkhoff section turns much of its dynamics into a sequence of encounters with a surface. Follow a point until it next crosses that surface, then repeat.

## Formal Mathematical Statements

Theorem 1 asserts a Birkhoff section for every Reeb flow on a closed three-manifold. The interior is transverse to the flow and embedded; the boundary follows periodic orbits. The section meets the other trajectories with bounded return time. The authors obtain the stronger boundary condition they call ∂-strong.

## Proof & Construction Architecture

The proof uses holomorphic curves associated to embedded contact homology. Its crucial step finds curves through prescribed orbits with the required control, using spectral asymptotics. The sections are assembled from transverse surfaces, rather than guessed by inspecting a picture of the flow.

## Formalization & Verification Status

Cristofaro-Gardiner and Edtmair credit Astra 6.2 with a decisive argument involving curves through periodic orbits and the Weyl law. The authors wrote the paper and distinguish this step from their earlier work.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

The section here is a disk in |z|² + |w|² = 1, cut out by Im z = 0 and Re z ≥ 0. The flow rotates z through t and w through 2t/5. For the contact form Im(conj(z) dz + (5/2) conj(w) dw), this velocity has contact value 1 and its contraction with the exterior derivative vanishes on tangent vectors. The boundary z = 0 is a periodic orbit. Elsewhere the argument of z advances at unit speed, so every interior return takes exactly 2π.

The drawing projects from (−1, 0), dividing (Re w, Im w, Im z) by 1 + Re z. The omitted point is outside the displayed orbit and section. Start at z = 3/5, w = 4/5. At half a turn the projected path crosses the plane at radius 2, outside the unit disk. At a full turn it cuts the disk at radius 1/2, advanced by 144°. Only the second crossing counts.

Set the ruler to 3 for the landing at 72°, then to 5 to return home. Five returns close this particular orbit in time 10π. The ribbon width and the timing of the playback are illustrative. The example does not establish the existence of sections on other three-manifolds.

## Caveats & Scope Boundaries

The assertion is not that all trajectories close, or that every section is a disk. A return can move the starting point, and boundary orbits have a special role.

## BibTeX

```bibtex
@misc{birkhoff2026,
  author       = {Dan Cristofaro-Gardiner and Oliver Edtmair},
  title        = {{Every Reeb flow on a closed three-manifold has a Birkhoff section}},
  year         = {2026},
  eprint       = {2612.27157v1},
  archivePrefix = {arXiv},
  primaryClass = {math.SG},
  url          = {https://arxiv.org/abs/2612.27157v1}
}
```
