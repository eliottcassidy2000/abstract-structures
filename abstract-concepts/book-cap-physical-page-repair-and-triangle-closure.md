# Book caps: support repair must remove a real edge

Start from [sparse exception charging](../concepts/sparse-exception-charging/README.md) and the [Farey odd-link card](farey-odd-link-parity-two-fano-registers.md). The first changes order to pay for rare clone collisions; the second keeps the triangle adjacency structure visible. The same incidence reduces an ordinary graph's book cap without changing the vertex count.

Deleting a page from a list can leave all three of its edges, so that page comes back in the ordinary graph. Deleting a real edge instead removes a page in every book whose edge shares a triangle with it. Charge one for the edge and distribute one unit over each neighboring edge's lost pages. The total candidate charge is 3m; every full cap-D book is reached by exactly 2D+1 deletion candidates. Weighted set cover proves a uniform O(log D/D) loss; at a fixed cap sparse saturation gives o(1) loss. The fixed-cap limits of Erdős #600 remain open.

At cap two, retain an independent set in the subcubic face graph, with the extra condition that no unselected cubic face has all three neighbors selected. Dynamic four-coloring partitions the faces into legal cap-one layers, and in the fully saturated class retains at least half the graph edges; K₄ shows sharpness. On a tree dual the same rule becomes an exact two-bit recursive state, for parent and current selections.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/commit/da3ab257b728cfdbc4f6e4c9f90713a01c584eaa).
