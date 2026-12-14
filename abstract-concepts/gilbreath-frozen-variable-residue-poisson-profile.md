# Only the last few residue requests carry a macroscopic share of the reserve

Use the [variable residue-price theorem](https://github.com/eliottcassidy2000/math/commit/80c84c76408a449da72e86c42695fbab34e5ab17). At the apex of horizon t, the normalized reserve share from position i is binom(t,i)F_i/(U_t−1), where F_i is the ordered Bell number. Count backward from the final request with j=t−i. Then the distribution of j converges in total variation to **Poisson(log 2)**, with exponentially small error. In particular the final request alone accounts asymptotically for exactly half the reserve; the penultimate accounts for (log 2)/2.

Put a=log 2. From the [pole estimate](https://github.com/eliottcassidy2000/abstract-structures/commit/980be711fe93592bf38432176bf2e128792ba007), for i≥1,
```
F_i = i!/(2 a^(i+1)) · (1+O(θ^i))
```
for a fixed θ∈(0,1), taking a circle of radius R>a smaller than the next pole modulus. Divide each weight binom(t,t−j)F_(t−j) by t!/(2a^(t+1)); it becomes (a^j/j!)·(1+O(θ^(t−j))) for 0≤j<t. The sum of the absolute errors is at most O(θ^t exp(a/θ)). The missing tail j≥t in the exponential series is superexponentially small. Normalizing therefore gives e^(−a)a^j/j! to exponential total variation precision. The miracle that the last step has half the weight is the simple identity e^(−a)=1/2.

There is a corresponding robust rule for bounded schedules: if all requested moduli are at most M and at least one, then the charged apex offset divided by U_t−1 differs from the Poisson-weighted average of the moduli read backward by O(M θ^t), counting nonexistent early positions as zero. This describes fixed known schedules or schedules subsequently permuted; it is not an online sorting rule for unknown requests and not a prime model.

[Uniform-depth Poisson reserve and adaptive budgets](https://github.com/eliottcassidy2000/math/commit/56980d643b1999cba950c505da596fe399e24dc9): Poisson(log 2) is uniform over every boundary depth, even when depth grows faster than horizon. For either a sum budget or a product (bit-precision) budget, the adversary’s exact worst strategy delays all excess to the final step.
