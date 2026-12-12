# Prime-coordinate marginals and parity trades

**Reusable operation:** a power read on a torsion packet acts coordinatewise on primary parts. Even if it only partially collapses some coordinates, it preserves an invertible view of every prime-to-exponent coordinate. A family of such observations determines every low-order marginal up to the minimum prime-hitting size.

**Sharp certificate:** if the minimum set of primes meeting every observed exponent has size t, two distinct multiset states agreeing on all observations require at least 2^(t−1) entries per side. Slice the signed difference on a coordinate where it varies and induct on the surviving marginal order. A parity cube over one primitive root per selected prime attains the bound. It preserves the determinant for t≥2.

**Application:** [full singular Frobenius recovery after companion descent](https://github.com/eliottcassidy2000/math/commit/8dcf2f9591f1387976f1d76ebe90ce920918661e). This is a local algebraic theorem. Realizing ambiguous spectra as global compatible sheaves is a different problem. The finest genuinely needed mark is prime support of each extension degree, not just the gcd of all degrees.
