# Phase fields from arithmetic heat overlaps

**Input:** the first square-port heat shell of a sparse regular-block substitution model, with phases understood up to sign.

**Growing filter construction:** represent each signed element t of any subgroup H by its odd representative and take G=lcm(t), coprime to D. The fixed size DG/t, repeated t times, reduces to conductor D and gives the same weight DG to that signed phase. The multiplicative inverse identifies the stabilizer exactly and realizes Q(zeta_D)^H for arbitrary odd D. The conductor-13 cubic requires exactly 130 visible sites, with a sharp physical lower bound.

**Fixed-only cost:** prime support components couple signs. Higher prime exponents are cheapest in separate singleton blocks. Squarefree hyperedges split into cheaper stars, and the cost pq on a prime-pair edge makes the least-prime star a minimum spanning tree. This gives the exact fixed-only mass for each prescribed partition, and the primitive field ignores only an isolated exponent-one 3.

**Finite inverse optimization:** with a visible mass bound C, all visible original sizes are at most C. The effect of a growing filter on their reduced sizes and phases is determined by G modulo lcm of the odd integers up to C. Indeed gcd(d,G) is unchanged under that congruence, and division by the common gcd preserves the needed residue modulo d/gcd(d,G). The phase multiplier is a unit modulo the used reduced lcm and only acts by a common conjugacy; it can be set to 1 along a dyadic subsequence. Thus feasibility below C can be decided by finite enumeration, including the initially unbounded filter. This is not a numerical inverse for noisy heat data.

[General realization and sharp cubic example](https://github.com/eliottcassidy2000/math/commit/6dc1f7fc26a1008fce0da55ce063b34a2ab74f1d) · [Fixed-only minimum mass](https://github.com/eliottcassidy2000/math/commit/c3bc51da92a149607265c676cc9245451ec6955c).
