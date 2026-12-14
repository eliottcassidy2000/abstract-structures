# Closing-matrix cuts versus connected packet decomposition

**Aliases:** closing-path packet gap; alternating cycle obstruction; integral subtour test.

**Carrier.** A nonnegative integral directed matrix supported on an orientation, with every row and column equal to C. Directed Hamilton cycles give permutation matrices whose every nontrivial directed cut carries at least one unit.

**Operation and failure.** Sum mass over a vertex cut. A Hamilton packet decomposition forces at least C in either direction, but this relaxation does not ensure partition into connected packets. On six vertices, the union of two triangles and one six-cycle has only one nontrivial alternating cycle in the row/column matching graph. There are only two supported permutations and only one is Hamiltonian. Suitable multiplicities pass all cuts for every C≥2 while leaving a disconnected packet.

**Boundary.** The cut suffices for C=1. No orientation-supported counterexample has fewer than six vertices: without loops or digons, every permutation there is already a single cycle. This is a marked endpoint condition, not a scalar Chan–Pak result. [Proof, explicit support and replay](https://github.com/eliottcassidy2000/math/blob/26d30029c6deeb67a8a55a4001f2decbc4bb5cbb/research/heraclitus_chan_pak_closing_cut_gap_minimal_six_vertex_packet_20261214.md).
