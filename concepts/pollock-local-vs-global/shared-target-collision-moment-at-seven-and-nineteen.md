# Shared Pollock targets: linear versus quadratic collision growth

The [shared-index chart](https://github.com/eliottcassidy2000/abstract-structures/blob/011696a6e7c43062dbfad014c68a0b0074445767/concepts/pollock-local-vs-global/shared-fifth-index-joint-target-fibers.md) fixes a common sum h and takes the quartet norm zero to the working precision. The [exceptional support law](https://github.com/eliottcassidy2000/math/blob/7d465ec0974e03a384138a7f819fdc5ee031cc81/research/hadamard-pollock-shared-target-prime-power-exceptions-seven-nineteen.md) counts attainable targets. Here the observer is different: choose uniform h and center a modulo p^k, then count centers b giving the same target (including b=a). This is the size-biased average fiber, not the average over distinct image points.

Write E_p(k) for this expected multiplicity. At p=7, E_7(k)=8k/7+O(1); at p=19, E_19(k)=(108/361)k²+O(k). Both have an exact rational generating function.

## Factorization and primitive classes

Use P_h(a)=a(19a²−8ha+h²), and set r=a−b, s=a+b, u=2h−8s. The substitution is bijective at both primes. Then
    4(P_h(a)−P_h(b)) = r(u²−7s²+19r²).
Let Z(X)=E[X^v] for the p-adic valuation v of the right side on independent Haar coordinates. Write L=(p−1)X/(p−X), the generating function for v_p of one coordinate conditioned to be zero mod p.

At p=7, the 342 nonzero mod-7 triples give contributions 210 of valuation zero, 126 with generating function L, and 6 with generating function XL. In fact, for r nonzero there are two roots u/r of −19 mod 7; these quadratic zeros are smooth. For r=0, u≠0 the only constraint is the linear factor. For r=u=0, s≠0, the quadratic has valuation exactly 1, irrespective of later digits. This gives
    Z_7(X)=(210+126L+6XL)/(7³−X³).

At p=19, the 6,858 nonzero triples give 5832 valuation-zero classes, 972 single smooth zero classes, 18 classes of valuation exactly one, and 36 intersection classes with generating function L². In fact, for r nonzero the two lines u=±sqrt(7)s meet only at s=u=0, where the quadratic has valuation one. At r=0 on either line away from the origin, the two equations have independent derivatives (use r,u as coordinates); hence their positive valuations are independent. This gives
    Z_19(X)=(5832+972L+18X+36L²)/(19³−X³).

The denominator in each case comes from the all-zero class: dividing all three variables by p shifts valuation by three and restores the same distribution.

## Coefficients and exact replay

Since E_p(k)=p^k Pr(v≥k), its generating series in Y is (1−pY Z(pY))/(1−pY). The apparent singularity at Y=1/p is removable. The other cube roots of unity are at most simple poles. At Y=1 the leading coefficients of the poles are 8/7 times (1−Y)^−2 at 7 and 216/361 times (1−Y)^−3 at 19. This proves the claimed asymptotics. The quadratic growth is due to a transverse intersection that does not exist at 7, not an increase in the number of attainable marks.

Direct enumerations of Σ_(h,t) |P_h^-1(t)|² (divide by p^(2k) to get E): p=7, k=1..4: 133, 8575, 521017, 35412349; p=19, k=1..3: 1027, 604675, 347305465. For replay, for each h make a histogram B[t] while iterating a; increment the ordered-pair total by 2B[t]+1 before incrementing B[t].

This is local, for zero norm and a fixed chart. It does not bound collisions of integer representations across centers in unrestricted Pollock. A next test is whether the transverse double-zero contribution persists after imposing the next shared slot, where joint support and multiplicity need not move together.
