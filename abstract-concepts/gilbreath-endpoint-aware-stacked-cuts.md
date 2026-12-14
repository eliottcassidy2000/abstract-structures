# Endpoint-aware stacked cuts in a difference triangle

**Carrier:** the triangular dependency DAG on intervals. A marked seed at j is not an unnamed maximum. Backward larger-parent paths accumulate the heights of skipped siblings.

**Transfer:** a strictly nested family of windows around a possible seed provides additive lower tolls. On first entry past left boundary l of [l,r], a path going to j skips h(l,u) with j-1 <= u <= r-2. On entry past r it skips h(v,r) with l+2 <= v <= j+1. Charge the smaller of the two side minima. One step drops only one named coordinate, so no charge is duplicated. Two outermost rib tips are not in this sibling range; keeping the target j cuts out additional impossible reads. Compare [the independent matching generalization](gilbreath-prime-rib-stacking-bipartite-toll-matching.md) for nonnested modular windows with distinct left and right endpoints.

**Test:** 30 shallow rows with radius at most 16 certify the left-edge bound for each of the first 40,000 prime-gap prefixes, improving the bare maximum on 39,968 of them. Endpoint-aware terminal cap 46 rather than 56. [Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/a237768c965ba08f06ea42bbdb0635c8d6bb36f6/research/fermat_gilbreath_nested_rib_endpoint_budget_20261214.md).

**Failure mark:** near the right endpoint a fresh gap escapes any symmetric window; one-sided cuts supply a separate lower bound. Neither a count of hot ribs nor a finite reduction from 56 to 46 proves a binary left wall. The next question is whether the cheap candidate seed bounds, restricted to monotone intervals of influence, can pay each actual overflow.
