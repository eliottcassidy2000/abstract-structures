# Opposite equal-gap prime pairs make a second reserve

**Input:** [The first short-cluster reserve](https://github.com/eliottcassidy2000/abstract-structures/commit/981c976a8e668f99b431777a923687d34272bfe8) and [the exact two-bank guard objective](erdos25-two-prime-guards-exact-prime-bank-partition.md). **Proof:** [dyadic two-bank double-difference reserve](https://github.com/eliottcassidy2000/math/blob/d4204aa6d765030e7199bbaaf90ca24d8dedffdd/research/erdos25_dyadic_two_bank_prime_double_difference_reserve_20261214.md).

A prime pair of gap d changes the bank difference by ±Δ(p), with Δ(p)=1/p−1/(p+d). Two disjoint pairs of the *same* gap, sent in opposite orientations, instead give ±(Δ(p)−Δ(q)). They retain both primes-per-bank and total mass while cancelling the leading-scale contrast. Group nearby starts in polylogarithmic bins and pair the extremes inside each bin: the maximum step falls a power of Y, but the summed step capacity still dominates the remainder left by the first reserve.

This takes full dyadic packets, using bounded prime clusters and coarse maximum prime gaps, and needs no conjectural recurring prescribed gap. It yields O(Y⁻³ polylog Y) spread and O(Y⁻⁶ polylog Y) error in the pair bill for triples. It does not hand the same construction to arbitrary sparse prime packets, more than two banks, or unrestricted #25.
