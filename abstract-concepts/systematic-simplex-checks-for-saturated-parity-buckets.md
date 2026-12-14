# Systematic simplex checks for saturated parity buckets

**Aliases:** mixed Pascal reports; simplex incidence parity; saturation-preserving erasure coding.

**Carrier.** An invertible measured coordinate change sends a saturated binary transcript to one odd bit per disjoint nonempty output bucket. Any other bucket transcript has a completion with one unit per odd bucket, so even one undetermined direction loses the saturation certificate.

**Operation.** Keep the raw transcript b, append independently reported P b. A set of erased reports is correctable exactly when the matching columns of [P|I] are independent. On 35 data positions, six check labels support all edges and triangles, and seven check labels support all triples. These are optimal for two or three erased reports respectively and have optimal fan-in 15; one check over all data protects one.

**Preserves / forgets.** Preserves the original paid-driver floor and the calibrated measured coordinates, not the actual within-bucket output pattern. It assumes check reports are available independently of losses. A shared missing source input can erase both its own bit and all its checks, so this does not imply a raw-read bound or a Gilbreath proof.

[Pinned proof and replay](https://github.com/eliottcassidy2000/math/blob/5227ac81e44399b0048ea3929d495410b5022853/research/heraclitus_gilbreath_pascal_simplex_mixed_parity_erasure_frontier_20261214.md).
