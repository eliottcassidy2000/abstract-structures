# A sharp affine-phase bound for all odd-prime Gilbreath wheels

The [wheel-15 test](https://github.com/eliottcassidy2000/math/blob/d8331396f5498dec957682b7993c2ad557baf69f/research/gilbreath-unit-half-gap-differences-wheel-15-first-exclusions.md) and [wheel-105 successor](https://github.com/eliottcassidy2000/abstract-structures/blob/46d3c6e627d0872f3715f8b099adef941d44b54b/concepts/guarded-computation/gilbreath-dyadic-lift-all-widths-and-wheel105-first-exclusion.md) count signed unit-difference words. There is a uniform algebraic guarantee before doing any signed-word tests: a new prime ℓ cannot exclude *any* word of length less than 2ℓ−1, even for freely chosen signed corrections. The bound is sharp for free corrections, not asserted sharp for the recurrence.

## Common phases survive

Let p be an odd prime and c_0,…,c_(n−1) arbitrary in F_p. Let S be the number of pairs (X,Y) for which X+2iY+c_i≠0 for every i. The exact minima over freely chosen corrections are

    1 ≤ n ≤ p:        S ≥ (p−1)(p+1−n),
    p ≤ n ≤ 2p−1:     S ≥ 2p−1−n,
    n ≥ 2p−1:          S ≥ 0 (attainable).

For n≤p the forbidden lines have distinct slopes, so after the first each adds at most p−1 points; taking them concurrent attains the minimum S. For n≥p the collection contains every nonvertical slope. In fact **any** collection of p+k nonvertical lines including all those slopes has a hole if 0≤k≤p−2. The top homogeneous part of its product of linear equations is, after normalizing the X coefficients,

    (X^p−XY^(p−1)) H_k(X,Y),

where H_k is the homogeneous product of the k remaining linear forms, with X^k coefficient 1. Reduce the full product by X^p=X and Y^p=Y. Its coefficient of X^(k+1)Y^(p−1) remains −1: those exponents are both below p; all terms that reduce nontrivially lose total degree, so cannot contribute at total degree p+k. A polynomial reduced to degree below p in each variable defines the zero function on F_p² only if it is the zero polynomial, by interpolation. Thus the original lines cannot cover the whole plane.

If the original family leaves S holes, add one nonvertical line through each hole. This gives a cover and preserves all the original directions, so p+k+S≥2p−1. To attain equality, take the first p forbidden lines concurrent. The only uncovered positions have Y=0 and X≠0. Each next line can be translated to cover a distinct one of those holes, using whichever slope the tape prescribes there. Arbitrary longer tapes can keep the full cover after it has appeared. This proves the exact minima.

This is a [Rédei-polynomial](https://link.springer.com/article/10.1007/s10623-024-01404-y) argument for a very specific marked-direction family. The content is the uniform application to the wheel and the explicit phase budget; it is not a claim of a new general affine blocking-set theorem.

## Consequences for prime wheels

Given a fixed signed correction word, the choices of X (starting position) and Y (starting half-gap) can still depend on the prime. CRT combines admissible phase pairs. Up to n letters it suffices to check primes p≤(n+1)/2 beyond the prescribed basic wheel. Previously the immediate cardinality cutoff was p≤n. In particular no prime p≥11 can contribute to the first wheel-105 failure at 19 letters, regardless of the recurrence. For p=7, the freely chosen model first allows a failure at 13, whereas the actual signed recurrence first loses a word at 19; for p=5 the analogous split is 9 versus 12. The gaps now isolate a real restriction from the signed dynamics, not just a line-covering limitation.

A signed witness through all the prime wheels is not an unconditional consecutive-prime band. These cutoffs only tell which prime can rule out an affine phase pair before imposing actual primality or bounding the half-gaps.

### A first correction from the recurrence itself

If c has second differences ±2, the arbitrary-intercept minimum cannot be attained for 3≤n≤p. The first three lines are not concurrent, since their slopes are equally spaced and c_2−2c_1+c_0 is nonzero. Every later line meets those three lines in at least two distinct points when its slope is new: one intersection point for all three would make them concurrent. The third line itself also meets the first two in distinct points. Thus the first two forbidden lines cover 2p−1 points and each subsequent one adds at most p−2. This gives the unconditional signed bound

    S ≥ (p−1)(p+1−n) + n−2       (2≤n≤p).

At n=3 this signed bound is exact. When p≥7 the same count also applies at n=p+1: remove from the first p lines the single line with the parallel slope of the added line. Among the p−1 remaining lines there are still three consecutive indices, so the added line has at least two intersections (and if it coincides with the parallel line it adds none). Hence at n=p+1 the signed bound is S≥p−1, compared with p−2 for an arbitrary correction sequence. These are phase counts before checking primality; sharpness beyond the n=3 case is not claimed.
