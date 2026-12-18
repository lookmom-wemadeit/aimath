---
id: "untwist"
plate: 71
title: "The Vanishing Normal"
paper_title: "Curve shortening flow untwists twisted curves"
paper_url: "https://arxiv.org/abs/2612.26293v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-17"
date_2: "2026-12-16"
lab: "Gabriel Khan"
lab_code: "ACADEMIC"
system: "Claude Opus 5.5 (Anthropic)"
ai_role: "Khan posed the problem, proposed the curvature–torsion entropy and keeping its Dirichlet term, guided the investigation and rewrote the exposition. He credits Claude Opus 5.5 with devising the mathematical arguments, including the analysis of near-misses, and writing the Lean formalization (pp. 1 and 10)."
releases:
  - {"date":"2026-12-16","event":"Gabriel Khan submits arXiv:2612.26293v1 at 10:17:52 UTC"}
  - {"date":"2026-12-17","event":"Public arXiv announcement in Differential Geometry (math.DG), dated in UTC"}
authors:
  - "Gabriel Khan"
venue: "arXiv preprint (math.DG), v1, 73 pages"
doi: "10.48550/arXiv.2612.26293"
arxiv: "2612.26293"
peer_reviewed: false
formalization: "Khan reports a public Lean 4 and Mathlib proof that a flow satisfying OmegaFlow and SmoothRealisation cannot exist. The geometric flow hypotheses are assumed. The minimum principle is separate and not applied to the flow in Lean (§1.4). No independent replay here."
status: "Preprint v1. Public Lean proof of the contradiction under stated flow hypotheses. No peer review reported."
domain: "Differential geometry & geometric flows"
plate_url: "https://aimath.lookmom.art/v2/#untwist"
dossier_url: "https://aimath.lookmom.art/v2/papers/untwist.md"
mcp_resource: "aimath://paper/untwist"
source_url: "https://arxiv.org/pdf/2612.26293v1#page=3"
source_locator: "arXiv v1: Theorem 1.1, Remark 1.2 and the two examples in Figure 1, p. 3; AI and formal verification, §§1.3–1.4, pp. 10–11; torsion, Lemma 2.1, p. 12; entropy, Lemmas 2.4 and 3.8, pp. 14 and 21; super-flat points and linear model, pp. 22–23; Window Theorem 7.5, p. 37; conclusion, §9.3, pp. 44–45."
---

# Curve shortening flow untwists twisted curves (Plate 71, "The Vanishing Normal")

One-line result: Khan reports that a smooth closed space curve with everywhere positive curvature and torsion must develop a point of zero curvature under curve shortening flow while the flow is still smooth.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 71 of 72 |
| Plate title | The Vanishing Normal |
| Authors | Gabriel Khan |
| Field | Differential geometry & geometric flows |
| Submission | 2026-12-16, 10:17:52 UTC · arXiv:2612.26293v1 |
| Plate date | 2026-12-17 · public arXiv announcement, UTC |
| Status | Preprint · conditional Lean argument available · no peer review reported |
| arXiv DOI | 10.48550/arXiv.2612.26293 |
| Version record | https://arxiv.org/abs/2612.26293v1 |
| Full text · PDF, 73 pages | https://arxiv.org/pdf/2612.26293v1 |
| Theorem 1.1 and Figure 1 | https://arxiv.org/pdf/2612.26293v1#page=3 |
| Use of AI and scope of Lean | https://arxiv.org/pdf/2612.26293v1#page=10 |
| Entropy at a record time | https://arxiv.org/pdf/2612.26293v1#page=21 |
| Window Theorem | https://arxiv.org/pdf/2612.26293v1#page=37 |
| Proof of Theorem 1.1 | https://arxiv.org/pdf/2612.26293v1#page=44 |
| Lean 4 · release v1.0 | https://github.com/gabekhan-math/UntwistingLean/tree/v1.0 |
| Formal hypotheses and scope | https://github.com/gabekhan-math/UntwistingLean/blob/v1.0/STATUS.md |
| TeX source archive | https://arxiv.org/src/2612.26293v1 |
| Announcement schedule | https://info.arxiv.org/help/availability.html |
| Source licence · CC BY-SA 4.0 | https://creativecommons.org/licenses/by-sa/4.0/ |

