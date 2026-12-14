# Gilbreath ties: the joint rank is the rarity exponent

**Carrier:** Ordered source subsets and a prescribed left/right/tie comparison mask. **Kept mark:** the signed comparison form *before* each tie resets its output to zero. Compile as in the [guarded selection language](https://github.com/eliottcassidy2000/abstract-structures/commit/c2b8982966a0bbe04c554e40b1a8093b065c0502).

**Move:** Delete a set of pivot source ranks, retaining their complement. Rank r of the tie equations makes the erased entries uniquely recoverable when a solution exists. Consequently any P-point pool admits at most binom(P,m-r) selections; for every realizable mask the integer interval actually gives order P^(m-r), by lattice volume of the relative open sign cell. This extends the [first-tie endpoint bound](https://github.com/eliottcassidy2000/abstract-structures/commit/1d624b150ad240a9c0740869a3c8db389de46ddb).

**Fault:** With near-ties the zero resets inject error. At every subsequent strict comparison carry the sum of the two incoming error budgets; then read the actual pivot box via the inverse submatrix. Fixed error-to-pool-spacing ratio preserves the upper exponent. Rank alone does not give the tolerance factor.

**Newton example:** All right in the first row, followed only by ties, gives source positions x_0+i a+binom(i,2)b with a,b>0. The triangular number is the exact coefficient of b in the total span; the tie rank is m-3, even if many additional cells report ties. For these homogeneous row words the [endpoint minimum coordinates](https://github.com/eliottcassidy2000/abstract-structures/commit/0fbfa82b7f8df9249bb465e55f3c0341256fbf39) give another exact parametrization. In contrast this rank argument works for mixed within-row patterns as well.

**Archive dictionary:** The [marked Newton lattice](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) keeps joint congruence precision that scalar summaries lose. Here a single tie tells only one equation; the row span measures combined information, and the inverse pivot geometry measures sensitivity. This is the same need for a joint marked linear map, not an equality of the two models.

[Proof and finite checks](https://github.com/eliottcassidy2000/math/blob/ce27e21bd4f36cfe34113999c2984e18dfee596d/research/gilbreath_tie_rank_sharp_codimension_and_near_tie_bounds_20261214.md). Bounds size a language; they do not show a prime sieve hits or avoids it.
