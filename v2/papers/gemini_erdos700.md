---
id: "gemini_erdos700"
plate: 9
title: "Seven Hundred Problems"
source_url: "https://arxiv.org/pdf/2601.22401v3#page=4"
source_locator: "arXiv v3 PDF p. 4 (process figure: 700 problems, 200 candidates, 63 technically correct, 13 meaningful), Tables 1-3 on pp. 3-8 (taxonomy and the 200-answer grading); Remark 2.2 (Erdős-1051 Lean formalization); the raw-output log and appendix were not read"
paper_title: "Semi-Autonomous Mathematics Discovery with Gemini: A Case Study on the Erdős Problems"
paper_url: "https://arxiv.org/abs/2601.22401"
paper_title_2: "Towards Autonomous Mathematics Research (companion paper introducing the Aletheia agent)"
paper_url_2: "https://arxiv.org/abs/2602.10177"
date: "2026-01-29"
date_2: "2026-02-10"
lab: "Google DeepMind"
lab_code: "DEEPMIND"
system: "Aletheia (research agent built on Gemini Deep Think)"
ai_role: "An agent built on Gemini Deep Think generated candidate natural-language solutions to open Erdős problems and a natural-language verifier filtered them; human mathematicians then graded the surviving candidates for correctness and meaningfulness. The paper reports a small set of meaningful outcomes: autonomous solutions, partial results, independent rediscoveries and literature identifications."
releases:
  - {"date":"2026-01-29","event":"arXiv:2601.22401 v1 posted"}
  - {"date":"2026-02-05","event":"arXiv v3 (a later revision reclassifies some results)"}
  - {"date":"2026-02-10","event":"Companion arXiv:2602.10177 (Aletheia) posted"}
authors:
  - "Tony Feng"
  - "Trieu Trinh"
  - "Garrett Bingham"
  - "Jiwon Kang"
  - "Shengtong Zhang"
  - "Sang-hyun Kim"
  - "Kevin Barreto"
  - "Carl Schildkraut"
  - "Junehyuk Jung"
  - "Jaehyeon Seo"
  - "Carlo Pagano"
  - "Yuri Chervonyi"
  - "Dawsen Hwang"
  - "Kaiying Hou"
  - "Sergei Gukov"
  - "Cheng-Chiang Tsai"
  - "Hyunwoo Choi"
  - "Youngbeom Jin"
  - "Wei-Yuan Li"
  - "Hao-An Wu"
  - "Ruey-An Shiu"
  - "Yu-Sheng Shih"
  - "Quoc V. Le"
  - "Thang Luong"
venue: "arXiv preprint"
doi: null
arxiv: "2601.22401"
peer_reviewed: false
formalization: "None as the main output: the solutions are natural-language proofs judged by a model verifier and then by human experts. The paper's Remark 2.2 states that the Erdős-1051 solution was formalised in Lean 4 by a coauthor (K. Barreto); that formalization was not inspected."
status: "Preprint, not peer reviewed in the sources checked. The central result is a graded case study: of 200 candidate answers definitively graded, 13 were judged meaningfully correct."
domain: "Combinatorics & number theory"
plate_url: "https://aimath.lookmom.art/v2/#gemini_erdos700"
dossier_url: "https://aimath.lookmom.art/v2/papers/gemini_erdos700.md"
mcp_resource: "aimath://paper/gemini_erdos700"
---

# Semi-autonomous attack on open Erdős problems with Gemini (Plate 9, "Seven Hundred Problems")

One-line result: A Gemini Deep Think based agent run on about 700 open Erdős problems produced 13 meaningfully correct outcomes after human grading, of which the paper counts two autonomous solutions, with the large majority of its flagged answers wrong or vacuous.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 9 of 65 |
| Plate title | Seven Hundred Problems |
| Plate date | 2026-01-29 (arXiv v1) |
| Lab / system | Google DeepMind with academic coauthors / Aletheia on Gemini Deep Think |
| Field | Combinatorics & number theory |
| Venue / form | arXiv preprint (v1 2026-01-29; v3 2026-02-05) |
| DOI | none |
| arXiv | 2601.22401 |
| Peer review | No (preprint) |
| Paper | https://arxiv.org/abs/2601.22401 |
| Full text · primary link | https://arxiv.org/abs/2601.22401 |
| Companion agent paper | https://arxiv.org/abs/2602.10177 |
| Source guide | https://arxiv.org/pdf/2601.22401v3#page=4 : arXiv v3 (5 Feb 2026) has no data plots; the relevant figure is the process diagram on p. 4 (700 problems, 200 candidate solutions, 63 correct, 13 meaningfully correct), with Table 1 (p. 3, taxonomy of the 13 results), Table 2 (p. 5, grading of 200 responses) and Table 3 (p. 8, all novel autonomous LLM results on Erdős problems known at writing). Sections 2-5 give each of the 13 problems. The appendix (Erdős-75 case study) and the raw-output log were not inspected. |
| Problem database | https://www.erdosproblems.com/ |
| Authors (credited) | 24 authors: Google DeepMind staff and academic mathematicians (see frontmatter) |

