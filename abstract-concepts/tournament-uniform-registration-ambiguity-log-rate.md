# Sharp logarithmic rarity of uniform tournament spectral ambiguity

For a uniformly random labeled binary n×n matrix A, let p_n be the probability that A has a distinct mate under the **entire named uniform characteristic-polynomial bank**. The [binary fibre classification](https://github.com/eliottcassidy2000/abstract-structures/blob/92091136cf827cd319715692c0ba7036daa7033c/abstract-concepts/tournament-uniform-registration-binary-collision-fibres.md) gives the sharp leading logarithmic rate:
[
\log_2 p_n=-\tfrac12 n\log_2 n+O(n).
]

**Lower bound.** Force the first row to all zero and the second to all one, costing 4^(-n). The remaining column sums are independent Bin(n−2,1/2) variables. If they all equal a mode, swapping the two chosen rows preserves the transcript and produces a distinct board. The probability of a modal value is at least c/√n by the central binomial estimate. This proves p_n≥4^(-n)(c/√n)^n.

**Upper bound, a constant margin.** If the coupling product cb vanishes, at least one of the two margins is constant. If M_n is the maximal Bin(n,1/2) probability, independence of rows gives probability at most M_n^(n−1) that all row sums agree; transpose and multiply by two. Since M_n≤C/√n this has the asserted rate.

**Upper bound, both margins vary.** Every nonsingleton fibre comes from two regular free blocks, of positive sizes a and b=n−a. For a random m×m block the probability all its row sums agree is at most M_m^(m−1). Requiring columns as well only reduces it. For any single choice of the two partitions the free blocks are disjoint and hence independent; we may disregard every other constraint for an upper bound. The product M_a^(a−1) M_b^(b−1) is bounded by a polynomial factor times C^n(a^a b^b)^(-1/2). Convexity gives a^a b^b≥(n/2)^n. There are at most 4^n choices of the partitions for *all* sizes combined. The union bound again gives 2^(-½ n log₂ n + O(n)).

The rate concerns unconditioned Bernoulli binary matrices, not every graph model and not the sizes of individual worst-case fibres. It uses the regularity of the residual free blocks; bounding just the forced rectangular cells misses this leading logarithmic coefficient. No assumption on independence of different permutation charts is used.
