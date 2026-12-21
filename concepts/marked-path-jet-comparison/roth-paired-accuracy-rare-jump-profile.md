# Paired Roth cutoff: the rare jump has a uniform height law

Use the same-degree sampling and notation D, H, γ of the [paired-floor calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7befc9fa88bb186a4649a966dadd8bb7503ef412/research/heraclitus-project11-roth-paired-accuracy-rare-floor-jumps.md), with fixed accuracies. Write J for the event that the square-root clock crosses a square. The chart is an audit of the explicit numerical upper bound, not a result on the minimal Diophantine threshold or an independent verification of the underlying proof.

## Joint rare-event measure

For integer j, the crossing set at j² has logarithmic length γ, apart from O(1) initial or boundary truncations and negligible source-rung rounding. On it D=2j+O(1). Its position, measured backward from the crossing in the logarithmic coordinate, is uniform on [0,γ]. In the uniform-depth sampling, every complete crossing has weight γ/H. Consequently P(J)=γ/√H+O(1/H), and **conditional on a crossing**, D/√H converges to Uniform[0,2]. The backward position and the rescaled height are asymptotically independent: this is just the Riemann sum over j/√H and the equal intervals of length γ. Rescaled depth U/H on this event has CDF √u for u in [0,1]. Size-biasing the crossing events by the jump height instead makes the depth uniform on [0,1], because the Riemann-sum weight becomes proportional to j.

For every fixed x>0 this sharpens the ordinary weak limit to
     
    √H · P(D > x√H) → γ max(1−x/2,0).

Non-crossings have D=O(1) except boundary errors of exponentially small phase, whose contributions to any fixed power are negligible. For p>1 the bounded bulk disappears in the normalization. Riemann sums give
     
    E[(D_+)^p] / H^((p−1)/2) → γ 2^p/(p+1).
     
In particular Var(D)/√H → 4γ/3 since its mean tends to zero and negative values have bounded second moment. For t₁=0,t₂=1 this constant is 8/3. The same formula at p=1 applies to the rare term alone, not to the positive part of an arbitrary re-centered bulk observable.

If a report clips D above at b√H for fixed b≥0, the limiting mean becomes −γ(1−b/2)^2 for 0<b≤2 and zero for b≥2. Indeed clipping on a crossing replaces the unit-height integral by γ∫_0^1 min(2u,b)du, while the bounded bulk is unchanged for fixed b>0. The bulk can change at b=0 because −2γ+floor(φ+γ) can be positive when 0<γ<1/2. Thus at b=0 the left limit as b decreases to zero gives −γ, but the exact zero clipping adds a separate bulk correction: E[min(D,0)]→E[min(−2γ+floor(φ+γ),0)]. At integer γ this distinction disappears.

Archive transfers: [rare square layers](https://github.com/eliottcassidy2000/math/blob/ade61507f05ac29bee0e0ef7330884bc49c3a3f8/research/weil-erdos935-maximal-square-higher-rare-event-layers.md) separate event frequency from the mark size; [square-root overlap hubs](https://github.com/eliottcassidy2000/math/blob/ade61507f05ac29bee0e0ef7330884bc49c3a3f8/research/gilbreath-overlap-star-profile-compound-poisson.md) index rare contributions at the same scale without relying on weak convergence for expectations; the [chorded Gauss staircase](https://github.com/eliottcassidy2000/math/blob/ade61507f05ac29bee0e0ef7330884bc49c3a3f8/research/fermat-chorded-young-staircase-gauss-hamilton-decoder-and-circular-collatz-wedge.md) motivates retaining the exact crossing interval and its boundary truncation rather than smoothing the floor first. None of those archive results is an assumption of the proof.
