# Turning a hard triangle separator into a soft cover

**Use the [linear degree/book ledger](degree-book-linear-ledger-and-three-slacks.md) for the near-endpoint bound.** It rules out quadratic sharpness without a soft-cover argument. The convex method below remains a reusable technique, not the best bound in this chart.

**Input cards.** The [Farey link-charge card](farey-odd-link-parity-two-fano-registers.md) distinguishes local incidence budgets from the global constraint they certify. The same separation helps the [near-Mantel degree/book tradeoff](https://github.com/eliottcassidy2000/math/blob/039270aca5921c2831aa3f9d7618b115bfb4ce38/research/erdos-1033-600-quadratic-book-degree-tradeoff.md).

**Carrier.** A graph above Mantel, with degree deficit a(v)=1/2−d(v)/n. If every triangle has degree sum at most (3/2−3x)n then the mean deficit on its vertices is at least x. The local budget is t(v)≤b d(v)/2, where b is the largest book.

**Move.** Replace the hard separator of vertices with a(v)≥x by weights (a(v)+h)_+². Jensen charges each triangle at least 3(x+h)²; the highest degree where the charge is nonzero is (1/2+h)n. This is a soft cover in the triangle hypergraph, not a change to the graph. The second moment of the deficit controls the total available charge.

**Test and transfer.** The global book identity converts the weighted budget into b/n−1/6≥2x² and asymptotic coefficient at least 24/11 after applying the small-low-set obstruction. A previous hard-cover charge gave only 2/11 asymptotically. The technique applies where a local incidence capacity and a convex lower charge coexist.

**Boundary.** This is not the fixed-book regime in Erdős #600, nor an extremal construction for #1033. A near-sharp construction has to nearly equalize its charged deficits inside triangles while nearly saturating the individual book capacities.

[Full inequality and proof](https://github.com/eliottcassidy2000/math/blob/ba628c7500fc869c38b0829beb267cfeb5ec2a51/research/erdos-1033-600-soft-triangle-cover-book-gap.md).
