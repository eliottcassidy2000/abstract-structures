# The critical residue-mixing profile for a fixed Pascal row

Use the [fixed-row uniform local limit](https://github.com/eliottcassidy2000/math/blob/bd44e6fb3a368dfe154af8e58809a98e82a4630e/research/heraclitus-pascal-fixed-row-exact-covariance-digit-gaussian.md#local-limit-and-residue-mixing-on-deterministic-rows) on any sequence with diverging number of active digit events. Let σ denote the actual carry standard deviation and let the residue modulus b satisfy b/σ→t in (0,∞). Then total variation from uniform mod b converges to
```
F(t) = 1/2 ∫_0^1 | t Σ_(j∈Z) φ(t(x+j)) − 1 | dx,
```
where φ is the standard normal density. The profile is universal in the exact standard-deviation scale, even for deterministic rows. The mean only translates the periodic profile and drops out of total variation. As t↓0,
```
F(t) ~ (2/π) exp(−2π²/t²).
```
As t↑∞ it tends to 1.

Proof. The uniform local limit plus a compact window and variance tail bound implies that the carry law differs by o(1) in ℓ¹ from the gridded Gaussian weights σ⁻¹φ((j−μ)/σ). On a fixed window |j−μ|≤Mσ sum the uniform local error; outside the window first let the row size grow then let M grow. Reducing mod b cannot enlarge that ℓ¹ error. The Gaussian weight of residue r is b⁻¹ times the continuous 1-periodic density h_(b/σ)((r−μ)/b) in the display. Its Riemann sums converge uniformly over translations of the mesh because b/σ stays in a compact subset of (0,∞), so the series and its first derivative converge uniformly. This proves F(t). Integrating the Gaussian shows its Fourier coefficients are exp(−2π²ℓ²/t²); the first harmonic gives the small-t equivalent in the successive profile limit. For t→∞ the periodized Gaussian concentrates on a set of vanishing circle length. The formula fills in the intermediate scale left by the small- and large-modulus dichotomy. It concerns the Pascal carry clock, not prime gaps.
