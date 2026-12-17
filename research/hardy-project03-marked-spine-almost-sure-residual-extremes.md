# Almost-sure extremes of the marked Poisson–Dirichlet residual mass

In the [marked PD(0,θ) spine and its Poisson log clock](https://github.com/eliottcassidy2000/abstract-structures/blob/baa63557054f124b19a30b817120a9f0b4f97622/research/project03-marked-spine-log-poisson-clock-and-late-mass.md), let M(t) be the proportion of mass beyond physical limiting depth t, and let c be the position-rate constant. At each sufficiently late deterministic depth, c t M(t) has a gamma limit in distribution. Along a single sample it has sharp almost-sure extremes:
```
limsup_(t→∞) [c t M(t)]/log log t = 1,
liminf_(t→∞) log[c t M(t)]/log log t = −1/θ.
```
For the spine θ=2 and c=2π². These are pathwise extremes after taking the marked-spine limit, not simultaneous statements about increasing load thresholds in the original process.

## Poisson clock proof

In the source notation take the rate-θ Poisson times u_i, with independent unit exponential marks W_i. At log depth u the scaled residual is
```
B(u)=Σ_(u_i>u) W_i exp(−(u_i−u)).
```
For each deterministic u it is exactly Gamma(θ,1) by the Poisson formula. For a grid of fixed spacing δ>0, between grid points u_0 and u_0+δ one has
```
exp(−δ) B(u_0+δ) ≤ B(u) ≤ exp(δ) B(u_0).
```
These inequalities compare the positive residuals before and after removing all jumps in the interval. The gamma upper tail at y is O(y^(θ−1)e^(−y)) as y→∞, so Borel–Cantelli at grid thresholds (1+ε)log u, then δ,ε↓0, gives limsup B(u)/log u≤1. Just before u_i, B(u_i−)≥W_i, and W_i>(1−ε)log i infinitely often by independence. Poisson arrival times obey u_i/i→1/θ almost surely. Since the supremum just before an arrival is approximated by ordinary times, limsup B(u)/log u=1.

For the lower envelope, the gamma small-ball probability at y≤1 is O(y^θ). The same grid inequalities and Borel–Cantelli at u^(−1/θ−ε) give liminf log B(u)/log u≥−1/θ. Conversely the independent spacings g_i=u_(i+1)−u_i exceed (1/θ−ε)log i infinitely often. Immediately after u_i,
```
B(u_i) = exp(−g_i) B(u_(i+1)−).
```
The already-proved upper envelope bounds the last factor by O(log i) almost surely. This gives the reverse liminf without assuming future residuals are independent of successive large-gap events.

Finally the exact clock relation is u=log(1+ct/G), where the common gamma mass G is finite and positive almost surely. On each sample this is a continuous increasing bijection of depths, and c t M(t)=(1−exp(−u))B(u). Thus log u∼log log t and the same pathwise limits hold without treating G as independent of the residual.
