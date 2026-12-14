# Strict difference lift with fixed source residues

**Keys:** inverse sign chart; full top congruence; census-neutral tensor.

Every triangular sign prescription can be realized by strictly positive integer absolute-difference rows with a prescribed entire top residue vector modulo any fixed integer. First compute the residues downwards using the chosen signs. Then invert upwards from a positive apex in the correct residue, integrating each signed row and adding an anchor high enough to make all entries positive. This does not fix either the exact top values or the situated lower chart.

**Witness:** use adjacent sign swaps 0010 ↔ 0100 in separated two-gate slots on consecutive layers. They preserve every row's endpoints and ordered adjacent sign census. Lucas unit prefixes and a named left-source mark isolate a straight chain in each slot. Alternating across the full chart cube extracts every binary multilinear tensor, even when all corners are strict integer cones with the same full top residue vector. Unlike a pure AND gadget, this says what the alternating sum reads and does not require every proper face to vanish.

**Scope:** integer tapes unconditionally. A common congruence-preserving odd wheel and a CRT isolation of extra positions give separate realizations as consecutive-prime packets **conditional on the affine prime-tuple conjecture**. Nothing is asserted about the fixed prime-2 wall or about already realized prime packets.

**Relationships:** [pair-census spectrum](pair-census-switches-and-mod-four-quadratic-spread.md), [paired Pascal guards](fault-tolerant-parity-guards-paired-pascal-fold.md), [Farey–Fano XOR correction](farey-fano-quadratic-xor-correction.md), [face-local spectrum](erdos25-face-local-joint-residue-spectral-budget.md).

[Full proof and exact replay recipe](https://github.com/eliottcassidy2000/math/blob/1d1a61d642e92dcad9b6e314a914597966b99151/research/weil_gilbreath_tensor_transport_exact_census_realized_integer_charts_20261214.md).
