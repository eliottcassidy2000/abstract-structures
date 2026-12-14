# One hub closes an open transfer without losing its ordered entries

**Carrier:** a binary directed board with two disjoint, ordered sets of ports. Attach one common return hub and use two chains to label the sink and source parts of each return. The pair label is a mixed-radix distance, not a new independent closure edge.

**Operation:** eliminating the hub gadget gives a rank-one transfer, so the spectral polynomial is linear in the marked adjugate entries. For an n-vertex base, distinct ports remove their constant terms and permit width n−1 for every pair. For an acyclic layered board where all source-to-sink routes have the same length, the width is just one. An a×m binary matrix followed by an m×b binary matrix gives the exact integer product in ab coefficients, using only ab new vertices beyond the three layers.

**Failure test:** the all-ones two-by-two transfer has zero determinant but four nonzero open entries. A shared hub keeps all four separate. Removing the hub marks restores the unaugmented spectral blindness.

**Boundary:** this is a finite marked linear correspondence and a two-parity Pfaffian read on a binary tournament chart. It is not an invariant of unmarked semilinear Frobenius, nor an absolute shtuka.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/e428491866c72652348ef3adc17e32e25040cd45/research/fermat_one_hub_tournament_spectral_open_transfer_20261214.md).
