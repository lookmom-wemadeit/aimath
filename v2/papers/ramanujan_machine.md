---
id: "ramanujan_machine"
plate: 1
title: "Continued Fractions"
source_url: "https://arxiv.org/pdf/1907.00205v4#page=7"
source_locator: "arXiv v4 PDF p. 7, Fig. 3 (convergence rates of the polynomial continued fractions); Nature figures 1-4 (concept flow, MITM-RF, Descent&Repel, Catalan constant) are on the paywalled article page; Nature body text not read."
paper_title: "Generating conjectures on fundamental constants with the Ramanujan Machine"
paper_url: "https://www.nature.com/articles/s41586-021-03229-4"
paper_title_2: "AI maths whiz creates tough new problems for humans to solve"
paper_url_2: "https://www.nature.com/articles/d41586-021-00304-8"
date: "2021-02-03"
date_2: "2021-02-03"
lab: "Technion – Israel Institute of Technology"
lab_code: "TECHNION"
system: "Ramanujan Machine"
ai_role: "Not a language model: two numerical search algorithms (a meet-in-the-middle variant, MITM-RF, and a gradient-descent variant, Descent&Repel) match the limits of polynomial continued fractions against fundamental constants. They output conjectures only; proofs came, when they came, from humans."
releases:
  - {"date":"2019-06-29","event":"arXiv:1907.00205 v1 (first preprint, before the Nature version)"}
  - {"date":"2021-02-03","event":"Nature article published online; Nature news item the same day"}
authors:
  - "Gal Raayoni"
  - "Shahar Gottlieb"
  - "Yahel Manor"
  - "George Pisha"
  - "Yoav Harris"
  - "Uri Mendlovic"
  - "Doron Haviv"
  - "Yaron Hadad"
  - "Ido Kaminer"
venue: "Nature 590, 67-73 (2021)"
doi: "10.1038/s41586-021-03229-4"
arxiv: "1907.00205"
peer_reviewed: true
formalization: "None. The machine proves nothing and no Lean/Isabelle development is part of the work. Conjectures are checked numerically only; individual conjectures were later proved or disproved by humans."
status: "Peer-reviewed (Nature, 2021). The output is a list of conjectures: the authors report that several were simple to prove, others remain unproved."
domain: "Number theory"
plate_url: "https://aimath.lookmom.art/v2/#ramanujan_machine"
dossier_url: "https://aimath.lookmom.art/v2/papers/ramanujan_machine.md"
mcp_resource: "aimath://paper/ramanujan_machine"
---

# Ramanujan Machine: algorithmically conjectured continued fractions for fundamental constants (Plate 1, "Continued Fractions")

One-line result: Two numerical search algorithms enumerated polynomial continued fractions and reported dozens of known and previously unknown formulas for constants such as $\pi$, $e$, Catalan's constant and zeta values, as conjectures; some were proved quickly, others stayed open.

## Metadata & Primary Sources

| Field | Value |
| --- | --- |
| Plate | 1 of 65 |
| Plate title | Continued Fractions |
| Plate date | 2021-02-03 (Nature online publication) |
| Lab / system | Technion – Israel Institute of Technology / Ramanujan Machine |
| Field | Number theory |
| Venue / form | Nature 590, 67-73 (2021) |
| DOI | 10.1038/s41586-021-03229-4 |
| arXiv | 1907.00205 (v4, dated 2020-04-30, with the Nature journal reference in its metadata; its title and author order differ: "The Ramanujan Machine: Automatically Generated Conjectures on Fundamental Constants") |
| Peer review | Yes (Nature research article) |
| Paper | https://www.nature.com/articles/s41586-021-03229-4 |
| Full text · primary link | https://www.nature.com/articles/s41586-021-03229-4 |
| Full text · open preprint | https://arxiv.org/abs/1907.00205 |
| Source guide | https://arxiv.org/pdf/1907.00205v4#page=7 : arXiv v4 figures are Fig. 1 (conceptual flow, p. 4), Fig. 2 (MITM-RF, p. 6), Fig. 3 (convergence rates, p. 7) and Fig. 4 (Descent&Repel schematic, p. 8). The Nature article lists Fig. 1 conceptual flow, Fig. 2 Meet-In-The-Middle Regular Formula algorithm, Fig. 3 Descent&Repel algorithm and Fig. 4 efficient computation of the Catalan constant with new PCFs (figure images on https://www.nature.com/articles/s41586-021-03229-4). Only the arXiv v4 text was read in full; the Nature body text is paywalled. |
| Companion news item | https://www.nature.com/articles/d41586-021-00304-8 |
| Project code and results | http://www.ramanujanmachine.com/ |
| Authors (credited) | Raayoni, Gottlieb, Manor, Pisha, Harris, Mendlovic, Haviv, Hadad, Kaminer (Technion; Mendlovic listed at Google Inc. in the arXiv revision) |

Source note: the Nature news item d41586-021-00304-8 (D. Castelvecchi) is a separate short piece, not the research article. The research article's full text is paywalled; algorithm details below are taken from the open arXiv revision 1907.00205 v4 (which carries the Nature journal reference) and are labelled as such.

## Abstract & Main Result

The Nature abstract states that the authors propose algorithms that "discover mathematical formulas for fundamental constants", that these "find dozens of well known formulas as well as previously unknown ones, such as continued fraction representations of $\pi$, $e$, Catalan's constant, and values of the Riemann zeta function", and that "several conjectures found by our algorithms were (in retrospect) simple to prove, whereas others remain as yet unproved". Two algorithms are named: a variant of meet-in-the-middle and a gradient descent optimization tailored to the recurrent structure of continued fractions. Both match numerical values, so they "conjecture formulas without providing proofs".

