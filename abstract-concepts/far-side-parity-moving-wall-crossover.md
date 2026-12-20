# A moving wall weight changes the far-side parity scale

Use [Hardy's exact product for the symmetric weight |t|^α](https://github.com/eliottcassidy2000/math/blob/883889d6bf2a90eb17d6e1040db9248e074d8ce4/research/hardy-staircase-far-probe-parity-quarter-power.md). For 2m probes, positive-side count X, and β=(α+2)/2, the centered parity moment is
```
D(m,β)=E[(-1)^(X−m)]=∏_(i,j=0..m−1) (1−1/[4(i+j+β)^2]).
```
For β→∞, uniformly over integer m≥1,
```
D(m,β) = [ β(β+2m)/(β+m)^2 ]^(1/4) exp(O(1/β)).
```
Thus 1≪β≪m gives D∼(2β/m)^(1/4), while β/m→c>0 gives the nonzero limit [c(c+2)/(c+1)^2]^(1/4). If β≫m the preference tends to one: the side count need not have asymptotically fair parity under a growing weight. For the sharper statement log D∼−m²/(4β²) in this last regime, use the original product and note that every denominator is then uniformly β(1+o(1)).

**Proof.** For β≥1, expand the logarithm to first order with a remainder bounded uniformly by a constant times Σ_(i,j≥0)(β+i+j)^(-4)=O(β^(-2)), grouping by i+j. Replace the reciprocal-square sum by its integral over [0,m]^2. Monotonicity bounds the error by the difference between the unshifted and the both-indices-shifted sums, itself at most two copies of Σ_(j≥0)(β+j)^(-2)=O(1/β). The integral is log[(β+m)^2/(β(β+2m))]. This proof supplies one approximation across all relative scales rather than keeping α fixed. For comparison, the [original fixed weight α=2](https://github.com/eliottcassidy2000/math/blob/aeabc636cd9af73d87d264987a916a1ace4477ec/research/weil-staircase-far-side-parity-wallis-product.md#first-finite-size-correction) has centered parity moment A m^(-1/4)(1−3/(8m)+O(m^(-2))). All claims are within the location ensemble, not about prime gaps, and do not interchange its initial radius limit with the order limit.
