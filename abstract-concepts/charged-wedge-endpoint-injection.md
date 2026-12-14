# Charged wedges: degree at the receiver, not a global price

**Carrier.** Bipartite graph of charged support pairs. A support has a representative; each usable parent has a distinct mate. Simple mates have exactly one contact in the old link.

**Mark.** Retain the bipartition and the simple status of each mate. Forgetting the side lets the same representative–mate edge appear to belong to wedges with either center.

**Move.** Replace the three sites of a wedge with the two representatives and the two simple leaf mates. The shared center mate forces the two leaf mates to be nonadjacent. A failure must use an edge between one representative and the other leaf's mate.

**Read.** On one side, a given blocker names a unique wedge: the representative gives its center and one leaf, the mate gives the other leaf. Charge that edge against the actual residual degree of the mate. At maximum degree nine with no free edge incident to a degree-nine vertex, a simple mate spends one slot on its parent and one per charged support, leaving at most 7−d.

**Defect and composition.** The geometric wedge exchange still makes sense without a side mark, but the injection can fail if the proposed third site neighbors both ends of the representative's support. For a charged bipartite subchart it is legitimate to discard all other support moves; the retained charges are still forced in the ambient graph. This allows the dense core to be checked without matching its arms. This is a capacity certificate, not a test for reconstructing the graph.

**Proof sources.** [Degree-nine no-touch theorem and replay](https://github.com/eliottcassidy2000/math/blob/685c361f45e57de1dc18e95d5d90e36503ac063f/research/erdos151_no_touch_no_edge_cap_wedge_injection_20261214.md); [open wedge exchange](https://github.com/eliottcassidy2000/math/blob/b2bada44d6100739264b679f444b57b448381f0d/research/erdos151_no_touch_123_open_wedge_exchanges_20261214.md); [six-cell alternative, which uses exclusivity rather than a mate's degree budget](https://github.com/eliottcassidy2000/math/blob/d2bbd1281966d90aa5500741943bee7bbd6497ce/research/erdos151_no_touch_degree_nine_no_budget_20261214.md).

## Exact one-side test and a square-free example

Form a multigraph on the simple marks on the chosen side, with one edge between the two leaves of each open wedge, and its center as edge label. A choice in the one-side model is an orientation toward the mate that pays, with indegree at most its residual capacity. By capacitated Hall, this is possible exactly when every subset of simple marks has at least as many slots as internal wedges. The test does not enforce the cross-side or ambient constraints.

The test can reject a square-free chart without seeing any 2-by-3 grid. Take the nine points and twelve lines of the affine plane over F₃ (three vertical lines and nine lines of slopes 0, 1, and 2). Mark point-side mates simple and line-side mates usable. Charge all incidences. Two points lie on just one line; there is no square. The twelve lines give 36 wedges, against 9(7−4)=27 slots at degree-nine no-touch. This is an abstract chart illustrating the capacity constraint, not an embedding into the order-nine link.
