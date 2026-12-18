# A radix-independent two-switch library at every moment order

Write k=d+1 when the preserved moment orders are 0 through d. A universal library here consists of finitely many nonzero polynomials with coefficients in {−1,0,1}, divisible by (z−1)^k, such that the gcd of their values at **every integer radix b≥2** is exactly (b−1)^k. Count all nonzero marks across the switches (so coincident physical slots do not save a mark). This follows the [sharp cubic 24-mark library](https://github.com/eliottcassidy2000/math/blob/71ca1422024e65036cac1ccccd920896734c9100/research/prouhet-sharp-cubic-moment-24-mark-library.md) and the [142-mark sixth-moment library](https://github.com/eliottcassidy2000/math/blob/2cf3c73f7099eb85245e7375d1e889fd118c723d/research/riemann-prouhet-sharp-sixth-moment-142-mark-library.md). Those exact low-order minima are separate from this all-order construction.

**For k≥2, two switches have at most 2^k+2^r 16^t marks, where k=8t+r and 0≤r<8.** The slot span is O(2^k) even if writable supports must be disjoint. Every universal library has at least 2^k+2k marks. Therefore the minimum is 2^k+O(2^(k/2)), asymptotically sharp to first order with only two switches. At k=8 the construction has 272 marks, which meets the lower bound. At k=16 it gives 65,792 marks, without claiming exact minimality.

## A sparse multiplicative seed

Take
```
Q(z)=∏_(h∈{1,2,3,5,7,8,11,13})(1−z^h).
```
Its positive support is {0,4,9,23,27,41,46,50}; its negative support is {1,2,11,20,30,39,48,49}. These 16 monomials follow by multiplying eight factors. Q has order eight at z=1, and all its step factors are supported on primes in P={2,3,5,7,11,13}. Form Q(z) Q(z^64) ··· Q(z^(64^(t−1))) and multiply by ∏_(0≤i<r)(1−z^(64^t·2^i)). No terms from different slots collide because the seed degree is 50<64 and the final r factors use binary positions above the t base-64 digits. This gives 2^r16^t marks. Its greatest site is at most 64^t·2^r−1≤2^k−1. When t=0 the empty product is 1 and the final block is the usual binary stencil.

For the companion choose k strictly superincreasing steps g_i, all coprime to every prime in P. For instance choose each g_i to be the least integer ≡1 modulo ∏_(p∈P)p that exceeds the sum of earlier steps. Its total span is O(2^k): the running total satisfies S_(i+1)≤2S_i+∏_(p∈P)p. The product of the companion factors (1−z^g_i) has exactly 2^k marks, since all subset sums differ. One may translate the entire companion beyond the first support to keep writable sites disjoint. Translation multiplies its value by a power of b and does not change the gcd, because the first product is a unit at every prime dividing b.

## Why the two radix jumps have exactly the required gcd

Suppose p∤b(b−1) divides both products. The order of b mod p then divides some first step and some companion step, which are coprime. This would give order one. If p|b there is no common factor because the unshifted first product is a unit. If p|b−1 and p is in P, every companion step is a p-unit, so each companion factor has valuation exactly v_p(b−1): the geometric quotient reduces to that step mod p. For p|b−1 outside P the same argument applies to the first product. Both products have k factors and are divisible by (b−1)^k, so the gcd is exact. This avoids resultant computations and works in all radices with the same library.

## Lower bound on every such library

Use radix b=2^(k+1)−1, so v₂(b−1)=1 and b≡−1 mod 2^(k+1). Some switch P_*(b) has exact valuation k. Consequently |P_*(−1)|≥2^k, forcing at least 2^k nonzero marks in that switch. For k≥2 a single-switch library is impossible: its sole polynomial would have |P_*(b)|=(b−1)^k at all radices, hence would equal plus or minus (z−1)^k by the polynomial identity theorem. That polynomial has a coefficient of magnitude k. Any additional nonzero switch uses at least 2k marks. The zeroth moment makes the two sign inventories equal in size; if that size were below k, Newton identities with the first k−1 power sums would make the two inventories identical. Thus the lower bound follows. This is a library result about exact integer moments and radix jumps, not any estimate with prime indicators.

## Any fixed number f of erased switches

The same argument gives a mark bound (f+1)2^k+2^r16^t for a library tolerating f disclosed switch losses at every radix, and the lower bound (f+1)2^k+2k. Indeed at radix 2^(k+1)−1 at least f+1 switches must have valuation k before erasures, so each has at least 2^k marks. There must be at least f+2 switches, since one remaining switch cannot be universal for k≥2. Each additional nonzero switch has at least 2k marks.

For the upper bound keep the sparse switch and choose f+1 different odd primes outside P. For each prime q take one companion with steps 1,q,…,q^(k−1). Each has 2^k marks with distinct subset sums. Steps of any two different families are mutually coprime across the two families, so the same prime-order argument makes every surviving pair universal. Disjoint writable supports follow by translations (choose all shifts arbitrary nonnegative except keep one anchored at zero when needed): more carefully, if every surviving pair is translated away from zero, an unwanted radix factor appears at primes dividing b. In the fixed-suffix or writable-window convention one removes the known radix-power factor for each placement before taking the gcd. For a literal unnormalized gcd after failures, leave all constant terms in place, allowing overlaps; then no radix factor appears. No O(2^k) physical width is asserted for this robust extension. In particular at order seven (k=8) the exact mark cost is (f+1)256+16 in the library with overlaps; for a single loss it is 528.
