# Pollock: a density obstruction to centering the cubic

This is a restriction on a proof strategy, not a proof of either conjecture.

For five tetrahedral slots use x_i≥1 and f(x)=(x³−x)/6; for seven octahedral slots use x_i≥0 and f(x)=(2x³+x)/3. Both conventions allow zero padding. Put N=Σf(x_i), k=5 or 7, and write f(x)=(a x³+b x)/c. Define S=Σx_i, T=Σx_i², U=Σx_i³ and the integer residual J=k²U−3kST+2S³=k²Σ(x_i−S/k)³.

The exact identity is

    k² c N = aJ + S(3akT −2aS² + bk²).

In particular S divides k²cN−aJ. On X/2<N≤X, S is bounded above and below by positive constant multiples of X^(1/3). For the lower bound use Σx_i³≤S³ and f(x)≪x³ (including x=0); for the upper bound use Jensen for the convex f and N≥kf(S/k). Cover the possible S by a fixed finite union of dyadic intervals (y,2y] with y≍X^(1/3). For fixed J of absolute value O(X), the nonzero integers |k²cN−aJ| are O(X) and the map from N to them is at most two-to-one; the zero case adds at most one. [Ford](https://arxiv.org/abs/math/0607473) bounds the number of integers up to CX with a divisor in each of those intervals by O(X/((log X)^δ(log log X)^(3/2))), where δ=1−(1+log log 2)/log 2. The bound is uniform over |J|≤CX for fixed C. Thus any common palette of o((log X)^δ(log log X)^(3/2)) residuals covers o(X) of the dyadic band, even allowing all labelings and all mean values. In particular the centered locus J=0 has natural density zero (sum dyadic bands, or truncate to a fixed number before sending their count to infinity). Every attainable J is O(X), so this is a test of palette size, not a hypothesis about the growth of the attainable residuals.

## What the Petersen lines know

If J=0 then k|S by reducing the identity defining J modulo k, since k=5 or 7 is prime. With m=S/k and y_i=x_i−m we get Σy_i=Σy_i³=0, and N=kf(m)+(a/c)3mΣy_i². In the tetrahedral case the projective equations in y are the Clebsch cubic. [Basak §5.3–5.6](https://arxiv.org/html/2607.01878v1#S5) identifies the 15 rational lines with Petersen disjoint-pair edges and the 12 other lines with its pentagons over Q(√5). On a rational line, y=(u,−u,v,−v,0) up to permutation, so Σy_i²/2 is a sum of two squares. The vector (−8,−7,1,5,9) is centered and has Σy_i²/2=110, not a sum of two squares by its odd 11-valuation. At m=9 it gives x=(1,2,10,14,18) and N=1590. This is a missed witness at that mean, not exclusion of all representations of 1590 via lines. The density bound applies even after restoring the off-line locus.

With J=0, m divides cN. For prime N, Jensen excludes m≥N since kf(N)>N, so m is among 1,2,3,6 in the tetrahedral case or 1,3 in the octahedral case (m=0 only gives N=0). Exact centered prime sets are:
- Tetrahedral: 5,7,23,181,199,223,229,271,277,283,331,349,367,379,421.
- Octahedral: 7,11,19,157,181,193,229,241,277,337,349,397,457.

Replay: enumerate sorted y recursively from y_1≥1−m or −m. If the current partial sum is s and r slots remain, the next y lies between the last chosen value (or the initial lower bound) and floor(−s/r). Force the final y=−s, retain only sorted vectors with zero cubic sum, evaluate N and trial-divide. The sorted vector counts are 1,3,6,21 at the tetrahedral means and 4,21 at the octahedral means.

The [earlier p-adic pentagon register](https://github.com/eliottcassidy2000/math/blob/401e13e1b3f609a3b10e201b6fb73803a0f089e7/05-knowledge/results/kaczynski_pollock_pentagon_register_padic_fourier_and_parity_depth_20261211.md) is a local test. This calculation shows why local coverage and a fixed centered chart do not suffice globally. The [earlier boundary-geometry Petersen construction](https://github.com/eliottcassidy2000/math/blob/a38ae3944f0de6fb8c0c06e433e2fa05e97a2db3/05-knowledge/results/odd_zeta_parallels_petersen_20261001.md) has the same disjointness graph, but by itself it cannot control which residuals occur. The next arithmetic question is not merely whether there are many residual values, but whether admissible off-center quadratic shells (parameterized by pair sums and carrying bound and parity) can realize the right residual for each target.
