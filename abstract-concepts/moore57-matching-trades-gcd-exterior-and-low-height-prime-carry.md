# Named exterior tests for matching-only trades in Moore-57

This addresses the difference between [local physical grid edits](https://github.com/eliottcassidy2000/math/blob/f6a2157f23683ac5ba0e1f17d2ca5ad3e07f1f24/research/gauss-moore57-four-switch-visibility-and-six-star-twelve-threshold.md), the [raw-grid measurement distance](https://github.com/eliottcassidy2000/abstract-structures/blob/502d60b4b5834bf6c7ebfcd80ade35ee5f6473d7/abstract-concepts/moore57-double-eight-cycle-parity-alias-physical-distance-128.md), and actual comparisons of two Moore graphs. The [80-cell contact lower bound](https://github.com/eliottcassidy2000/math/blob/ea531c4a3cd4297148db4ed906d43a4795702c00/research/heraclitus_moore57_legal_small_parity_trade_eight_by_eight_20261216.md) concerns a particular packet alias whose full edit can involve several types. The following conditions concern a different, exactly specified necessary case: the **whole** signed graph difference has one removed and one inserted edge at every changed vertex. Neither graph is known to exist.

## A fixed exterior has a named parity constraint

Let A and A' be two adjacency matrices on the same 3250 labels satisfying the Moore equation A²+A=56I+J. Let Δ=A'−A and U be the changed vertices, and suppose the change consists of alternating cycles. If a changed vertex x loses y and gains z, then for every w outside U the equation at (w,x) gives
```
A(w,z)−A(w,y)=0.
```
Indeed the entire row at w is fixed and A²(w,x) is fixed by A(w,x). Thus y and z have identical named exterior-neighbor lists. On any alternating cycle, the exterior sees each of its two parity classes either completely or not at all. Since y,z have at most one common neighbor in a Moore graph, every vertex of U has at most one neighbor outside U (each appears as a lost partner). This gives an immediate veto to small degree-balanced pairs of raw matchings if all other contacts are asserted fixed.

In fact **|U|≥3192**. First the subgraph on U has minimum degree 56, so a radius-two ball with no triangles or four-cycles gives |U|≥3137. If some vertex has no neighbor outside U, that vertex has 57 internal neighbors and gives |U|≥1+57+57·55=3193. In the remaining case every changed vertex has exactly one exterior neighbor. Write t=3250−|U|, so 57≤t≤113 by cross-edge counting and the first bound. Let C be the induced adjacency on the exterior and d_i its inside degrees. No two exterior vertices have a common neighbor in U, so
```
C²+C = J + diag(d_i−1).
```
Commuting both sides with C shows (d_i−d_j)(1−C_ij)=0. If the d_i differ, degree classes are joined completely, and triangle-freeness forces exactly two independent degree classes; no four-cycles forces a star. Its inside degree sum is 2(t−1), so cross edges count both as 3250−t and 57t−2(t−1). This gives t=58 and |U|=3192. The center has all 57 neighbors inside the exterior, so equality leaves exactly one closed neighborhood fixed as a set.

If the exterior is regular of degree d, the same equation yields t=d²+1, so 57≤t≤113 forces d=8,9,10. On its sum-zero subspace the two eigenvalues solve z²+z=d−1. The discriminant 4d−3 is nonsquare in each case, so the two multiplicities are equal by the rational characteristic polynomial. But the trace would then be d−d²/2≠0, impossible. This completes the lower bound. It does not show the 3192-vertex boundary can occur.

## A gcd test between alternating components

Take two different alternating cycles of lengths 2m and 2n. Their old cross-adjacency block B is unchanged. The same matrix equation gives Δ_m B+B Δ_n=0 and hence Δ_m²B=BΔ_n². In consecutive even and odd coordinates on a length-2m cycle, Δ_m has off-diagonal blocks I−S_m and its transpose (choose the old/new indexing appropriately); its square is two copies of 2I−S_m−S_m⁻¹. An m-cycle Fourier frequency k therefore sees eigenvalue 2−2 cos(2πk/m). This equals an n-cycle value only when k/m≡±l/n (mod 1). Consequently on each parity class of each shore the adjacency block has period dividing gcd(m,n) in the corresponding coordinate.

If neither m nor n divides the other, every row and column repeats. Any nonzero entry in the block would then duplicate to a four-cycle. So there are **no edges** between such alternating components. If m properly divides n, the rows or columns on the n side repeat; each vertex on that larger side then has at most one neighbor in the smaller cycle (two would also create a four-cycle). This compares named alternating components and their actual exterior contacts, not a spectrum of an untyped grid alone.

## A smaller actual-prime carry witness

Independently extend [the first actual-prime triangle collision](https://github.com/eliottcassidy2000/abstract-structures/blob/e4401d5b5dc1e0fe891a7d871f742614d2a2f637/abstract-concepts/gilbreath-prime-windows-match-mod-eight-seed-and-late-carry.md). The two consecutive-prime windows starting at 72,977 and 1,778,177 have half-gap tapes
```
10,6,2,3,9,1,2,9,1
10,6,2,3,1,9,2,9,1
```
and maximum seed height **10** in both. The windows end at 73,063 and 1,778,263 respectively; the full packets are
```
72977 72997 73009 73013 73019 73037 73039 73043 73061 73063
1778177 1778197 1778209 1778213 1778219 1778221 1778239 1778243 1778261 1778263
```
At h=4 the depth-four triples (left, middle, right) are (1,2,4) and (1,0,0). Both shared depth-eight apices are 1. Their seed residues modulo eight agree pointwise and the aggregate late contribution is 4 in both cases, while the triangle residues are 4 and 0. These windows do not start at the prime 2.

I swept the primes from 3 through 12,000,000. To reproduce the collision test for a given dyadic h, compute T=x_h(0)+x_h(h)−x_(2h)(0). With the seed residues fixed, T−2x_h(h/2) mod 8 fixes the aggregate late contribution, by the prior one-bit early formula. Bucket apices equal to one by the vector of 2h+1 source residues and this extra key; retain the cheapest seed for each T mod 8 in a bucket. At h=4, 275,938 qualifying windows yielded 145 arrivals to a bucket with the opposite triangle residue and the least maximum seed height was 10. At h=8, none of the 350,670 qualifying windows collided that way in the scanned range. This is finite evidence, not a uniform height theorem or an assertion that the entire late flag tape agrees.

## Archive contrasts

- [Ramsey capacity residue generators](https://github.com/eliottcassidy2000/math/blob/7390082f4b3e1944d2171b80e21b7e3cc1fbb56f/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/audit_ramsey/FINITE_GENERATORS_AUDIT.md): a finite residue graph retains the actual period; here only shared cyclic frequencies permit an adjacency block.
- [Curved-model unit Frobenius and marked monodromy](https://github.com/eliottcassidy2000/math/blob/7390082f4b3e1944d2171b80e21b7e3cc1fbb56f/05-knowledge/results/fermat_habiro_unit_frobenius_all_etale_monodromy_20261210.md): a common equivariant read is more restrictive than overlap of unmarked spectra. The gcd test is a graph comparison, not an arithmetic descent claim.
- [Thue–Morse extremal chord on Fermat grids](https://github.com/eliottcassidy2000/math/blob/7390082f4b3e1944d2171b80e21b7e3cc1fbb56f/05-knowledge/results/thue_morse_fermat_lonely_grid_20261127/README.md): the two parity halves of a cycle carry the actual phase constraint rather than just its length. The actual-prime carry record likewise needs the early midpoint mark.
