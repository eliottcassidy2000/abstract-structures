# The mixing near-cubic obstruction does pass the crossing-tail test

The [regenerative seven-wise example](https://github.com/eliottcassidy2000/math/blob/2cac95cc706d1db9ce4e5ecfacc244a9be308652/research/gilbreath-ergodic-seven-wise-brownian-near-cubic-moments.md) has near-cubic fourth moments and the correct weak Brownian limit. Its greedy crossing counts at height uh on strips of length Th² are nevertheless uniformly integrable for every fixed u,T>0. Thus the sliding fourth-moment criterion is strictly stronger than the required crossing-tail condition, even within stationary mixing seven-wise models.

Use the notation of that example. On each color block with m affine gaps, the least active bit s gives cancellation over each aligned 2^(s+1) chunk. If the affine coefficient is zero, set 2^s=m. Write the cumulative sign path as a sum of:
1. a base path, comprising the iid connector and boundary signs and an impulse at the end of each block equal to its total affine sum;
2. a residual within each block, starting and ending at zero.

Conditional on block lengths, the base increments at their specified integer times are independent and centered. A nonzero affine impulse occurs with probability 1/m and then has size m with fair sign; its conditional variance is m. The connectors and the boundary signs have variance one. For a block with 2^s<ηh its residual is uniformly O(ηh) by the aligned cancellation. If its coefficient is zero and its whole length m is small, the linearly growing residual before its end impulse is bounded by m, so this assertion also covers that case. Split the residual path into the small and large blocks accordingly. The small-block component is uniformly O(ηh). The total variation of the large-block component is bounded by twice the number of affine sites in those blocks. Conditional on m, the probability that a block is large is at most C/(ηh), and vanishes for m<ηh. By stationarity and the size-biased block law, its expected variation on an N=O(h²) strip divided by h is at most
```
(C/η) P_stationary(block has m≥ηh) = o(1)
```
for each fixed η>0. This counts the possible end impulse in the variation too: the expected sum of its bounds at boundaries is controlled by the same size-biased mass, using the stationary renewal intensity. Incomplete endpoint blocks obey the same estimate by counting only the traversed affine sites plus any observed end impulse.

## Why the base reward is uniformly integrable

For a finite martingale path with increments d_i, its switching payoff at cost 2r is central score plus terminal absolute phase. The central score is the total overflow of the clipped phase Y in [−r,r]. If O_i is the overflow magnitude at one step, then
```
2r O_i ≤ (Y_i+d_i)²−Y_(i+1)².
```
Taking expectations and summing gives E W_r ≤ r+Σ E d_i²/(2r). A sharper version without the terminal r is useful here: for the central-plus-terminal payoff at wall r, bound the terminal phase by the maximum of the input's oscillation on the whole strip, at most twice its running absolute maximum. The L² martingale maximal inequality therefore gives E W_r ≤ Σ E d_i²/(2r)+4 sqrt(Σ E d_i²).

Split the base path into a bounded part (all connector and boundary signs plus impulses from m≤M) and the remaining impulses. The latter have total expected variance on the strip at most C N times the stationary size-biased mass of m>M. For wall r=ch, their E W_r/h tends uniformly to zero as M→∞, by the preceding sharper estimate. For the bounded part, conditional variances are bounded by a constant depending on M at each time, and increments are bounded by M+1; hence Σ d_i²/h² has a deterministic bound depending on M and T. In the square telescope the remaining sum 2Σ Y_i d_i/h² has bounded L² because |Y_i|≤r and the conditional variances are bounded. The terminal |Y|/h is also bounded. Thus the bounded-part W_r/h is uniformly integrable.

Finally W_(r1+r2)(f+g)≤W_r1(f)+W_r2(g), by evaluating the same sign schedule in both paths. Assign a fixed small fraction of the wall to the discarded large impulses, and charge the large-block residual by its variation. The uniform O(ηh) small residual is absorbed by another wall shift plus O(ηh), via the [prefix discrepancy inequality](https://github.com/eliottcassidy2000/math/blob/1242ba26b350bd560e473c8bad2e043f6ae3c7b1/research/gilbreath-overflow-prefix-transport-strictly-weaker-than-hamming.md). Choose η small relative to the original scaled wall and hold it fixed. These comparisons bound W_(ch)/h by a uniformly integrable family plus nonnegative errors of arbitrarily small limiting L¹ norm. Therefore W_(ch)/h is uniformly integrable. The lower bound from the [first-crossing lemma](https://github.com/eliottcassidy2000/abstract-structures/blob/ad9d2db9fa2bced918539c4086659160939f9522/abstract-concepts/gilbreath-excursion-count-tail-test.md), with c<u/2, transfers this to the desired crossing count.

This verifies the crossing-tail condition for the stationary process law, not a prime-gap estimate. It explains why large fourth moments alone do not disqualify a candidate crossing-tail argument: sufficiently rare coherent long blocks can blow up fourth moments while their first-order excursion contribution still vanishes.
