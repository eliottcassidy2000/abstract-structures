# A finite geometric pool with exact inverse norm

The [positive-pool bounds](https://github.com/eliottcassidy2000/abstract-structures/blob/55d00000aef37d1b7cb4645b998caa386778cf7f/abstract-concepts/hardy-littlewood-positive-pool-optimal-exponential-gap.md) put the excess over 3/2 on the scale 2^(−K), where K is the largest allowed lag. Instead of putting the missing dyadic tail at the last lag, **retune the geometric ratio**. This gives an exact inverse norm and improves the leading upper constant from 3 to 1:
```
C_K ≤ 3/2 + 2^(−K) + O(K·4^(−K)).
```
Here C_K is the infimum over detectable pools with nonnegative weights summing to one, supported on lags 1,…,K. This does not claim the improved leading constant is optimal.

Choose the unique r in (1/2,1) with Σ_(j=1)^K r^j=1, for K≥2. Let P(z)=Σ_(j=1)^K (rz)^j. By the finite geometric identity,
```
1/(1+P(z)) = (1−rz)/(1−(rz)^(K+1)).
```
The positive coefficients sit at multiples of K+1 and the negative coefficients one place after them. There is no overlap and no estimate of cancellation needed. The inverse norm is therefore (1+r)/(1−r^(K+1)). All poles have modulus r^−1>1, and the first two lag weights are positive with opposite lag parity, so this is an admissible detectable pool in the earlier recovery theorem.

The normalization gives r^(K+1)=2r−1. Put q=2^(−K). For large K the root lies between 1/2 and 1/2+q/2: at the upper endpoint r^(K+1)=(q/2)(1+q)^(K+1)<q=2r−1, and at 1/2 the inequality reverses. Thus r−1/2=q/4+O(Kq²), by substituting r=1/2+O(q) in the same equation. Consequently the exact norm (1+r)/(2−2r) is 3/2+q+O(Kq²). The known universal lower bound 3/2+q/2 remains, leaving a factor of two in the first correction.

The arithmetic interpretation is unchanged: these are weights and amplification constants for a proposed positive four-prime aggregate. No asymptotic for that aggregate, or for twin primes, is supplied here.
