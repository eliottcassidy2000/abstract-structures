# Sparse sampled flips repair near-depth odd clocks

Use batches of about exp(sqrt(log N)) sites and sample only O(sqrt(log N)) switches per batch. Conditioning this sparse sample to avoid arbitrary fixed-fraction pins costs exp(O(sqrt(log N))), independent of the number of pins. For H=N^α, α>17/30, almost every clock admits N^(1−α)exp(O(sqrt(log N))) flips to any scalar residue, from any starting frozen sign assignment. The proof gives N^(2α−1)exp(−O(sqrt(log N))) disjoint repair groups. The input gaps are actual; the repaired signs need not be their true comparisons.

[Proof](https://github.com/eliottcassidy2000/math/blob/30f37c9adbc9d67d0f708cfddd52099362b97908/research/gilbreath_power_close_wall_sparse_flip_repairs_arbitrary_pins_20261214.md) · [Full-subset repair](gilbreath-scalar-clock-local-repair-with-global-pins.md).
