# Signed divisor threshold-wall register

[Proof and replay](https://github.com/eliottcassidy2000/each-problem/commit/dc03b3165f21284886a6144135cd8c8bf0dbbd6f) after S519b metadata (original diff unavailable; adjacent pinned two-gap audit read).

A reduced threshold time has denominator nd. Bucket speeds v=d b, gcd(b,n)=1 by b mod n, with counts c[d,u]. At time a/(nd), entry multiplicity c[d,a^-1] and exit multiplicity c[d,-a^-1]. Each unit class recurs φ(nd)/φ(n) times. This gives the exact bivariate histogram of distinct wall times, not pair-counted collisions; its total multiplicity is 2Σv.

A wall-only safe point requires both entry and exit, hence nd≤sum of the two largest distinct speeds. In the initial row the mixed term is exactly φ(n) z w, and all its times are safe. For other rows nonactive runners remain a separate geometric test. This is a named CRT/divisor register and not a global LRC proof.
