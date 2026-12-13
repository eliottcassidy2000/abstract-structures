# Exact dyadic packing at the minimum possible surcharge

Input: [unequal-path greedy test](../../abstract-concepts/lucas-two-unequal-paths-one-mark-price-diagram.md) and [coherence versus cost](README.md). The model uses k independent paths of positive prices W_i, with N available pieces in total; additive path prices are not interchangeable. For a proposed adaptive surcharge D and one order from cheap pieces to costly pieces, the condition is x_j≤D+Σ_(i<j)x_i. It is safe to allow another order satisfying this same condition: sorting by adjacent inverted swaps preserves feasibility.

Let W=ΣW_i and H=2^N−1. Then D≥W/H. Equality holds **exactly when W_i/W=B_i/H for a partition of the N binary positions into k nonempty groups**, where B_i is the sum of the powers of two in group i. At equality every one of the N pieces must be used and their prices in the feasible order are D,2D,...,2^(N−1)D. So multiply each path share by H: all must be integers, the binary supports must be disjoint, and their OR must be H. This gives a direct bit test, bypassing label-word search at exact saturation.

## A computable separation from saturation

At any feasible D and with unused pieces set to zero at the end, set e_j=D+Σ_(i<j)x_i−x_j. All e_j≥0. The identity
```
x_j = 2^(j−1)D − e_j − Σ_(i<j) 2^(j−1−i)e_i
```
shows every piece is bounded above by the corresponding nominal dyadic piece. Thus for some disjoint partition of the N binary positions,
```
D ≥ max_i W_i/B_i.
```
The minimum of this expression over partitions is an unconditional lower bound, typically stronger than W/H. The kernel of this comparison is that losses propagate from an early slot to every later slot: the identity above can be used to test whether the lower bound is attainable in any fixed label order. Equivalently the path shortfalls D B_i−W_i must be sums of nonnegative slack columns; to keep all prices nonnegative impose the corresponding row inequalities. Those linear constraints plus a candidate assignment are exact, not just a relaxed terminal-price test.

For prices 8 and 3 and N=3, the possible weight splits are positive integers B_A+B_B=7, each automatically a disjoint three-bit split. At B_A=5, B_B=2 the maximum is 8/5; if B_A≤4 it is at least 2, and if B_A≥6 it is at least 3. Thus the projective bit bound improves 11/7 to 8/5 but does not yet reach 5/3. The gap is explained directly: price 8/5 in the first slot assigned to A, and 32/5 in A's last slot, must both saturate to supply A's total of 8. For B to cost 3, instead of the nominal 16/5, the middle slot needs positive slack. Its propagated loss hits the last slot of A, contradiction. This is the marked version of a large packet crossing a perpendicular seam: a terminal partition is necessary, but early payments must still carry forward.

For integer prices one further gets D≥ceil(min_partition max_i W_i/B_i). The discussion concerns independent parity primitives and arbitrary split locations; it does not decide a prime recurrence.

## The real-to-integer ceiling is universal for free integer splits

For integer total prices W_i, the optimized integer surcharge equals the ceiling of the optimized real surcharge for **any** number of paths and marks, not just the three-piece diagram. The minimizing real split exists by compactness if zero pieces are allowed and then dropped (the budget is at most N pieces). Fix its order and take D equal to the ceiling. The real split is feasible at this new D. The pathwise greedy fill in this same order dominates it on each path, and all the greedy pieces are integers because every update is a min of integers. Drop its zero pieces and sort. This proves the upper bound; the lower bound is just integrality of the surcharge plus the real optimum. No corresponding claim holds when the allowed marks are a restricted subset of integer prices.
