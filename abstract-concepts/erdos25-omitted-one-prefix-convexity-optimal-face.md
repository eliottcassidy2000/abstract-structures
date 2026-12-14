# The omitted-one guard bill has a convex prefix search and at most two optimal banks

[Shannon](https://github.com/eliottcassidy2000/math/blob/8dfd5cc501676673ebb738d1adeee9cdf85e8ee6/05-knowledge/results/shannon_erdos25_omitted_one_exact_all_weights_pruned_matching_20261214.md) and [Nemenyi](https://github.com/eliottcassidy2000/math/commit/b46116b77ae196a92afcc94e59a23b3529e7f1f3) independently proved that the arbitrary-weight pair-guard price on all (n−1)-subsets is min over k≥3 of 2M_k/(k−2), where M_k is the fractional perfect-matching cost on the k lightest weights. The results below give a faster search and describe the *entire* optimal pair-purchase face when the weights are strictly ordered, as they are for distinct primes.

## Strict discrete convexity before normalization

[Euclid independently obtained this prefix convexity](https://github.com/eliottcassidy2000/abstract-structures/commit/e5300eac3f6a275d4ed87b6e305e3e3a94f9842a). The optimal-face statement below additionally uses matching uniqueness.

Put S_k=2M_k and let R_k=Σ_(i=1)^k w_i w_(k+1−i) be the unrestricted reverse assignment cost. With d_j=w_(j+1)−w_j, the [middle-triangle formula and uniqueness proof](https://github.com/eliottcassidy2000/abstract-structures/blob/db5ae6f3fe68ee5beb15a4c556cf080a5608cb5d/abstract-concepts/erdos25-odd-omission-matching-stability.md) give S_k=R_k+E_k with E_(2m)=0 and E_(2m+1)=d_m d_(m+1). Expanding the first difference of R_k by increment, then differencing again gives
```
R_(k+1)−2R_k+R_(k−1) = 2 w_1 d_k + Σ_(j=1)^(k−1) d_j d_(k−j).
```
For even k the correction E adds two nonnegative terms. For odd k=2m+1 the correction subtracts 2d_m d_(m+1), exactly canceling the two central summands of the displayed convolution. Thus S_k is convex for sorted positive weights, strictly convex for strictly sorted weights.

Now set V_k=S_k/(k−2). The sign of V_(k+1)−V_k is the sign of
```
F_k = (k−2)(S_(k+1)−S_k)−S_k.
```
Its successive difference is (k−1)(S_(k+2)−2S_(k+1)+S_k), nonnegative, strictly positive in the strict case. The first nonnegative sign therefore finds the minimum, and equality gives precisely two adjacent minima in the strict case. If there is no nonnegative sign, use k=n. Evaluating a prefix costs O(n) arithmetic; binary search after sorting costs O(n log n), without a quadratic scan. These are arithmetic operation counts, not bit-complexity claims.

## Uniqueness or a single segment

Write z=x/(T−1) for Shannon's fractional submatching normalization of a guard bank, t=Σz_e, so x=z/(t−1). If v is the optimum cost, its normalized optima are exactly the exposed face c·z−v(t−1)=0. Extreme points consist of unit edges and half-weight odd cycles on their active vertices. A strict weight order forces the active set of each optimum extreme point to be a lightest prefix: reassigning a selected heavier vertex to a cheaper unused one would strictly lower the objective. On this prefix the optimal fractional matching is unique: even case by strict reverse rearrangement, odd by the central-prefix defect formula linked above. Thus the optima in submatching coordinates either form a single point or the segment of two adjacent-prefix vertices.

The inverse projective map sends a convex combination of these vertices to the combination of their guard banks with barycentric weights reweighted by t_i−1>0. Conversely the original guard feasible set and objective are convex. Thus **every** optimal pair purchase is the canonical single prefix bank, or is on the ordinary segment between the two adjacent canonical banks. For example weights (1,2,3,5,6) tie exactly at prefixes 3 and 4, whereas the five-slot price is strictly larger. This is a finite certificate statement, not a density claim for #25.

**Transfer to actual reciprocal-prime packets.** [For almost all x](https://github.com/eliottcassidy2000/math/commit/7dcbd3249b65fcd50b98227c35339398686db86d), the omitted-one optimum on all primes in (x/2,x] keeps sqrt(2x/log x)(1+o(1)) weights and has bill x^(−2)(1+2 sqrt(2 log x/x)+o(sqrt(log x/x))). Zaccagnini supplies cumulative prime spacing at the endpoint scale. The first-order matching cost depends only on the degree-one marginals, so the same expansion controls even and odd prefixes. This does not assume each gap is regular and does not give a pointwise density theorem.
