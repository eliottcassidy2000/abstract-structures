# Powered-root Smith precision

Aliases: local observability cost; powered-node Newton ladder. Carrier: distinct units in one residue cluster of an odd p-adic DVR, with one coefficient per node.
Operation: take the first s samples of a simple exponential expansion, jointly indexed by the nodes, then replace every node by its pᵉ-th power. The same greedy Newton ordering works. The j-th Smith depth increases by je, with j starting at zero.
Preserves: characteristic-zero coefficient uniqueness, the number of distinct roots, and a shortest consecutive exact sample window. Loses: finite local precision in each Smith direction; for uniform coefficient recovery use the largest depth, not the minimum or determinant valuation.
Exact counterexample and scope: nodes 1,6,26 at p=5 still need three samples at stride 25, but seven digits do not recover all coefficients modulo 5; eight do. This is a local simple-root result, not a geometric gluing datum. [Proof and original Lean comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/be04b246e89bcce6c1f2e285798db97936e33953/sources/heraclitus-project03-powered-root-exact-smith-precision.md).
