# Tournament converse as modular cusps and tetrahedron edges

**Status: exact finite equivariant dictionary.** [Proof and source notes](https://github.com/eliottcassidy2000/math/blob/b5d7720224b81e3d6754e551a4083b65dcbabf9d/research/level-five-converse-modular-cusps-and-volume-cutoffs.md).

- **Object:** the regular cyclic tournament on five labels, with edges of differences 1 and 2 modulo 5. The even-relabeling group A5 acts with stabilizer C5.
- **Forget:** the flag that marks one vertex. The full regular orbit of 60 flags maps to 12 labeled tournaments, A5/C5. After choosing compatible basepoints this is the 12-point cusp set of the modular curve X(5), identified with nonzero vectors modulo ±.
- **Forget orientation:** tournament converse commutes with A5 and corresponds to [v]→[2v]. The six pairs are the six projective lines and the six Sylow-5 subgroups.
- **Read by fixing a label:** delete that vertex. The stabilizer A4 acts regularly on the 12 outcomes and the converse action matches reversal of a directed tetrahedron edge. Vertex deletion forgets no information *within this fixed-label orbit*, but there is no deterministic A5-equivariant choice of a label to delete.
- **Failure test:** the twelve *unlabeled* tournaments are a different set, with no such transitive relabeling action. Matching the integer 12 alone does not transport an action.
- **Independent observer:** fixed classes divided by unordered nontrivial converse pairs is maximized globally at five (8 over 2). It is not the statistic that creates the cusp map. For comparison, the modular Euler characteristic normalizes −10 by 120 in SL2, and literal factorial, ball volume, and polycube plateau occur at different indices.

**Reuse:** seek a marked permutation orbit, compute its object and flag stabilizers, then compare both stabilizer inclusions and commuting involutions. To disprove a proposed dictionary, check these before matching census totals.
