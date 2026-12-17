# Marked turn charges can be a bounded endpoint collar

**Carrier:** directed-edge states of a cubic graph with a named perfect matching and an orientation on its complementary two-factor. **Marks:** label the two oriented-cycle incidences 0 and 2 and each matching incidence 1, with the two labels on an edge summing to 2.

**Move:** a turn's excess in the recursive stretch budget is one minus the unused label. This is exactly next-state label minus previous-state label. On an open string only the endpoints remain; on every closed string the sum is zero. In the binary-square-matrix/two-tiling chart its Laurent-weighted turn matrix is diagonal conjugate to the binary matrix.

**Failure test:** a permutation inserted at the middle seam commutes with the phase diagonal exactly when it preserves the three marked classes. A product may hide that mismatch, but not a universal comparison over outside matrices. Do not move from one marked tiling to an unmarked tournament class and assume the same cancellation.

**Scope:** a degree-two vertex has a line of even port states and requires no charged choice; cubic ports have rank two. The perfect matching gives an upper bound on the whole-depth stretch in the specified expansion, not a universal cubic minimax lower bound or a matrix multiplication exponent.

[Proof, Petersen replay, and archive links](https://github.com/eliottcassidy2000/math/blob/126e0ea114952d2b3b8a82eb5751be4e5bec5d42/research/petersen-four-thirds-collar-gauge-and-two-tiling-matrix-product.md).