The arXiv revision gives the setting: identities of the form (integer-polynomial expression in a constant $c$) $=$ (polynomial continued fraction, PCF), with all coefficients integers. It also records that after the first preprint appeared, community members proved all formulas of that first manuscript within a few months, which prompted the larger MITM-RF search whose newer outputs (for $\zeta(3)$, $\pi^2$ and Catalan's constant) were partly unproved when the arXiv revision was written.

## Formal Mathematical Statements

Polynomial continued fraction (the dossier's indexing; the source papers index the same objects differently). For integer polynomials $a,b$ put

$$K(a,b)=b(0)+\cfrac{a(1)}{b(1)+\cfrac{a(2)}{b(2)+\cfrac{a(3)}{b(3)+\cdots}}}.$$

Convergents $p_n/q_n$ satisfy $p_n=b(n)p_{n-1}+a(n)p_{n-2}$ and $q_n=b(n)q_{n-1}+a(n)q_{n-2}$ with $p_{-1}=1,\ p_0=b(0),\ q_{-1}=0,\ q_0=1$. A search target is an identity $\gamma(c)/\delta(c)=f_i\big(K(a,b)\big)$ for integer polynomials $\gamma,\delta$ in the constant $c$ and a small list of simple maps $f_i$ such as $x\mapsto x$ or $x\mapsto 1/x$.

Two conjectures that the arXiv v4 abstract lists as unproved at the time, written in this dossier's indexing: $24/\pi^2=K(8n^4,\,7n(n+1)+2)$ and $8/(7\zeta(3))=K(-n^6,\,(2n+1)(3n^2+3n+1))$.

The arXiv text reports that formulas found by its MITM-RF search converge exponentially or super-exponentially, whereas the vast majority of previously known continued fractions for $\pi$ converge polynomially (its Fig. 3, with convergence tested numerically to 100 digits for each result). It also states that conjectures were tested to up to 2000 digits, and that this does not replace a formal proof.

## Proof & Construction Architecture

Reported by the arXiv revision (not re-derived here):

1. MITM-RF. Enumerate integer polynomials for the continued-fraction side and for the constant side separately. Evaluate the continued-fraction side to low precision by the recurrence with exact integers, store the values in a hash table, evaluate the other side, and look values up. Hits are re-evaluated with more continued-fraction iterations to validate them as conjectured formulas. The arXiv text states the cost as $O(M+N)$ time and $O(N)$ space for the two lists of sizes $M$ and $N$, instead of $O(MN)$ for direct comparison.
2. Descent&Repel. An optimization-based method, described in the arXiv text as converging to integer lattice points that define conjectured formulas. Its details are not reproduced here.
3. Validation is numerical (the arXiv Fig. 3 caption speaks of 100 digits; the text speaks of up to 2000 digits). The output is a table of conjectures labelled known or unknown.
4. Proofs are separate human work. Dougherty-Bliss and Zeilberger (arXiv 2004.00090) proved some of the conjectures and generalized them symbolically.

## Formalization & Verification Status

- Machine-checked proof of the machine's output: none. The method never produces a proof.
- Numerical verification: arXiv text reports tests to 100 digits (Fig. 3) and up to 2000 digits (Section 1); this is evidence, not proof.
- Human proofs: the paper abstract reports that several conjectures were simple to prove and others remain unproved.
- Later preprints (not peer reviewed as far as read): A. Shvets, arXiv 2604.06239, proves the value of the project's conjecture Z2 ($12/(7\zeta(3))$ via a Domb-number Apery limit). A. Shvets, arXiv 2604.14219, gives an eta-product derivation of the level-8 limit behind conjecture Z1 and states that the continued fraction for $8/(7\zeta(3))$ already appears in Batut-Olivier and was later rediscovered by the Ramanujan Machine as conjecture Z1 (the underlying Apéry limit having been proved earlier by Golyshev).
- Peer review: Nature 2021 for the paper itself.

## In-Browser Witness & Illustration

The mathematical distinction a viewer should keep: a convergent is an exact rational number computed from the recurrence, whereas the statement that the limit equals a given constant is an infinite claim that no finite table establishes. Agreement to many digits is strong evidence but, as the authors themselves say, does not replace a proof.

## Caveats & Scope Boundaries

- The system conjectures; it does not prove. Open conjectures stay open, and proof status has changed since 2021 (see above).
- A numerical match is not a theorem. The Nature article's own list of formulas, and each formula's proof status, should be consulted via the DOI.
- Algorithm details come from the open arXiv revision, not the paywalled Nature body text.
- Some "new" formulas were later identified as rediscoveries of older results (see the Z1 note above); the dossier does not claim priority for any single formula.
- The two displayed conjectures are quoted from the arXiv v4 abstract only to show the shape of a result.

## BibTeX

```bibtex
@article{Raayoni2021Ramanujan,
  author  = {Raayoni, Gal and Gottlieb, Shahar and Manor, Yahel and Pisha, George and Harris, Yoav and Mendlovic, Uri and Haviv, Doron and Hadad, Yaron and Kaminer, Ido},
  title   = {Generating conjectures on fundamental constants with the {R}amanujan {M}achine},
  journal = {Nature},
  year    = {2021},
  volume  = {590},
  pages   = {67--73},
  doi     = {10.1038/s41586-021-03229-4},
  url     = {https://www.nature.com/articles/s41586-021-03229-4}
}
```