## Abstract & Main Result

At a point of a bent wire, the tangent says which way the wire runs. The principal normal says which way it bends. Can the wire keep a definite direction of bending at every point as it shrinks?

For a closed curve that twists consistently in space, Khan’s answer is **no**. At some point the tangent stops changing to first order in arclength. The tangent itself still exists. It is the direction of its derivative that can no longer be read. This happens before the flow breaks down, even if the initial curve has no knot in it.

## Formal Mathematical Statements

**The flow (pp. 2–3).** Let $\gamma$ be a smooth closed immersed curve in $\mathbb R^3$ evolving on its maximal time interval $[0,\omega)$. With $s$ denoting arclength at the current time and $T=\partial_s\gamma$, the velocity at a material point is

$$
\partial_t\gamma=\partial_s T,\qquad \kappa=|\partial_s T|.
$$

Where $\kappa>0$, the principal normal is $N=\partial_s T/\kappa$. Torsion $\tau$ measures the turning of the osculating plane spanned by $T$ and $N$. The paper calls a curve twisted if $\kappa>0$ and $\tau>0$ everywhere. Reflection handles strictly negative torsion.

**Theorem 1.1 (p. 3).** Assume the initial curve is twisted. Let $T_{\mathrm{tw}}$ be the supremum of the times $t$ for which the curve stays twisted throughout $[0,t]$. Then

$$
T_{\mathrm{tw}}<\omega,\qquad \kappa(x,T_{\mathrm{tw}})=0
$$

for some material point $x$. The paper calls this an inflection. Torsion cannot simply fall to zero first while curvature stays positive (Remark 1.2 and Lemma 2.1).

## Proof & Construction Architecture

1. **Assume the curve stays twisted.** Curvature must become unbounded at the singular time. At a time when the maximum of $\kappa^2$ reaches a new record $m$, a whole short arc carries high curvature. The paper uses this to force a drop in the entropy $E=\int\kappa\log(\tau/\kappa^2)\,ds$.
2. **Keep both terms in the estimate.** Lemma 2.4 gives $E(t)\ge E(0)+\mathcal D(t)-\mathrm{II}(t)$. Here $\mathcal D$ accumulates $\kappa(\partial_s\log\tau)^2$ over space and time. The loss $\mathrm{II}$ accumulates $\kappa\tau^2$ weighted by the positive part of $\log(\tau/\kappa^2)-2$. At large records, Lemma 3.8 requires $\mathrm{II}-\mathcal D\ge (\log m)/336-C$. Yet away from extremely small curvature, even the loss alone is $o(\log m)$ (Lemma 4.2).
3. **Look where the bend almost disappears.** In a parallel normal frame the two components of the curvature vector form a complex number $\psi$. Its modulus is $\kappa$ and its phase changes at rate $\tau$ along the curve. In the local model $\psi=s-id$ with $d>0$, curvature bottoms out at $d$ while torsion peaks at $1/d$. A very small bend can therefore carry a large twist. The zero of this model is just off the real arclength axis.
4. **Bound the cost of near-misses.** The paper extends the curvature into complex arclength. It uses heat evolution and analyticity to bound how long the loss can dominate the positive term near such minima, rescaling where the curve is flatter still. The Window Theorem (7.5) supplies local estimates. Section 9 assigns the small-curvature regions to scales without spending the same positive term twice. The resulting upper bound $\mathrm{II}-\mathcal D\le o(\log m)$ contradicts the record-time lower bound. A minimum principle for torsion then identifies the first failure as an inflection.

