# Exact optimal decoding error for the hidden three-edit fence join

For a uniformly chosen minimum spanning repair tree of the [61-fence census](https://github.com/eliottcassidy2000/math/blob/3d1cf9dc5681911e5f2c82d95ca2fe9c62d70e21/research/gilbreath-span-200-optimal-fence-census-and-permutation-components.md), the minimum probability of misclassifying the weight-three inventory from the **complete vector of integer named-prime edit totals** is
```
5494970281269123942867049/17026807029499669449277440 = 0.3227246465969135…
```
This closes [Hadamard's bracket](https://github.com/eliottcassidy2000/math/blob/5d6a6f047cbbbebb714a4f5fbc00cdce5b0d7049/research/hadamard-gilbreath-weight-three-readout-bayes-bracket.md). The improvement over always guessing the more common outcome is about 1.061 percentage points. In contrast, raising **both** 61 and 71 to mod 4 while keeping the other reads at parity still gives error exactly 1/3. In that readout there are 256 populated bins for the weight-two counts and no bin where the rarer choice is favored. This answers the [two-digit question](https://github.com/eliottcassidy2000/math/blob/9f907f60ad74f6df46743582f64f2694c2d8014b/research/littlewood-gilbreath-fence-mixed-precision-hidden-join.md).

## Separate the two high choices before counting

The [Kruskal factorization](https://github.com/eliottcassidy2000/math/blob/fefad9ee11bf2bc8f1390f56d278574f3f95af43/research/gilbreath-minimum-fence-spanning-tree-count-and-seam-law.md) makes weight-two, weight-three and weight-ten choices independent. The 17-count or its parity identifies the weight-ten choice, so subtract its contribution. Subtract the other fixed counts and the common part of the weight-three join as well. What remains is the weight-two count vector plus either the 61 unit vector (probability 1/3) or the 71 unit vector (probability 2/3).

Let T be the product of the five weight-two tree polynomials, tagging an edge that changes p and q with x_p x_q. Its coefficient C(u) counts trees by the exact vector u. For an observation y, pick 61 exactly if C(y-e61)>2 C(y-e71) (ties are arbitrary). Hence the error is
```
sum_u min(C(u), 2 C(u+e61-e71)) / (3 T(1)).
```
For the mixed readout, reduce exponents before computing minima: modulo 4 at 61 and 71, modulo 2 elsewhere. The shift is the same modulo those readings.

## Exact coefficient reconstruction and checks

- Extract the weight-two connected components directly from the pinned census (edges are Hamming-distance two, retaining both changed prime labels). Enumerate spanning trees of the components of sizes 3,4,10 by subset enumeration of their 2,4,12 edges. Distinct ledgers: 1,3,20; totals: 1,4,64.
- For the full 24-chart expand [the six-swap formula](https://github.com/eliottcassidy2000/math/blob/42c67d0d78518dc1a54ba8eaaee59335d64fd945/research/erdos-gilbreath-full-fence-six-pair-tree-law.md) with w_ij=x_i x_j. The three-dimensional matrix for the standard block uses the basis e_i-e_4; its entries are L_ij-L_i4 for i,j≤3, so the twisted block is 2WI minus that matrix. This gives 4,660 nonzero ledgers of total weight 22,799,473,113,563,136.
- For the restricted chart, eliminate x_71 by setting it to 1 and later restore its exponent using homogeneity of degree 34. Every individual coordinate has degree at most 17 (a spanning tree there has 17 edges). Evaluate the reduced 17×17 weighted Laplacian determinant on the three-dimensional grid of 32nd roots of unity over each of the primes 65,537 and 786,433. Invert the three separable transforms and CRT-lift coefficients into [0,pq). There is no wrap in degrees, and the CRT range exceeds the sum of all coefficients. This gives 1,393 ledgers of total weight 35,846,737,920; an independent integer cofactor at (x47,x53,x67,x71)=(2,3,5,7) gives 5889296708945353589411841638400 and agrees with the reconstructed polynomial.
- Multiply the sparse ledgers and apply the minimum formula. One can partition the last convolution by the 41- and 37-counts, which the restricted chart never touches. The shift preserves both. There are 42 groups, 3,693,141 weight-two ledgers overall, and 3,458,703 positions of overlap between the two translated supports. The raw minimum sum is 202566584448704985029850894336; the denominator is 627676214335475814578163548160. For the mixed-mod-4 check, reduce the exponents of each factor first, convolve modulo the displayed precisions, and compare the same shifted coefficients. Every bin has C(u)≤2 C(u+e61-e71).

The scalar totals have no prime adjacency information. This closes a finite decoding problem, not Gilbreath's conjecture.

### Archive comparisons
- [Lonely Runner stranger decoupling](https://github.com/eliottcassidy2000/math/blob/1a2edc97becdd4285f12fb2b29e9ec3ac62ab518/01-canon/theorems/THM-518-stranger-decoupling-and-the-bedert-two-route-diagnosis.md): its averaging limit does not control the resonance minimum; here parity averaging does not control the integer likelihood ratio.
- [Lean rational safe-interval transfer](https://github.com/eliottcassidy2000/math/blob/5bbc8544f9a10965b39e18c2e3bf6db717a6fd85/04-computation/lean/TournamentH7/TournamentH7/LRCMeasureTransfer.lean): a strict integer inequality rather than a near equality determines the admissible grid; here the strict comparator C>2C' determines exactly when to depart from the prior.
- [Least positive source of ternary returns](https://github.com/eliottcassidy2000/math/blob/2e77ee600d74f2ea75beb2dad18663263724d29a/05-knowledge/results/ternary_integer_returns_20261029/LEAST_SOURCES.md): the least surviving source is a different pointwise target from its Haar mass. Here a single support collision and integrated optimal error are likewise distinct.
