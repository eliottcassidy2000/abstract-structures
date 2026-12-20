# Where unconditioned adjacency guard density peaks

[Gauss's density peak](https://github.com/eliottcassidy2000/math/blob/0f8c3a0022a57387be586151835f0117068c08c1/research/gauss-gilbreath-cap-seven-guard-density-peak.md) prices both keeping the marks and covering the holes. For a fixed initial safe phase at or past the span, let there be j holes and k protected marked sites. Here is a general asymptotic location for the maximum at large j, in the same CRT-phase model. Only the after-span part is considered.

At a prime p, set d=p−k. Conditional on surviving the marks, the missing-count pgf obeys the [Bernoulli factorization](https://github.com/eliottcassidy2000/math/blob/43db7316d7d202833763c30b38952567c2b43100/research/euler-gilbreath-wheel-real-rooted-bernoulli.md). Write P_i for its coefficients and λ for its mean at the current cutoff. The **unconditional** complete-guard density is the product of marked-safe factors times P_0. A new prime changes its numerator relative to that old product from P_0 to (d P_0+P_1)/p. Thus it helps exactly when R=P_1/P_0>k.

Once P_0>0 the ratio decreases strictly while R>0. Write P_0'=P_0+P_1/d and P_1'=(1−1/d)P_1+2P_2/d. The Bernoulli factorization gives 2P_2P_0≤P_1² (P_1/P_0 sums the odds and P_2/P_0 sums their pair products). Substitution yields R'<R. At equality R=k there are two neighboring maximizing cutoffs; otherwise the highest density is uniquely at the first cutoff with R≤k. Before the first nonzero P_0 the density is zero.

**Peak near λ=k, not λ=1.** Suppose k=o(sqrt(j)), k≥1 and j→∞. At the peak put

    H = 1/j + Σ_{B<p≤Y_peak} 1/(p−k)^2.
     
Then
     
    λ_peak = k − k² H + O(k/j + k³/j^(3/2)).
     
In particular λ_peak=k+O(k²/j+k/j); if k→∞, the negative quadratic displacement is asymptotically resolved by this formula.

For the proof let θ_i be the Bernoulli parameters of the conditional count law. With q one named hole's survival probability and λ=jq, its exact second factorial moment gives
     
    Σ θ_i² = λ² [1 − (1−1/j)∏(1−1/(d−1)²)]
            = λ²[H + O(j^(-2))].
     
All after-span denominators are ≥j, so H=O(1/j) by the integer-square tail bound. Thus max θ_i=O(λ/sqrt(j)). Uniformly for λ=O(k),
     
    R = Σ θ_i/(1−θ_i) = λ + Hλ² + O(λ²/j²+λ³/j^(3/2)).
     
The first positive P_0 appears after exactly j available draws; then λ≥j(1−1/j)^j≫k. Eventually R→0 (one-hole survival tends to zero as the prime reciprocal sum diverges). At the crossing, R≥λ gives λ_peak≤k, and the preceding λ is at most k/(1−1/j). The two mean values differ by O(k/j), and their H values by at most 1/j². Apply the expansion on both sides of the threshold and solve for λ_peak. This argument conditions on the initial phase. Arbitrary mixtures may not have the Bernoulli factorization and are not assigned this peak formula.

Conditional completion has its order-one Gumbel window; the unconditioned density peaks earlier for many protected marks because every added prime also shrinks the marked-safe set. No prime-hit estimate follows.
