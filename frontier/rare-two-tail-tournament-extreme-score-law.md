# The fixed-score two-tail law has an ordered seam

In a fair random n-vertex tournament, fix k,h≥0 and positive r≤2k+1, s≤2h+1, independent of n. Call a vertex low if its indegree is ≤k and high if its outdegree is ≤h. Unlike the [Gumbel-scale marked Poisson law](https://github.com/eliottcassidy2000/math/commit/eb5a6257ecdefbadb6f21cdb2e5dcd04ee3e7f33), conditioning on exactly r low and s high vertices makes the cross orientation asymptotically deterministic: every edge is directed from the low shore to the high shore with probability 1−O(n^-2).

The two internal marked tournaments are asymptotically independent. On the low shore the limiting weight of a tournament F is proportional to ∏_i 1/(k−d⁻_F(i))!, restricted to all d⁻≤k. On the high shore use ∏_j 1/(h−d⁺_F(j))!, restricted to all d⁺≤h. At the maximum sizes r=2k+1 or s=2h+1, this becomes the uniform regular tournament on the saturated shore. At finite n, if both shores are saturated all cross directions are already forced.

## Derivation and count

Condition on the named orientation F of r+s distinct sites. Edges from different marked sites to the unmarked sites are mutually independent. The event that the named low and high bounds all hold has probability 2^(-C(r+s,2)) times the product of binomial lower tails with trial count n−r−s and thresholds
```
k−(marked indegree) on the low side,
h−(marked outdegree) on the high side.
```
A negative threshold contributes zero. At any fixed nonnegative threshold j, the tail is 2^(-(n−r−s)) n^j/j! ·(1+O(1/n)). If b cross arcs point from high to low, each uses one unit of budget on both shores. The total polynomial exponent is therefore A−2b where A=rk+sh−C(r,2)−C(s,2). Orienting every cross edge low→high is feasible: restricted round-robin tournaments give near-regular internal scores no greater than k or h respectively. Thus only b=0 contributes at leading order. With b=0 the factorial weights factor by shore.

Let W_r(k) be the sum of the displayed low-shore weights over named r-tournaments, and W_s(h) the high counterpart. The probability of exactly r low and s high vertices is asymptotic to
```
binom(n;r,s,n−r−s) · 2^(-C(r+s,2)−(r+s)(n−r−s)) · n^A · W_r(k) W_s(h).
```
To see why exact counts have the same leading term, count all named choices first. Conditionally on a particular choice being valid, an extra vertex outside it still has independent orientation edges to at least n−r−s−1 other outside vertices. Its chance to meet either fixed bound is O(n^max(k,h) 2^-n); a union bound makes the extra-site probability exponentially small. The two sets cannot overlap for n−1>k+h. This also justifies transferring the cross estimate from named threshold events to exact counts.

Further archive connections: [carousel lattice extremes](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/cauchy_exponential_carousel_bank_binomial_lattice_extremes_20261212.md) retain integer support in a different extreme regime; [Erdős 935 rare-event layers](https://github.com/eliottcassidy2000/math/blob/main/research/weil-erdos935-maximal-square-higher-rare-event-layers.md) distinguish the leading rare pattern from subleading marks; our [converse doubling](./self-converse-tournament-automorphism-countdown-doubling.md) supplies a deterministic contrast where an ordered seam has one reverse matching rather than being forced by an extreme-score event.
