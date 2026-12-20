# Signed sector charts: exact query transfer and a native-stencil obstruction

The [explicit interval–corner isometry](https://github.com/eliottcassidy2000/math/blob/ff15ab8962a06b89fd8c8994e22d42efd31bc2ea/research/weil-elliptic-optimum-60-word-sector-isometry.md) and [Gauss's independent chart](https://github.com/eliottcassidy2000/math/blob/a5a2b06929842cd2419a0441f57652275693e372/research/gauss-elliptic-level11-interval-corner-isometry.md) identify two finite 60-word codes by permuting and complementing raw bits. Thus a query on either side can be simulated with one query on the other, correcting its response before proceeding. This transfers the [sharp interval budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/14f9892b412dea40594d0e498ac175c1a1974507/concepts/exact-vs-noisy-traces/elliptic-tournament-interval-arc-query-budget.md): exactly 20 fixed reads or 7 adaptive reads in the disjoint corner too.

In the labeled board (no reversal quotient), the [product decomposition](https://github.com/eliottcassidy2000/math/blob/fba8ead681dcb0e62203250ec4be984eaf179474/research/elliptic-level11-weighted-optimal-orientation-degeneracy.md) at price one now gives:

    H                  free bits    60-word factors    fixed   adaptive
    G                          7                  1       27         14
    C31                       31                  1       51         38
    C5                        37                  2       77         51
    trivial                  138                  2      178        152

A physical arc reads at most one factor coordinate. Fixed budgets add by restricting to pairs differing only in one factor. For adaptive additivity, on every query in a factor take an answer that decreases that factor's remaining worst-case decision-tree depth by at most one. Such an answer exists by the first-query minimax recurrence; the product candidates remain a Cartesian product, so all remaining depths must go to zero. Independent optimal trees attain the sum. This proof concerns raw reads, not arbitrary parity measurements.

## The exact limit of this transport

There are exactly 40·2^10 signed hypercube isometries from the interval code onto the corner. The degree-four centers and their coarse adjacency are intrinsic, so any such map induces a dihedral permutation on their 20-cycle. For the interval code all 40 actions are realized by rotating and reflecting native coordinates. After fixing every center, the coordinate permutation must preserve each of the ten masks {j,j+10} (each mask comes from a coarse edge). The ten independently chosen swaps give all 2^10 possibilities, and fixing a single center uniquely determines the XOR translation. Each choice preserves the two middle words on every coarse edge. Compose with either exhibited chart to get the count for cross-code maps.

**None** of the charts has linear part commuting with the native cyclic Rule-90 operator R=S+S^{-1}. A coordinate permutation commuting with R preserves the adjacency of the native 20-cycle and hence acts dihedrally on the ten unordered native opposite-coordinate pairs. For the interval centers the flip-pair sequence is 0,1,...,9 modulo ten; in the corner it runs 9,6,5,2,1,8,7,4,3,0 by the explicit chart, up to rotating or reversing the center order. The first pair transition (9,6) is not adjacent modulo ten. An affine sign gauge cannot correct this linear obstruction: subtract two inputs and the gauge cancels. This is a finite exact obstruction to reusing the *unconjugated* parity stencil, not a constraint on consecutive primes.

Archive hooks: circular-run contraction finds the two-boundary strip; signed-class complement identifies the valid involution but not the physical positions; Gilbreath's named first-mismatch card explains why preserving the local stencil is a separate requirement. Next test: compare the conjugated stencil with an actual prime-gap window only after fixing the rank marks and the boundary read.
