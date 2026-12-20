# An all-precision carry budget for the dyadic Gilbreath cone

**Exact count of potential source reads, not a lower bound on an adaptive oracle.** Extend the [two-layer mod-8 formula](https://github.com/eliottcassidy2000/abstract-structures/blob/fe31ade3c13c92a8c1bf2d898956c8394483bbe4/abstract-concepts/gilbreath-dyadic-mod-eight-two-lucas-layers.md) at depth d=2^k−1. Let c_(k,j) be the number of positions whose reverse Pascal coefficient has 2-adic valuation j. Then
```
 c_(k,0) = 3^k−2^k,
 c_(k,j) = sum over r>=1 of
       binom(j−1,r−1) binom(k−j,r) 3^(k−2r),  j>=1,
```
with r≤min(j,k−j). At target modulus 2^b, read the negative part modulo 2^(b−1−j) on that layer, and discard layers j≥b−1. The total literal bit count is Σ_(j<b−1)(b−1−j)c_(k,j). In a paired test with matching top marks mod 2^b and equal span, the linear terms cancel at dyadic depths by endpoint parity, so these are the only source reads that can contribute.

**Proof.** In k digits, count ordered pairs of nonnegative integers whose sum is m<2^k−1. A carry transition 0→0 has three choices of digit pair, 0→1 and 1→0 have one each, and 1→1 has three. Start and end at carry zero. Each outgoing carry contributes one to the valuation by Kummer. A path with j outgoing ones in r runs has j−r transitions 1→1 and k−j−r transitions 0→0, giving 3^(k−2r) choices. Its run lengths form a positive composition of j. Each run needs its closing 1→0 step; distributing the remaining k−j−r zero-to-zero steps before, between and after runs gives binom(k−j,r). The deleted row m=2^k−1 has 2^k carry-free pairs. Equivalently the valuation generating polynomial is the upper-left entry of [[3,z],[1,3z]]^k minus 2^k.

At fixed j≥1 and growing k the leading term is 3^k k^j/(9^j j!), from isolated carries. For fixed b≥2 the highest retained layer therefore dominates the bit count: it is asymptotic to 3^k k^(b−2)/(9^(b−2)(b−2)!). This is a sparse budget relative to the full triangular cone of order 4^k, for every fixed precision. Counting addresses does not prove that the bits can be inferred from the prime residues, that a shorter adaptive encoding is impossible, or that the prime-2 apex is one.
