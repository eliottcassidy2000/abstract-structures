# Constant Run → Strip Test (Rule 90 and the integer wall)

Rule 90 names where to read, not what integer heights to put there. Invert the finite binary Pascal transform on each constant run of wall bits:

- After an odd bit, a run of zero bits lifts to an all-odd horizontal strip. Exactly zero wall heights are equivalent to that strip being flat. The first mismatch gives the first hot even wall cell, at exactly the mismatch distance, with height equal to its difference from the anchor.
- A run of ones lifts to one odd anchor and an even suffix. If the anchor is 1, divide the suffix by two and run a shorter wall-binarity test on it. The first read c≥2 there lifts to the first hot odd value 2c−1.
- The last odd bit before an even apex gives a whole-cone forced toll layer. This is the mod-2 case of the [row-gcd toll](https://github.com/eliottcassidy2000/math/blob/1fa790f1cf27346364f8b7eb8986648dcce4313d/research/gilbreath_forced_gcd_tolls_and_low_prime_origins_20261214.md). It does not settle the height-5 bridge or any higher origin tier.

See [proof, precise indices, and actual-prime replay](https://github.com/eliottcassidy2000/math/blob/83b78b288ba5f492ceb19b14f71be3c4f42dc48f/research/gilbreath_rule90_constant_wall_runs_exact_strips_20261214.md). In the sample, 5,400 zero runs all had flat strips. The infinite arithmetic problem is proving the true strip tests, not generating a periodic replacement for the prime bits. The [square-tail countermodel](https://github.com/eliottcassidy2000/math/blob/c7f94757721ca6c9eab182649994db79dc93187d/research/weil_gilbreath_admissible_persistent_low_orange_square_tail_20261214.md) explains why a vanishing XOR region alone cannot prove flatness.
