# The sharp capped continuation envelope

The [line/cubic suffix bound](https://github.com/eliottcassidy2000/math/blob/a908978edce69ea34efd24d3e81dd1315131a6fa/research/fermat-gilbreath-crt-two-endpoint-branch-dominance.md) can retain the maximum allowable tail weight. For weights 0≤x≤a<1/4, set r_a=(1−2a)/(1−a), h_a=(1−4a)/(1−a). If the observed R=T₂/T₁ lies in [r_a^(k+1),r_a^k], the best lower bound for H=T₄/T₁ in the real-weight relaxation is
```
H ≥ h_a^k (3R/r_a^k − 2).
```
It is attained by k maximum weights and at most one smaller weight. The upper supremum R³ via splitting into arbitrarily many small factors is unchanged.

For a single weight, r=(1−2x)/(1−x), h=3r−2. Set s=−log r, so s is capped by −log r_a and has fixed sum −log R. The function f(s)=log(3exp(−s)−2) is strictly concave, since its second derivative is −6exp(−s)/(3exp(−s)−2)². Packing the s-mass into cap-sized entries and one remainder minimizes the sum of f; this follows by transferring mass from the smaller of any two interior entries to the larger until one hits an endpoint. For infinite summable tails apply the finite argument to truncations and pass to the limit, using continuity at the interval boundaries.

Each new lower piece is rational affine in R for a rational cap. If the coefficient of H in a branch comparison is positive, its minimum over a certified range of R occurs at an endpoint of that range or at one of the intervening r_a^k. This gives a finite rational pruning test once the range is bounded away from zero. Actual primes give a subset of the relaxed tails, and repetition at the cap need not be admissible; no tie decision follows.