## Formalization & Verification Status

Khan proposed using the entropy and retaining its positive Dirichlet term. He describes guiding the investigation and extensively editing the paper. He credits Anthropic’s Claude Opus 5.5 with the mathematical arguments, in particular the reduction to extremely flat points and the treatment of near-misses, and with writing the Lean proof (abstract and §1.3).

The public Lean 4 theorem `Untwisting.false_of_smoothRealisation` rules out two hypotheses together. `OmegaFlow` includes positive curvature and torsion all the way to the singular time, evolution equations, closure and curvature blow-up. `SmoothRealisation` requires a matching smooth geometric flow on each compact time interval. The formalization assumes this setup; it does not derive it from initial data. The minimum principle is proved separately for a general equation and is not connected to the flow in Lean (§1.4). This is a preprint. No independent Lean replay is claimed here.

## In-Browser Witness & Illustration

**Follow one inner bend.** The starting curves are our reconstructions from the projections in Figure 1, not parametrizations printed in the paper. For $0\le u<2\pi$ put $r=1+\tfrac14\cos(qu)$ and take

$$
X(u)=(r\cos(pu),r\sin(pu),-h\sin(qu)).
$$

The knot uses $(p,q,h)=(2,5,0.25)$. Hold H or press and hold the drawing for the unknot $(1,2,0.45)$. The marks sit at $qu=(2j+1)\pi$, where symmetry makes the curvature vector radial. Initially its outward component is

$$
\frac{q^2/4-3p^2/4}{(3p/4)^2+(hq)^2}.
$$

This gives about $0.85246$ and $0.18215$, respectively. The blue threads follow the curvature vector and the pink threads run the other way. Their width exaggerates small bends and changes over time; it is not a scale for reading curvature. When their tips meet the spine, look for a tangent still running through each mark.

**Why a pentagon?** Look down the symmetry axis of the knot. The five marked points are equally spaced around a circle. Their projected tangents are perpendicular to the radii. Extend each tangent until it meets its neighbours and the five lines frame a regular pentagon. The straight sides belong to the construction, not to the curve. The study brings them into view at zero curvature to show what survives when the principal normal disappears.

**Read the clock.** The study uses fourth-order periodic spatial differences and midpoint time steps for $X_t=X_{uu}/|X_u|^2$. Its normal component gives curve shortening; the tangential component changes the parametrization. A sign change of the radial component locates a numerical zero. Curvature itself is a magnitude and never turns negative. The estimated flow times are about $0.0723$ for the knot and $0.0381$ for the unknot.

Both events are placed at nine seconds on a twelve-second clock. The view keeps turning while flow time pauses for a second and a half, then advances past the event. The five marks on one curve and two on the other come from the symmetries of these examples. The calculation does not certify the first zero of the continuous flow.

**Listen for the zero.** The signed bend brings two bowed voices into unison. At nine seconds the beat drops out and the five marked points sound together like glass, or two on the unknot. As motion resumes at 10.5 seconds, the moving voice slips below the other.

## Caveats & Scope Boundaries

- An inflection is a local condition. The theorem does not say that a knot comes undone, that the whole curve becomes planar or that a straight segment appears.
- The result gives a strict ordering of two times, not a numerical time, a fraction of the lifetime or a prescribed number of inflections. Embeddedness is not required.
- At zero curvature the usual Frenet formula for torsion is undefined. The conclusion is not a measurement of zero torsion.

## BibTeX

```bibtex
@misc{Khan2026Untwisting,
  author        = {Khan, Gabriel},
  title         = {{Curve shortening flow untwists twisted curves}},
  year          = {2026},
  eprint        = {2612.26293v1},
  archivePrefix = {arXiv},
  primaryClass  = {math.DG},
  doi           = {10.48550/arXiv.2612.26293},
  url           = {https://arxiv.org/abs/2612.26293v1}
}
```
