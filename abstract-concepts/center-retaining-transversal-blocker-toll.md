# Retaining the center: a blocker toll from matching transversals

**Carrier.** A safe-set exchange around an untouched center. The link has a matching on its simple parents and a path on the remaining sites. Every simple parent has a unique mate and a two-contact representative in the middle row of the path.

**Mark.** A mixed representative is forced to meet its nonsimple parent by a *free* edge. That mark makes the entire middle row independent. A matching tells which simple vertices may be kept without making a triangle through the original center.

**Move.** Keep the original center and both ends of the path. Pick one member of each matching pair to remove; keep the complementary members. Insert the corresponding middle-row representatives and one mate of a removed simple parent.

**Read.** For a fixed mate, the other removed sites range independently over their matching pairs. A blocker set meets every such choice exactly when it contains a whole pair. This demands at least two free edges from each mate to the middle row. It reads the link as a product of choices rather than counting isolated wedges. In the degree-nine case there are six mates, so this row takes at least twelve slots.

**Defect.** The move needs the retained link sites independent, the center untouched, and the chosen outsiders to miss all retained sites. Without the free mark at the nonsimple parent, triangles among representatives are not ruled out. Without retaining the original center, the exchange has too few vertices.

**Source.** [Order-43 proof, final transversal case](https://github.com/eliottcassidy2000/math/blob/33f62ac8f18cb2bac51f69e31c59399a135b3660/research/erdos151_untouched_center_order43_doubled_and_transversal_20261214.md). Compare the [one-sided Hall condition](https://github.com/eliottcassidy2000/abstract-structures/blob/13cecb258ae19b335abe450e6a3253e245e4e043/abstract-concepts/charged-wedge-endpoint-injection.md): that checks all internal wedges of a subset, while here the neighborhood of one mate has to hit every matching transversal.
