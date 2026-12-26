# Third-party code

The plates, WebGL2 shaders, numerical routines, drafting overlays and Web Audio synthesizers are self-contained in `index.html`. The separate reader uses [PDF.js 5.4.624](https://www.npmjs.com/package/pdfjs-dist/v/5.4.624) (Apache 2.0) and [Temml 0.14.1](https://www.npmjs.com/package/temml/v/0.14.1) (MIT). The text-layer styles are adapted from PDF.js. [Reader notices](reader/NOTICES.txt) cover the software, fonts, image codecs and licensed documents.

Embedded mathematical witness data and upstream attributions:

| Name | Licence | Source | Where used |
| --- | --- | --- | --- |
| AlphaTensor 4×4×4 F₂ rank-47 factorization | Apache-2.0 | https://github.com/google-deepmind/alphatensor | Plate 05 (original edition: 01), derived witness data |
| FunSearch 512-point cap set generator in F₃⁸ | Apache-2.0 | https://github.com/google-deepmind/funsearch | Plate 07 (original edition: 02), ported generator |
| AlphaEvolve 593 kissing spheres in R¹¹ and rank-48 complex ⟨4,4,4⟩ decomposition | Apache-2.0 | https://github.com/google-deepmind/alphaevolve_results | Plate 10 (original edition: 03), derived witness data |
| Langton’s ant source grids with 741, 385 and 487 black squares | MIT | https://github.com/404RubberDuck/langton-ant and https://github.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds | Plate 108, re-encoded grid data; [copyright and terms](#langtons-ant-source-grids) |

Plate numbers refer to the current chronological catalogue. The permanent links use study IDs and do not change when a historical paper is added. Each entry identifies the sources for its scientific claims separately from the studio drawing and score.

## Research sources and rights

The reader displays source pages separately from studio text and drawings. Where the source allows redistribution, the site can serve a byte-identical copy. Other documents load from the author, publisher or repository with attribution and version details on the plate. A freely accessible preprint is not necessarily the published edition. The source's own licence and any figure-specific credit lines apply.

- The hosted Markdown and JSON dossiers are the studio’s own summaries and bibliographic records, not the authors’ texts. Each links to its primary publication, repository or source. Papers, results, names and any quoted titles remain the property of their authors and publishers; nothing here transfers or licenses those rights.
- [Resolution](https://www.math.ias.edu/~bhatt/resolutions/index.html) is an anonymous Lean project shared by Bhargav Bhatt and János Kollár. The file index records paths and SHA-256 checksums for the 38,409 Lean modules in the [original-release mirror](https://github.com/CBirkbeck/resolutionOfSingularities/tree/32627f6d12354ea639356e1ab151e8c55f4b5273). The reader requests individual files directly from that mirror, not from the later port. No licence for redistributing the project is implied. The accompanying machine-generated overview is not the formal proof.
- The initial selection of 65 entries drew on the public list of mathematical discoveries made with artificial intelligence, plus four plates from the original 13-plate edition. Only the facts of dates, titles and sources are used; the list itself is not reproduced.
- Plate 97, “The Last Quantifier”, uses the two Boolean formulas in Figure 1C–D of [The Three-Body Problem is Computationally Hard](https://arxiv.org/abs/2612.22767v1) by Ilan Doron-Arad and Elchanan Mossel (MIT), submitted on 14 December 2026 and announced on 15 December UTC. The [non-exclusive distribution licence](https://arxiv.org/licenses/nonexclusive-distrib/1.0/) is granted to arXiv. The reader loads the [original PDF](https://arxiv.org/pdf/2612.22767v1) directly from arXiv. The site does not redistribute the manuscript or reproduce its figures. The logic trees, animated illustration and score are original to the studio.
- Plate 98, A Common Prime, illustrates OpenAI’s preprint [Beal’s conjecture and primes of order three](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf), dated 14 December 2026 and [released on 15 December](https://github.com/openai/math/pull/9). The reader loads the PDF directly from that revision of OpenAI’s GitHub repository. The site does not redistribute the manuscript or the Lean sources. The standing-wave illustration and music are original to the studio.
- The reader requests the original arXiv articles directly from the repository, with version and licence links on their respective entries. No copies of the PDFs, TeX figures or Lean sources are distributed with this site.
- Plate 99, “Seven Against Seven”, computes sums and differences for the set in equation (1) of Paul Winkler’s [A Proof of the Flexible Atom Conjecture](https://arxiv.org/abs/2612.27020v1) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
- Plate 100, “The Caustic”, is a primary-source addition, not part of that list. It is based on Google Research’s announcement of 15 December 2026 and the preprint “Constant-Time Dynamic Dictionaries Need Randomness” by Sorrachai Yingchareonthawornchai (ETH Zurich) and Goran Zuzic (Google Research), submitted on 9 December 2026 (arXiv:2612.15100) and licensed CC BY 4.0. The studio’s summary, drawing and sound are original; the paper’s text and figures are not reproduced, and the licence applies to the paper, not to this site.
- Plate 108 follows Benjamin Gundersen’s [Langton’s ant need not build a highway](https://hexagonmath.org/2612.04270v1), first released on 17 December 2026, and Ryo Morihara’s separate [Two smaller seeds for the expanding spiral of Langton’s ant](https://hexagonmath.org/2612.04807v1), released on 20 December. Both manuscripts are licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The original PDFs are linked at pinned revisions of [Gundersen’s](https://raw.githubusercontent.com/404RubberDuck/langton-ant/01ecfa1ae4ef170b127efa94d3532e246b116d4d/paper.pdf) and [Morihara’s](https://raw.githubusercontent.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/47ff1c515c4c5efb339c5fdc35b2dc7b91e722b5/paper.pdf) repositories, not redistributed. The three starting grids are embedded under the MIT terms [below](#langtons-ant-source-grids). The drawing and score are the studio’s. A finite walk does not prove the theorem.
- Plate 109, “A Second Ruler”, evaluates a special case of Lemma 2.1 in Cleon S. Barroso’s [A renorming of c₀ with the fixed point property](https://arxiv.org/abs/2612.25339v1). The [non-exclusive distribution licence](https://arxiv.org/licenses/nonexclusive-distrib/1.0/) is granted to arXiv.
- Plate 110, “The Vanishing Normal”, studies examples from Figure 1 of Gabriel Khan’s [Curve shortening flow untwists twisted curves](https://arxiv.org/abs/2612.26293v1) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). The starting parametrisations were inferred from the projections. The numerical evolution, viewing angles, curvature marks and sound are the studio’s, not figures or data supplied by the author.
- Plate 112, “The Double Fan”, uses a studio ladder graph to illustrate the path extension in Sergey Norin’s [3t−2 colours suffice](https://arxiv.org/abs/2612.26943v1). The paper is licensed [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- Plate 122, “The Order of Silence”, illustrates the rank claim in OpenAI’s preprint [On the Birch and Swinnerton-Dyer Conjecture for elliptic curves over ℚ](https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf), dated 19 December 2026 and [released on 20 December UTC](https://github.com/openai/math/pull/10). The reader fetches the original PDF directly from the pinned release. The two polynomial examples, the diagram and the musical analogy are the studio’s, not figures from the paper.
- Plates 123, 124 and 125 illustrate three companion preprints in the same OpenAI release, also dated 19 December 2026: [Finiteness of Tate–Shafarevich groups of abelian varieties over number fields](https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/Finiteness-of-Tate-Shafarevich-groups-of-abelian-varieties-over-number-fields-December-19-2026/paper.pdf) (123), [The Riemann hypothesis for elliptic curves over ℚ and their symmetric powers](https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Riemann-hypothesis-for-elliptic-curves-over-Q-and-their-symmetric-powers-December-19-2026/paper.pdf) (124) and [The Tate conjecture for divisors in positive characteristic](https://github.com/openai/math/blob/da599f2cecbc41da346df8a6f7af76ef37f27771/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/paper.pdf) (125). The original PDFs are linked at the pinned revision, not redistributed. The finite illustrations, drawings and scores are the studio’s. They are not figures from the papers or proofs of their claims.
- Google’s Cogentic manuscripts are linked to their original [Google Research repository](https://github.com/google-research/google-research/tree/master/cogentic_research_papers) or the [Google DeepMind project](https://github.com/google-deepmind/superhuman/tree/main/FutureMath/Erdos-Hajnal). The reader fetches the source PDFs at pinned revisions. Neither the articles nor their proof projects are part of this distribution.
- The studio’s MIT licence covers its own code, pictures and sound. It does not cover third-party research, the sources above, or the lab names, which are used only to identify the work.

An independent artistic and mathematical study, not affiliated with or endorsed by Google DeepMind, Google Research, Anthropic or OpenAI.

## Langton’s ant source grids

`v2/langton_seeds.json` encodes the original rows as hexadecimal masks, westernmost square first in the low bit. The 741-square grid is from [Benjamin Gundersen’s board](https://github.com/404RubberDuck/langton-ant/blob/01ecfa1ae4ef170b127efa94d3532e246b116d4d/board.txt) ([terms](https://github.com/404RubberDuck/langton-ant/blob/01ecfa1ae4ef170b127efa94d3532e246b116d4d/LICENSE)). The [385-square](https://github.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/blob/47ff1c515c4c5efb339c5fdc35b2dc7b91e722b5/ancestors/board385.txt) and [487-square](https://github.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/blob/47ff1c515c4c5efb339c5fdc35b2dc7b91e722b5/ancestors/board487.txt) grids are from Ryo Morihara ([terms](https://github.com/chw5gvkd82-cpu/langtons-ant-spiral-seeds/blob/47ff1c515c4c5efb339c5fdc35b2dc7b91e722b5/LICENSE)). Both papers and their figures have a separate [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) licence. The following MIT terms apply to the grid data:

```text
MIT License

Copyright (c) 2026 Benjamin Gundersen
Copyright (c) 2026 RYO MORIHARA

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Apache License 2.0

```text

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```
