# Cycle-space two-ball sumset threshold

Source: [checked proof and enumeration](https://github.com/eliottcassidy2000/math/blob/c27ebd4bb24f61a536098c648fc147c569858e34/research/weil-crypto132-cycle-space-two-ball-sumset.md).

For the binary cycle space of a complete graph, sums of two even subgraphs of at most r edges contain every even subgraph of weight at most 2r−2. The next two weights demand an edge-disjoint decomposition; a simple (2r−1)-cycle gives the sharp obstruction when present. The proof cuts a concatenation of Euler tours and uses one chord to repair both pieces. In a complete bipartite graph the corresponding threshold is 2R−2, R=2 floor(r/2), using an odd-length cut. For arbitrary connected graph of diameter δ the sufficient threshold is 2(r−δ), by a shared shortest path.

Structural dictionary: the nested staircase repair seam becomes a common chord; a partition-function tiling becomes an edge-disjoint decomposition; odd-cycle path covers become the boundary obstruction. At r=4, all 16 K3,3 cycle states are covered, but K5 covers 63 of its 64 states (the complete graph is the missing word). These are standalone binary combinatorial results, not a cryptographic attack or an unrestricted conjecture proof.
