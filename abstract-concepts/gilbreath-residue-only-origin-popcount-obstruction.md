# Gilbreath: residue-only exit tolls leave the binary digit count

**Scope.** This is an obstruction to two specific certificates on the actual prime half-gap tape, not a lower bound on the true wall. The input is the [endpoint matching](https://github.com/eliottcassidy2000/abstract-structures/blob/6bcb910f69179ee0cead13b8e50612eb8ccdb954/abstract-concepts/gilbreath-prime-rib-stacking-bipartite-toll-matching.md) and [ordered staircase upgrade](https://github.com/eliottcassidy2000/math/blob/b59f023f6d36d30c2c653d12f3786e5f1079da84/research/gilbreath_ordered_rib_toll_staircase_beyond_matching_20261214.md). Retain only the modular floor on the ribs of runs containing the candidate origin; do not retain actual heights, charge from other runs, or forbid a parent choice by comparing the actual parents.

## All modulus choices compress to two gcd chains

Fix a top origin j of height g>0. For a run [l,r] with l<j<r, every inside gap is a multiple of its modulus m>1, and neither exterior half-gap a_l,a_r is a multiple. Assign each side its circular distance to mZ. These distances certify the rib floors, since folding against the inside changes the residue only by sign.

For a fixed pair (l,r), let D be the gcd of all its inside gaps. A producing modulus m divides D. Because neither exterior gap is a multiple of m, neither is a multiple of D. Thus D gives the same run with both floors at least as large: DZ is contained in mZ. This retains the exact best residue-only weight, without enumerating divisors. Eligible left endpoints are strict drops in the gcd when scanning left from the origin; likewise on the right. There are at most floor(log2(g)) such endpoints per side. This is a count of states, not a bound on how many tape cells an initial search might read.

## The wall obstruction, including ordered exits

The gcd immediately *before* each left-endpoint drop is a strictly descending divisor chain c_0,c_1,..., with c_0≤g and c_{k+1}≤c_k/2. Any charge at that left endpoint is at most floor(c_k/2), even after taking the largest floor among all overlapping runs. Consequently endpoint matching cannot charge g more than
```
sum_{k≥1} floor(g/2^k) = g − popcount(g).
```
The same upper bound holds for the cheapest ordered residue-only exit path to a left-wall target at (t,0), t≥j. In the forward direction from (0,j), make all j left moves first; the coordinate x+depth then stays j, so any run containing j can only be exited on its left. Once the path reaches x=0, all such runs with nonnegative left endpoints have already been exited. Finish at x=0. This path is legal in the relaxed grid; it need not follow the actual larger parents. Thus even with all moduli and ordered exits, no origin with at least two binary ones can individually be screened at threshold 1 by these floors alone. This is a limitation of the certificate, not a claim that the origin actually reaches the wall.

The universal count is sharp in the unrestricted tape model for g=2^k: put 1,2,4,...,g/2,g,g/2,...,4,2,1 on top. The nested mod-2^i runs have distinct boundaries and both floors 2^(i−1). Matching forces the sum g−1 and the left-only route achieves it in the relaxation. For odd g>1 the least prime factor p≥3 improves the maximum charge to at most sum_{i≥1} floor(g/(2p^(i−1))) with the sum stopped once the pre-drop gcd would be 1 (or to <gp/(2(p−1)) without tracking the stop).

## Actual falsifier for sufficiency

The consecutive primes (109,113,127,131) give half-gaps (2,7,2). At the center, only modulus 7 can be used, and both floors are 2. At left-wall depth 2 of this local tape, the relaxed upper bound still admits origin height 7−2=5, but the exact apex is 0: the first row is (5,5). Thus changing only the ordering of residue-only charges cannot fix the failure. The missing information can be quite local: exact sibling heights, the orientation of the comparison, or a bound not expressible as a modular exit floor. Compare the [actual-prime extra integer toll from a vanished parity tail](https://github.com/eliottcassidy2000/math/blob/d3d2b1d88ff38bbef253f382623e880f30fefb56/research/gilbreath_zero_parity_tail_extra_prime_rib_toll_20261214.md), which does use more information than this relaxation.
