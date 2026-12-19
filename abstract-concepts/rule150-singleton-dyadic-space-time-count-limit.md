# A dyadic continuum limit for the Rule 150 singleton inventory

Let C(k,T) count distinct spatial words of width k seen through row T, including the exterior zero word. Use C(0,T)=1. There is a locally uniform, continuous scaling limit

    F(x,y) = lim_(P=2^n→∞) C(floor(Px),floor(Py))/P²,   x,y≥0.

It is locally Lipschitz, monotone in both arguments, and F(2x,2y)=4F(x,y). In particular the observed quadratic scale dependence survives as a well-defined function of the two normalized arguments, rather than requiring a separate limiting calculation for each rational cut.

## Uniform convergence

Use the [four-chart count recurrence](https://github.com/eliottcassidy2000/abstract-structures/blob/1eec23faabe499c8e48f8fb27c986ea1241348d7/abstract-concepts/rule150-singleton-cumulative-word-birth-counts.md), with its correction 5+R(k,O) and 0≤R≤3.

1. A new row T+1 has occupied span 2T+3. A nonzero width-k window must touch that span, so a time increment can add at most k+2T+2 distinct words. The exterior zero is already counted.
2. Width increments are nonnegative, because taking the prefix maps the width-(k+1) inventory onto the width-k inventory. Write Δ(k,T)=C(k+1,T)−C(k,T). For both k=2m and k=2m+1 with k≥6 and T≥1, subtraction in the count recurrence yields
   
       Δ(k,T) = Δ(m,E) + Δ(m+1,O) + ε,  |ε|≤3,
   
   where E=floor(T/2) and O=floor((T−1)/2). Thus Δ(k,T)=O(k) uniformly in T. For example, for k≥4 take the bound A(k−2)−3 with a sufficiently large constant A. At m,m+1≥3, summing the two inductive bounds and adding 3 gives A(2m−3)−3, at most the target; include k≤5 as finite bases and T=0 directly.
3. At k≥3,T≥1 the even-width recurrence gives
   
       C(2k,2T)=2 C(k,T)+2 C(k+1,T−1)−5−R.
   
   The two increment bounds show C(2k,2T)=4 C(k,T)+O(k+T+1). The same estimate for the few small k and for T=0 follows from their direct bounds. Floors can shift either coarse coordinate by one under doubling, costing at most another O(k+T+1).

On each bounded rectangle in (x,y), the difference between successive normalized dyadic functions is therefore O(1/P), uniformly. The geometric series converges, proving existence and uniform convergence. Summing the increment bounds over an interval in width or time gives a Lipschitz bound after normalization (with an error O(1/P) from floors), which passes to the limit. Dyadic homogeneity is a shift of the index.

## Explicit pieces

For 1≤y<2 and x≥3, the sharp affine-width formula gives

    F(x,y) = xy + 1/3 + (y−1)².

At y=1 the same formula extends to **every x≥2**, since the explicit deficits throughout 2P≤k≤3P are only O(P), not O(P²). By continuity the edge y=2 belongs to the corresponding formula where applicable.

In the saturated region, F is independent of y. For example the published [sharp first-split upper bound at odd width](https://github.com/eliottcassidy2000/math/blob/99c14b33379c6342c0f2dfd5415157099d3d5ef2/research/hadamard-rule150-sharp-all-width-horizontal-word-cutoff.md), and projecting a word from the next larger odd width, guarantee saturation if y>3x. For 6≤x≤12, set z=x/2; the [explicit all-time inventory profile](https://github.com/eliottcassidy2000/abstract-structures/blob/26f8658d55c29ddde9455ffa32b5f59a892f3f5a/abstract-concepts/rule150-singleton-all-width-spatial-word-inventory.md#closed-form-and-exact-quadratic-oscillation) gives the saturated values

    5z²+4z−20/3  for 3≤z≤4,
    6z²−4z+28/3  for 4≤z≤6.

Dyadic homogeneity propagates these pieces. This limit counts distinct words, not their pooled multiplicities or the time density of their occurrence. It concerns the additive Rule 150 reference.
