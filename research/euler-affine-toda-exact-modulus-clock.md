# The affine Toda clocks have exact order Lm modulo m

Combine the [local Jordan formula](https://github.com/eliottcassidy2000/math/blob/b12a84fc2d29d06a776cfda8f922e79f9e2f1f64/research/toda-multiarm-coxeter-jordan-profile-at-every-eigenvalue.md) with the primitive neutral vector of the [static seam](https://github.com/eliottcassidy2000/math/blob/fcfb3abe6798d75e061c01ddf9f88e1b94e99555/research/qft-toda-star-marked-integral-and-coxeter-seams.md). The affine clocks for (2,3,6), (2,4,4), (3,3,3) have order exactly 30m, 12m, 6m modulo every m≥2, respectively. In contrast the finite E8 clock has order bounded by 30 at all moduli.

Write L=30,12,6 respectively. Over Q the Coxeter operator has a length-two block at 1 and all other eigenvalues simple except the primitive cube roots in (3,3,3), each with two length-one blocks by the local formula. Thus C^L−I is rank one and annihilates all semisimple directions. Let δ=(δ_B,δ_W) be the primitive positive neutral vector and η=(δ_B,−δ_W); the bipartite formula yields Cδ=δ, ηᵗC=ηᵗ, and
```
(C−I)(δ_B,0)=2δ.
```
The rank-one return is κδηᵗ, and evaluation on (δ_B,0) gives κ=2L/||δ_B||². The center values 6,4,3 and the linear arm profiles give squared black norms 60,24,12. Consequently κ=1 in all three cases. In particular C^L−I=δηᵗ is primitive, with square zero since the two shore norms agree. Its additive order mod m is exactly m, so C^L has order m.

It remains to check that the order of C mod m is divisible by L; the primitive unipotent step alone does not imply that. Modulo any prime p not dividing L, the eigenvalues other than 1 realize semisimple order L by the three characteristic factorizations. At bad primes, the semisimple orders and largest Jordan lengths at 1 are:
```
(2,3,6): p=2 (15,3), p=3 (10,4), p=5 (6,6)
(2,4,4): p=2 (3,5),  p=3 (4,4)
(3,3,3): p=2 (3,3),  p=3 (2,4).
```
Each forces L to divide the order mod p: a Jordan block of length b contributes p^ceil(log_p b). Every m≥2 reduces to at least one such good or bad prime. Hence L divides the order of C mod m. Since C^L has order m, the full order is Lm.

The periodic part is the old Coxeter register. Its return is not an identity but a primitive shear reading the single alternating-shore functional η. This compares directly with the earlier marked-return gluing examples: a closed phase can still carry an exact integral increment. No statement about the interacting field theory follows.
