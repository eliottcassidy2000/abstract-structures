# Balanced packets keep the quadratic gain

**Operation.** In a quadratic read of a discrete multiplicity vector, move one unit along paired signed packets and pick one independent sign per pair. Both the linear response and all interactions between different pairs cancel in expectation. Within-pair response survives exactly. Fix each sign by conditional expectation.

**Guard.** The move is useful only when every sign assignment is physically legal. In a fiber lift of a cap-one graph the marked third vertex of each edge is the whole constraint: its fiber size reads the number of pages verbatim. In a cap-one base, the join between two disjoint triangles is a matching, so a paired transfer gains at least three edges after sign selection.

**Smallest failure.** A nominally balanced transfer can make a fiber empty or increase two unmarked page fibers at once; the linear cancellation says nothing about legality. This separates packet geometry from expansion. The related tournament experiment with two arc edits uses the same signed mixed read but requires its own Hamilton-path legality test.

[Proof and exact gain formula](https://github.com/eliottcassidy2000/math/blob/71303c862d877be4e082c09ec90f8b89f4e75056/research/erdos600_balanced_triangle_packet_transfers_20261214.md).