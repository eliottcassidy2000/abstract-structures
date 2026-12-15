# A single macroscopic bridge changes the many-read endpoint

Start with the [paired waiting-window atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/fbbdfbc1beaf4ad625e128f04b675e0190702925/abstract-concepts/berggren-rank-one-parity-wait-overlap.md), the [equally spaced support test](https://github.com/eliottcassidy2000/math/blob/c1f17ca809220c7779dd0dc39063f0c9d614e48f/research/ramanujan_berggren_parity_delay_many_time_support.md), and the [irrational switch correction](https://github.com/eliottcassidy2000/math/blob/9e60f8df3d76607857e35abc69e842433dfb58aa/research/berggren-many-read-endpoint-irrational-switch-correction.md).

Use N=M+2 ordered cutoff reads. One designated gap has fixed log length G, 0<G<log(3/2); the other M gaps have a common adjustable length h. The designated gap can be placed freely. The observable is the same normalized height-cutoff average as in the input, and “supported” means positive average; use the supremum to allow facing endpoints. Put y=exp G and

    B=log(7/(5−y)),   C=log((10y−1)/(7y)),   L_G=B+C.

For all sufficiently large N depending on G, the exact endpoint in total log span is
```
S_N(G) = G + M max_{0≤m≤M} min(B/m, C/(M−m)),
```
where a denominator zero imposes no constraint. The limit is
```
S∞(G) = log((10 exp G−1)/(5−exp G)).
```
It increases from log(9/4) toward log 4 as G approaches log(3/2). The finite-bank correction is a **deficit**, not the equal-spacing excess. Let ρ_G=B/L_G and θ={Mρ_G}. Then
```
M(S∞(G)−S_N(G))/L_G
 = min(θ/(1−ρ_G), (1−θ)/ρ_G) + O_G(1/M).
```
If ρ_G is irrational the normalized deficits tend in empirical distribution to Uniform[0,1]; if rational they have a finite periodic set of limiting values. This concerns supported banks, not individual height cutoffs of a fixed twist.

## Proof

In a separated two-window chamber any mixed support uses a unique switch of window. If the exceptional gap is inside the first window, move it to the switch: the first-window points after the old exceptional gap move earlier but not before their own initial point; the second-window points stay put. If it is inside the second window, the affected second-window points move later but not beyond their own last point. This rearrangement preserves admissibility provided G≥h, which holds for large N because total spans are bounded by log4. Thus the bridge can have length G.

In the left chamber 1<t<4/3 the physical windows are [t,t+1) and [5−2t,7−3t). A G bridge requires t>t_G=(5−y)/(y+2). Both individual window lengths decrease as t increases. At the limiting contact t_G the capacities are exactly B,C; one capacity must hold m gaps and the other M−m. Conversely if both inequalities are strict, place the two points facing the bridge at the contact boundaries, then perturb t and the first point inward to get strict positive overlap. This proves the finite maximum there. Overlapping windows give ratio ≤9/4 and a single window gives ratio ≤2. The separated right chamber with G bridge gives total ratio ≤(10y+1)/(5+y), strictly less than (10y−1)/(5−y) for y>1 (cross-multiplication reduces to 20y²−10>0). So the left chamber eventually controls the global endpoint. The continuous optimum m=Mρ_G gives h=L_G/M; monotonicity on either side leaves only floor and ceiling to check. Their first-order losses are the two displayed tent branches. Equidistribution and the elementary tent sublevel lengths give the claimed distribution.

The jump is genuinely macroscopic: holding G fixed differs from making one grid gap larger by a fixed multiple of h. The two models should not be substituted for each other.
For example, a single bridge of log(5/4) raises the limiting span to log(46/15), not all the way to log 4. Its switch ratio is log(28/15)/log(184/75), which is irrational by comparing the prime 7 in the two rational arguments; hence the uniform deficit law applies to this concrete bank.
