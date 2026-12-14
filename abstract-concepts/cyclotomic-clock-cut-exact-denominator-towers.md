# Clock averaging: a tower can lose digits only if it meets the cut

**Carrier:** An integer cyclic word with an allowed set of Fourier orders. Reduce its period from L to a divisor K by averaging fibers. The inverse operation for a coarse word is periodic repetition, not reconstruction of the fine word.

**Exact invariant:** For prime p, group allowed orders by their identical prime-to-p part m dividing the prime-to-p part of K. Ignore towers that do not meet the retained palette. The p-adic exponent of the least universal denominator is the largest number of allowed discarded levels in any remaining tower. The missing factors give a power of p because high Φ_(p^j) reduces to p on the coarse p-clock.

**Closure rule:** Join two allowed orders when their ratio in one direction is a positive prime power. An integral clock cut retains a union of whole connected components of this graph: the lower order is retained whenever the higher is, and the exact denominator test forces the converse. For the least safe period divisible by a requested cutoff, repeatedly adjoin the lcm of each component touched by a currently retained divisor. The operation is monotone and terminates; every safe extension must contain the same added orders. This can be stricter than preserving the semigroup, and is not junction-tree decomposition.

**Example:** Both binary motifs with orders {6} and {3,6} have a single deep 2-level when cut from 6 to 3. The first cut is integral because no order 3 survives in its tower; the second has denominator 2, even though its attainable exact multiplicities do not change.

[Proof and 125,233 exact comparisons](https://github.com/eliottcassidy2000/math/commit/82108bd0f8ed480bd6c98db27ec042eb15cc7a4d).