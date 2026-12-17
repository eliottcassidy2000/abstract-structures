# Largest-prime buckets protect a fixed address against many faults

Fix one full guarded-product address on M bits. Let B be the largest number of factors sharing the same largest prime divisor. At distance D, a **fixed** bank of
```
O(D + B/log(2B))
```
reports suffices. In particular the read count is Θ(D) once D≥B/log(2B). The earlier [one-address random bank](https://github.com/eliottcassidy2000/abstract-structures/blob/dcf9850e3e133b1d29a1439459646a80d49c60e3/research/gilbreath-guarded-mask-high-fault-one-address-antichain.md) charged M/log M in place of B/log B. All reports may use one prime modulus with O(M/log(2M)) bits, or exact integers. The theorem concerns the abstract mask; it does not explain which masks occur among primes.

## One outer bank, separate inner choices

[Euclid's smooth-number proof](https://github.com/eliottcassidy2000/math/blob/fb6a8c040522d8698ecac0b860e77601edd976cf/research/gilbreath-fixed-address-exact-smooth-number-exponent.md) decodes buckets in decreasing order of their largest prime. Here use that order only to witness a mask difference. Given two distinct masks, take the largest prime p that tags a site where they differ. Larger buckets agree, so their contributions cancel; smaller buckets do not contain p in any factor. Consequently the difference in the p-adic valuations of the current reports is exactly the signed weighted guard sum on bucket p, with positive weights v_p(a_i) for its factors a_i. This comparison does not assume that a receiver has decoded any larger bucket correctly.

For each bucket separately, choose a length-R family of guards such that every nonzero signed word on that bucket has a nonzero weighted sum on at least D rows. Then join the r-th local guard of **every** bucket into one allowed global guard at row r. The preceding maximum-prime argument proves distance D for the single resulting bank. In particular there is no union-bound penalty in the number of buckets: choose a good bank for each bucket first, independently of whether their random searches terminate simultaneously. If needed pad a smaller bank with empty guards.

## A uniform weighted guard lemma

For b bits with arbitrary positive weights take independent fair guards. If a difference has support s, flipping the selection indicators at its negative entries turns a collision into a fixed sum of positive weights. The equal-sum subsets form an antichain, so a collision has probability at most min(1/2,C/√s), by the [classical Sperner/Littlewood–Offord argument](https://www.renyi.hu/~p_erdos/1945-04.pdf). This allows repeated weights.

Take R sufficiently large compared with D+b/log(2b). For s≤√b the lower tail for the number of separating rows is exp(−Ω(R)), which beats the exp(O(√b log(2b))) small-support signed patterns. For s>√b, fewer than D separating rows requires at least R−D+1 collisions, each with probability at most Cb^(−1/4). A union bound on the collision positions and all 3^b signed vectors costs at most
```
3^b · 2^R · (C b^(−1/4))^(R−D+1).
```
This is less than one together with the small-support term for a sufficiently large absolute constant. For bounded b one can repeat singleton guards. Apply the lemma at b=B by padding any smaller bucket with dummy bits whose input is always zero; the same R works everywhere. In the stronger regime D≫B/log B, fair guards also give R≤(2+o(1))D: choose R=(2+δ)D with δ→0 slowly enough for δ²D≫√B log B, and reapply the two bounds. This does not supersede the better 3/2 constant [at the higher scale D≫M/log M](https://github.com/eliottcassidy2000/abstract-structures/blob/ca8bc59fe2554a79d10ddaa95ada261b4aed26aa/research/gilbreath-single-address-high-fault-constant-bracket.md).

For the common prime modulus, preserve every distinct exact product at this address by avoiding their pairwise differences. All products divide (4M)!, which has exp(O(M/log(2M))) divisors. The [common-modulus argument](https://github.com/eliottcassidy2000/abstract-structures/blob/c04be9368bff5483e1dcac2969916d8bd0f0eab5/abstract-concepts/gilbreath-palette-bank-common-modulus-near-information-scale.md) gives the stated bit size. After modular reduction one cannot directly read p-adic valuations; preserving exact-product equality is what transfers the distance.

## Smooth scale with variable fault allowance

At each full address the maximum tag bucket satisfies
```
log B = log M − (√2+o(1))√(log M · log log M).
```
The upper bound is Euclid's bucket estimate. For the lower bound, his no-fault complexity is no larger than B by the simple tag bank, and his smooth-submask lower bound has the same logarithmic scale. A protocol with t arbitrary errors and e known erasures needs at least D=2t+e+1 reads, even adaptively: spend e erasures, then keep two particular masks alive by spending at most one of their remaining lie budgets each time their true answers differ. It also needs at least the no-fault complexity. Thus, if t,e vary with M and R_opt is the optimal worst-case read length at one full address (fixed or adaptive), the logarithmic law is
```
log R_opt = max(log D, log M − √2√(log M · log log M))
            + o(√(log M · log log M)).
```
This is a mirror for the smooth obstruction at variable fault counts, not a limit for multi-address protocols.

The [hidden-interaction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) suggested locating the largest surviving prime mark rather than adding all cross-bucket interference. The [adaptive entropy-menu report](https://github.com/eliottcassidy2000/abstract-structures/blob/2fc432708312ebfbf7a30bad582033b419bd49a6/abstract-concepts/gilbreath-guard-entropy-adaptive-menu-strong-converse.md) also separates primes into lists, but for entropy of a uniform input, not this worst-case pair argument. Three archive draws are [prime-tagged tournament switching](https://github.com/eliottcassidy2000/math/commit/525422d7cb8b6945bb755e1e00296a4d3450cfde), where a named tag localizes a comparison; [five independent valuation clocks](https://github.com/eliottcassidy2000/math/commit/cbaa3c7ac80deed0751cafe8443674d054338e64), where one marked valuation must survive the other clocks; and [laminar prime-pool capacity](https://github.com/eliottcassidy2000/math/commit/0ac1e1c551f7377b4c4e6a83505545ee4cb8b3b1), where combining local pools requires an actual compatibility statement. Here compatibility is the disjoint guard union and the maximum-prime cancellation, not an appeal to statistical independence of primes.
