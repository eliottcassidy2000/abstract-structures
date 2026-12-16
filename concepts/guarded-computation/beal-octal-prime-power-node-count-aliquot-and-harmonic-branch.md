# The Beal comparison curve at odd prime powers: aliquot and harmonic checks

The [prime-field count](https://github.com/eliottcassidy2000/math/blob/24362bdf8dc5bafd61294cb1943236de2b76e0a5/research/beal-joint-cover-node-frobenius-and-octal-point-count.md) concerns the comparison curve C, not the [twelve-sheet cover in the Beal paper](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf#page=8). We extend the count to every odd ring modulus.

## The actual table lookup

In the multiplication table modulo an odd prime, let R(t) count diagonal entries x*x=t. Then #C(F_p)=p+4-2R(-1)-R(-2). Indeed R(t)=1+chi(t) for these units, and the known node formula is p+1-2chi(-1)-chi(-2). The formula literally uses two diagonal reads, with one read weighted twice. It does not license replacing the Legendre symbols by Jacobi symbols at composite moduli, or declaring overlapping cells to be Collatz orbit joins.

On the projective line multiplication has homogeneous formula ([X:Z],[Y:W]) -> [XY:ZW]. At (0,infinity) or (infinity,0) this gives [0:0], not a value: near (0,infinity), vary a finite factor u and a reciprocal coordinate v, and the output is [u:v]. A ratio or blow-up direction is needed to extend the operation. The Beal nodes are instead *identified* normalization points, not missing products. Comparing them to a projective multiplication base point is useful precisely because a coarse point label discards a directional state in either case, with different local geometry.

## Exact prime-power count

Let k>=1, s=2+chi_p(2) be the number of rational nodes (one or three), and let epsilon=chi_p(-1). All s nodes split together or are nonsplit together. Put M=p^k. Then
```
#C(Z/M) = [p+1 - (1+epsilon)*s] p^(k-1) + s B(p,k,epsilon),
B(p,1,epsilon) = 1,
B(p,k,+1) = p^k + (k-2)(p-1)p^(k-1)  (k>=2),
B(p,k,-1) = p^(2 floor(k/2))         (k>=2).
```

Proof: smooth residue points contribute p^(k-1) each. On the affine chart, the defining equation is quadratic in x with leading coefficient (1+d)^4 and discriminant
`-256 d (1-d)^2 (d^2-6d+1)^2`.
At each rational node the leading coefficient is a unit, d is a unit, and the three possible d-roots are distinct modulo p. Each rational d-root has a unique p-adic lift to a zero of (1-d)(d^2-6d+1). Complete the square in x, use (1-d)(d^2-6d+1) as local coordinate (its derivative at each root is a unit), and absorb the remaining unit square by Hensel. The local equation is z^2-e w^2=0 with e a fixed p-adic unit of square class -d at the node; both coordinates reduce to zero. When split, change coordinates to a*b=0 with a,b in pZ/p^k. Counting valuations gives p^2 times the unrestricted product-zero count mod p^(k-2), namely p^j+j(p-1)p^(j-1) for j>=1, and 1 for j=0. When nonsplit, the valuation of z^2-e w^2 is twice min(v_p(z),v_p(w)), giving the other count.

Direct enumeration in the two affine patches of each projective-line factor gave counts 5,21,45,189 for 3^1 through 3^4; 5,45 for 5 and 25; 11,203 for 7 and 49; and 15,1071 for 17 and 289. CRT then multiplies the local counts for *every* odd modulus.

## Aliquot tests: one exact collision and one impossibility

Write s_ali(n)=sigma(n)-n. The fraction 13/20 equals the normalized *marked* proper-divisor subtotal (10+2+1)/20. It is not a whole aliquot ratio for any n: reduced denominator 20 forces 20|n; the divisor embedding d -> (n/20)d gives s_ali(n)/n >= s_ali(20)/20=22/20. For a prime q not dividing 20, the marked subtotal becomes 13q and the unmarked divisors contribute 9q+42. This is an arithmetic analogue of retaining a marked contribution. In the paper 3/20 instead comes from the window term (3/4)(1-4/5), so the divisor decomposition does not derive that spectral coefficient.

The order of the earlier normal closure group is 36 and s_ali(36)=55. Exactly two odd moduli M>1 have #C(Z/M)=55: 21 and 35, with local counts 5 and 11. Indeed prime counts at least 5 equal 5 only at 3 or 5 and equal 11 only at 7. A prime count of 55 would require p in {57,53,55,51}, none with the right prime/class. At higher powers of p>=11 the smooth term alone is at least p(p-5)>55. For 3,5,7 the only higher-power counts at most 55 are 21 and 45, neither dividing 55; further powers exceed 55 by the smooth term. Also every odd-modulus count is odd: the smooth coefficient is even and each of the odd number of node contributions is odd. So s_ali(1728)=3352 cannot occur at any odd modulus. These comparisons are exact identities/exclusions, not a group-theoretic explanation of the aliquot map.

## The geometric meaning of 1728

For the 36-sheet closure write a^3=i(1+t)/(1-t), b^3=i(1+it)/(1-it), w=t^4 over K=Q(i,zeta_3). Its four branch places on the t-line (1,-1,i,-i) have cross-ratio -1 in this ordering. The double cover Y^2=t^4-1 is therefore elliptic with j=1728, by the Legendre formula j(lambda)=256(1-lambda+lambda^2)^3/[lambda^2(1-lambda)^2]. This elliptic curve belongs to the branch configuration, not to the previously computed elliptic factors of the genus-four closure.

One can adjoin Y to the cubic Kummer closure: degrees 2 and 9 over the t-line make the fields disjoint over K(t). The rotation t -> it lifts fixing Y; sign change of Y commutes with the original group. The resulting degree-72 cover over w is Galois with group C2 x (C3^2 semidirect C4). Inertia orders above w=0,1,infinity are 4,6,4, respectively (over t, only the four fourth roots of unity ramify). Thus 2g-2=72*(-2+3/4+5/6+3/4)=24 and g=13. This quadratic overlay is not the same as taking the original curve over a reflection quotient of the t-line.

## Archive transfers

- [Aliquot 20p return replay](https://github.com/eliottcassidy2000/math/blob/2c3e5c37b5812adf18001bb3223dc24ccd6940a6/05-knowledge/results/aliquot_20p_exact_return_search_20261209/replay.js) uses the full sigma product and pruning. Keeping the marked subtotal separate from full return is what gives the denominator-20 obstruction above.
- [Crossed-table threefold wrap](https://github.com/eliottcassidy2000/math/blob/2c3e5c37b5812adf18001bb3223dc24ccd6940a6/research/heraclitus_collatz_crossed_table_threefold_wrap_20261216.md) retains a wrap digit when the odd step gives nine overlaid cells. The node lifts show why forgetting the lift before counting is similarly unsafe, although here the extra data is a pair of p-adic directions, not an orbit state.
- [Modular-curve degree-three descent](https://github.com/eliottcassidy2000/math/blob/2c3e5c37b5812adf18001bb3223dc24ccd6940a6/04-computation/riemann_hurwitz_descent_klein.py) tracks curvature via ramification. Applying its test to the new quadratic layer detects genus thirteen even though the degree doubles by a factor of two.
