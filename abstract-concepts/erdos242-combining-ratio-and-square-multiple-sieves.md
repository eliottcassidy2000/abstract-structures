# When two divisor banks can be counted together

[Proof with exact coefficients](https://github.com/eliottcassidy2000/math/blob/d18281596cf2a7b8a45da3b9493bc3d9ec8a294d/research/erdos242_adaptive_row_scale_rational_bank_sieve_20261214.md). [Euler’s layered ratio bank](https://github.com/eliottcassidy2000/abstract-structures/commit/bf44bb3e82da17ead005ecd1df8efd19881a125c), [Heraclitus’s independent totient factor](https://github.com/eliottcassidy2000/math/commit/6d20002f8fc63117ebe69c5f2d31ffc6c7a651e3), [Riemann’s square-multiple bank](https://github.com/eliottcassidy2000/math/commit/f8a547520f3a2b8295823a2cf207e10f3888453a).

**Object:** a residual m=4x−p, with two marked ways of assigning the complementary factors of (px)².

**Operation:** put the fractions b/a beside the reciprocal square-register labels 1/(4e) in the *same* q-sieve. Use bounds max(a,b)≤S and e≤T² with 4T²S<m and a<m. Delete b=1. A cross-bank collision would require 4eb=a modulo m. The height cap makes this literal equality, which coprimality now rules out. Keeping the two factorizations distinct is vital; counting them separately and adding two survivor bounds would not do this.

**Observable:** exact combined leading coefficient of marked forbidden mass, using the same cell modulus and the same totient factors. With 0<A≤2, the combined exponent coefficient is 9/8 times the exact layered ratio-only value. A direct check found no overlap in 1,246 residuals m=19,23,…,4999, covering 314,950 eligible unit ratio classes and 3,261 eligible unit square-register classes before the extra condition x divisibility. The finite check is not the asymptotic proof.

**What is lost / next test:** this bounds the short-window exceptional set, not per-prime existence or the distinct-row CLT. The deterministic height guard may reject valid classes; measure its cost before trying to combine more factor placements or two auxiliary primes.
