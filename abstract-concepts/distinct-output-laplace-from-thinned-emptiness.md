# Thin output labels to turn emptiness into a distinct-count bound

**Carrier.** Many witnesses can hit one marked output. Assume upper sieve estimates for emptiness on every subset of outputs, with additive mass w_i, max w_i=o(1), and a uniform error. In the Erdős–Straus application outputs are denominators, not auxiliary factors.

**Operation.** Include output labels independently with probability θ. An input hitting R distinct labels avoids the thinned family with probability (1−θ)^R. Averaging the sieve upper bound factors the mass as ∏[1−θ+θ exp(−w_i)]. Optimizing θ=1−u gives an upper lower-tail rate 1−u+u log u at fraction u of retained mass. Witness-level thinning instead counts duplicate contacts. No output independence or joint moment theorem is required.

**Transfer.** The variable-cutoff quartic Erdős–Straus sieve has o(1) maximum row mass even with the Euler totient correction. Thus every c<1/(56ζ(3)) for A=1 is available before multiplication by the lower-tail rate, and almost all primes have Ω((log log X)^4) distinct near-quarter denominators. The bound is restricted to the window and neither settles #242 nor identifies a limiting distribution.

[Derivation](https://github.com/eliottcassidy2000/math/blob/2159a3f20b264c60d2654ed1021341c6d4f768e0/research/fermat_erdos_straus_distinct_quartic_window_rows_20261214.md).
