# Exact diameter of the full swap-ledger polytope
The diameter for n≥3 is binom(n,2), matching the [greedy upper bound](https://github.com/eliottcassidy2000/abstract-structures/blob/9d2198ddbf89fa518ca5426b75c64873fe3389b4/abstract-concepts/permutation-fence-ledger-diameter-bound.md). For n=2 there is a single vertex. The lower bound separates changes in the merge flag from changes in the named bridges.

On names 0,…,n−1, first take the ordered edges
```
01,12,…,(n−3)(n−2), 0(n−1).
```
For the target take
```
(n−2)(n−1),(n−3)(n−1),…,1(n−1), 0(n−2).
```
For n≥4 these tree edge sets are disjoint, so every route requires at least n−1 bridge exchanges. A bridge exchange leaves the entire partition flag unchanged, because it connects the same two current blocks.

A partition P maps to the subspace spanned by u_i−u_j for pairs in a common block, in the (n−1)-dimensional hyperplane of coordinate sum zero. The initial and target merge flags become opposite coordinate flags in the basis u₀−u₁, u₁−u₂,…,uₙ₋₂−uₙ₋₁: at rank i, the first flag spans the first i basis vectors and the target spans the last i. An adjacent priority swap changes at most one rank of the subspace flag.

For completeness, fix the target flag Q and assign to any full flag F a permutation π, with π(i) the first j for which dim(F_i∩Q_j)−dim(F_{i−1}∩Q_j)=1. The difference is the dimension of the image of F_i∩Q_j in the one-dimensional quotient F_i/F_{i−1}; it is nondecreasing with j. Summing these increments over i gives dim Q_j=j, so each j occurs once. If only F_i changes, only π(i),π(i+1) can change; they either stay put or swap. The target has identity π, while the initial opposite flag has reverse π. Hence at least binom(n−1,2) adjacent priority swaps are required. Adding the two disjoint operation costs gives n−1+binom(n−1,2)=binom(n,2). For n=3 the two-move graph is a hexagon and has diameter 3; the linked replay also checks this.

The proof uses the [ordered-tree adjacency](https://github.com/eliottcassidy2000/abstract-structures/blob/67f988022caf7a7bad00bf8e91a9e9ad9f7aa6e2/abstract-concepts/permutation-fence-ledger-simple-polytope.md) and the [partition flag geometry](https://github.com/eliottcassidy2000/math/blob/0c345fa53565f047a9088401b5c879a6be1e931a/research/nemenyi-permutation-fence-face-lattice-and-delzant-basis.md). The named bridge cost is invisible if only the flags are retained.
