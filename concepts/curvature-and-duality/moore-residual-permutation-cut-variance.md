# Residual permutation matrices turn small graph cuts into integer discrepancies

**Carrier:** conditional degree-57 Moore graph, mass-50 equality, and the grid of cross-shore common neighbors. Each residual vertex marks a permutation matrix in the grid.

**Transfer:** summing the matrices over a residual cut and subtracting their common mean gives a balanced grid. Its squared norm is 15 times cut size minus the sum of the squares of crossing degrees. The integrality of grid counts imposes a lower bound r(50−r), with r the cut-side size modulo 50.

**Failure/isolation test:** bridge and three-edge cuts are excluded. A two-edge cut, if any, has a matching seam and carries only thirteen +1 and thirteen −1 grid entries in alternating cycles. Compare the graph alone, the projected incidence Gram matrix, and the integer grid: only the last supplies the rounding obstruction.

[Proof and conditional scope](https://github.com/eliottcassidy2000/math/blob/6ea4007e7aac72ffceae19a27cde5ba12d03c08a/research/fermat-moore-mass50-residual-small-cuts.md).
