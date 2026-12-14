# The worst Lucas cycle cut gap needs at least N−1 active bits

This sharpens the [simplex-cycle gap](https://github.com/eliottcassidy2000/math/blob/d497d00d2c826934c06852d6ca451444e26abd27/research/gilbreath_lucas_cycle_cut_gap_simplex_sharp_20261214.md). Let N≥4 be even, let N low prefix words carry the radius-zero Hamming metric, and write M>0 for their median price. Let C be the best cut charge, allowing fractional cuts. The sharp equality C=N M/(2(N−1)) holds **iff** every nonconstant coordinate is balanced and the N words are pairwise equidistant. In particular the gap requires at least N−1 nonconstant low bits. It can use exactly N−1 iff a real ±1 Hadamard matrix of order N exists. The dyadic Lucas cycle realizes that width with its ordinary binary simplex prefixes.

## Necessity and the two loss terms

For each coordinate let k≤N/2 count its minority. The average random perfect-matching weight is A=Σ k(N−k)/(N−1) and M=Σ k. Thus
```
 A − N M/(2(N−1)) = Σ k(N/2−k)/(N−1).
```
Every unbalanced nonconstant coordinate forces a strict improvement. Also C≥maximum perfect matching weight≥A. At equality all perfect matchings must have equal weight. Hold any matching on the complement of four chosen indices fixed and vary the three ways to pair those four. Their pair sums must agree. These four-index equations imply d_ij=a_i+a_j for i≠j: solve for a_1,a_2,a_3 using the first triangle and define a_i=d_1i−a_1 thereafter. The four-index equations with 1,2,3,i give the distances to 2 and 3; then those with 1,2,i,j give d_ij. With all nonconstant bits balanced, every word has the same total distance to the other words (N/2 per active coordinate). In the additive form this total is (N−2)a_i+Σ_j a_j, so all a_i are equal. Conversely balanced equidistant words make the average bound tight, and fractional matching cannot use more than N/2 edges in capacity units.

A quantitative witness needs only four named times. Let Q_max and Q_avg be the maximum and mean of their three pair sums. In a uniform perfect matching, those four pair internally with probability 3/((N−1)(N−3)). On that event replace their pairing with the best of the three, leaving the rest unchanged. Consequently
```
 C ≥ A + 3(Q_max−Q_avg)/((N−1)(N−3)).
```
Use any such tetrad, or add contributions from vertex-disjoint tetrads (each local repair is then independent of the others' choices). The terms supplement the cut-bank lower bound without treating the three mutually exclusive pairings as simultaneous tolls. This is the marked four-vertex pairing test; XOR remains the edge-prefix difference.

## Width and Hadamard equality

Discard constant coordinates and convert the remaining m bits to signs. The N×m sign matrix H has column sums zero, and its Gram matrix has diagonal m and constant off-diagonal. Its constant-vector eigenvalue is zero. Since m>0, its other N−1 eigenvalues are positive, and m≥N−1. At m=N−1, one obtains H Hᵀ=N I−J; appending an all-ones column gives a Hadamard matrix. Conversely removing the all-ones column of a normalized Hadamard gives the required balanced equidistant words.

Independent finite check at N=4: translate the first word to 0 and sort the remaining three, including repetitions. Across low widths 1–4 there are 956 nonconstant panels; five hit equality. Each one and only those satisfies the balance and equidistance tests. This is a structural result for symbolic pulse panels, not a claim that a prime prefix realizes or avoids the extremal gap.
