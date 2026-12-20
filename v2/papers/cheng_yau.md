---
id: "cheng_yau"
plate: 115
title: "A Quartic Kiss"
paper_title: "H-Extendible Points and the Cheng--Yau Conjecture"
paper_url: "https://arxiv.org/abs/2612.27641v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-18"
date_2: "2026-12-16"
lab: "Chin-Yu Hsiao et al."
lab_code: "ACADEMIC"
system: "OpenAI ChatGPT 6.1"
ai_role: "The authors describe essential assistance in the new reduction. The v1 PDF names ChatGPT 6.1; the arXiv abstract says ChatGPT 6. They explicitly distinguish the earlier human proof of the h-extendible case."
releases:
  - {"date":"2026-12-16","event":"arXiv:2612.27641v1 submitted at 23:21:04 UTC"}
  - {"date":"2026-12-18","event":"Public arXiv announcement in Complex Variables (math.CV) · UTC date"}
authors:
  - "Chin-Yu Hsiao"
  - "Xiaojun Huang"
  - "Xiaoshan Li"
  - "Guokuan Shao"
venue: "arXiv preprint (math.CV), v1, 31 pages"
doi: "10.48550/arXiv.2612.27641"
arxiv: "2612.27641"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Complex Variables"
plate_url: "https://aimath.lookmom.art/v2/#cheng_yau"
dossier_url: "https://aimath.lookmom.art/v2/papers/cheng_yau.md"
mcp_resource: "aimath://paper/cheng_yau"
source_url: "https://arxiv.org/pdf/2612.27641v1#page=1"
source_locator: "Abstract and Theorems 1–3 on pages 1–2; the description of the reduction and the AI contribution in the introduction."
---

# H-Extendible Points and the Cheng--Yau Conjecture (Plate 115, "A Quartic Kiss")

One-line result: The paper reduces the Cheng–Yau conjecture for smoothly bounded pseudoconvex domains to the previously established h-extendible case.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 115 of 121 |
| Plate title | A Quartic Kiss |
| Authors | Chin-Yu Hsiao · Xiaojun Huang · Xiaoshan Li · Guokuan Shao |
| Field | Complex Variables |
| Edition | arXiv preprint (math.CV), v1, 31 pages |
| Timeline date | 2026-12-18 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 31 pages | https://arxiv.org/pdf/2612.27641v1 |
| Edition and citation | https://arxiv.org/abs/2612.27641v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

The Bergman metric is built from holomorphic functions on a domain. The question is how much the geometry of that metric forces the shape of the domain itself.

## Formal Mathematical Statements

For a bounded smoothly pseudoconvex domain in complex dimension n + 1 with n ≥ 1, the paper concludes that the Bergman metric is Kähler–Einstein exactly when the domain is biholomorphic to the ball.

## Proof & Construction Architecture

Under the spherical-boundary and Bergman-invariant hypotheses of the reduction, a nonempty weakly pseudoconvex locus must contain a point of Levi corank one and finite regular type. Such a point is h-extendible. The earlier exclusion theorem of Hsiao, Huang and Li then supplies the contradiction.

## Formalization & Verification Status

The authors describe essential assistance in the new reduction. The v1 PDF names ChatGPT 6.1; the arXiv abstract says ChatGPT 6. They explicitly distinguish the earlier human proof of the h-extendible case.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

The pin selects the boundary point `(a, 0, −a⁴)` of the model `Re w + |z|⁴ + |v|² < 0`. The complex Hessian restricted to the tangent frame `(1, 0, −4a³)`, `(0, 1, 0)` is diagonal with entries `4a², 1`. At zero the regular holomorphic curve `(t, 0, 0)` has contact order four. No regular curve there has higher contact: a nonzero first derivative in z or v supplies a positive mixed term by order four that the real part of w cannot cancel, and a transverse curve has order one.

In the real section, subtracting the supporting plane leaves the gap `(z − a)²((z + a)² + 2a²) + v²`. For each cut the browser brackets one root on either side of a at v = 0, then draws both signs of v between those roots. The real profile and the complex Levi form measure different things: the quadratic coefficient along real z is `6a²`, not `4a²`.

The paper locates a point of Levi corank one and finite regular type if the weak locus is nonempty under its local sphericity and Bergman invariant hypotheses. The drawing starts with such a point in a local polynomial model. It neither establishes those hypotheses nor identifies a domain with a ball.

## Caveats & Scope Boundaries

Biholomorphic equivalence is not Euclidean roundness. The smoothness and boundedness assumptions matter; a single local contact computation does not establish them globally.

## BibTeX

```bibtex
@misc{chengyau2026,
  author       = {Chin-Yu Hsiao and Xiaojun Huang and Xiaoshan Li and Guokuan Shao},
  title        = {{H-Extendible Points and the Cheng--Yau Conjecture}},
  year         = {2026},
  eprint       = {2612.27641v1},
  archivePrefix = {arXiv},
  primaryClass = {math.CV},
  url          = {https://arxiv.org/abs/2612.27641v1}
}
```
