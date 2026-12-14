# Mixed Gilbreath carry has matching rank; an actual four-by-four prime grid

Extend [Littlewood's two-boundary mixed carry](https://github.com/eliottcassidy2000/math/blob/1d24c73500ea3098d31014179d4c272f46493657/research/gilbreath_two_boundary_overlap_mixed_carry_actual_primes_20261214.md). The mixed action can have arbitrarily large rank on integer tapes even when **every squared residue agrees**. The unconditional prime example below has rank three.

## General overlap rank

For fixed exact middle tape, let a_0<…<a_n and b_0<…<b_m be the transported boundary values, sorted on chosen comparison branches. At the final apex H_ij=|a_i−b_j|, adjacent mixed differences are −2 times the intersection lengths of consecutive intervals I_i=[a_i,a_(i+1)] and J_j=[b_j,b_(j+1)]. The nonzero intersection graph is a forest: its edges are totally ordered by the product order on (i,j), since positive intersections at i<i' and j>j' are impossible for ordered disjoint interval interiors. A bipartite cycle would give two crossing edges: take the smallest row on the cycle, its larger neighboring column, and the next row along its smaller neighboring column. These are incomparable, a contradiction.

Consequently over any field the mixed matrix has rank exactly the maximum matching size after discarding entries that vanish in that field. A nonzero minor has a matching; conversely a matching gives a square submatrix with one determinant monomial, since a forest cannot have two different perfect matchings. Thus the obstruction to additive carry is a precise rank, not just existence of a single nonzero rectangle. Over odd fields this rank is also the minimal number of products of one left function by one right function needed after allowing separate additive left and right corrections: mixed differencing kills the latter, and any rank factorization integrates by summing rows and columns.

## Explicit full-rank family with a uniform square transcript

Take a_i=H(i+1) and b_j=H(j+1)+1 with H≥2. The overlap matrix has −2(H−1) on the diagonal and −2 on the subdiagonal, with zeros elsewhere. For an n-by-n mixed matrix its Smith factors are 2 repeated n−1 times and 2(H−1)^n: after dividing by 2, every smaller determinantal divisor is 1 by the shifted unit-subdiagonal minors. At every modulus M dividing H the apex squares are identically 1. For every odd prime dividing M the mixed matrix has full rank n. A constant middle tape at any depth produces these transported values by adding its boundary drop to the two seeds. More generally use any positive fixed middle tape, taking each boundary seed to be its corresponding cumulative falling driver plus these prescribed values; then all comparison signs and residues agree before the final gate.

This grid of integer tapes is unconditional at every fixed depth and size. For a simultaneous prime realization one can take the middle tape, the drop values, and H multiples of a common primorial containing all small primes and M. Every prescribed offset within each packet is then 0 or 2 modulo each odd small prime, so the packets are admissible and may share one starting congruence mod 2M. By the intervening-offset CRT sieve of the linked rectangle proof, Dickson would realize each of the finitely many packets as consecutive primes. The following small prime grid needs no assumption.

## Four-by-four depth-two grid of actual consecutive primes

The exact middle half-gap is 1; the left and right half-gaps are (2,8,14,20) and (3,9,15,21), respectively. The sixteen prime lists are below in row-major order. They agree positionwise mod 12. All first-row comparison signs agree. Each list was verified independently by trial-dividing every integer in its span.
```
11869387 11869391 11869393 11869399
11963443 11963447 11963449 11963467
11854567 11854571 11854573 11854603
11992063 11992067 11992069 11992111
11954923 11954939 11954941 11954947
11993083 11993099 11993101 11993119
11239351 11239367 11239369 11239399
11308291 11308307 11308309 11308351
11892343 11892371 11892373 11892379
11993491 11993519 11993521 11993539
11919079 11919107 11919109 11919139
11471959 11471987 11471989 11472031
11922571 11922611 11922613 11922619
11614159 11614199 11614201 11614219
11784847 11784887 11784889 11784919
9813787 9813827 9813829 9813871
```
The apex table is
```
1 7 13 19
5 1 7 13
11 5 1 7
17 11 5 1
```
Its 3-by-3 mixed difference matrix has diagonal −10, lower subdiagonal −2 and no other entries. Its Smith factors are (2,2,250). All sixteen apex squares are 1 mod 6, but no fewer than three separable mixed terms work even just modulo 3. The grid does not concern the prime-2 anchored wall and supplies no bound on its heights.
