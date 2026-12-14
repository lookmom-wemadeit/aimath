---
id: "elliptic_rank31"
source_url: "https://elliptic-rank.icarm.cloud/curve/302"
source_locator: "Leaderboard page for curve 302: a-invariants, trivial torsion, the 31 witness points, regulator of the witness points, and the Commentary giving the one-parameter family and parameter T. Rank 30 curve is /curve/273 (30 witness points). The pages contain no figures. No paper, preprint or write-up of the method was found; witness points and regulators were not recomputed here."
plate: 26
title: "Rank Thirty-One"
paper_title: "Elliptic curve over Q with rank at least 31 (Elliptic Curve Rank Leaderboard, curve 302)"
paper_url: "https://elliptic-rank.icarm.cloud/curve/302"
paper_title_2: "Elliptic curve over Q with rank at least 30 (Elliptic Curve Rank Leaderboard, curve 273)"
paper_url_2: "https://elliptic-rank.icarm.cloud/curve/273"
date: "2026-08-20"
date_2: "2026-08-23"
lab: "Anthropic"
lab_code: "ANTHROPIC"
system: "Claude (unreleased)"
ai_role: "The leaderboard credits Claude, Levent Alpöge and Ava Howell (curve 302 submitted by Ava Howell; curve 273 by the account ranksunbounded). The Spektrum report (2026-08-25) says Alpöge, who works at Anthropic, and Howell obtained the curves with an internal Claude variant not available to the public, from a comparatively simple prompt (it quotes a task statement asking for rank at least 30 with 30 independent points), and notes that it is unknown what preparatory work or system prompts they used."
releases:
  - {"date":"2026-08-20","event":"Curve 273, rank at least 30, is submitted to the leaderboard (08:10 UTC)"}
  - {"date":"2026-08-23","event":"Curve 302, rank at least 31, is submitted to the leaderboard"}
authors:
  - "Levent Alpöge"
  - "Ava Howell"
venue: "ICARM Elliptic Curve Rank Leaderboard; press report in Spektrum der Wissenschaft"
doi: null
arxiv: null
peer_reviewed: false
formalization: "No proof assistant. The lower bound is certified by explicit rational points listed on the leaderboard; exact rank rests on GRH and BSD per the commentary. Not rechecked here."
status: "Lower bounds 30 and 31 supported by explicit witness points on the leaderboard; exact ranks conditional per the commentary; no journal paper."
domain: "Diophantine geometry"
plate_url: "https://aimath.lookmom.art/v2/#elliptic_rank31"
dossier_url: "https://aimath.lookmom.art/v2/papers/elliptic_rank31.md"
mcp_resource: "aimath://paper/elliptic_rank31"
---

# Elliptic curves of rank at least 30 and 31 (Plate 26, "Rank Thirty-One")

One-line result: Two elliptic curves over the rationals with 30 and 31 explicitly listed independent rational points were submitted, giving rank lower bounds 30 and 31 and beating the previous record of 29.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 26 (v2 sequence) |
| Plate title | Rank Thirty-One |
| Date | 2026-08-20 (rank 30), 2026-08-23 (rank 31) |
| Lab / system | Anthropic / unreleased Claude |
| Field | Diophantine geometry |
| Venue / form | ICARM leaderboard entries and commentary |
| DOI | none |
| arXiv | none |
| Peer review | none |
| Full text · rank 31 leaderboard entry | https://elliptic-rank.icarm.cloud/curve/302 |
| Rank 30 entry | https://elliptic-rank.icarm.cloud/curve/273 |
| Source guide | https://elliptic-rank.icarm.cloud/curve/302 — witness list, regulator and Commentary (family and T) on the page; rank 30 on /curve/273. The leaderboard pages have no figures. The Spektrum article's images are a stock illustration and a CC-licensed Wikimedia diagram of curve addition, not the researchers' work. |
| Press report | https://www.spektrum.de/news/claude-anthropic-ki-findet-elliptische-kurve-mit-rang-30-und-31/2341336 |
| Background | https://mathworld.wolfram.com/EllipticCurveRank.html |
| Authors (credited) | Levent Alpöge, Ava Howell (with Claude) |

