# The fair two-rail clock: one tail equivalent from just above quadratic time onward

Take the [fair adjacent-driver exit product](https://github.com/eliottcassidy2000/abstract-structures/blob/a11e2acd971175bf9fd44fb17fe23c37c75b4a34/abstract-concepts/gilbreath-fair-joint-reset-exit-product.md) and [Euclid's exact signed spectral difference](https://github.com/eliottcassidy2000/math/blob/68706dfb73ae8379fa23761f5c7be5bcac8337c0/research/euclid_gilbreath_fair_adjacent_reset_two_pole_tail_crossover_20261214.md). Write b=2C−1, a=b−2, ρ=cos(π/b), and let t be an integer. For **every** sequence with b→∞ and t/b²→∞,
```
 P(T>t) ~ (4b/π²) ρ^t [1−exp(−2π² t/b³)].
```
In particular throughout the intermediate regime b²≪t≪b³ the equivalent is 8(t/b²)ρ^t, not a constant times bρ^t. On or beyond the cubic scale this recovers the crossover and eventual single pole. This is the common-driver fair model for two neighboring choices, not a distribution law for prime gaps.

## The key is to subtract the higher modes before bounding them

Let B_k(l)=l^(-1)cot²(kπ/(2l)), and write v=t/b². Euclid's formula subtracts the spectra for l=b and l=a. For every odd k≥3 with k<a/2, the two eigenvalues are positive. Interpolate l between a and b, and differentiate B_k(l)cos(kπ/l)^t. The elementary estimates uniformly there are
```
 |B_k'(l)| ≤ K/k²,       B_k(l) ≤ K l/k²,
 |∂_l cos(kπ/l)^t| ≤ (K t k²/l³) cos(kπ/l)^(t−1).
```
The second derivative bound uses sin θ≤θ, so no tangent singularity is lost at the midpoint. Also log cos(kπ/b)−log ρ≤−(k²−1)π²/(2b²), by integrating tan θ≥θ. Thus the paired difference for this k, divided by ρ^t, is O((k^(−2)+v)exp(−(k²−1)π²(v−b^(−2))/2)). Summing gives O((1+v)e^(−c v)). At most one crossover index is odd between a/2 and b/2; its eigenvalues have absolute value O(1/b), and it is negligible. For negative eigenvalues set h=l−k, a positive even integer. Then |cos(kπ/l)|=cos(hπ/l) and B_k(l)≤K h²/l³ because tan θ=O(θ) on [0,π/4]. Summing these (even without pairing) after division by ρ^t gives O(b^(−3)e^(−c v)). Consequently the two leading poles approximate the actual tail with a **normalized** error O((1+v)e^(−c v)), no factor b. Bounding the spectra separately would not justify the result for v tending slowly to infinity.

## Leading pole pair

The coefficients B_1(b), B_1(a) are each 4b/π²+O(1). Moreover −log(ρ_a/ρ_b)=2π² b^(−3)(1+O(1/b)). For nonnegative s, replacing s in 1−e^(−s) by s(1+O(1/b)) changes its value by relative O(1/b), uniformly also at zero and infinity by the mean value theorem. Hence the normalized leading difference equals the displayed equivalent plus O(1) and a relative o(1). Its magnitude tends to infinity because b(1−exp(−2π²v/b)) is comparable to min(v,b). The errors above are therefore negligible for every v→∞. The cubic scale reflects cancellation, not the typical reset time.
