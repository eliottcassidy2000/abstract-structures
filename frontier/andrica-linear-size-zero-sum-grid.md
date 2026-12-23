# Andrica: a linear-size band of marked zero sums

The earlier [three-box criterion](./andrica-three-box-finite-spectral-bank.md) needs O(log Y log log Y) marked heights per center. One can remove the extra log log Y without changing its 1/100 gate. The improvement is only in the number of sample heights, not in the missing zero-cancellation theorem.

Let p ≥ 1.836·10^19 be prime, Y=p+sqrt(p), a=log(1+1/sqrt(p)), L=log Y, and u=aT/3. Start at u0=1/(300L), end at U=100 sqrt(L)/3, and take steps
```
u[j+1] = min(U, u[j] + max(1,u[j]^(3/2))/(1000L)).
```
Assume RH and |sum_(0<gamma≤3u[j]/a) cos(gamma log Y)| ≤ (3u[j]/a)/100 at those points for every such p. Then Andrica holds, with the prefix covered by [Visser](https://www.mdpi.com/2227-7390/6/12/289).

## Bounds

For S(T)=sum_(0<gamma≤T) cos(gamma log Y), the [explicit zero count](https://arxiv.org/abs/2107.06506) bounds N(T)-N(Tj) by L(T-Tj)+3L between any two marks, since all heights are below Y. Thus
```
(a/3)|S(3u/a)| ≤ .01u + .001 max(1,u^(3/2)) + aL.
```
With F(u)=sinc(u)^3, the middle zero cost is the integration-by-parts endpoint term plus at most six times the integral of the right-hand side against |F'|. Use |F'|≤u on [0,1] and |F'|≤3/u^3+3/u^4 on [1,infinity). They give, respectively, bounds 5 on the u-weighted variation, 8.5 on the max(1,u^(3/2))-weighted variation, and 3 on the unweighted variation. Middle integral cost is therefore ≤.300+.051+18aL. The endpoints are marked and cost <.001 by the earlier calculation. Its low, high, and prime-power/trivial-zero bounds are unchanged (.02, .009, .001). With the original pole >.999 this leaves a strict margin. The missing hypothesis is an infinite family of marked phase inequalities, not a computation at finitely many p.

Below u=1 there are at most 1000L+1 steps. Above it every full step has relative size ≤1. Its integral of u^(-3/2) is consequently at least 1/(2^(3/2)1000L); the entire tail integral is at most 2. The number of steps is O(L), even including the last truncated step. In contrast, a mesh using the same fractional increment throughout the band spends O(L log L) marks regardless of the kernel's decay.

Conceptual links: the carry-chamber gap distribution weighs rare small chambers by phase volume rather than chamber count; the Pollock local variance lift distinguishes the first digit from the cheaper higher-digit tail; the affine prefix histogram separates constraints from free period classes. Here the corresponding distinction is between a height interval's raw zero count and the weight that count has after partial summation. The separate positive-kernel approach optimizes the kernel and one-sided tolerance; this argument changes only where a fixed kernel is sampled.
