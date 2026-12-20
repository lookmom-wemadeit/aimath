---
id: "murmurations"
plate: 4
title: "Pinions"
paper_title: "Murmurations of elliptic curves"
paper_url: "https://arxiv.org/abs/2204.10140v1"
paper_title_2: null
paper_url_2: null
date: "2022-04-22"
date_2: "2022-04-21"
lab: "Yang-Hui He et al."
lab_code: "ACADEMIC"
system: "Logistic regression and principal component analysis"
ai_role: "He, Lee, Oliver and Pozdnyakov investigate a rank-dependent pattern in data, using averaging, classification and principal component analysis. Their figures are empirical observations, not the output of a machine proof."
releases:
  - {"date":"2022-04-21","event":"arXiv:2204.10140v1 submitted at 14:45:40 UTC"}
  - {"date":"2022-04-22","event":"Public arXiv announcement in Number Theory (math.NT) · UTC date"}
authors:
  - "Yang-Hui He"
  - "Kyu-Hwan Lee"
  - "Thomas Oliver"
  - "Alexey Pozdnyakov"
venue: "arXiv preprint (math.NT), v1, 26 pages"
doi: "10.48550/arXiv.2204.10140"
arxiv: "2204.10140"
peer_reviewed: false
formalization: "The experiment is presented from the 2022 preprint. The arXiv record lists a subsequent article in Experimental Mathematics (2024). The methods are empirical, not a formal proof of a limiting law."
status: "Empirical study. This is the 2022 preprint; a later journal version is listed in the original record."
domain: "Number Theory"
plate_url: "https://aimath.lookmom.art/v2/#murmurations"
dossier_url: "https://aimath.lookmom.art/v2/papers/murmurations.md"
mcp_resource: "aimath://paper/murmurations"
source_url: "https://arxiv.org/pdf/2204.10140v1#page=1"
source_locator: "Version 1, §§3–4, especially §§4.1–4.5 on classifiers, averages and plots. The later journal article has its own DOI."
---

# Murmurations of elliptic curves (Plate 4, "Pinions")

One-line result: Averages of elliptic-curve coefficients over conductor ranges display rank-dependent oscillations in the authors’ data.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 4 of 121 |
| Plate title | Pinions |
| Authors | Yang-Hui He · Kyu-Hwan Lee · Thomas Oliver · Alexey Pozdnyakov |
| Field | Number Theory |
| Edition | arXiv preprint (math.NT), v1, 26 pages |
| Timeline date | 2022-04-22 · UTC arXiv announcement |
| Status | Empirical study. This is the 2022 preprint; a later journal version is listed in the original record. |
| Full text · PDF, 26 pages | https://arxiv.org/pdf/2204.10140v1 |
| Edition and citation | https://arxiv.org/abs/2204.10140v1 |
| Non-exclusive licence to distribute granted to arXiv | https://arxiv.org/licenses/nonexclusive-distrib/1.0/ |
| Journal article · Experimental Mathematics | https://doi.org/10.1080/10586458.2024.2382361 |

## Abstract & Main Result

For one curve the coefficients can look erratic. Average many curves with comparable conductor and the same rank, keeping the prime fixed. Plot those averages in prime order and a family of oscillations appears.

## Formal Mathematical Statements

At a prime p of good reduction, the coefficient is aₚ(E) = p + 1 − #E(𝔽ₚ). The study compares means over families of curves with specified conductors and ranks, then investigates how the distributions vary with rank and the family selected.

## Proof & Construction Architecture

The authors construct feature vectors from coefficients and use logistic regression and principal component analysis alongside direct averages and histograms. The distinction between a pattern visible in an average and a classification of individual curves matters throughout.

## Formalization & Verification Status

He, Lee, Oliver and Pozdnyakov investigate a rank-dependent pattern in data, using averaging, classification and principal component analysis. Their figures are empirical observations, not the output of a machine proof.

The experiment is presented from the 2022 preprint. The arXiv record lists a subsequent article in Experimental Mathematics (2024). The methods are empirical, not a formal proof of a limiting law.

## In-Browser Witness & Illustration

This miniature uses the 1997 [rank table](https://johncremona.github.io/book/fulltext/table1.pdf) and [coefficient table](https://johncremona.github.io/book/fulltext/table3.pdf). Ice takes 37B1 and 40A1, both rank zero. Rose takes 37A1 and 43A1, both rank one. The twelve columns are the common good primes from 7 through 59: 7, 11, 13, 17, 19, 23, 29, 31, 41, 47, 53 and 59.

At 29 the ice tips lie at −6 and −2, giving −4. The rose tips reach 6 and −6, so their centre sits exactly at zero. At 59 the means are 4 and −2. The signed gap has changed from −4 to 6. Only the pins have numerical meaning; the threads ease the eye between columns.

The ranks are given labels. Two curves per rank illustrate the averaging in [the original study](https://arxiv.org/abs/2204.10140v1); they cannot establish a population oscillation or a rule for predicting rank.

## Caveats & Scope Boundaries

No exact universal waveform or rank formula is asserted here. These are finite samples, and the original data plots are in the manuscript, not the interpolated study above.

## BibTeX

```bibtex
@misc{murmurations2022,
  author       = {Yang-Hui He and Kyu-Hwan Lee and Thomas Oliver and Alexey Pozdnyakov},
  title        = {{Murmurations of elliptic curves}},
  year         = {2022},
  eprint       = {2204.10140v1},
  archivePrefix = {arXiv},
  primaryClass = {math.NT},
  url          = {https://arxiv.org/abs/2204.10140v1}
}
```
