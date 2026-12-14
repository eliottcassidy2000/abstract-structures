# Crossing interval parity receipts and the planar dual budget

**Carrier:** binary marks on an ordered lane. A band receipt reports the XOR of the marks between two named ends. Measure the minimum number (or weight) of marks compatible with all receipts, not the number of coordinates needed to read those receipts.

**Dictionary:** encode marks as differences of adjacent prefix bits. A receipt then ties the two prefix bits by a signed chord. Contract the consistent chord components. Physical adjacent steps are weighted edges that prefer equality or inequality; paying a mark means violating that preferred relation.

**Exact frontier:** two noncrossing stacks of chords form a plane graph, one stack above the prefix line and one below. After contraction, the parity of violated steps around each face is prescribed, so the minimum is a dual T-join. Arbitrary chord overlaps are NP-complete for unit weights even with a consistent chord forest: walk a doubled graph by an Euler tour and make every adjacent step prefer inequality. Its minimum paid budget is twice the complement of Max-Cut.

**Witness:** seven retained receipt vectors on two crossing families certify 224 paid drivers among the last 512 orders of the actual prime-label chart through 38,891. The two families alone give 132 and 88, and the exact true count is 250. The witness does not improve the number of labels required to generate the receipts and does not prove a moving tail will always supply enough mass.

**Related:** [paired Pascal guards](fault-tolerant-parity-guards-paired-pascal-fold.md), [Erdős #25 face-local spectrum](erdos25-face-local-joint-residue-spectral-budget.md), [moving-band parity projection](https://github.com/eliottcassidy2000/math/blob/89b91bf90ab39d901d3d8c9d3295e8e7d22cb1db/research/gilbreath_moving_driver_bands_face_projection_and_sharp_budget_20261214.md). Do not identify this undirected parity-matching cost with a directed sign cut.

[Proof, reduction and exact finite replay](https://github.com/eliottcassidy2000/math/blob/be2eb633f1193f6a93a530322be0c01b0e0967cf/research/weil_gilbreath_crossing_moving_band_certificate_planar_tjoin_and_maxcut_20261214.md).
