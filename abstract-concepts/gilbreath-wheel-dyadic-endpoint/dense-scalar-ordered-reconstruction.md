# One dense scalar recovers the entire ordered Gamma packet

The [sparse multiset and dense prefix reconstruction](https://github.com/eliottcassidy2000/math/commit/8a3342c56c38f9cdcc0c98e883c5b19344dd1f7f) can be compressed further. In the independent-cloud short-step packet, the exact leading coefficient d of dense TV for the **full** packet already determines the hop shapes r_1,...,r_k in order. No separate prefix runs are needed. This is exact arithmetic on a model coefficient, not a stable estimation claim or a prime law.

The first-chaos formula gives
```
2π d² = Σ_(j=1)^k I(R_j),    R_j= r_1+...+r_j,
I(R)=∫ f_R(x)^2 dx = binom(2R−2,R−1)/2^(2R−1).
```
Put m=R−1. Legendre's formula (or the number of carries in m+m) gives v₂ binom(2m,m)=popcount(m). Hence
```
v₂ I(R) = popcount(R−1)−2R+1.
```
This is strictly decreasing in R: incrementing m increases popcount by at most one and increases 2m by two. In any nonempty finite sum of *distinct* I(R), the largest R gives the unique smallest 2-adic valuation, so no other term can cancel it. The valuation of the full sum therefore gives R_k uniquely. Subtract I(R_k) and repeat until zero. The recovered increasing prefix totals give the hop shapes by consecutive subtraction.

Equivalently, the set of I(R) has distinct subset sums for all R at once: any difference between two subset sums has a unique least-valuation term. The proof uses the exact reciprocal powers of two, not just the monotonicity of the dense integrals over the reals. This is why retaining one exact scalar can be lossless even when its floating approximation has shed the order.
