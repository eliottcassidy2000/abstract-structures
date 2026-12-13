# Alexander, face placement, and the tournament spectrum

**Exact map:** send a finite tournament to the simplicial complex of its transitive subsets. Separately, select an embedding of that complex and retain a marked component of its complement.

| Level | Information kept | What can disappear |
|---|---|---|
| Scores, Hamiltonian count, face counts | Numerical summaries of the board | Which transitive faces meet |
| Directed flag complex | The actual incidences of transitive faces | The way the complex sits in an ambient 3-space |
| Embedded complex with a marked exterior | Loops and how they persist in the exterior | Abelianizing the loop group can erase the obstruction |

A five-vertex single flip changes a bipyramid boundary with a pole-to-pole edge into a collapsible complex while retaining scores and face counts. At six vertices, equal Hamiltonian counts also coexist with different intrinsic Betti numbers. The same first five-vertex complex embeds with either the round sphere or [Alexander's horned sphere](https://pmc.ncbi.nlm.nih.gov/articles/PMC1085500/) as its bipyramid boundary. The marked exteriors have equal first homology and different fundamental groups. [Exact witness, collapse and replay](https://github.com/eliottcassidy2000/math/blob/b8738ed632a9217281d9e477db7b779f75265ef4/research/hardy_alexander_horned_flag_and_tournament_spectrum_20261213.md).

**Scope:** intransitivity does not imply wildness. No canonical spatial embedding or theorem converting tournament flips to ambient isotopies is claimed. Next useful experiment: choose a fixed spatial rule for an increasing family and compute the induced homomorphisms on complements, not just their Betti numbers.
