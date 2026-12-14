# Preserving the support mark changes the one-lie query cost

**Carrier:** the off-diagonal top-bit ambiguity of a rank-one dyadic Tate target in a fixed linked frame. On its support the physical edge bits are a binary cut; every outside vertex contributes a separate pendant bit. Retain the actual edge address, not just the dimension of the ambiguity.

**Exact adaptive price.** In rank g with support size t and z=g−t, one false answer costs exactly g+k queries, where k is least with k≥z and t−1≤2^(k+1)−2^(z+1)−(k−z). Add one query per visible erasure. For full support this is the binary one-lie information bound, attained by a schedule of decreasing cycle lengths. For partial support it separates ranks with the same number of possible matrices: in rank five the costs across support sizes are 9,9,8,7,7. [Proof, including the physical edge lower bound](https://github.com/eliottcassidy2000/math/blob/cddd062a8af9866e31f2e9a78410508098b5bd3e/research/fermat_tate_rank_one_adaptive_edge_queries_exact_one_lie_20261214.md).

**Mechanism.** Try a nonzero answer at the j-th closure on the zero branch. Each former bridge closed there gives a distinct eligible wrong edge, and the number of still-disconnected components accounts for the remaining free bits. That determines the closure capacity. Reserve the last positive-capacity closure slots for independent pendant bits. An odd cycle certifies the lie has been spent, so truthful chord bisection can finish.

Compare [the fixed cut-code banks](2026-12-14-dyadic-cut-code-noisy-edge-banks.md). This is a scalar edge-query result, not a new torsion comparison or a reconstruction of an absolute shtuka.
