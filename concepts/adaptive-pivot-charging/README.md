# Adaptive pivot charging

## Operation

For dense adaptive linear probes use pivot rows of the whole span, not a count of cells touched.

## Scope

[Sharp-scale parity obstruction](https://github.com/eliottcassidy2000/math/commit/d713b1fb99d4d1a55d80926f686684ea7a86455f). Nonlinear probes remain outside this proof.

### Median halves that overlap

In the singleton-shift cycle-trade model, group residual heights by how many of the three largest primes are active. When the groups first overlap, exactly two copies of the third-largest prime and possibly one of the second-largest cross the boundary. The median interval and full-denominator parity then follow without enumerating all subsets. The [first-overlap theorem](https://github.com/eliottcassidy2000/math/blob/99db42f87bc225b9dd16cffd78c96ec1775d4486/research/mixed_prime_star_median_first_overlap_parity_20261214.md) shows an all-odd bank can lose the denominator. The allowance is only for the equal-signed-star family. Next test: once adding a lower prime can cross the boundary, keep its multiplicity rather than just three sorted pivots.
