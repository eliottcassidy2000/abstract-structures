# Both companion divisor lists jointly give almost twice as many rows

For primes p≡1 mod 840 put N=(p+1)/2, and let A(N) count its divisors ≡3 mod 4. The [prime-port pair](https://github.com/eliottcassidy2000/math/commit/9f4db27475fe9ca68619d37bd6981de325281d19) and [composite companion identity](https://github.com/eliottcassidy2000/math/commit/41420dddbd49be3e805914fbed171dd1daf2f1c2) give **two full divisor lists** of successful residuals:
```
L = {r | N : r≡3 mod 4},
R = {2d+1 : d | N, d≡3 mod 4}.
```
Each has size A(N). For a uniformly sampled hard-class prime p≤X, their overlap J is bounded in expectation and converges in distribution to a finite random variable J∞. In particular the union has size 2A(N)−O_P(1) and asymptotic ratio one to τ(N). This counts distinct first denominators and thus distinct rows, not every unordered representation.

**Identities.** At residual r in L take x=(p+r)/4 and y=x(p+1)/r, z=py, so the latter two sum reciprocally to r/(px), and x is strictly smallest. For d≡3 mod 4 dividing N, its complementary divisor N/d is also 3 mod 4 because N≡1 mod 4. It gives the companion with residual 2d+1 by the second cited identity, again as smallest denominator. The two lists collide exactly at d such that both d and 2d+1 divide N. Since gcd(d,2d+1)=1, this is d(2d+1)|N.

**Bound the overlap, including big divisors.** Write m_d=d(2d+1). If gcd(m_d,840)>1 the event is impossible because N is coprime to 840. Otherwise count p≡−1 mod m_d and 1 mod 840. For d≤X^(1/8), Brun–Titchmarsh bounds the probability by O(1/φ(m_d)) uniformly. The sum converges, since φ(m_d)≫m_d/log log(3m_d), and its tail tends to zero. For d>X^(1/8), count integer inputs using at most X/m_d+1 per d, and d=O(√X). The total is O(X^(7/8)), negligible relative to the hard-class prime count. This proves a uniform summable tail for collisions. For fixed d≤D the indicator vector has an exact CRT limit; as D→∞ the limits stabilize in distribution. More explicitly, one may sample the independent local valuations of N as in the [multiplicity correction](https://github.com/eliottcassidy2000/abstract-structures/commit/926e142beb366eb757354c3c7ede65713d6d0ec4) and count those d≡3 mod 4 whose m_d divides the resulting pro-integer. The expected count is Σ 1/φ(m_d) over d≡3 mod 4 and gcd(m_d,840)=1. Independence between different d-events is **not** assumed.

Finally A(N)=τ(N)/2 with probability tending to one by the signed-divisor argument, and A(N)→∞ in probability from the fixed-prime bank. So |L∪R|/τ(N)→1 in probability. The proof prices the intersection of the two first-denominator families rather than treating the two reads of each divisor as independent constructions.
