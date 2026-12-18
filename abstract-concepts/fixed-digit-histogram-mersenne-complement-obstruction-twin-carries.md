# Fixed digit histograms do not mix at every power-sized modulus

This is an integer obstruction, not a prime-count estimate or a lower bound for the Hardy–Littlewood triangle deficit. It complements [the sparse-carry uniformity theorem](https://github.com/eliottcassidy2000/math/blob/473d07102eaf52975099ed841c25b0b61bd23653/research/hardy-littlewood-histogram-crt-nearly-exponential-moduli.md) and [the subpower-prime-mass cutoff](https://github.com/eliottcassidy2000/math/blob/c9873eae392b0a9529e54487fe33eda1bf4661a1/research/hardy-littlewood-two-mark-small-crt-mass-bound.md). Neither earlier result implies what happens in the power range.

## One exact family, including the real +2 suffix

Let L≥2, q=2^L−1, and vary a binary integer W over 2L−1 positions (allow leading zeros). Let n=8W+3, so n and n+2 end in 011 and 101 and share the upper block without a carry. The mark q | n+1 says q divides B=2W+1. Write B=2^L X+Y with 0≤X,Y≤q. Then X+Y≡0 (mod q); the possibilities are 0, q, 2q. The all-zero value is excluded by oddness, and 2q gives the single all-ones endpoint W. On every other marking, Y=q−X, the bitwise complement of X.

* Among W of weight L−1, the exact count of marks is 2^(L−1); among W of weight L, there are none. Both histograms are typical. This is an obstruction on the entire histogram, not an atypical suffix or missing residue mod b−1 (which is 1 here).
* The ratio to uniform in the first histogram is q·2^(L−1)/binomial(2L−1,L−1), asymptotic to sqrt(πL). It has no analogue at tiny q in the earlier uniformity range: here q is on the order of the square root of the ambient interval.
* Up to the isolated endpoint, the marked integers are exactly n=4jq−1 with j odd and 1≤j≤2^L. A second mark v | n+3, with v odd and coprime to q, is exactly j≡−(2q)^−1 mod v. It is therefore an ordinary progression on the surviving histogram and is empty on weight L. When L is even, every marked n passes the mod-6 twin test because 3 | q. At a wheel prime p not dividing 2qv impose just 4jq≠±1 mod p. This prices an exact joined integer carrier, not the case where both moduli must be single powers of distinct prime radices: q here can be composite.
* If a significant leading 1 is fixed, the first count halves and the zero count remains zero. At L=4 the non-endpoint actual twin starts in this small progression are 59,179,419,659; the endpoint also happens to start a twin at 1019. Thus 59 from the base-7 census example lies in a second exact family (it has W=7), without any prediction of primality from either digit representation. Trial division suffices for all these checks; the histogram counts were also replayed for L=2,…,10.

**Rule 90 / Gilbreath read:** regard the bits of B as a cyclic word of length 2L. The stride-L update I+shift^L reads exactly the all-ones word on the complemented branch and zero on the endpoint. Its square vanishes over F₂ for every word. Thus the second update cannot distinguish a genuine first-pass complement from the endpoint. This is an exact lost-bit analogue of monitoring a first hit in the Gilbreath difference array. It does not impose that word on actual prime half-gaps.

## All radices: an exact multinomial count

With two L-digit chunks in base b, put q=b^L−1. Apart from all-zero and all-(b−1) endpoints, divisibility by q is exactly the column condition a_i+a'_i=b−1. Let c_d be the total counts of digits d in both chunks. It is necessary and sufficient that c_d=c_(b−1−d) for every non-singleton complementary pair and that the middle count, if b is odd, be even. For each non-singleton pair let n_j be its common count; for the midpoint n_mid is half its count (zero if absent). The number of marked words is

```
L! · 2^(L−n_mid) / product_j n_j!
```

where the product includes n_mid! when present. Choose the column type first and then its order in each non-singleton pair. For an exactly uniform histogram and L a multiple of b, Stirling gives an amplification of order L^(floor(b/2)/2) against uniform on the digit-sum coset modulo b−1. In contrast, moving b−1 copies from digit 0 to digit 1 in that histogram preserves the digit-sum coset and typicality but breaks complementary balance; the marked residue goes entirely missing. In base 2 this includes the adjacent balanced and weight-shifted cases above.

## Three historical mechanisms

- [March interval-Q elementary symmetric coefficient census](https://github.com/eliottcassidy2000/math/blob/0e43c5505cdf69814fc2efe8d7e4becbf1560d7a/05-knowledge/results/esf_identification.out): varying order gives distinct coefficients instead of a single envelope. A comparable exact next computation here is the generating function of histogram enumerators at nearby residues q+r, replacing the complementary columns by a bounded carry automaton.
- [June Sylvester telescoping remainder](https://github.com/eliottcassidy2000/math/blob/f37752205e21c1c6a7af16f9719aca1b7b7adc09/05-knowledge/hypotheses/HYP-3724-phi6-is-the-sylvester-map-egyptian-fraction-tower.md): retaining the full partial product is what preserves the exact remainder. In the present wrap check it matters that X+Y=q exactly, rather than ending the read at X+Y≡0 without recording which of the three lifts occurred.
- [November torus-knot frozen rotations](https://github.com/eliottcassidy2000/math/blob/228fa8278e3997e7e8dfe2d1b2709e57a691b43c/05-knowledge/results/frozen_flow_torus_knots_prime_codes_20261130/README.md): closing time exposes integral structure not visible in the open dynamics. Here closing position after L digits uses b^L≡1 (mod q); a fixed-point constraint then pairs positions L apart and produces the stride-L XOR test.

The next proof test is whether comparable biases persist at *two single prime powers*, each at a different translate, or wash out in a signed average. Counting generic integer carriers cannot substitute for the actual twin-weighted estimate.
