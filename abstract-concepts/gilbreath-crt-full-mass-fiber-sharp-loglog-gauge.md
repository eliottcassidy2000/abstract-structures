# Sharp log-log threshold for Hausdorff gauges of prime moment fibers

The [sharp dimension proof](gilbreath-crt-full-mass-fiber-sharp-dimension.md) and [Euler's critical-gauge cover](https://github.com/eliottcassidy2000/math/blob/28980607fe60c769f6b2d2329deb7d76a6ae44be/research/euler-gilbreath-crt-critical-hausdorff-gauge.md) together give an exact leading gauge transition. For every additive order-k read considered there, set d=6/(3k+1), α=4/3, and
```
g_c(r)=r^d exp(c (log log(1/r))²).
```
The full fixed-mass cube-spaced prime readout has zero g_c Hausdorff measure if c<1/(2 log α), and infinite g_c measure if c>1/(2 log α). The equality case is not settled.

Upper bound: in the full tree, let s be a remaining mass, t=log(1/s), β=k−1+α and η=2−α. Brun–Titchmarsh bounds the child count by O(exp(ηt)/t), and the child scale is at most O(s^(αβ)). At critical d=η/((α−1)β), the powers of s cancel in the relative cover cost. The gauge increment between parent and maximal child is exp(2c log α log t+O(1)), leaving a factor O(t^(2c log α−1)). For a positive c below threshold that factor goes to zero uniformly; the zero result for smaller c follows by monotonicity. For sufficiently small scales g_c increases with r, so using the maximal permitted child scale is valid.

Lower bound: use every prime child in the fixed annulus as in the matching-dimension proof. Uniform child weights give cylinder measure
```
μ(cylinder at s) ≤ s^γ exp((log t)²/(2 log α)+O(log t)),
γ=η/(α−1).
```
Indeed t_(i+1)=αt_i+O(1), so Σ_(i<n)t_i=t_n/(α−1)+O(n+1) and Σ_(i<n)log t_i=(log t_n)²/(2 log α)+O(log t_n). The latter identity follows from log t_i=log t_n−(n−i)log α+O(1), and n=log t_n/log α+O(1), uniformly along branches starting at the fixed mass.

For an interval of radius r choose the same node with s_child^β≤r≤s^β. The interval meets no other node at that depth and hits O(1+r/s^(k+1)) children there. The child probability estimate yields
```
μ(interval) ≤ s^(αγ) (1+r/s^(k+1))
              exp((log log(1/r))²/(2 log α)+O(log log(1/r))).
```
Here log log(1/r)=log t+O(1); the gauge error is uniform. The prefactor is O(r^d), by r≳s^(αβ), r≤s^β, and αγ−(k+1)=γ−β. Thus μ(interval)/g_c(r) tends to zero uniformly for c above threshold. Summing over any small cover of this probability measure proves infinite g_c measure. This is a fixed-mass readout statement, with no zero-score condition.
