# The second biased gate switch is at a different scale

The [exact biased three-gate profiles](https://github.com/eliottcassidy2000/abstract-structures/blob/b114c6d971ead5dff7a0f37651e7dcf477b732fe/abstract-concepts/gold32-three-gate-exact-all-biased-mean-profiles.md) involve two different return comparisons. The first, n versus n+1, switches at distance (log n)/(2n) from full activity, by [the odd threshold ladder](https://github.com/eliottcassidy2000/math/blob/937d3356a1c2637def38f17e708281b32369e345/research/cauchy-gold32-lazy-walk-return-threshold-ladder.md). The second, n versus n+2 with n odd, instead switches at **0.6282156043/n**.

For every sufficiently large odd n, the second comparison has exactly one zero in 0<q<1 (in addition to equality at q=1). Let it be q*. Then
```
n(1−q*) = c* + K/n + O(n^−2),
e^(2c*) = 1+4c*,  c*>0,
K = −c*(8c*²+10c*−3)/(8c*−2) = −1.33697825197…
```
For m=3k or 3k+1 set n=2k−1. This is the switch between the last two distance profiles, distinct from the original balance-breaking threshold at size 3k.

## Two endpoints at the same power of n

Put q=1−c/n and r=2q−1. Ignoring the common factor 1/π, the return difference P_n−P_(n+2) is I₊−I₋, where reflecting the negative endpoint gives
```
I₊ = ∫₀¹ x^n (1+x) sqrt((1−x)/(x+r)) dx,
I₋ = r^(n+1/2) ∫₀¹ x^n (1−rx) sqrt((1+rx)/(1−x)) dx.
```
The factor 1−rx is essential: at full activity it removes one order of the endpoint singularity, unlike the adjacent-return comparison. With x=1−y/n, dividing both integrals by √2 Γ(3/2)n^(−3/2) gives the expansions
```
I₊: 1 + (c/2−9/4)/n + O(n^−2),
I₋: e^(−2c) [1+4c + (−8c³−8c²−11c/2−9/4)/n + O(n^−2)].
```
For the first expansion use x^n=e^(−y)(1−y²/(2n)+⋯) and (1+x)/√(x+r)=√2[1+(c/2−y/4)/n+⋯]. For the second use r^(n+1/2)=e^(−2c)[1−(2c²+c)/n+⋯], n(1−rx)=2c+y−2cy/n, and √(1+rx)=√2[1−(2c+y)/(4n)+⋯]. The displayed coefficients follow from Γ(3/2)=Γ(1/2)/2 and the moment recurrence. For c in a bounded nonnegative interval the expansions and their first c derivatives are uniform: truncate y at n^(1/8), use Taylor remainders bounded by n^−2 times an integrable polynomial against e^(−y) y^±(1/2), and bound the remaining part exponentially. This also justifies the first-order root correction by differentiation.

## No remote switches for large n

The leading normalized difference is F(c)=1−e^(−2c)(1+4c). It has F(0)=0, F'(0)=−2, and exactly one positive zero c*, where F'(c*)=e^(−2c*)(8c*−2)>0. The normalized finite difference is zero at c=0 exactly, and the uniform derivative expansion keeps its sign negative just to the right of zero. In a fixed neighborhood of c* it is strictly increasing for large n, and away from those two neighborhoods on a compact c interval the sign follows by uniform convergence.

For larger c with q≥1/2, the positive integral is at least B=∫₀¹ x^n√(1−x)dx. The negative one is at most √2 r^(n+1/2) B[1+2(n+1)(1−r)]. The ratio is therefore bounded by √2 e^(−2c)[1+4c(1+1/n)], uniformly below one once c exceeds a fixed large constant. For q≤1/2, the Fourier base is nonnegative and the difference is positive. This rules out further switches. Substituting the expansions at c* gives the stated K.

As a check, for n=1001 the finite value of n(1−q*) is approximately .6268827757; the first correction leaves an error of about 2.814×10⁻⁶. The [full-activity first-order preference](https://github.com/eliottcassidy2000/math/blob/ea0bd9e49abd271fb605cccb28c29356bccc1794/research/euler-gold32-full-activity-tie-first-order.md) is the sign near c=0 of this separate transition. The claim concerns the abstract three-gate comparison model, not larger elliptic charts.
