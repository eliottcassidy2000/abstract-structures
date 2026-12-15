# Marked interval unions: a periodic saving in the read budget

**Input and retained mark.** Multiply Boolean clause factors (1 + a marked interval monomial) before taking parity. Retain the union of selected windows as a squarefree support; a total number of subfamilies cannot distinguish supports.

**Mechanism.** On a path, contiguous blocks of the union factor independently. For windows of width w, the parity of witnesses within a block is the parity of compositions of the distance between the forced first and last starts, with increments at most w. This is a period-(w+1) recurrence with exactly two occupied phases. A second operation packs the surviving blocks, charging at least one unused cell between blocks. Without this charge the admissible block lengths would not determine the maximal support.

**Exact cost.** For n≥w, a fixed XOR bank needs n reads; an adaptive bank saves the residue r=n mod (w+1) except at r=w, where it saves none. The [proof and finite replay](https://github.com/eliottcassidy2000/math/blob/ff76a2b6e19c35075b7826c76b86376bf19bb5de/research/gilbreath-sliding-window-exact-adaptive-xor-cost.md) use the [general earliest-endpoint optimality theorem](https://github.com/eliottcassidy2000/math/blob/787e5d233952563c24528c2900b7b03cedf2013d/research/gilbreath_all_interval_charts_optimal_adaptive_xor_endpoint.md). The four-vertex XOR cue is to retain witnesses until the marked union is known, not to identify two witnesses with none before gluing.

**Scope.** A baseline for comparing run-length separator charts. It assumes the chart, not a prime-gap cap, and does not prove that the actual Gilbreath wall has equal-width clauses or periodic spacing.
