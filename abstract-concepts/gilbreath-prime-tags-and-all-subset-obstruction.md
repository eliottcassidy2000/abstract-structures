# Actual-prime Gilbreath tags and the limit of an unknown-subset sieve

Read with [complete triangles and odd phase marks](gilbreath-disjoint-triangles-odd-phase-colors.md) and the [archived one-direction hot-patch theorem](https://github.com/eliottcassidy2000/math/blob/486c9ac697dd2e4659dfa28f78b0569d7ce7d289/research/gilbreath_disjoint_staircase_odd_palette_obstructions_20261213.md). Keep three roles separate: interval address, comparison winner, and height. These are proved local statements, not wall persistence.

## Read an actual patch without prescribing its winners

For m≥2, H≥1 and any fixed odd squarefree wheel d, infinitely many blocks of m consecutive primes have a half-gap triangle whose cells exceed H, differ pairwise by more than H, and vanish mod d. A tagged squarefree modulus reads the source interval from one cell, or its comparison winner from that cell and its left parent.

Use [Lau, Theorem 1.5 and Definition 1.4](https://arxiv.org/html/2409.12819v2), r=2: from M=8m(m+2) candidate reduced classes modulo a squarefree Q, some increasing selection of m slots appears on infinitely many consecutive prime blocks. This is the distinct-slot case, not the shorter palette with repetition. Choose odd, distinct tag primes q_s>2(H+1)+1 off d. At q_s make slot s equal 1+2A, A=H+1, and every other slot equal 1; make all slots equal 1 mod d. CRT gives units modulo Q=d times the tag product.

Let F_ij be the cell from consecutive source primes P_i through P_j, inclusive. On a realized comparison branch it is (sum c_k P_k)/2, with sum c_k=0, support in [i,j] and extreme coefficients ±1. Each extreme comes from just one parent, so it survives irrespective of which parent wins. The tag at slot k reads A c_k; the first and last nonzero tags give the interval. Comparing different cells, some endpoint of one interval lies outside the other, and the difference reads ±A at that tag; likewise compare a cell with 0. The circular distance to 0 is A, proving both lower bounds. At the left endpoint the right parent contributes zero, so child equal to left-parent read means left wins, and child equal to its negative means right wins. Ties cannot occur on these patches. No full coefficient lift is needed for these reads.

Trial division verifies the consecutive block 25471, 25523, 25537. The half-gap triangle is 26, 7, 19. At tags (7,11,13) the cells read (5,4,0), (0,7,7), (5,8,6). The first coordinate confirms that the left parent wins. This example illustrates the read, not infinitude.

## No fixed mixed winner triangle survives every unknown subset of a large pool

Let m≥3 and s=ceil(log2(2m+1)). Suppose an ordered pool of distinct real numbers has at least
```
2(m-3)+1+(m-1)s
```
entries, and every m-subset, taken in order as prime-position inputs, has the same triangle of left/right/tie marks. Then that triangle is either entirely left-wins or entirely right-wins. Both cases are possible for arbitrarily large pools, by geometric gaps and reversal. We claim a sufficient threshold, not a sharp one.

Delete m−3 entries at each end. Every triple of the remaining core can be the first three entries of an m-subset by filling from the deleted right end. Thus every core triple has the same first comparator. It cannot be a tie: of four increasing entries, replacing the last member of the first triple while keeping its first two changes the right gap. (For m=3 the stated bound also has at least four entries.) Reverse the core if necessary to assume right wins for all triples. Write its entries c_0<c_1<..., and use the triple c_0,c_j,c_{j+1} to get c_{j+1}−c_0>2(c_j−c_0) for j≥1. Select c_0,c_s,...,c_((m−1)s). Its successive gaps grow by a factor greater than 2^s−1≥2m, because each new gap is greater than (2^s−1) times the span up to its left endpoint.

If successive positive gaps grow by a factor B≥2m, all of their ordinary forward differences through order m−2 are strictly positive. The last term of an order-t difference has coefficient 1; the absolute sum of earlier terms is at most the last term times (1+1/B)^t−1<1. Hence taking unsigned differences changes nothing, and every comparator wins right (the next signed difference is positive). If reversed, every comparator wins left. Since every m-subset was assumed to have the common mask, this determines it.

This locates a proof-strategy obstruction absent from the tag result. An arbitrary-subset existence theorem can still *give* mixed patterns, but once the pool is large enough, requiring the desired mixed pattern on **every** possible subset cannot force one. Prescribing a mixed actual-prime cone calls for control of which slots are occupied, or a further argument on the set of possible selections. The tag construction *reads* whichever selection and comparison branches actually occur; it does not choose them. Neither result says that a finite local patch can reach the prime-3 wall.
