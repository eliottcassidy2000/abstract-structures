# Calibrate raw parity edits at fixed bit count

At a dyadic adjacent-order onset, the [linear decoder](https://github.com/eliottcassidy2000/math/commit/e9ca57768224425146e18ce703a136ab1c88ba2f) aggregates raw majority costs by residue chain. With a fixed total W of ones the chain counts are multivariate hypergeometric, not independent binomials. A two-variable generating polynomial gives the full law; pairwise conditioning gives variance without expanding it.

In the 100,001-bit prime tape at lag 1024, the observed cost is 42,218. The fair-iid mean is 45,966.69, but the exact-count mean is 42,319.96 and its standard deviation is 43.45. Thus the bit imbalance explains nearly all the difference from the fair-bit mean. This is finite calibration, not a prime probability or validation of the parity-only handoff.

[Formulas, replay and scope](https://github.com/eliottcassidy2000/math/blob/0d65abd3cf0a2fd3e044e8002b87d4c854326400/research/gilbreath_raw_flip_clock_fixed_histogram_baseline_20261214.md).
