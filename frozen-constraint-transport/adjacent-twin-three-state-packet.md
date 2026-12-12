# Adjacent twins: the neutral state and the bipartite residue

**Objects and data.** A marked twin edge and the two new spokes at each common neighbor of its ends. The edge color c deletes the packet (c,c). The remaining packets are one neutral and two complementary mixed packets.

**Exact reduction.** Neutral is available at a vertex exactly when all old incident edges have color c. Every old edge between mixed packets requires them to differ, regardless of the old edge's color. Thus choose neutral everywhere available, then bipartition the remainder. To count all extensions, sum 2 to the number of residual components over allowable choices of neutral sets that leave a bipartite residue. A failed color has a visible odd-cycle certificate.

**Boundary.** Valid for identical common links, not arbitrary overlapping neighborhoods. A pentagon with an opposite-color leaf at its repeated turn can defeat both choices of the twin edge, despite admitting all one-apex extensions. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/d761d2b37d6e75296a162936cd27613373acddce/05-knowledge/results/ramanujan_erdos151_adjacent_twins_bipartite_residue_20261212.md).
