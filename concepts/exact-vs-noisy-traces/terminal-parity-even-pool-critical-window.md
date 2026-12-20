# Critical window for the endpoint-conditioned even pool bank

Continue the [even conditional chi-square law](https://github.com/eliottcassidy2000/abstract-structures/blob/f5093182bf4860579eab2b208f5a9e225c63f40f/concepts/exact-vs-noisy-traces/endpoint-conditioned-terminal-parity-even-pool-law.md). For the full B-read dyadic bank with both endpoint signs fixed, the output after dropping the known apex is equivalent to the vector of B independent interior pool signs modulo simultaneous sign flip. Let their biases be b_i, put s_B=Σ b_i², and suppose max |b_i|→0.

- If s_B→0, total variation from fair tends to zero.
- If s_B→c∈(0,∞), the limiting total variation is
`(1/2) E |exp(−c/2) cosh(sqrt(c) Z) − 1|`, where Z is standard normal.
- If s_B→∞, the distance tends to one.

Proof: lift the quotient law back to the full sign cube by a fair common sign. Relative to fair bits X_i its density is
`D=(∏(1+b_i X_i)+∏(1−b_i X_i))/2`.
This symmetrized density has exactly the same TV as the quotient. In the critical window both log products are ±Σ b_i X_i−s_B/2+o(1), since the cubic error is bounded by max|b_i| s_B. The triangular-array CLT gives the reported distributional limit. The exact chi-square formula yields uniformly bounded second moments when s_B stays bounded, so the density is uniformly integrable and TV really converges. For s_B→0 that formula also gives the first conclusion. For s_B→∞, the test |Σ b_i X_i|>s_B/2 is invariant under the common sign. Its probability tends to zero under fair bits by Chebyshev, while under the biased product the signed sum has mean s_B and variance at most s_B, so the test passes with probability tending to one.

This makes the true transition scale Σ b_i²≈1. The small-c limiting formula has leading term φ(1)c with φ the standard normal density, agreeing with the [small-bias even-pool result](https://github.com/eliottcassidy2000/math/blob/cf1f4a1752950a658d344969dcf7a1393f25e90f/research/cauchy-gilbreath-prime-residue-terminal-even-parity-mixing.md). A single marked pool with a different size changes the transition only through its contribution to s_B (and is covered by the maximum-bias hypothesis). This is a model law, not a bound for prime residues.
