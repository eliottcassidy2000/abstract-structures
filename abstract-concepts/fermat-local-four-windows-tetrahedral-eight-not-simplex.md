# Four local square-test windows are tetrahedral; eight need not be a simplex

In the shared Haar square-test model at an odd test prime p≡1 mod 8, split length p^K−1 into q consecutive equal windows, where q is any fixed divisor of p−1 with q≥2. Use the common expected-variance digit clock, normalized by the variance of one window. Then the vector of centered paths tends jointly to a Brownian process with stationary lag covariance
```
ρ(0)=1;   ρ(d)=[A(d+1)+A(d−1)−2A(d)]/[2A(1)]  (1≤d<q).
```
Put A(0)=A(q)=0. For 0<d<q define u=d/q, r=(p−1)u, μ=p/[2(p+1)], and use
```
F(r) = μ² r(p−r)/p² + r(p−r)/(8p) − C(r)/[4(p+1)]
C(r) = 2 Σ_(1≤l<r) (r−l) χ(l)
A(d) = (1−u) F(r) + u F(r+1).
```
In particular q=4 gives off-diagonal −1/3 exactly, so the limit is genuinely tetrahedral. For q=8 at p=17 the lag-three correlation is **+59/1083**. Thus the bounded total does not imply negative correlations at every lag.

## Why the second differences control the joint path

For the length-dN interval, N=(p^K−1)/q, every digit is r and the low-digit carry probability at depth l is u(1−p^(−l)). Averaging the even and odd layer variances in the [exact digit formula](https://github.com/eliottcassidy2000/math/blob/1e985a80bc144fab0babaa912de816cd0342fd6e/research/heraclitus-fermat-square-test-window-variance-digit-law.md) therefore gives expected cumulative bracket m A(d)+O_p(1), uniformly at all cuts m≤K. The [uniform bracket estimate](https://github.com/eliottcassidy2000/math/blob/e12d1fa299f8872b3a994a34e0bc37e8de851bc3/research/gauss-fermat-local-square-test-brownian-variance-clock.md) makes the random part negligible after division by K. For d=q the bracket is negligible because the whole interval has bounded centered count by the full-block-minus-one identity.

For two windows separated by lag d, the cross bracket is one half of the second difference of the brackets of contiguous intervals of lengths (d+1)N, dN, dN, (d−1)N, with the relevant starts. This follows by expanding each bracket and canceling shared windows. Translation preserves the expected digit clocks, and the uniform bound holds jointly for the finitely many intervals. Scalar martingale path limits for every linear combination then give the matrix-valued Brownian limit by Cramér–Wold and tightness, as in the [three-window case](https://github.com/eliottcassidy2000/abstract-structures/blob/29a3e424e2e3309e6d35ee5cb00f7efb06712382/abstract-concepts/fermat-local-three-windows-triangular-brownian-clock.md).

## The tetrahedral identity really uses doubling

Write p=4s+1, H=Σ_(1≤j≤s)χ(j), B=Σ_(1≤j≤s)jχ(j), and W=Σ_(1≤j≤2s)jχ(j). Since χ(−1)=χ(2)=1 and the half-interval character sum vanishes, representing the even half-interval indices as 2j and the odd ones as p−2j gives
```
W=2B + (−pH−2(W−B)),   so 3W=4B−pH.
```
Thus C(2s)=C(2s+1)=−2W, and (3C(s)+C(s+1))/4 = (p/2)H−2B = −3W/2. The character term in A(1) is precisely 3/4 of that in A(2). The same ratio holds for the quadratic term because the interpolated r(p−r) is (p²−1)u(1−u). Hence A(2)=4A(1)/3, and complementary intervals have A(3)=A(1). The lag formula gives −1/3 in all three off-diagonal positions.

For p=17,q=8 the vector A(0),…,A(8), scaled by the positive common factor 8q p(p+1)^2, is
```
0, 77976, 110592, 124776, 147456, 124776, 110592, 77976, 0.
```
Lags 1,2,3,4 are −105/361, −128/1083, +59/1083, −105/361 respectively, mirrored at 7,6,5. This is an explicit failure of the regular-simplex law. In all cases the row sums vanish, reflecting the bounded total. These results concern one local test prime, not Fermat primality.
