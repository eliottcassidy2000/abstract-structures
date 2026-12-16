# Every fixed number of erasure-feedback batches has a sharp exponent and constant

For m disjoint rival petals, e located erasures, no wrong bits, and at most r batches, use the [exact erasure-only game](https://github.com/eliottcassidy2000/math/blob/299ffc7c6580b007cfcd7d5771a097674cafe2a6/research/sunflower-erasure-only-exact-batch-recurrence.md). Every petal has enough distinct flags and a query cannot be repeated. Denote the minimax query count by F_r(m,e), for m≥1. The following finite sandwich holds for **every r≥1**:
```
(e+1)(m^(1/r)−(r−1)) ≤ F_r(m,e) ≤ (e+1)m^(1/r)+(r−1)m.
```
In the [large-bank plateau](https://github.com/eliottcassidy2000/math/blob/61a200542562357d2ae72e638e11124c40a018b3/research/sunflower-erasure-only-third-batch-sharp-asymptotic.md) write the cost as m+A_r(e). For every fixed r≥2,
```
A_r(e) = (r−1) / r^(1+1/(r−1)) · e^(1+1/(r−1)) + O_r(e).
```
The hardest first reply leaves asymptotically e/r rival petals alive. The third-round coefficient 2/(3√3) is one case; the fourth-round coefficient is 3/4^(4/3). This is a result about the abstract reader, not occurrence of prime packets.

## One-step proof of the sandwich

Put N=e+1. With one batch every petal needs N flags. For the induction, consider any opening of T reads, and let k=floor(m^((r−1)/r)), which is at least one. The cheapest k petals use at most kT/m reads. If the adversary can erase them all, spend their actual cost c and feed truthful zeros on the other petals. The k surviving petals then leave an (r−1)-batch instance with e−c erasures. The induction bound gives total cost at least
```
T + (N−c)k^(1/(r−1)) − (r−2)N
≥ N k^(1/(r−1)) + T(1−k^(r/(r−1))/m) − (r−2)N.
```
The T coefficient is nonnegative. If erasing the cheapest k already costs more than e, their integer cost is at least N and T≥mN/k≥N k^(1/(r−1)); the same lower bound follows without spending an erasure. Replacing k^(1/(r−1)) by m^(1/r) loses at most one, since flooring its argument changes it by less than one and the root exponent is at most one.

For the upper bound use q=ceil(N/(r m^((r−1)/r))) reads on every petal. When k remain, they cost at least qk erasures, so the induction upper bound charges the tail at most (N−qk)k^(1/(r−1))+(r−2)m. The first term is bounded by maximizing over continuous k≥0. Its maximum is at k=N/(rq). Increasing q to its ceiling only lowers this tail term. At the unrounded q, the opening and the maximized tail sum exactly to N m^(1/r). The rounding adds at most m.

## Recover the plateau constant

For r≥3 the plateau recurrence is A_r(e)=max_(0≤k≤e) F_(r−1)(k,e−k). The sandwich estimates the summands uniformly by (e−k+1)k^(1/(r−1))+O_r(e). Its continuous maximum is attained when k=(e+1)/r, yielding the displayed coefficient. Moving to a nearest integer changes the leading approximation by O_r(e). More generally every maximizer has k/e→1/r because the rescaled limiting function has a unique maximum. The exact two-batch formula gives the same asymptotics and location for r=2.
