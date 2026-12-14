# Layered debt in a joint exchange

**Input.** Binary columns on a set of named comparison rows, a lower bound t_r on each row sum, a bank B of columns, and marked columns that cannot be removed. The row entries can themselves be XOR cuts of four-vertex tournament comparisons. Once the cut is read, keep its integer contribution; a double loss is not the same as no loss.

For a proposed removal set A and an addition set C disjoint from B, define the debt on row r as
`max(0, |A ∩ S_r| − (|B ∩ S_r| − t_r))` where S_r is the row's separator set. The exchange is legal iff every debt is at most `|C ∩ S_r|`. Only slack layers strictly below |A| contribute.

For two removals and two additions, first intersect the unused column set with every debt-two separator. Both additions must come from that common pool. For each tentative first addition in the pool, intersect with precisely the debt-one separators not hit by it; the survivors are exactly the second choices. For a one-slot repair, debts above one reject immediately. This identifies legal moves without building the entire exchange graph. If comparison thresholds vary, use slack rather than raw distance when naming layers.

**Lossless for the query, not for repeated reuse without updating.** After exchange, update the row slacks before computing the next neighborhood. Coarse compression may group rows with the same separator on the available columns, keeping their maximum debt; grouping by debt alone is not exact. All of these operations retain named pairs until the legality read.

**Exact witness.** [Mixed endpoint exchange census](https://github.com/eliottcassidy2000/math/blob/a4b3e79aad3f422d5f4e85ce28befd913a9c18cd/research/fermat_endpoint_203_neutral_pair_exits_20261214.md): no single neutral swap, three paired neutral swaps, one followed by a newly legal single swap. Thus accessibility by single swaps does not characterize legal paired moves. The [trimmed Fermat packets](https://github.com/eliottcassidy2000/math/blob/1d093f084ec958dcbae0d593ffb2493b12064a21/research/fermat_mixed_rungs27_to31_trimmed_packets_20261214.md) use the dual sign: correction removes excess from named upper-bound rows.

This is an exact gluing rule for a finite comparison budget, not a claim about realizing all row patterns or a height estimate over the integers.
