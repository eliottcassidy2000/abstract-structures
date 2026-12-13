# Any finite number of crossings of actual two-error reliability curves

Extend the [prescribed Rényi zeros and single reliability crossing](https://github.com/eliottcassidy2000/abstract-structures/blob/84403a2468714cb582cf9d8d94a26fe75f654508/matrix-tournament/masked-products-prescribed-renyi-crossings.md) to the *optimized* curves. In the unit equilateral marked block model there are equal-cut integer mask pairs whose actual two-error reliability curves cross **exactly k times**, for every k≥1. The crossings can be forced arbitrarily near the dual-to-primal images of any chosen k distinct rational orders in (2/3,1). The construction does not add distinct width values to the minimum-support Rényi construction.

The scope is the [scoped marked-block reliability formula](https://github.com/eliottcassidy2000/math/blob/4ca652baf331578b8feb9e7a3e6621c4c1bafaa2/research/marked_block_matrix_two_error_reliability_curve_20261213.md), which uses the arithmetic-tensor-geometry preprint. This is not a wire upper bound or a theorem about unmarked tournament tensors.

## An upper bound: an actual crossing uses up a dual crossing

With half-perimeter Δ=3/2 and common norm scale, write R_i(η)=min_(λ≥0) [F_i(λ)+2λη], ignoring the common additive scale. Each F_i comes from a nonuniform positive block law, so for η>0 the minimizer λ_i is unique, is nonincreasing in η, and the optimized curve has derivative 2λ_i, also at saturation where λ_i=0. Put D=F_A−F_B. Assume its zeros on λ≥0 are simple and strictly inside (0,∞), and that the two η=0 values differ. Then the number of actual crossings is at most the number of zeros of D.

In fact at any equality of rates, evaluating the opposite mask at the two optimizers gives
```
D(λ_A) ≤ 0 ≤ D(λ_B).
```
If λ_A=λ_B>0, both stationarity equations force D′=0 at a zero, a contradiction. If both are zero, D(0)=0, also excluded. Thus the optimizers differ. Uniqueness makes both inequalities strict (otherwise the other mask would have two minimizing multipliers). The interval between them contains a zero strictly in its interior.

Every equality is a transverse crossing, with slope difference 2(λ_A−λ_B)≠0. Consecutive crossings have opposite directions, so the intervals are ordered disjointly in decreasing λ: if the first has λ_A>λ_B and the next has λ_A<λ_B, the upper endpoint of the next interval is λ_B at that later time, at most the lower endpoint λ_B of the earlier one. The other case uses λ_A. Thus the intervals consume distinct dual zeros. The argument also excludes an infinite sequence of equalities, because η=0 and the common eventual saturation region have nonzero differences, and the derivatives at equalities are nonzero. For shared count, sum and square sum, a nonzero moment difference on J widths has at most J−1 zeros of its exponential sum, and 0,1,2 are forced; the number in (4/3,2) is therefore at most J−4.

## A lower construction: common blocks stabilize the multiplier

Choose k distinct rational dual Rényi orders q_i in (2/3,1). Use the cited geometric-width construction with zero set {0,1,2,2q_i}, each simple, to make equal-cut blocks A and B on exactly k+4 distinct widths. Write W for any common auxiliary multiset of at least two different widths taken from this very support (e.g. one copy of each extreme). For a positive integer N add N copies of W to both A and B. The equal-cut conditions are unchanged as equalities. The dual difference has exactly the same sign at each λ, since its sign is the original power-sum difference: the added terms cancel before the log, and the two norm scales agree.

After subtracting a shared additive constant from the two duals, both converge locally in C¹ in λ to the dual for W. Explicitly, write P_i(s)=Σ_(x∈i)x^s, s=2(1+λ)/(Δ+λ), and S_N=P_A(2)+N P_W(2)=P_B(2)+N P_W(2). The new dual after removing its common log-norm term is
```
(Δ+λ)log₂ [(N P_W(s)+P_i(s))/S_N^(s/2)].
```
Subtract (Δ−1)log₂ N to see convergence and convergence of the derivative on compact λ intervals. Because W is nonuniform, its minimizing multiplier at any interior η is unique and strictly moves through all positive λ. Given a chosen finite λ>0, set η=−F_W′(λ)/2. Pick a small interval around λ. The limiting derivative of F_W+2λη has opposite strict signs at the endpoints, so for all sufficiently large N both new minimizers lie in that interval. If it lies between dual zeros, D has constant nonzero sign there. Evaluating the two duals at the two minimizers bounds the primal difference between their two D-values. Hence the primal sign is that of this dual interval.

Select one such λ in each of the k+1 intervals separated by the k dual zeros, reversing their order for η. The signs alternate, so the two reliability curves have at least k crossings. The upper bound gives exactly k. The simple square-moment zero ensures nonzero Shannon difference at η=0 (the derivative of the moment difference there is unchanged by adding the common blocks). The dual value at λ=0 also differs, since no zero was placed at q=2/3. Tightening the intervals near each dual zero proves convergence of its actual crossing to the baseline η-value for that dual zero. No new width sites were used.

For example q_1=3/4 and q_2=7/8 give two actual crossings for all sufficiently large N, around the baseline η-values at λ=1/2 and λ=5/2. One can take the width base 16 and the polynomial with roots 1,16,64,128,256, and add the shared extreme widths 1 and 16^5 to both masks. This uses only six distinct widths, optimal for two crossings by the upper bound. The absolute width is not asserted minimal.
