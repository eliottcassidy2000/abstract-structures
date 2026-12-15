# An external endpoint on a known Gray arc

Linked inputs: [balanced diametric opening](balanced-diametric-arcs-two-batch-erasures.md) and [clean-layer threshold repair](matched-clean-layer-adaptive-threshold-repair.md).

A cross bank confines the fault to a known dyadic block and fixes the relative sign. A query with one endpoint outside the block is now a pure threshold at its inside endpoint. In a reflected Gray cycle the highest-bit reflection always supplies that outside endpoint for a proper aligned block. This restores the missing threshold without another cross read. Lower bound on a known block: each successive pair of fault states needs one query endpoint between them.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/b3d2c75f8ad5b976d71014c2d78c3191f3a88807/research/gilbreath-gray-subblock-external-chord-exact-32.md): exactly six repair reads in two batches after the 32-site two-cycle panel. This does not say arbitrary first panels are optimal there. Compare tree cut repair: the surviving hypothesis set restricts the possible solutions, not the scope of legal comparisons.
