# Overlap transfers, square-sum paths, and graceful palette deficit

**Core distinction.** Record objects, their marks, their forgetful fibers, and the tests downstream. Equal mass after forgetting labels is not equal behavior in a gluing.

| Application | Carrier and gluing mark | What the mass alone forgets |
|---|---|---|
| Tournament window metagraph | A Hamilton spine and the common three-vertex chord of two four-tiles | Which relative orientation survives into the next tile |
| Square-sum path | Directed listing of a labeled undirected path, with actual numeric endpoint labels and occupied labels | Which endpoint sums are squares after concatenation, cyclic rerooting or edge exchange |
| Graceful completion | A marked forest, its component partition, and the multigraph of actual available contacts for each unused difference | Which contacts still bridge different components without repeating a color |

**Exact transfer.** At order four the fibers are H(T)/|Aut(T)| = 1,1,1,5. The five strong lifts are four cuts of one cycle plus a different path. A sliding four-tile is an edge between the backward bits on its first and last triple. The strong letter has transfer [[1,1],[1,2]], giving F_(2w+3) short-edge fillings for w consecutive strong windows. At five vertices the two overlap windows account for all 64 fixed-spine addresses, with a separate factor of two from the unseen long chord. Keeping only the four graph classes loses admissibility: a source-window after a transitive one can glue while the reverse order cannot. The transfer needs exactly two internal states in the counting model.

**Exact obstruction.** On [1,n], n≥5, exactly ceil√(n+1)−1 graceful difference colors never appear on square-sum edges. The two opposite-parity squares nearest n+1 give a square-sum rainbow forest using every feasible color. Alternating the two reflections cannot cycle because their product translates by a nonzero amount. The forest need not lift to a graceful tree; at n=6 the compulsory longest edge and the only square-sum choices of lengths two and three make a triangle. In fact the best graceful n=6 tree has only two square-sum edges, attained by {1–6,1–5,2–5,1–3,4–5}.

**Infinitely many failures of the same hereditary completion.** For each a≥4 put g=2a+1 and take the unique C strictly between a² and (a+1)² with C≡2 mod g. It exists: a²≡2 would force g|7. For n=C−1 the two sums used are a² and (a+1)². Both reflections agree modulo g and there are a+1 orbits of the involution x↦a²−x on residues; each orbit is represented since n≥g. The forest has exactly a+1 components by the sharp bound, so these residue orbits are precisely its components. As n≡1 mod g, the extreme labels already connect and the mandatory graceful longest edge cannot be added without editing the forest. This is a failure of that specific construction, not of the graceful-tree conjecture or graceful paths after rank relabeling.

**Next recursion.** Contract each marked forest component. For each unused difference retain the available edges as a colored contact multigraph. Completion preserving the old forest is exactly choosing a rainbow spanning tree of that quotient. Equivalently the graphic rank of the union of any subfamily of the remaining color classes must be at least the number of those classes (Rado's independent-transversal criterion). As in the tournament overlap, counted fibers and compatibility across the boundary are different maps.

**Adjacent concepts to index.**
- [Four-tile arithmetic selectors](https://github.com/eliottcassidy2000/abstract-structures/blob/dc1f1a1bad2bfa5ad61fe851e8004078c4031b40/abstract-concepts/tournament-four-tiling-fibers-square-sum-graceful.md) use nonconsecutive actual values for square sums and ranks for gracefulness, a different label convention from the obstruction above.
- [Quotient-valued seam holonomy](https://github.com/eliottcassidy2000/abstract-structures/blob/fda783fbbbd5463a9478eae5c23b6c51f47aaf82/matrix-tournament/periodic-seam-quotients-and-coupled-cycles.md) shows that separate passing cycle checks can still fail to glue jointly.
- [Balanced switches for cyclic orders](https://github.com/eliottcassidy2000/math/blob/21981c892d9ca67759e3fd1c52f1a7ba31def96a/research/fermat_universal_cycle_switch_stars_hadamard_20261213.md) turn unknown-order marked closure into an exact Hadamard orthogonality condition, rather than a count of unrooted types.

[Detailed proof and five-vertex transition table](https://github.com/eliottcassidy2000/math/blob/18ca6408fd6186950fe3c0b5875799ca90cc372b/research/fermat_four_vertex_sliding_metagraph_and_palette_deficit_20261213.md)
