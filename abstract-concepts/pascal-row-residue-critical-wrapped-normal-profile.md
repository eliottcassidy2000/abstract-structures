# The critical carry modulus has a wrapped-normal profile

Let S be the Pascal-row carry count, with exact mean μ and standard deviation σ→∞, under the hypotheses of the [deterministic-row local limit](https://github.com/eliottcassidy2000/math/blob/bd44e6fb3a368dfe154af8e58809a98e82a4630e/research/heraclitus-pascal-fixed-row-exact-covariance-digit-gaussian.md#local-limit-and-residue-mixing-on-deterministic-rows). If q/σ→c∈(0,∞), its total variation distance from uniform modulo q tends to
```
 (1/2) ∫_0^1 |g_c(x)−1| dx,    g_c(x)=c Σ_(j∈Z) φ(c(x+j)).
```
No convergence of the fractional mean μ/q is needed. The uniform local limit implies ℓ1 approximation by the lattice profile σ⁻¹φ((n−μ)/σ): use the local limit in |n−μ|≤Lσ and then the tail bound from the CLT outside. Residue reduction does not increase ℓ1 difference. Modulo q the folded Gaussian profile at residue r is q⁻¹g_(q/σ)((r−μ)/q). Uniform convergence of Gaussian periodization for q/σ→c and shifted Riemann sums then give the claim.

For small c the distance is asymptotic to (2/π)exp(−2π²/c²), since the Fourier coefficients of g_c are exp(−2π²h²/c²) and its first cosine dominates in L1. For finite c the distance is strictly between zero and one; for large c the wrapped measure concentrates near the origin and the distance tends to one. This concerns fixed-row carry counts, not prime gaps.
