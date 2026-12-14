# Companion residuals from all eligible divisors of p+1

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/80f3fe121ded6d657ea54a2a5c1814109f87e936/research/erdos242_pplus1_composite_companion_counts_and_collisions_20261214.md). Each divisor d≡3 mod 4 of (p+1)/2 yields two successful residuals, d and 2d+1, without requiring d to be prime. Both maps are injective; their sole intersection requires the coprime product d(2d+1) to divide (p+1)/2. This makes the expected overlap bounded and computable on p≡1 mod 840, rather than comparable to the number of rows.

Restrict to a small squarefree factor block to keep every residual below p^ε for any fixed ε>0. On a relative density-one set this already supplies (log p)^(log 2+o(1)) distinct successful rows. This gives actual decompositions but not a fixed universal residual cap or a witness for every input prime.
