# Gumbel-window amplification of the named wheel inverse

The [sharp named inverse formula](https://github.com/eliottcassidy2000/math/blob/3d284ec7fa26259acce3b03319a7de5b7833d0bb/research/heraclitus-gilbreath-pooled-wheel-inverse-condition-number.md) is exact, but its finite alternating sum is difficult to interpret at growing board size. In the completion window it has a simple asymptotic, including a bounded correction from the *tilted* clock.

Use M named holes, b_p=1/(p−k), P_m=∏(1−m b_p), and let t=Σ b_p. Assume M b_p≤1−ε for fixed ε>0 (for example, begin the tail at denominators at least (1+δ)M). In the window t=log M+c with bounded c, put
```
Δ = Σ_p M b_p²/(1−M b_p).
```
Then the exact worst-case total-variation amplification A_M obeys
```
A_M = (2^(M−1)/P_M) [ exp(−exp(−c−Δ)/2) + O_ε,c(1/M) ].
```
Thus the observation map remains injective, but the inverse amplifies errors on the order of 2^M/P_M. In particular log A_M = M log M + O(M) in this window. This is worst-case over arbitrary probability mixtures of early CRT phases and says nothing about a finite sample from actual prime runs.

## Proof

Write T as a sum of independent exponentials of means b_p and L_m=E[(2 exp(T)−1)^m], so A_M=(L_M+L_(M−1))/2 by the exact inverse result. Tilt the law of T by exp(MT), with normalization 1/P_M. This leaves the summands independent exponential variables, now of means b_p/(1−M b_p). Their sum has mean t+Δ, variance O_ε(1/M), and Δ=O_ε(1); here Σ b_p²=O(1/M) by distinct integer denominators. Rewriting,
```
L_M = 2^M/P_M · E_tilt[(1−exp(−T)/2)^M].
```
The second derivative of f_M(u)=(1−exp(−u)/2)^M is bounded uniformly in M and u≥0: writing y=exp(−u)/2, all terms are bounded by a constant times (My+(My)²)exp(−My) for M≥2. Taylor about the tilted mean and use its variance; the expectation differs from f_M(t+Δ) by O_ε(1/M). At that mean exp(−u)/2=exp(−c−Δ)/(2M), which gives the displayed limiting factor and keeps it separated from zero for bounded c. Also L_(M−1)≤2^(M−1)/P_(M−1), and P_M/P_(M−1)≤exp(−t)=O(1/M), proving the formula.

For the logarithmic order, expand −log(1−M b_p)=M b_p+O_ε(M² b_p²). Its sum is M t+O_ε(M), as required. The correction above uses a tilted exponential sum, not independent physical deletions: the rate t+Δ enters only after conditioning the moment toward the rare inverse-amplifying directions.