## Abstract & Main Result

By the Mordell–Weil theorem, $E(\mathbb{Q})\cong E(\mathbb{Q})_{\mathrm{tors}}\oplus\mathbb{Z}^r$ for an elliptic curve $E$ over $\mathbb{Q}$; $r$ is the rank. Whether ranks are bounded is open. The previous record was a curve of rank at least 29 (August 2024, after 18 years at 28, per Spektrum). The leaderboard lists two curves with trivial torsion: curve 273, $y^2+xy=x^3+a_4x+a_6$ with $a_4=-201769035260418549083594900060734240952308696994802735114305555$ and a much larger $a_6$, with 30 independent points; and curve 302, $y^2+xy+y=x^3+x^2+a_4x+a_6$ with $a_4=-1284727764113567728281797636015784768866707681415849262157224232063$ and a much larger $a_6$, with 31 independent points (full coefficients on the cited pages).

## Formal Mathematical Statements

**Claim 1.** The curve $E_{273}$ has $\mathrm{rank}\,E_{273}(\mathbb{Q})\ge30$.

**Claim 2.** The curve $E_{302}$ has $\mathrm{rank}\,E_{302}(\mathbb{Q})\ge31$.

A set of $k$ rational points is independent modulo torsion exactly when the Néron–Tate height regulator (the determinant of the height pairing matrix) is nonzero. The leaderboard records the regulator of the witness points, about $1.07\times10^{37}$ for curve 273 and about $5.52\times10^{39}$ for curve 302.

## Proof & Construction Architecture

Both leaderboard commentaries report that the curves are specializations of a family $y^2\pm(Lx+B)y=x(x+D)(x+E)$ with polynomial coefficients in a parameter $T$; curve 273 is the specialization at $T=12473/32946$ and curve 302 (with the opposite sign on the $y$ term) at $T=164518/924945$. The commentary on 302 is marked as edited on the page (last edit by a leaderboard maintainer, 2026-11-25). The method by which the families and parameters were found is not described in the sources read.

## Formalization & Verification Status

- The leaderboard lists the witness points and a regulator for each curve; they can be rechecked by computer algebra but were not rechecked here.
- For curve 273 the commentary says that under GRH and BSD the rank is exactly 30, since an analytic-rank upper bound gives 31 (citing arXiv:1112.1503 with Delta=4.25) and the root number is 1, so the rank is even; for curve 302 the commentary says "BSD + GRH certified to rank 31".
- A press report (Spektrum der Wissenschaft, 2026-08-25, Manon Bischoff) covers both curves.
- No Lean formalization and no journal publication.

## In-Browser Witness & Illustration

Studio illustration, not from the leaderboard: a rank lower bound is proved by a list of independent points, while exact rank also needs an upper bound. A curve of rank 0 has finitely many rational points, whereas a rank-$r$ curve has a group of points $\cong\mathbb{Z}^r$ modulo torsion. The witness points listed on the pages have very large coordinates (many $x$-coordinates of 30 or more digits, some with large denominators), so independence rests on exact arithmetic with a nonzero regulator rather than on a picture of the curve.

## Caveats & Scope Boundaries

- The claims are rank at least 30 and at least 31, not exact ranks unconditionally.
- Elliptic curve rank records are tracked by many search methods; this entry is a record for the leaderboard and press report cited, not a peer-reviewed paper.
- The commentary on curve 273 notes that the original submission silently dropped one witness point, possibly due to a parser bug since fixed; readers should use the current witness lists.
- Sources read as web text only.

## BibTeX

```bibtex
@misc{Alpoge2026Rank31,
  author = {Alp{\"o}ge, Levent and Howell, Ava},
  title  = {Elliptic curve over Q with rank at least 31, Elliptic Curve Rank Leaderboard curve 302},
  year   = {2026},
  url    = {https://elliptic-rank.icarm.cloud/curve/302}
}
```
