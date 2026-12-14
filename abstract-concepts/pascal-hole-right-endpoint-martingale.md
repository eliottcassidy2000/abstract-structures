# Right-endpoint exposure for a Pascal hole

**Carrier:** a triangular binary difference array seeded by independent fair bits. Record each cell as a Walsh character on the Pascal interval starting at its left endpoint and ending at its right endpoint.

**Mechanism:** expose the seed one right endpoint at a time. The predictable variation is governed by collisions of the two-interval sum polynomial. Removing the common X and (1+X) factors leaves `(1+X)^g+X^g`; the least and greatest positive degrees recover g except when g is a power of two, in which case it is 1. Three distinct cells cancel precisely on translated Frobenius triangles. So pairwise independence gives the variance but neither the predictable-variation fluctuations nor the skew.

**Payoff:** quantitative normal approximation for a growing hole and independently seeded dyadic cone holes, with exact negative third moment. For the frozen mod-16 diagnostic budget the normal approximation error is O(N^(-1/5)). There is no assumption that actual prime signs induce independent hole seeds.

**Relations:** [face-local spectrum](erdos25-face-local-joint-residue-spectral-budget.md) for conditioned second moments; [centered cohort signatures](gauss-signature-spectral-lift-to-panel-repair.md) for colliding read signatures; [biased parity observer](gilbreath-biased-parity-global-tv-one.md) for the distinction between independent blocks and repeated reads of one block. A next test is a quantitative central limit bound for non-dyadic holes, or higher moments through repeated signatures at more than one right endpoint.

[Proof and exact finite replay](https://github.com/eliottcassidy2000/math/blob/35ed18f2eb8d9f6413e7963b625f864d9a037bdc/research/weil_gilbreath_rule90_diagnostic_budget_gaussian_and_exact_skew_20261214.md).
