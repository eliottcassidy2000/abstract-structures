# Near-range Gilbreath apices require two clustered prime-gap sizes

Let D be adjacent absolute difference and let A=D^{t−1}(x) be the apex of a real word of length t. If m=min x, M=max x and R=M−m, then
```
max_i dist(x_i,{m,M}) ≤ t! (R−A).
```
This is a coarse stability bound for the [full-range two-gap sieve](https://github.com/eliottcassidy2000/abstract-structures/blob/c5a93b6d7c4df32a1f9184390bad76e6c48e69db/abstract-concepts/gilbreath-range-saturation-two-gap-alphabet-sieve.md), whose exact rigidity only handles A=R.

**Backward propagation.** Translate the starting word to [0,R], which does not change any positive-depth difference. Suppose a row of length s consists of values within δ of 0 or R, with at least one ≥R−δ. If δ≥R/2, the desired original bound already holds with that tolerance. Otherwise label its outputs low or high. A high edge has both parents within δ of opposite extrema, and supplies a high parent to start the next reverse step. From a high edge move along the parent row: crossing another high edge resets both errors to δ, while crossing a low edge changes the parent value by at most δ, increasing its distance to the nearer extremum by at most δ. So the entire parent row is within (s+1)δ of the extrema, with a high parent at that new tolerance. Iterate from the apex with δ=R−A, or stop once the tolerance covers the whole interval. The product of these factors is t!. The constant is not claimed sharp; tolerance one is already contradicted by (3,4,5,0), whose apex is 4 and range is 5.

**Sieve transfer with a growing margin.** Fix t≥3 and take an integer 0≤J≤log X. Among windows of t consecutive prime gaps, all t+1 primes ≤X, the fraction whose apex misses its local range by at most J is
```
O_t( ((J+1)/log X)^((t−2)/3) ).
```
In particular this fraction tends to zero for any J=o(log X), on actual prime ranks. The argument is an upper bound and does not use a conjectural prime-tuple asymptotic.

Proof. Split off windows with a gap > B; telescoping counts at most tX/B of them. In each remaining window mark distinct indices for one minimum and one maximum (arbitrary distinct indices for a constant word). These two gaps are free variables m,M in [1,B]. Each of the other t−2 gaps is one of m+e, M+e with a named integer error |e|≤t!J. This needs O_t((J+1)^(t−2)) recipes, counting repeated representations harmlessly. For a fixed recipe, allow only pairs giving all gaps in [1,B]. The t+1 shift partial sums are strictly increasing, and each difference of shifts is a nonempty consecutive gap sum, hence is a nonconstant affine form in m,M with nonnegative linear coefficients and at least one coefficient ≥1. On the feasible pairs, any such form takes a positive value ≤tB with at most B preimages per value. Consequently the average singular-series bound in the exact-range sieve still holds uniformly in every error vector: write the bad factors as a product over shift differences, use Hölder and the bounded fixed moments of ∏_(p|m)(1+C_t/p), and get O_t(B²) for the sum over a recipe. The uniform upper sieve is from [Green–Tao, Thm. 1.1](https://www.numdam.org/item/JTNB_2006__18_1_147_0/), with inadmissible patterns contributing only O_t(1) starts each as in the full-range note. Thus the absolute count is
```
O_t(X/B + (J+1)^(t−2) B² X/(log X)^(t+1)).
```
Balance with B of order (log X)^((t+1)/3)/(J+1)^((t−2)/3), which is at least a constant times log X in the stated range. Divide by the number of eligible prime windows, asymptotic to X/log X. No assumptions about signs of the error offsets are needed, only positivity of actual gaps and uniformity over the affine recipes.

**Scope.** This proves quantitative scarcity near each local window's own upper envelope for fixed t and sublogarithmic slack. It neither excludes individual exceptional windows nor controls the growing-depth digit at the left edge of the prime triangle. A later proof must still link large wall height to a local near-range witness, or analyze the rest of the amplitude distribution directly.
