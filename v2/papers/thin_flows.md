---
id: "thin_flows"
plate: 106
title: "The Clearing Gate"
paper_title: "Computing thin flows in dynamic equilibria via linear exchange markets"
paper_url: "https://arxiv.org/abs/2612.24912v1"
paper_title_2: null
paper_url_2: null
date: "2026-12-16"
date_2: "2026-12-15"
lab: "Roberto Cominetti et al."
lab_code: "ACADEMIC"
system: "Claude Fable 5.2 and OpenAI Astra 6.2"
ai_role: "Cominetti and coauthors explicitly credit Fable 5.2 and Astra 6.2 with obtaining the reduction to linear exchange markets."
releases:
  - {"date":"2026-12-15","event":"arXiv:2612.24912v1 submitted at 17:18:21 UTC"}
  - {"date":"2026-12-16","event":"Public arXiv announcement in Computer Science and Game Theory (cs.GT) · UTC date"}
authors:
  - "Roberto Cominetti"
  - "José Correa"
  - "Andrés Cristi"
  - "Neil Olver"
  - "Tim Oosterwijk"
  - "Laura Vargas Koch"
venue: "arXiv preprint (cs.GT), v1, 6 pages"
doi: "10.48550/arXiv.2612.24912"
arxiv: "2612.24912"
peer_reviewed: false
formalization: "This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof."
status: "Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here."
domain: "Computer Science and Game Theory"
plate_url: "https://aimath.lookmom.art/v2/#thin_flows"
dossier_url: "https://aimath.lookmom.art/v2/papers/thin_flows.md"
mcp_resource: "aimath://paper/thin_flows"
source_url: "https://arxiv.org/pdf/2612.24912v1#page=1"
source_locator: "Abstract, §1 on the phase model and the reduction to a linear exchange market in the body of the note."
---

# Computing thin flows in dynamic equilibria via linear exchange markets (Plate 106, "The Clearing Gate")

One-line result: The authors reduce thin flows with resetting to linear exchange markets to obtain a strongly polynomial algorithm for a traffic equilibrium phase.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 106 of 121 |
| Plate title | The Clearing Gate |
| Authors | Roberto Cominetti · José Correa · Andrés Cristi · Neil Olver · Tim Oosterwijk · Laura Vargas Koch |
| Field | Computer Science and Game Theory |
| Edition | arXiv preprint (cs.GT), v1, 6 pages |
| Timeline date | 2026-12-16 · UTC arXiv announcement |
| Status | Preprint. The claims and attribution follow the cited edition. No independent proof check or peer review is claimed here. |
| Full text · PDF, 6 pages | https://arxiv.org/pdf/2612.24912v1 |
| Edition and citation | https://arxiv.org/abs/2612.24912v1 |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ |

## Abstract & Main Result

When a route gains a queue, the speed at which its travel time changes matters as much as the current journey time. During a linear phase, a thin flow records how traffic splits and how earliest-arrival labels change.

## Formal Mathematical Statements

The note gives a strongly polynomial method for computing a thin flow with resetting in the fluid queueing model. It reduces the phase problem to a linear exchange market, where equilibrium prices and allocations encode the required solution.

## Proof & Construction Architecture

An exchange market balances spending with the available supplies. The reduction translates the thin-flow conditions on active and resetting arcs into those consistency conditions, then recovers the flow and labels from a market equilibrium.

## Formalization & Verification Status

Cominetti and coauthors explicitly credit Fable 5.2 and Astra 6.2 with obtaining the reduction to linear exchange markets.

This entry describes the authors’ argument in the cited preprint. The studio has not independently verified the proof.

## In-Browser Witness & Illustration

Take two active parallel arcs with capacities 2 and 3. Only the first resets. With source label 1 and inflow u, its flow derivative r sets the sink label p = r/2. The ordinary arc carries b = u − r. It requires p ≤ max(1, b/3), with equality whenever b is positive. These are derivatives in one configuration, not travel times or physical discharge rates.

The exchange market gives each forward trader its capacity in sink goods, worth 2p and 3p respectively. The reset trader spends everything on the source. The ordinary trader buys the cheaper good and can split at a tie. Clearing the source requires total spending u. Thus p = u/2 below 2, p = 1 from 2 to 5 and p = u/5 above 5.

At u = 4 the ordinary trader spends 2 on the source and 1 on the sink. The return trader owns 4 source units and spends their value on the sink. Sink spending is then 1 + 4 = 5, exactly the supply value. This two-good calculation illustrates the reduction without running the general market algorithm or constructing successive traffic phases.

## Caveats & Scope Boundaries

Computing a direction for one phase is not a bound on the number of phases in a full dynamic equilibrium. The little network is a phase example rather than a simulation of road traffic.

## BibTeX

```bibtex
@misc{thinflows2026,
  author       = {Roberto Cominetti and José Correa and Andrés Cristi and Neil Olver and Tim Oosterwijk and Laura Vargas Koch},
  title        = {{Computing thin flows in dynamic equilibria via linear exchange markets}},
  year         = {2026},
  eprint       = {2612.24912v1},
  archivePrefix = {arXiv},
  primaryClass = {cs.GT},
  url          = {https://arxiv.org/abs/2612.24912v1}
}
```
