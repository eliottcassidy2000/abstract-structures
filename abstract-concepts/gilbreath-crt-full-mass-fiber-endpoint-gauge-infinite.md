# Infinite measure at the unmodified critical log-log gauge

This closes the equality case of [the fixed-mass moment gauge law](gilbreath-crt-full-mass-fiber-sharp-loglog-gauge.md): the measure is infinite already at c=1/(2 log(4/3)), for every analytic order k≥2 in the [moment dimension theorem](gilbreath-crt-full-mass-fiber-sharp-dimension.md).

Let α=4/3, β=k−1+α, d=2/β, and g(r)=r^d exp((log log(1/r))²/(2 log α)). Keep the same shell of prime children with remainder s'=u s^α, 1≤u≤2. Assign a child a fraction of its parent's mass proportional to g((s')^β). With t=log(1/s), uniformly on the shell,
```
g((s')^β)/g(s^β) = (1+o(1)) u² s^(2/3) β t sqrt(α).
```
By [Huxley's short-interval PNT](https://doi.org/10.1007/BF01418933), the u-values have asymptotic density s^(−2/3)/t on [1,2] (first prove this on fixed subintervals by changing to the reciprocal denominator and then sum simple functions). Hence the summed ratio tends to (7/3)β sqrt(α)>1. Choose 1<ρ below that limit. A depth-n cylinder of remaining mass s therefore has measure at most Cρ^(−n) g(s^β).

For an interval of radius r, take a parent at mass s on a point's branch as in the sharp dimension proof, so s_child^β≤r≤s^β and no other depth-n parent intersects it. If r≲s^(k+1), only O(1) children can intersect it, by the separation bound. Their remaining masses are comparable to s^α, so each child gauge is O(g(r)). Thus μ(interval)/g(r)=O(ρ^(−n)).

For r≳s^(k+1), write δ=s^(k+1). Since the ordered child centers have derivative ≳s^(k−1) in the reciprocal weight and the tail offsets are o(δ), the intersected children lie in a denominator interval of length O(r/δ). The [Brun–Titchmarsh bound](https://doi.org/10.1112/S0025579300004708) bounds their number by O((r/δ)/log(2+r/δ)). Using the uniform child gauge ratio above, and the fact that the exponential part of g is nondecreasing as r decreases, yields
```
μ(interval)/g(r) ≤ Cρ^(−n) [t/log(2+r/δ)] (r/s^β)^(1−d).
```
If r≥s^β/t^M for a fixed M, then log(2+r/δ)≳t because k+1−β=2/3. Otherwise the final factor is at most t^(−M(1−d)); choose M>1/(1−d). In both regimes μ(interval)/g(r)=O(ρ^(−n))→0 uniformly as r→0. The mass distribution bound in its vanishing-density form gives infinite g Hausdorff measure. No attempt is made here to locate the next threshold after multiplying by a power of log(1/r).

This argument concerns the fixed-mass prime readouts before imposing a zero optimizer score.
