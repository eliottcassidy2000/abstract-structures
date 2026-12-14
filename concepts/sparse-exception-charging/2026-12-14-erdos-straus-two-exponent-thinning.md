# Sparse thinning separates the number of rows from the exceptional exponent

In the [row-thinning theorem](https://github.com/eliottcassidy2000/math/commit/3cc9d8793d2bac879d0396cf3942efaf59a07377) the distinct-row threshold and the exceptional exponent use the same power of log X. They need not. In the same single-target prime-pool method one obtains at least (log X)^rho distinct rows outside O(X exp(−(log X)^eta)) exceptions on primes p≡1 mod 4, under
```
0<a≤A,  0<eta<rho,
c log(1+w)<a,   cw<1−max(a,eta),   rho<c log w,  w>1.
```
The first-denominator window still has width (log X)^A. This does not enlarge the pair of attainable exponents: the stated constraints already imply rho<a, so the half-thinning theorem at exponent rho gives a stronger exceptional estimate for the same row threshold. The independent value of the proof below is the sparse-thinning transform itself: it bounds the average of (1−W/V)^R directly using CRT truncation of order O(W), not O(V).

Let W=(log X)^eta and V=(log X)^rho. In the [single-target model](https://github.com/eliottcassidy2000/abstract-structures/commit/62ce929919778c83aeb3fa121dc02775852cf81a) the mass μ is much larger than V, and each row contributes o(1). Retain each row with probability θ=W/V. The retained expected mass has mean θμ≫W and, by the same exponential-moment bound for weights at most one, is at least θμ/2 except with probability exp(−Ω(θμ)). There is one additional overlap check not needed at retention 1/2: the intersection bound o(μ) does not by itself imply o(θμ). But the source proves that **the conditional overlap per individual event is uniformly o(1)** on the full bank. This continues to hold on every retained bank, so its actual intersection sum is o(μ_ret) with the same rate. The unconditional maximum neighbor sum also decreases. The independent model therefore misses the retained bank with probability exp(−Ω(θμ)) on every good thinning.

Choose first-pool endpoint β with cw<β<1−max(a,eta) and overflow power τ between max(a,eta) and 1−β. Choose last-pool endpoint γ between β and 1−eta leaving positive width. These inequalities pay the identical two CRT rounding budgets as the source's transfer: overflow and first-stage truncation are negligible against exp(−W), and last-stage trimming at 4W gives an integer exceptional bound O(X exp(−4W))+X^o(1) uniformly over good thinnings. Average this bound without enumerating the thinnings inside the sieve.

A prime with R<V certified rows misses the thinned bank with probability (1−θ)^R≥exp(−2W) for large X. The same averaging as in the half-thinning theorem gives O(X exp(−W)) such primes. The independent coins are attached to physical rows, not to product witnesses.
