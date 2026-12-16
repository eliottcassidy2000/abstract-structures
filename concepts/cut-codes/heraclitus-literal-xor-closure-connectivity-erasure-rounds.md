# Literal XOR closure as surviving connectivity

**Aliases:** all-split rectangle, cycle-compatible edge reports, cut-space zero predicate.

**Carrier and inverse.** On a connected graph, an edge labelling is the XOR of two endpoint bits exactly when all cycle sums vanish. To reconstruct the bits, fix one root bit and integrate along a spanning tree; the cycle tests make the remaining edges agree, and the only ambiguity is a global bit flip. On a complete bipartite table it is enough to test the rectangles of size 2 by 2.

**What the carrier preserves.** All-zero surviving reports exclude a nonzero cut exactly when the surviving queried edges are connected. In contrast, when the only competitors are single-vertex flips, an edge cover suffices. Two disjoint live edges covering a 2-by-2 board separate those two decision models.

**Finite operation.** For a batch, contract the surviving zero-edge components and keep all unused physical contacts as distinct quotient edges. A second batch must have edge connectivity strictly greater than the number of erasures still available. Four-cycle equivalence does not give a second copy of an already spent physical edge.

**Sharp test.** Under three arbitrary located erasures on a 4-edge-connected simple bipartite graph, the feedback budget is n+2, and two batches achieve it iff a Hamilton cycle exists. A tree opening fails when two same-shore leaves become singletons, or when the first two vertices of a spanning path each become singletons and their old contact is spent. This classification is about literal comparison reports, not arbitrary pooled cuts or actual arithmetic-table availability.

[Proof and finite replay](https://github.com/eliottcassidy2000/math/blob/3ee6213605eb88327940fceb3ad0046298c99997/research/heraclitus_four_cycle_xor_three_erasure_hamiltonian_threshold.md).
