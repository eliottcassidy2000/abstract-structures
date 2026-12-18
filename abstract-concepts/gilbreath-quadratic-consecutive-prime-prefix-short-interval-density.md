# Consecutiveness sharpens the power bound for quadratic Gilbreath rails

The [Burgess periodic bound](https://github.com/eliottcassidy2000/math/blob/98c0627d9199c8fe02957f945be65e474240bd57/research/gilbreath-quadratic-periodic-prime-prefix-burgess-obstruction.md) controls prime-valued prefixes even if the primes are not consecutive. For **consecutive** prime prefixes there is a different unconditional obstruction, valid with arbitrary switching and applicable also to the [depth-12 curvature-one rail](https://github.com/eliottcassidy2000/math/blob/c96785e0fca14f413ef64627950ac7138d0e1177/research/weil-gilbreath-curvature-one-nonlinear-quadratic-rail.md).

Fix f(i)=a i^k+O((i+1)^(k−η)) with a>0, k≥2 and η>0, where the error bound is uniform and its value at the origin is O(1). The coefficients of a quadratic and the finite pool of vertical offsets may be fixed, but their ordering or period is unrestricted. If X+f(i), 0≤i<N, is an increasing list of consecutive primes, then

* **N=O(X^(21/(40k)))**, by [Baker–Harman–Pintz, final displayed count on p.562](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/BakerHarmanPintz.pdf#page=31). At k=2 this is **O(X^(21/80))**, exponent 0.2625.
* Applying **[Runbo Li's Theorem 2](https://arxiv.org/abs/2308.04458)** as stated in the preprint improves the exponent to **0.52/k+ε** for every ε>0; at k=2 this is 0.26+ε. The first conclusion does not rely on this newer preprint.
* Under RH, **N=O(X^(1/(2k)) (log X)^(2/k))** via the standard explicit-formula bound for ψ(X)−X. At k=2 this is O(X^(1/4) log X).

## Transfer proof

Suppose the prime count of (y,y+y^θ] is at least c y^θ/log y for every sufficiently large y. Put m=⌈C X^(θ/k)⌉, with C large and fixed so that X+f(m)>X+3X^θ. If N>m, the first m+1 sites span an interval containing (y,y+y^θ] for y=X+X^θ and X large: the first site is X+O(1), while y+y^θ=X+(2+o(1))X^θ. Every prime there would have to be one of the at most m+1 chosen sites. But X^θ/log X grows faster than m since k>1. This contradicts consecutiveness. A backwards short interval at its right endpoint works just as well. At θ=0.525 Baker–Harman–Pintz give a positive lower-sieve count, not merely the existence of one prime. In the RH case replace X^θ by C'√X log²X so the length dominates both endpoint errors in ψ; prime powers contribute O(√X log X), and the resulting prime count again dominates the selected site count.

More quantitatively, for m at this scale, the proportion of ambient primes that can belong to the selected rail inside the test interval is O(log X · X^(−θ(1−1/k))). Thus this obstruction is not a local congruence veto. It forces many skipped primes regardless of whether selected sites are themselves prime. For a tiny check on the curvature-one phase, a translation by 5 starts at 5,13,29, all prime, but already skips 7.

The estimates are for fixed leading growth and uniform errors (or parameter families with uniform constants). They are not a bound for arbitrary Gilbreath rows. They do not strengthen the result on prefixes where intervening primes are allowed.

## Three archive draws

- [Vertices-as-runners phase sum](https://github.com/eliottcassidy2000/math/blob/5703c33a4dd561dc7b266d8f075d5f6576ef08e4/01-canon/theorems/THM-747-phase-sum-triangulation.md): A finite residue period determines a bounded oscillation in that model. Here an arbitrary bounded phase can be dropped after counting physical candidates, but all ambient primes still matter.
- [Pythagorean square-sum reflections](https://github.com/eliottcassidy2000/math/blob/e34a31e05585719a17565c1ab8acc35c44db7054/01-canon/theorems/THM-4510-sum-graphs-as-reflection-orbits-pythagorean-zigzags.md): A gcd condition can make an orbit cover a permitted set without visiting everything else. Likewise an admissible rail can list primes without exhausting the ambient primes in its real interval.
- [Integer-area square gates](https://github.com/eliottcassidy2000/math/blob/cb51a59581986e538c1b4e4b0323ecc968f74df0/05-knowledge/results/riemann_one_sided_integer_area_positive_square_gate_weights_20261210.md): The archive isolates a discrepancy after removing explicit bulk terms. Here the main-scale disparity between ambient primes and at most one selected site per index already supplies the contradiction.
