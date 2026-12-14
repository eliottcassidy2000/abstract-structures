# The calibrated report-rate ladder extends to every threshold

The [two-, three-, and four-payment report rates](https://github.com/eliottcassidy2000/math/blob/52526b5aa70cbde9587dcff55d16c188d569173c/research/gilbreath_pascal_report_two_paid_exact_three_paid_asymptotic_20261214.md) concern protecting already computed XOR reports. For an odd number n of initially odd buckets, there is a simple exact reduction for the optimal asymptotic rate at any threshold. The physical cost of computing the initial buckets is outside the result.

Let t be the largest allowed number of paid buckets in a bad competitor, so the aim is to certify t+1. Its difference from the true word has weight n−j for some 0≤j≤t. Symmetrizing the appended design by all label permutations costs nothing asymptotically. Let w_s be the fraction of checks of size s. The exact optimal rate is the following linear program:
`max_w min_(0≤j≤t) Σ_s w_s (1−K_s(n−j)/binom(n,s))/2`,
where
`K_s(h)=Σ_l (−1)^l binom(h,l) binom(n−h,s−l)`.
Indeed for a size-s uniform check the generating polynomial of its signed dot product is (1−X)^h(1+X)^(n−h), so the expression is its hit probability. Symmetrization is justified by averaging any candidate's hit probabilities over every bad j-layer, without changing the minimum lower bound. Conversely a rational LP optimum is attained by repeating a finite block, with each support of a size represented equally. Any initial finite bank changes the resulting distance by O(1), not the rate. This is a polynomial-size rational LP and covers the entire ladder, including cases where singleton or total checks are not optimal.

There is an exact closed form on the upper end. If t=n−1, all nonzero difference vectors are allowed, so a uniform nonzero check hits each with probability 2^(n−1)/(2^n−1); averaging over all nonzero bad differences proves sharpness.

In particular the rate can be computed without listing all 2^n candidate reports, using only the n+1 weight classes on each side. A finite-prefix optimum is a separate integer design problem. This is report redundancy, not prime-lane erasure insurance or Gilbreath cooling.
