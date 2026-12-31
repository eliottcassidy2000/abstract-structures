# Prime-gap covers transfer to longer Euler holes at many rational centers

Let log_j denote the j-fold iterated natural logarithm. There are absolute constants c,c' > 0 and infinitely many actually representable N≡3 mod8 such that every solution N=a²+2p with p prime satisfies

    ||a| − (j/b)√N| > c log N · log_2 N · log_4 N / log_3 N
    for all 0≤j≤b≤c' log N.

This strengthens the width in the [rational-center obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/f9f24053e4784331b3a810b35055824bde9508c3/abstract-concepts/euler-prime-holes-at-rational-centers.md). In particular, the least possible |a| is at least this large along an infinite, genuinely represented family. The all-N prime assertion remains open.

## One prime-gap covering bank becomes two root classes per prime

Use Ford–Green–Konyagin–Maynard–Tao, [Long gaps between primes, Definition 1 and (1.2)](https://arxiv.org/pdf/1412.5029). For each sufficiently large x they give residue classes r_q mod q, one for each prime q≤x, covering the integers 1,…,Y with Y≫x log x log_3 x/log_2 x. Take Y of that order. Translate the entire cover by either 0 or 1 so that r_2 is even. Then every positive odd offset through Y is covered by an odd prime except possibly offset 1 when translated. Give that offset one new prime in (x,2x), using residue 1. Let Q be the product of the odd guard primes. Choose the integer u in [1,8Q] by CRT:

    u ≡ 3 (mod 8),      u ≡ r_q² (mod q) for every odd guard q.

The quadratic guard then covers **both** signs of each odd offset: for |d|≤Y with d odd, at least one named odd guard divides u−d². The product has log Q=Θ(x) by the prime number theorem. We used an actual congruence covering, not merely the existence of an interval without primes.

## Transport the bank to all centers and force one interior witness

Put M=4Q·lcm(1,…,floor x). Its log is Θ(x), and its odd prime divisors are already among the guards. Choose a positive odd d0 of size exp(O(x)), larger than 4Mu, such that gcd(d0,u)=1 and d0² ≠ u mod q for every odd guard q. For guards that divide u choose d0≡1; for other guards choose any nonroot. These choices are consistent with d0≡1 mod u. CRT including parity gives a representative above 4Mu within another period ≤2Qu. Put c0=(u−d0²)/2. It is coprime to d0M: modulo a prime of d0 this follows from gcd(d0,u)=1, modulo an odd prime of M from the nonroot choice, and c0≡1 mod4.

Choose an auxiliary prime l in (2d0²,4d0²). Apply [Linnik's theorem](https://arxiv.org/abs/0906.2749) to the reduced class p≡c0 mod d0M and p≡−1 mod l. The resulting prime p is ≥l−1 and of size exp(O(x)). Define

    A=(p−c0)/d0,      N=A²+u=(A−d0)²+2p.

Then A is a multiple of M, A>2d0, and A>u. In particular it is even, N≡3 mod8, log N=Θ(x), and 0<√N−A<1. The indicated root A−d0 is odd and gives a genuine prime. Every center jA/b with b≤floor x is an even multiple of Q. A positive odd a within Y−1 of (j/b)√N has odd integer d=a−jA/b with |d|≤Y. Its candidate (N−a²)/2 inherits a guard q from u−d². If a<√N then a≤A−1, so the candidate is at least (2A−1+u)/2>x and exceeds every guard (which is at most 2x). In fact A≫2x, so the divisor is proper. Thus none of these roots works. Convert x≈log N using the two-sided bounds and shrink the absolute constants. This proves the simultaneous exclusion at the larger scale, not just exclusion near a=1. It does not imply that the triangular-index condition N=A²+2 can be imposed; u is selected by the cover.

Archive parallels: [the exact Gilbreath guard cover](https://github.com/eliottcassidy2000/math/commit/d666d8b56e7a62b310c4cfa52b4e324e08439774) separates named coverage from prime realization; [the finite residue-kernel comparison](https://github.com/eliottcassidy2000/math/commit/da6f178b17b88f513757f144a42b35b4b4183d1f) distinguishes a common clock from independent phase tests; [the max-gap mean obstruction](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) separates upper and lower tails. Here the shared certificate really is copied to every named center, while the interior prime is paid for separately.