Source note: figures are from the arXiv v3 PDF (dated 5 Feb 2026 on its arXiv stamp); the Aletheia agent is described in the companion paper "Towards Autonomous Mathematics Research" (arXiv:2602.10177). The arXiv v1 date is 2026-01-29. The agent was deployed on the then-700 open problems from 2 to 9 December 2025, according to the paper.

## Abstract & Main Result

The paper describes a campaign in which the agent Aletheia (built on Gemini Deep Think, with a natural-language verifier) was run on 700 problems listed as open in the Erdős problems database. The pipeline flagged 212 responses as potentially correct (the paper also rounds this to about 200). Human experts definitively graded 200 of them: 137 (68.5 percent) were flawed, 63 (31.5 percent) were technically correct, and only 13 (6.5 percent) were meaningfully correct; 12 further responses were ambiguous. Of the 63 technically correct answers, 50 were mathematically vacuous because the problem statement had been misread, for example in a way that made the question trivial. The paper itself notes that the "open" status of many of these problems reflected obscurity rather than difficulty.

The 13 meaningful results are classified as: 2 autonomous solutions (the paper names Erdős-652 and Erdős-1051; the first is described as an immediate reduction to existing literature), 2 partial results (Erdős-654 and 1040), 4 independent rediscoveries of known results (Erdős-397, 659, 935, 1089) and 5 identifications of existing literature. The v3 abstract groups these as 4 novel autonomous solutions (Erdős-652, 654, 1040, 1051) and 9 literature-based outcomes. The abstract currently served by the arXiv listing, however, uses a different grouping ("5 through seemingly novel autonomous solutions, and 8 through identification of previous solutions"), whereas the abstract printed in the v3 PDF says 4 and 9; the text read here follows the v3 PDF.

## Formal Mathematical Statements

Individual Erdős problems are stated in the database, one per problem number; no single theorem is the paper's result. The measured quantities are counts over a fixed problem set, as above. As a check of the reported arithmetic: $137+63=200$, $137/200=68.5\%$, $63/200=31.5\%$, $13/200=6.5\%$.

## Proof & Construction Architecture

1. Selection: problems marked open in a public database as of the run.
2. Generation: Aletheia, a generate-verify-revise loop using Gemini Deep Think and tool use for literature search (described in the companion paper).
3. Filtering: a natural-language verifier flags candidates (212 of 700).
4. Human grading by expert mathematicians into flawed, technically correct (including vacuous), ambiguous, and meaningfully correct, and classification of the meaningful ones as autonomous, partial, rediscovery or literature identification.

## Formalization & Verification Status

- No machine-checked (Lean) proofs. Verification is by a natural-language model verifier and then by human experts.
- The paper is a preprint and has not been peer reviewed in the sources found.
- The classification of the 13 results differs between the arXiv listing abstract and the v3 PDF; the figures above are those of the PDF read (v3). The paper itself says its classification is at best an upper bound on novelty and subject to revision.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: a proof that is technically valid for a statement is not the same as a proof of the statement the poser intended; the paper reports that most of its "technically correct" answers solved a misread, hence trivial, problem. Likewise, finding that a problem was already solved in the literature is a different outcome from proving something new. Counts of problems in each category are properties of the grading procedure, not of mathematics.

## Caveats & Scope Boundaries

- The authors describe the system as semi-autonomous: humans grade, interpret and sometimes simplify.
- Only a small fraction of problems yielded meaningful results; the paper emphasizes the low precision (6.5 percent).
- Several outcomes are literature identifications or rediscoveries, not new theorems.
- The split between autonomous and literature results is stated differently in the arXiv listing abstract and in the v3 PDF; the dossier follows the PDF.
- The authors report that none of the four autonomous or partial solutions individually rises to the level of a research paper, and that some are at the level of student exercises.
- Not peer reviewed; formal verification absent.

## BibTeX

```bibtex
@misc{Feng2026Semi,
  author        = {Feng, Tony and Trinh, Trieu and Bingham, Garrett and Kang, Jiwon and Zhang, Shengtong and Kim, Sang-hyun and Barreto, Kevin and Schildkraut, Carl and Jung, Junehyuk and Seo, Jaehyeon and Pagano, Carlo and Chervonyi, Yuri and Hwang, Dawsen and Hou, Kaiying and Gukov, Sergei and Tsai, Cheng-Chiang and Choi, Hyunwoo and Jin, Youngbeom and Li, Wei-Yuan and Wu, Hao-An and Shiu, Ruey-An and Shih, Yu-Sheng and Le, Quoc V. and Luong, Thang},
  title         = {Semi-Autonomous Mathematics Discovery with {G}emini: A Case Study on the {E}rd{\H{o}}s Problems},
  year          = {2026},
  eprint        = {2601.22401},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2601.22401}
}
```
