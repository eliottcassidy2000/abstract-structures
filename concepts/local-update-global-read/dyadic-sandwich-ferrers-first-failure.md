# Dyadic twin sandwiches: saturated prefix reads can still alias Zeckendorf masks

**Exact wheel model; not a prime-tuple result.** The [old 2,4,8 record](https://github.com/eliottcassidy2000/math/blob/8038a74e4e85f31fdb57dfd71ae78df2f31290d7/05-knowledge/results/twin_sandwich_18_dyadic_and_42_common_return_20261209.md) separates the actual centers (unit, twin, square) from dyadic periods. Use those same *centers* as the first three rungs of a scaled ladder: at rung j >= 0 and scale h, test the flanks 2^j h ± 1. The old centers are h=2 and j=0,1,2.

## First killing rung is a Ferrers column

For an odd prime l let r_l be the least t>0 for which 2^t is 1 or -1 modulo l. Rung j rejects the pair of center residues ±2^(-j). Pairs at rungs i and j are equal exactly when i=j mod r_l and are disjoint otherwise. Thus the first L rungs reject 2 min(L,r_l) classes. Sorting columns by first rejection (never rejected last) gives a nested Ferrers board. For prefix lengths 0 through L, compress equal columns and rows. The surviving matrix is square triangular with ones on its diagonal, of size 1+min(L,r_l). Equivalently successive row differences are disjoint pair markers and the final survivor row is nonempty (h=0). Every nonzero Smith factor is 1.

This is the same primitive row-difference mechanism as the [powered divisor seam](https://github.com/eliottcassidy2000/abstract-structures/blob/625ca548a4f6d87cd155ebd4cf4792961f0557cf/concepts/local-update-global-read/floor-staircase-and-annihilator-seam.md), but the two rank questions differ: the unit pivots distinguish nested prefixes, not arbitrary selected sets of rungs.

On several odd primes the CRT allows local observations to be independent if prefix lengths can be chosen independently: the board tensors and the ranks multiply. If forced to use one common prefix length, its rank is only 1+min(L,max_l r_l): each first-failure stage up to that cutoff can be realized at a prime with longest period, using zero at all the others. Later no new first failure exists.

For L=3 the local pair periods at 3,5,7 are 1,2,3 and fill all their nonzero classes. Parity forces h even when h>8; the three odd primes force 3,5,7 to divide h because every flank is already larger than 7. At h=1 through 8 at least one flank is 0, 1 or composite. Thus all six flank primes require 210 | h. At larger primes the six excluded residues are distinct and do not exhaust a prime, so the six affine forms after substituting h=210t have no fixed local obstruction. This does not prove they are simultaneously prime.

## Nonadjacent masks: an exact reconstruction threshold

Select any subset S of {0,...,L-1} with no consecutive rungs, using the [Zeckendorf support condition](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md) but reading a dyadic ladder rather than Fibonacci weights. Define its signature to be the full Boolean survival function of h on a wheel made from selected odd primes. By the local pair calculation and CRT the signature is equivalent exactly to the labeled sets (S mod r_l)_l. For the converse, hold the center zero at all primes but the one being inspected, then test that prime's residue pairs individually.

```
wheel primes      r_l            first L with alias    distinct / masks     example
5,7               2,3            6                     19 / 21              {0,5} vs {0,2,5}
5,7,11            2,3,5          8                     53 / 55              {0,2,7} vs {0,5,7}
5,7,11,13         2,3,5,6        11                   213 / 233             {0,4} vs {0,4,10}
```

The first example hides rung 2 through *different* witnesses: rung 0 already rejects its residue pair at 5 and rung 5 already rejects its pair at 7. There is no pair of duplicate individual rung labels at length 6, since its joint period is 6. Thus the alias comes strictly from separate local set projection, not from one repeated combined label. At primes 5 and 7 the unrestricted signature count is exactly 22 (including the empty mask), achieved by length 8: every nonempty parity image can be paired with every nonempty modulo-3 image, and the exact enumeration below already realizes all 21 combinations. The Fibonacci family of masks keeps growing.

Exact replay (positions run upwards from 0):
```python
for periods, first, total in [((2,3),6,19), ((2,3,5),8,53), ((2,3,5,6),11,213)]:
    for L in range(1,first+1):
        words = [s for s in range(1<<L) if not s & (s<<1)]
        def signature(s):
            return tuple(frozenset(j%r for j in range(L) if s>>j&1) for r in periods)
        observed = len({signature(s) for s in words})
        assert observed == (len(words) if L<first else total)
```

Archive comparisons: [Ferrers stripe lanes](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/ferrers_zeckendorf_stripe_lanes_20261203/README.md) preserve lengths but can change legal adjacency when a zero marker is deleted; the mask proof keeps the marked addresses. [Four-node quadratic gluing](https://github.com/eliottcassidy2000/math/blob/8038a74e4e85f31fdb57dfd71ae78df2f31290d7/research/four-node-tiling-seam-antigluing-and-sandwich-wheels.md) distinguishes aggregate balance from compatible named actions, as the separate wheel images do here. [Rule 90 sandwich integral spectrum](https://github.com/eliottcassidy2000/math/blob/8038a74e4e85f31fdb57dfd71ae78df2f31290d7/research/twin_sandwich_rule90_integral_smith_spectrum_20261214.md) supplies genuine torsion even where a rank comparison seems favorable; our unit Smith factors rule out such torsion, but do not rule out nonlinear mask aliasing. The [signed 2,4,8 rails](https://github.com/eliottcassidy2000/math/blob/8038a74e4e85f31fdb57dfd71ae78df2f31290d7/research/signed-248-sandwich-rail-commutator-and-exact-excursions.md) check exact arithmetic transport; the current construction is a multiplier ladder and claims no preservation of primality under a rail move.
