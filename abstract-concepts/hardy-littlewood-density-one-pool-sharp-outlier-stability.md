# The two-lag twin pool has sharp square-root tolerance to omitted blocks

The [density-one short-block reduction](https://github.com/eliottcassidy2000/math/blob/59ef614dbfc377d9ba4ad10b937172bd28c370f4/research/ramanujan-hardy-littlewood-density-one-short-block-pool.md) uses stationarity and subsequential limits. The argument can be made quantitative with no logarithmic loss for exceptional blocks.

Let x_i≥0 be a finite cyclic array with mean square at most K. Suppose q_i=x_i(x_(i+1)+x_(i+2)) satisfies |q_i−2|≤ε except at a fraction δ of the indices, with no restriction on those indices. For 0≤ε≤1/20,
```
average |x_i−1| = O_K(ε+sqrt(δ)).
```
Both powers are optimal under just these hypotheses. In the prime application x_i is a normalized count of twin starts in a short block. Its unconditional upper-sieve second moment gives K=O(1) for block length at least order log² X. This prices failures of the pooled arithmetic estimate; it does not prove that estimate.

## 1. Charge a whole excursion to its last large value

If x_i=M≥8 and the next four reports beginning at i are good, then x_(i+3)≥(3/2)M. Indeed x_(i+1),x_(i+2)≤2.05/M. For B=x_(i+3), q_(i+1)≥1.95 gives B≥(1.95/2.05)M−2.05/M≥0.9M; q_(i+3) then gives x_(i+4)≤2.28/M. The equations at i+1 and i+2 now bound each of x_(i+1),x_(i+2) below by 1.95/(B+2.28/M). Their sum is at most 2.05/M, so B≥(3.9/2.05)M−2.28/M≥1.5M.

Follow each large index forward by threes until its four-report window first meets a bad index. This must happen on a finite cycle, since otherwise the values would grow without bound. For any terminal j, the start j−3r has height at most (2/3)^r x_j. Charge every large value to its terminal and sum the geometric series. Terminals are among at most four times as many indices as bad reports, so by Cauchy–Schwarz,
```
average x_i 1(x_i≥8) ≤ 3 average over terminals x_i ≤ 6 sqrt(K δ).
```
In particular there is no need to discard a logarithmically long neighborhood around each bad report.

## 2. Two-step cancellation also controls the average

Clip x_i to [1/10,8] and call the log of the clipped value y_i. A good report with no large value among i,i+1,i+2 forces x_i≥1.95/16>1/10. Thus the frequency of clipped small values is O_K(sqrt(δ)). The bounded residual
```
r_i = y_i + log((exp(y_(i+1))+exp(y_(i+2)))/2)
```
has mean absolute value O_K(ε+sqrt(δ)): at every good report where none of its three values was clipped, it is just log(q_i/2). Elsewhere use the absolute bound for the clipped logs.

By the mean value integral on the segment from (0,0) to the two successor logs, y_i=−a_i y_(i+1)−(1−a_i)y_(i+2)+r_i, with a_i and 1−a_i bounded below by an absolute η>0 on that fixed box. Substitute the next equation once:
```
y_i = (a_i a_(i+1)−(1−a_i)) y_(i+2)
      + a_i(1−a_(i+1)) y_(i+3) + r_i−a_i r_(i+1).
```
The sum of absolute coefficients at the two successors is at most ρ=1−2η²<1. Iterate this inequality with absolute values. After k steps a row has total weight at most ρ^k and can reach only offsets 2k,…,3k. A column therefore has total weight at most (k+1)ρ^k even on the cyclic array. Summing the resolvent on average gives average |y_i|≪average |r_i|, with no need for pointwise clean neighborhoods. Compare clipped x_i to 1 by the bounded derivative of exp, then undo the clipping using the excursion mass estimate and the frequency of small clipped values. This proves the bound.

A constant perturbation x_i=1+cε needs the linear ε term. For the outlier term, put a single spike of height sqrt(N) in an otherwise constant length-N array. Only three reports are bad, its normalized second moment stays bounded, and average |x_i−1| is order 1/sqrt(N). Thus the sqrt(δ) term cannot be reduced as a deterministic inference from the second moment.

## Prime normalization

On the same dyadic shells as the linked reduction, divide counts by their local expectations. Consecutive expectations differ relatively by O(H/(X log X)) at block length H, harmless in the good reports; mark the wraparound rows bad. The result converts a relative pooled error ε, off a δ-fraction of blocks, into shell average count error O(ε+sqrt(δ)+H/(X log X)), with the existing sieve K and negligible end-block terms. Absolute average error also bounds a partial shell by the same shell total. This is an explicit robustness bound for a **conditional** Hardy–Littlewood reduction, not a new estimate on prime pairs.
