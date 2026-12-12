# Exact GL(3) blind radius for a whole magnitude-only prefix

[Riemann's low-rank classification](https://github.com/eliottcassidy2000/math/commit/67fc8b79bd2518371ffc1208b8120b23daa49eba) uses one *complex exact* trace and the determinant. [Parmenides' magnitude control](https://github.com/eliottcassidy2000/abstract-structures/blob/main/frontier/parmenides-ramanujan-gl-n.md) instead passes any prescribed finite list of bounds with a small enough complementary parameter. Here is the exact cutoff for the entire initial magnitude prefix.

**Theorem.** In a reciprocal-conjugate packet of rank three and determinant of modulus one, if |p_k|≤3 for every 1≤k≤K, then its largest radius is at most (2+√3)^(1/K). For every K≥1 this bound is attained by the same single-phase construction, with equality |p_K|=3. This is a statement about the usual coordinatewise tempered bounds, not equality of the magnitude sequences with one fixed tempered packet.

**Upper bound.** Rotate by a unit scalar so the determinant is 1. Every non-unit packet is (R u,R^(-1)u,u^(-2)) with |u|=1. Thus |p_K|≥R^K+R^(-K)−1 by the reverse triangle inequality. The assertion follows. This also gives the same upper bound if only the last magnitude is controlled.

**Attainment with every earlier test.** Put a=arcosh 2, R=exp(a/K) and u=exp(iπ/(3K)). At k with t=k/K set c=cosh(at). Then
```
|p_k|² = 4c²+4c cos(πt)+1.
```
The upper bound 9 is equivalent to
```
sin²(πt/2) ≥ (c−1)(c+2)/(2c),       0≤t≤1.
```
First c−1≤t² by the nonnegative power series and cosh a=2. Also c(1−t²/2)≥1: in its difference from 1 the coefficient of t² is positive, and all coefficients of t^(2j), j≥2, are negative, since a²/((2j)(2j−1))<1/2. The coefficients sum to zero at t=1, so replacing each t^(2j) by t² only lowers the sum on [0,1]. It follows that the right side is at most t²(3−t²)/2.

To finish, sin(πt/2)≥(3t−t³)/2 on [0,1]. In fact for the difference f of these functions, f''(t)/t=3−(π/2)² sin(πt/2)/t is strictly increasing and changes sign once. Since f'(0)>0, f'(1)=0, and f(0)=f(1)=0, the difference first increases, then decreases, and stays nonnegative. Squaring gives at least t²(3−t²)/2 because 3−t²≥2. At t=1 all inequalities are equalities.

If R<√q at a local place of residue cardinality q, the extremizer is realized on the spherical unitary dual: use the usual rank-two complementary series twisted by the unramified unitary character with value u and induce it with the character of value u^(-2), as in the [primary-mechanism local packet note](https://github.com/eliottcassidy2000/abstract-structures/commit/f61960cbbc0736835fdb1539ce7b520a08d1627a). In particular for every fixed q this applies for all sufficiently large K. No claim of global cuspidal realization or automorphic temperedness is made.
