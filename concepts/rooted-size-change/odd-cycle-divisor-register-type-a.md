# Odd-cycle divisor register: Weyl signs, not just chambers

**Move:** append an odd cycle of length b to a permutation acting on tournaments. The state c_d counts old cycles of length divisible by d. Increment every c_d with d|b; the free-orientation exponent grows by (b−1)/2 + Σ_{d|b} φ(d)c_d. The full symmetric-group average reads A000568; a subgroup uses the very same local read but a different average.

**Geometry:** the underlying A_(n−1) root arrangement explains the ± slots and their Weyl relabeling. Its actual chambers give only the transitive sign patterns. All tournament types require the full sign cube.

**Failure check:** [1,5,21,21] and [3,3,7,35] at size 48 are the first collision for total size, cycle count and all prime-power divisibility marginals; their free-sign exponents are 48 and 36. Retain mixed divisors. The full gcd pairing factors through unimodular divisor incidence, so its linear read rank grows with the cutoff.

**Transfer:** the level-11 dessin's permutations on the twelve projective points give exactly 0, 2^22 and 64 orientation choices fixed by S, ST and T respectively. This uses the newform's geometric home, X₀(11); it does not equate its coefficients with the tournament counts.

[Proof, replay and historical bridge](https://github.com/eliottcassidy2000/math/blob/8ce6462d0f6fa5e2f93507208d10569116f7e699/research/fermat-a000568-type-a-divisor-register-and-level11.md).
