# Matching incidence as a physical permanent receiver

[S216 exact result](https://github.com/eliottcassidy2000/each-problem/commit/a81ab2899bf4e5cd8605c38874c87939a62ff032). Split a marked tournament's root neighbors into A (out) and B (in). Each matching of size j−1 in A→B becomes a chain of actual separators a_i,b_i between j visits to the root. Unmatched B vertices form prefix paths, unmatched A vertices suffix paths. Restriction recovers matching order and both exterior words, giving c_j ≥ (j−1)! times the weighted matching count.

In a balanced m by m cut, at the maximal possible j=m+1 every separator consumes exactly two vertices and exhausts the core, so c_(m+1)=m! per(C). This encodes an arbitrary binary square C without losing labels. Replacing root by transitive TT_k transforms coefficient bank into H counts via j! S(k,j) (ordered nonempty covers). A triangular inversion on m+1 actual readouts of order at most 3m+1 recovers permanent exactly.

Keep apart: S208 weighted spanning-tree determinant, S211 matching Fibonacci polynomial, S216 permanent readout. All are physical matrix/tournament translations, but use different graph objects and do not imply the same invariants.