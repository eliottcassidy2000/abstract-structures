# Cut out the middle: the odd-path polar form and a prime-length cyclic dichotomy

Keep a fixed-point-free reversing tournament core, with mirror pairs indexed by i. Add a reversing fixed vertex z. At pair i the switch changes both corresponding arcs incident to z. Continue the [integer quadratic center-switch formula](https://github.com/eliottcassidy2000/abstract-structures/blob/1591b093aba55d9380dfcc474fe37f4ab8d403fa/abstract-concepts/chan-pak-center-switch-quadratic-fibers.md). Write d_ij for its mixed coefficient of switches i and j. For distinct pairs, let N_ij count directed simple paths in the unchanged core that begin in pair i, end in pair j, and have an odd number of edges; both endpoints range over the relevant pair. Then
```
d_ij ≡ 4 N_ij (mod 8).
```
This does not use any center signs. By reversal N_ij=N_ji as integers.

Use [the mod-eight mirror expansion](https://github.com/eliottcassidy2000/math/blob/8fe2d468be1aad052b2daef35bb4bfd5fb6dd0cc/research/littlewood-chan-pak-full-count-mod-eight-intersecting-mirror-cycles.md), H ≡ 1+2F+4I, with individually fixed odd cycles F and intersecting pairs of distinct mirror cycles I. Each individually fixed odd cycle reads just one center bit, so F has no mixed response. In the mod-two mixed response of I, cycles not reading both bits cancel. A cycle reading both i and j visits z, and automatically intersects its mirror at z. It cannot equal its mirror since the reflection would exchange its two neighbors at z, which lie in distinct pairs. In the two-element orbit choose the unique representative leaving z toward pair i. Delete z: this gives an odd-edge simple path from i to j. Conversely every such path gives exactly one orbit and exactly one setting of the two bits, so contributes one to the mixed response modulo two. This differs from [the internal-seam interaction formula](https://github.com/eliottcassidy2000/math/blob/3af553c6454ebb2453463e931bda100aba20c308/research/hardy-chan-pak-all-mixed-seam-responses-mod-eight.md): at the center no interaction of order three can survive even at full integer precision.

## Prime-length cyclic dichotomy

Suppose p is an odd prime, an ordinary cyclic group of order p rotates the p pairs transitively, the rotation commutes with the reversing involution, and the baseline lift is rotationally invariant. Assume that 2 and −1 generate (Z/p)^×. Then either exactly one residue in each mod-four class occurs, each with 2^(p−1) signings, or all four odd residues occur, with counts
```
2^(p−2) + 2^((p−3)/2),  2^(p−2) − 2^((p−3)/2)
```
in some order in each class. The first case occurs exactly when all N_ij are odd.

Indeed each owner-path parity p_i from the mod-four law is constant by rotation, and their sum is odd, so p_i=1 everywhere. The polar form of the next bit has off-diagonal entries N_ij+1 mod 2 (the additional 1 is the carry). It is a symmetric circulant matrix with zero diagonal. Its symbol f(t) has degree at most p−1, zero constant coefficient and equal coefficients at k and p−k. Thus f(1)=0 and f(ζ)=f(ζ^−1) for any p-th root. If it vanishes at one primitive root, it vanishes at all by squaring and inversion; together with f(1)=0 this forces f=0. Otherwise the form is nondegenerate on the even-sum subspace: its only kernel vector up to scaling is the all-ones vector because t^p−1 is separable. Apply the quadratic fiber formula with rank p−1. If the form is zero, the restriction on each parity slice is affine and rotation-invariant. Take its origin to be 0 or the all-ones vector respectively, both rotationally fixed. Any invariant linear functional of an even-sum vector x is zero, since the sum of its p rotations is zero and p is odd. Hence the bit is constant on each slice in the zero-form case.

## Checks and scope

1,738 small direct mixed finite differences agreed with the odd-path test (all labelled reversing cores on four and six vertices, plus 31 labelled eight-vertex cores). In the 16 two-Paley-shore cores from the previous note, the three-bit path parities for distances 1,2,3, in mask order, are:
```
000 000 101 010 110 001 100 011 011 100 001 110 010 101 000 000
```
Thus every one of those fixed cores gives the 36/28 split on both mod-four slices. To reproduce the parities, seed a subset-path DP at the two vertices of pair 0, propagate mod 2, and sum terminal states at pair j over even-size subsets. Those subsets correspond to odd lengths. The 32 uniform-center lifts in the previous note are only the rotation-preserving signings, not all signings counted here.

Unlike the [uniform wrapper's universal factor of three](https://github.com/eliottcassidy2000/math/blob/19ecfea5dbaa4aff0604b304cb9ccfbe51c26525/research/gauss-chan-pak-joint-dyadic-ternary-coverage.md), the circulation test concerns a fixed-order distribution of low bits, not divisibility of the exact count by an odd prime or realization of primes.

## Archive bridges

- [Image-compression context buckets](https://github.com/eliottcassidy2000/math/blob/a9d66771816e2642e820286548aa45c33512a08b/04-computation/tc_lib/tc_gr.c): the adaptive encoder keeps context calibration while dropping pixel history from its summary. Here the endpoint classes plus an odd-length bit suffice for the mixed residue, but not for the exact integer response.
- [Far-element runner discrepancy](https://github.com/eliottcassidy2000/math/blob/6ca1996a607e9f6dcfd5a095befa4a87bdc4c21d/04-computation/ly_far_element_rate_lemma_klein.py): its proof discards complete wraps and prices the two interval ends. Here complete unused switch pairs cancel, leaving the two marked ends of a core path. No quantitative runner estimate transfers.
- [Negative Collatz steps by clone reassignment](https://github.com/eliottcassidy2000/math/blob/71befde10650bf3e5a7ccefa4d4a20c4bdcb7f67/05-knowledge/results/clone_clocks_negative_collatz_20261113/CLOCKS.md): the older one-edge change moves a clone between modules and obeys an affine rule on the exact H. A center flip neither moves a vertex nor changes a core edge; its two-flip difference can already be nonzero mod eight. The distinction prevents using the one-edge Collatz transport as an affine law on this whole cube.
