# A single full-octave read on balanced Möbius roots

Combine the fixed complement rectangle and quotient-Möbius weight from [balanced primitive root mean square](https://github.com/eliottcassidy2000/abstract-structures/blob/000965ad29fd5ad7b8b91c630ce57072d916c7f2/concepts/exact-vs-noisy-traces/twin-deficit-balanced-primitive-mobius-root-mean-square.md) with [Erdős's complementary-divisor smoothing](https://github.com/eliottcassidy2000/math/blob/0ed88a4a1c6eb259a8298b856bc1dd7082f15d74/research/hardy-littlewood-pooled-octave-chowla-with-single-log-saving.md).

**Sufficient input:** Dirichlet GRH and, for fixed 37/38<θ<1 and fixed κ>0, the bound

    Σ_(q≤X^θ, q odd) |F_q(2X)| = o(X/log² X),

where F_q is exactly the signed sum of μ(n/u)μ((n+2)/v) over the whole octave X<n≤2X, n odd, u|n, v|n+2, uv=q, u,v≤U=X^(1/2+κ). The sum pools all eligible roots **before** taking absolute value. This proves the full twin asymptotic if the bound is established. It is an alternative to the time mean square, not asserted to follow from it.

Choose 2−θ<r<39/38 and L=X^(2−r), with fixed power slack. Let χ be smooth, equal to one on [0,1] and zero on [2,∞). Split the exact selector sum using χ(P/(dL)), P=n(n+2), d=ab. The complementary short part is supported on d≤5X^r and equals the original weight at d≤X^r/3. Use the signed inverse bound and two-variable partial summation exactly as in Erdős's smoothing note. This supplies the full main term independent of the long part.

In the long part remove u>U or v>U by the uniform GRH thin-shore estimate, as in the companion note. For example u>U implies a≤2X/U, and the extra lower n cutoff aU is fixed for each small a, so the thin-shore bound is uniform after that restriction. Product and endpoint partial summation accommodate χ(P/(dL)) with the same O(log³ X) variation cost. The two omitted sets are disjoint for sufficiently large X since q≤2L<U².

What remains is exactly

    Σ_(q≤2L, q odd) log²(q) χ(q/L) F_q(2X).

It is o(X) by the hypothesis. There is no square-divisor lift count, because the observation is Möbius on the quotients, not Liouville on the original starts. The fixed rectangular eligibility is what allows *both* the short-root restriction and the common full-octave weight. The missing statement is a moving-coefficient Möbius correlation, not ordinary GRH or fixed-coefficient logarithmic Chowla.
