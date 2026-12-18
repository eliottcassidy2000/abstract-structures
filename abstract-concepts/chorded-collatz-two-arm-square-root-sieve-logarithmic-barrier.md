# A stronger logarithmic barrier for square-sum Collatz joins

The [chorded cap and one-apex Hamilton-path comparison](https://github.com/eliottcassidy2000/math/blob/main/research/chorded-gauss-cap-one-apex-hamilton-and-long-collatz-joins.md) counted at most one square-sum edge per square root and named pair of Collatz words. The [single-arm square-sum compiler](https://github.com/eliottcassidy2000/math/blob/main/research/ramanujan-first-42-collatz-square-sum-word-compiler.md) has a stronger read: it keeps the modulus of the square root. This extends that compiler to two arms, including independent signs, and improves the logarithmic obstruction without assuming conjectural cancellation.

## Exact two-arm square compiler

Use shortcut steps T_s(n)=n/2 for even n and (3n+s)/2 for odd n. Give the two arms lengths a,b, signs s,t independently from {−1,+1}, and fixed parity words with i,j odd steps. A parity word picks exactly one entry class r modulo 2^a, because lifting a prefix entry by 2^a changes its current value by the odd integer 3^i. Thus for fixed words, write the two starts and landings as

    x = r + 2^a u,  landing = A + 3^i u,
    y = v + 2^b w,  landing = B + 3^j w.

The equation A+3^i u=B+3^j w has integer solutions iff 3^min(i,j) divides B−A. If compatible, choose one solution and vary an integer h: u=u₀+3^max(j−i,0)h and w=w₀+3^max(i−j,0)h. In particular,

    x+y = K+Qh,
    Q = 2^a·3^max(j−i,0) + 2^b·3^max(i−j,0).

The square root k must solve k²≡K mod Q, and each such k produces at most one pair. Bounds on starts or intermediate positivity only remove candidates. The zero-length word fits this argument; opposite rails are not identified. Q satisfies 2^max(a,b) ≤ Q ≤ 2·3^(a+b).

## Uniform square-root sieve, including nonunit roots

For any modulus Q, the roots of k²≡K mod Q are covered by at most 4·2^ω(Q) classes of a common period M≥√Q. For p^e exactly dividing Q:
- If K is zero mod p^e, k must be a multiple of p^ceil(e/2).
- Otherwise an odd p-adic valuation of K gives no roots. For v_p(K)=2j<e, cancel p^(2j). There are at most two unit roots mod p^(e−2j) for odd p, and at most four for p=2. Before cancellation this gives classes modulo p^(e−j), again at least p^(e/2).

The local classes glue by CRT. Unit root counts follow from Hensel lifting for odd p; for p=2 compare to one unit root and use (u−1)(u+1), whose two valuations have minimum one when the exponent is at least three. Thus the count of k≤√(2R) has upper bound O_δ(Q^δ(√R/√Q+1)) for each fixed δ>0, using 2^ω(Q)≪_δQ^δ. The +1 is retained; no equidistribution in short intervals is asserted.

## Improved thresholds

For t=a+b and fixed a,b there are at most four sign pairs and 2^t pairs of words. Summing over t≤L and both arms gives at most

    O_δ((L+1)·3^(δL)·(√R·2^(3L/4)+2^L))

distinct square-sum edges in [R] with such a join of combined shortcut length at most L. For a single moving arm, replace the term √R·2^(3L/4) by √R·2^(L/2), since the entire length is on one arm.

Consequently, for every fixed ε>0:
- In a spanning square-sum path, if it exists, all but o(R) edges require combined two-arm length greater than (2/3−ε)log₂R (improved from 1/2). For one moving arm they require more than (1−ε)log₂R.
- In the octant chord cap the available square-sum edges number Θ(R^(3/2)), by the [signed Collatz and chord count](https://github.com/eliottcassidy2000/math/blob/127db08eebb8f35ea43b02ed39850b813028b037/research/first-25-chord-cap-square-sum-signed-collatz-density.md). A vanishing fraction admit two-arm length at most (4/3−ε)log₂R (improved from 1). For a single moving arm, the analogous bound is (3/2−ε)log₂R; here the per-class +1 term is the limiter.

These bounds cover any subset of the octant with Θ(R^(3/2)) square-sum edges, including the outer-chord cap: its lattice slice condition is k²>R, and inside a fixed open subinterval of k²/R above one the disk admits y in an interval of length Θ(R). The two chords need not select the same edges. The result does not say a long join exists, force Collatz descent, or bound all Collatz stopping times.

The next loss to attack is the crude 2^t word count and the per-class +1: the shared landing requires the two mod-3 entry receipts to be compatible and the squares to lie in the actual endpoint interval, not merely in a formal class.
