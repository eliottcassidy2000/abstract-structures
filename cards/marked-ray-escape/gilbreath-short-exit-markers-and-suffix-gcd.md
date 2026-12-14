# Short exits and suffix gcds

A long cluster of same-class consecutive primes gives one sign-free divisibility marker through every depth below its length, at the first exit. To count distinct exits more efficiently, only charge cluster starts whose own forward window is short. An almost-all short-progression theorem discards fewer starts than the cluster sieve provides, giving at least order N^(6/7−ε) disjoint growing-depth markers in the actual prime tape for each fixed modulus. This is not a uniform longest-run bound.

For a given integer row, remove 2-parts and keep its distinct suffix gcds with earliest starts. The positive gcds form a divisibility chain of logarithmic size. This scans all odd primes at once. Keep gcd zero separate so that deep zero runs do not obscure proper common-divisor runs or literal two-valued plateaus.

[Proof and finite replay](https://github.com/eliottcassidy2000/math/blob/3e0f634416394022dbafa289e83b42860107d96a/research/gilbreath_marker_count_exceptional_intervals_and_suffix_gcd_20261214.md).
