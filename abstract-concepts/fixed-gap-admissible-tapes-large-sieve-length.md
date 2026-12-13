# Fixed-gap admissibility has a single-exponential length ceiling

For n ordered labels missing a class at each prime, choose all missing
classes jointly by CRT at each squarefree denominator. A Ramanujan
character sum then forces n²/φ(q) Fourier energy at that denominator.
The [additive large sieve](https://doi.org/10.1112/S0025579300004708)
pays for all the denominators at once. Truncate at sqrt(n), not at the
square root of the span: when every gap is at most G this gives
log n <= 2G+O(1).

This strengthens the [fixed-gap switch gluing bound](erased-switch-prime-gluing-and-fixed-gap-tractability.md).
It bounds the length of a successful corner; it does not say that the
different corners have independent weights or that a cap-by-cap result
is uniform enough for Gilbreath. Actual blocks of primes obey the same
scale by applying the test only to their latter half.

[Proof](https://github.com/eliottcassidy2000/math/commit/6221c78b8b936a92e73f2a4dea2e91f8f49865db).
