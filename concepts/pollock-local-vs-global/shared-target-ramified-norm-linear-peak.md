# The ramified ternary norm gives a linear, not quadratic, density peak

Follow [the marked-norm moments at 7 and 19](https://github.com/eliottcassidy2000/abstract-structures/blob/8771a1cd9a6878b7c3e9c1eb214d16b31bf75cd0/concepts/pollock-local-vs-global/shared-target-free-norm-all-moments.md). At 3, given h and uniform a,m,n modulo 3^k, use the corrected local total
`T=f(h)+4a(N−(h−4a)²−3a²),  N=m²+mn+n²`.
The norm is ramified at 3. The maximum target probability multiplied by 3^k is **Θ(k)** uniformly from above in h, and the lower bound already holds at exact h=T=0. By contrast, at the split primes the analogous maximum is of quadratic order.

The local ring of Eisenstein integers at 3 is a ramified quadratic DVR with uniformizer of norm 3. The probability of extension valuation u is (2/3)3^(−u). Its norm units are exactly the 3-adic units congruent to 1 mod 3: necessity follows by reduction, and sufficiency since these are squares of rational 3-adic units, which themselves occur as norms of scalars. Conditional on extension valuation u, multiplication by units preserves Haar measure, so the unit norm digit is uniform on that subgroup. Thus modulo 3^e any allowable nonzero norm residue has probability exactly 2·3^(−e), independently of its valuation; zero has probability 3^(−e). There is no extra valuation factor.

For a fixed center with v_3(a)=v<k the target equation fixes one norm residue modulo 3^(k−v), or is inconsistent. Thus the normalized probability contributed by all centers at that layer is at most 4/3. The centers a=0 modulo 3^k contribute at most 1. At h=T=0 the forced norm is 19a², whose leading unit is 1. Each layer with 3v<k therefore contributes exactly 4/3, and each remaining layer contributes exactly 2/3, since in the latter case the forced norm reduces to zero. This gives the explicit lower witness
`3^k Pr(T=0 | h=0)=1+(2/3)k+(2/3)ceil(k/3)`.
If the top registration digit of h is instead pooled uniformly over its three lifts, the upper bound holds by convexity and the lower example loses at most a factor of three, since one of the lifts is h=0. The order stays linear.

Fixed-order normalized moments are still bounded. A primitive character of conductor 3^j, conditional on a, reduces to two quadratic Gauss averages for x²+3y² after removing center valuation. Their product is at most √3·3^{−j+min(v,j)}. Averaging yields O((j+1)3^{−j}); Hausdorff–Young gives bounded L^r for each finite r≥2, since the conjugate Fourier exponent is >1. Lower r follow by monotonicity. These are local densities of the marked-coordinate measure, not counts at actual integer heights.

## Exact distance from uniform at h≡0 mod 3

For any fixed h divisible by 3 and any k≥1, the marked target law is **4/9** away from uniform in total variation. Translate the target to K=(T−f(h))/4. If K is a unit, the center must be a unit, and only the class a≡−K mod 3 can contribute: the forced norm is 0 mod 3 there and 2 mod 3 at the other unit class. Since an individual norm residue has density at most 2, the target density in each unit bin is at most (1/3)·2=2/3. If K≡0 mod 3, both unit-center classes give a norm equal to 1 mod 3, whose residue density is exactly 2; thus every nonunit bin has density at least 4/3. The sign of the discrepancy depends only on the first digit. A uniform K is a unit with probability 2/3; the marked K is a unit exactly when a is a unit and N≡0 mod 3, with probability (2/3)(1/3)=2/9. Their difference is 4/9. This is for the fixed-h sampler; averaging a different registration observable is a separate operation.

## Unit shared sum: distance exactly 1/3, and the averaged law

When h is a unit, use the same registered discrepancy K=(T−f(h))/4. The three first-digit strata K≡−h,h,0 respectively have pointwise normalized density zero, one, and at least one, at every depth k≥1.

- For K≡−h the two unit center classes both force norm 2 mod 3, and a nonunit center is impossible.
- For K≡h the class a≡h forces a unit norm congruent to 1 and contributes density 2/3. On a≡−h the forced norm B_h(a)+K/a, where B_h(a)=(h−4a)²+3a², is 0 mod 3. Its derivative in a is a unit, so this whole center class maps bijectively onto the norm class 0 mod 3 at every precision. The average marked norm density on that class is one, contributing 1/3 more.
- For K≡0 the class a≡−h contributes 2/3 from unit norms. If K is nonzero mod 3^k, write j=v_3(K)≥1. At a=3^j u, choose the one unit class u≡−K/3^j mod 3 that forces norm 0 mod 3. As a function of u, the forced norm has unit derivative (the K/a term supplies it). It bijects that unit class onto the norm class 0 mod 3 at depth k−j. With the center weight 3^(−j−1) and the norm precision factor 3^j this adds exactly 1/3. If K is zero mod 3^k instead, the center zero class itself adds one.

Thus the total variation distance for unit h is 1/3, entirely from the missing first-digit stratum. With uniform h the registered joint distance from uniform is
`(2/3)(1/3)+(1/3)(4/9)=10/27`.
[The hidden-digit depth shift](https://github.com/eliottcassidy2000/math/blob/a437542ae537d3e6bb3bfa004fe0f8b8921ca263/research/weil-pollock-ramified-exact-peak-and-exponential-tail.md) then gives the same distance for the unregistered joint law from depth two on.
