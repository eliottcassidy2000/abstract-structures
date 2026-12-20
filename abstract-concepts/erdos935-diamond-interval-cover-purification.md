# Ordered purification of near-optimal diamond labels, without snapping to the grid

The [high-resolution interval-rigidity theorem](https://github.com/eliottcassidy2000/math/blob/6a55efaaf47ffdf4dee46c5afedaee5d6db20a7f/research/erdos935-diamond-high-resolution-interval-rigidity.md) gives interval approximants to near-optimal randomized or disconnected banks, with aggregate metric L¹ error o(1). Their approximating intervals need not be disjoint or exhaustive. They can nevertheless be replaced by a **single consecutive partition with the same labels**, still at o(1) aggregate error. The purification step is exact for every finite family of interval approximants.

## Exact interval-cover repair

Let I₁,…,I_M be any intervals, clipped to the target [0,1], and put N(y)=Σ_i 1[I_i](y). Among partitions of [0,1] whose cells each carry one of the M names and may be empty,

    min Σ_i ||1[J_i]−1[I_i]||₁ = ∫₀¹ |N(y)−1|dy.

Moreover the minimum is attained by a consecutive interval partition in some ordering of the names. The lower bound is pointwise. To attain it, keep maximal intervals by inclusion, with just one representative of identical intervals. The remaining left and right endpoints are both strictly ordered. Scan from left to right, keeping the earliest interval that still covers the point. Between the right end of one maximal interval and the start of the next, when a gap exists, give all uncovered points to the previous label. Fill the two end gaps by their nearest maximal label. Explicitly, if consecutive maximal endpoints are (l_i,r_i) and (l_(i+1),r_(i+1)), set their cutting point at max(r_i,l_(i+1)). The cuts are ordered, and on every covered point the assigned name actually covers it. At covered points this charges exactly N−1, and at uncovered points it charges one. Contained or deleted names get empty cells.

For a bank g_i on the metric interval with Σg_i≤1, let ε=Σ_i||g_i−1[I_i]||₁ and let u=1−Σ_i∫g_i be its unassigned mass. Then ∫|N−1|≤ε+u, and hence the same construction gives Σ_i||g_i−1[J_i]||₁≤2ε+u. Both quantities tend to zero in the sharp many-label regime. This strengthens the stability theorem from a collection of intervals to a hard, ordered partition, without claiming equality of its finite-M information loss.

## A fixed uniform grid is too strong

Even the constant-metric packing model cannot force the partition to agree in aggregate L¹ with the exactly uniform grid, with or without permuting names. Use cuts at (i+1/2)/M for 1≤i<M, with endpoints 0 and 1. The lengths are 3/(2M), 1/M repeated M−2 times, and 1/(2M). The centered quadratic distortion is exactly (1+3/(2M))/(12M²), asymptotically sharp, and centers lie O(1/M) from the regular grid. Yet every interior shifted cell overlaps any uniform cell by at most 1/(2M). The first shifted cell overlaps at most 1/M; the last at most 1/(2M). Under any permutation the aggregate L¹ disagreement is therefore at least 1−1/M. The free location of the boundaries matters at the cell scale.

This is a purification of readouts in the limiting diamond model, following the [atlas distinction between local reads and jointly feasible transport](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md). It is not a discrete-block claim about Erdős #935.
