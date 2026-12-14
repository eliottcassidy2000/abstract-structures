# The top half-shift gives an invertible read of the next wall block

Combine the [exact edge degree](gilbreath-even-first-failure-exact-edge-degree.md) and the [mismatch in power bands](https://github.com/eliottcassidy2000/math/blob/04a6155d578700636ddfa31c9a8b3b4f024cadb7/research/gilbreath_mismatch_in_every_fixed_log_rank_band_20261214.md). In the tilted Rule 90 chart, for a dyadic P=2^k and every j≥0,

    w_(P+j) = sum_(i=0)^j binom(j,i) [b_i XOR b_(P+i)]   mod 2.

Here b is the top half-gap parity tape and w the wall parity tape. Indeed Δ^(P+j)=Δ^j(1+S^P). On any finite initial segment of j the transform is triangular and its own inverse. Thus the first mismatch j(P) is precisely the offset of the first black wall site at or after P. More generally the whole mismatch word between the first P sites and the next P sites is the inverse Pascal transform of exactly the wall block at depths P through 2P−1. No information about the first P wall sites is necessary for this block read. In circuit terms, it applies the four-vertex XOR at each named displacement, then only the original Pascal recursion.

## Which dyadic epochs are actually attained

The least period P of an anchored prefix occurs at some depth iff j(P/2)<P/2 (for P≥2). Specialize the transform at half-shift to see this is equivalent to the wall band [P/2,P−1] containing any black bit. In this case the epoch starts exactly at P/2+j(P/2) and ends just before P+j(P). If j(P/2)≥P/2, there is no degree in [P/2,P−1] that can be the latest black site, so the least period skips P. Infinite occurrence of a mismatch is not enough to ensure all dyadic epochs occur.

## What the power-band theorem forces in the wall

For any fixed epsilon>0, the unconditional anchored mismatch bound gives a black wall site at some depth t in [P,O_epsilon(P^(1+epsilon))] for every sufficiently large dyadic P, hence in [T,O_epsilon(T^(1+epsilon))] for every sufficiently large T by passing to the next dyad. For r fixed, choose r consecutive disjoint exponent bands for j in a range where the shift P is smaller than a fixed power of their upper endpoints. The power-band theorem puts a mismatch in each such band, and Pascal invertibility implies the full wall suffix cannot be blank over all of it. The latter does not assert a separate wall bit *inside* each corresponding band: Pascal mixes earlier coefficients, so only the exact first-mismatch location transfers without additional assumptions.

The exact block identity is valid for any tape. The growing multiplicative bound uses the proved prime-specific spectral mismatch; it says nothing about integer values at the black sites or whether period P is always attained.
