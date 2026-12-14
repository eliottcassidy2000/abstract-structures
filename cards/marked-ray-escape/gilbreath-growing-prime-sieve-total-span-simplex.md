# Normalize at the minimum, then count a simplex

In the growing actual-prime sieve with a total-span cap, normalize all gaps by the minimum among the first d. The unresolved initial shape has a zero coordinate and lives in a nonnegative simplex; its count gets a factor 1/(d−1)! compared with the separate gap cap. That cancels almost all of the k^k uniform Selberg dimension cost. The comparison inverse is still 2^d per output, and removing the span cap still pays the summed overlap charge. This extends exact-height and large-modulus sparsity, not parity or mod-three wall control.

[Quantitative proof](https://github.com/eliottcassidy2000/math/blob/f6738478e5fbc781b7700b6d8cba7aedc9e5b39c/research/gilbreath_growing_sieve_total_span_simplex_factorial_saving.md).
