# The 24-sum aliquot fan has no third landing in any orientation

The [cross-driver repunit guard](https://github.com/eliottcassidy2000/math/blob/34c5f4ffc77d417fa4f50d8a5cf8fcd1f4ff0c8a/research/aliquot-cross-driver-common-fans-and-repunit-guard.md) gives a third common target exactly when the marked bases share a repunit of length at least two. For the prime pairs (5,19), (7,17), (11,13) with sum 24, all eight choices of one driver per pair are impossible. This replaces the [finite lower bound](https://github.com/eliottcassidy2000/math/blob/35a71869e27ad06e93b1ffca199e7c27b9cb638e/research/aliquot-cross-driver-no-three-digit-landing.md) for this example. It does not decide common repunits for general prime bases.

Use R_q(n)=1+q+...+q^(n−1). If the common repunit is R>1, put Z=R−1 and let e_q be the length minus 1. In every lane
$
Z=qR_q(e_q),\qquad v_q(Z)=1.
$
For a different marked prime ℓ, divisibility of Z by ℓ forces ord_ℓ(q) to divide e_q when q≠1 mod ℓ. The useful direction is also the reverse one: if a known divisor d of e_q gives a divisor of R_q(d), it must divide the very same Z in **every** lane. The prime-power precision is on the integer landing, not on a separate residue for each pair.

## Three direct obstructions

For (p,q) equal to (5,7), (7,19), or (13,19), the orders of q mod p are 4, 6, 12 respectively, and q to that power is already 1 mod p². Useful arithmetic witnesses are 7²≡−1 mod 25, 19³≡−1 mod 49, and 19⁶≡−1 mod 169. Since the denominator q−1 is a unit mod p in all three cases, p|Z forces p²|Z in the q lane. The p lane requires v_p(Z)=1. In particular the original (5,7,11) orientation cannot have a third landing even if its 11 arm is omitted.

## The remaining two closures

**Drivers 5 and 17 alone.** From 5|Z get 4|e_17. Then R_17(4)=5220 is divisible by 9, so 9|Z and 6|e_5 (the order of 5 mod 9 is 6). Now R_5(6)=3906=31·126, so 31|Z. Since 17⁶≡8 mod 31, its order mod 31 has a factor 5, forcing 5|e_17. Together with 4|e_17, this gives 25|Z in the 17 lane, against v_5(Z)=1.

**Drivers 19,17,11 together.** From 11|Z get 10|e_17 and 10|e_19 (both bases are 6 or 8 mod 11, with order 10). Since R_17(2)=18, obtain 9|Z. Base 19 is 1 mod 9, hence 9|e_19 and 90|e_19. Now 19¹⁸≡1 mod 199, so 199|Z. For 17 the order mod 199 divides 66 but does not divide 6 (17⁶≡63), hence it contains 11. This forces 11|e_17. Combining with 10|e_17 gives 121|Z in the 17 lane, against v_11(Z)=1. These steps use all three marked bases; no conclusion about the pair (19,17) alone is needed.

The five forbidden driver sets are {5,7}, {7,19}, {13,19}, {5,17}, and {19,17,11}. Every choice of one driver from each of the three prime pairs contains at least one forbidden set. Since the actual tower outputs are 1+24 R_q(n), the only common landings in any orientation are **1 and 25**.

## Reusable marked closure

An odd-prime valuation lower bound v_ℓ(Z)≥t can be transported by retaining a divisor L_q of e_q for each base. On a non-driver q, let d=ord_ℓ(q) and c=v_ℓ(q^d−1)−v_ℓ(q−1). For positive t, intersect L_q with the requirement d·ℓ^max(0,t−c) | e_q using lcm. Conversely if d divides L_q, then the q lane forces v_ℓ(Z)≥c+v_ℓ(L_q). At the driver itself the exact valuation one is immutable. Here this gives tiny proof certificates; no convergence or completeness of such a closure test is asserted for arbitrary bases.
