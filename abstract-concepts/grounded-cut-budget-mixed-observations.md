# Grounded cuts: repair a gauge and report errors together

**Input.** Pairwise XOR observations are invariant under global bit reversal; unary typed observations are not. Each query must come from explicit finite capacity at a carrier port.

**Move.** Add a fixed vertex to the pairwise query graph and encode each unary read as an edge to that vertex. Absolute code distance is now ordinary minimum cut, and the capacity of the fixed vertex is the maximal possible reversal distance. Do not first independently optimize the parity bank and then pay for all typed reads: their edges can cover the same small cuts.

**Exact transfer.** In the full marked Latin carrier there are six unknowns in three families, four distinct unary queries at each, and sixteen parity queries per cross-family pair. A grounded seven-vertex code achieves ceil(7d/2) for 2≤d≤24, with exactly d unary queries and six total reads at d=1. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/1ad40c6b67086c816b1f292ca1ef64e66da3b4e7/research/moore57-latin-grounded-parity-typed-optimal-readout.md).

**Scope.** Marked local bank with fixed owners; no reconstruction of a full Moore graph. If an exceptional integer read is used before owner matching, an extreme response also excludes the same-bundle matches. The middle response retains them, so that joint query is not equivalent to a typed grounding read.

**Adjacent.** [Joint gauge move](../concepts/gauss-joint-gauge-switch.md) and [parity-only Latin fault budget](https://github.com/eliottcassidy2000/math/blob/294e918bd48d0222f4ef87833c4c7f8d5ce981f5/research/moore57-six-star-latin-optimal-noisy-parity-read-bank.md).
