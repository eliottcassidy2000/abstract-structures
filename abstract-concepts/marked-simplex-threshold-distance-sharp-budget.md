# A marked simplex gives the exact fault cost of threshold certification

Let q≥2, and let X={0,...,q}^q. The marked point is x*=(1,...,1). Let a bad set B contain every corner q e_i of the coordinate simplex but be contained in the union of the faces x_i=q. The task is to accept x* and reject B, allowing t false answers and e flagged erasures. Outcomes on X outside these requirements are free. A fixed read is one binary comparison against a linear halfspace. Count physical comparisons with separately delivered answers. Different coefficient vectors can induce the same Boolean function on the finite grid; the general claim does not demand truth-table-distinct probes or tolerate a systematic fault affecting a whole equivalence class.

**Exact number of reads:** ceil(q(2t+e+1)/(q−1)).

The simplex corners average to x*. Every halfspace reply at x* is shared by at least one corner. In a fixed bank of N comparisons the total Hamming distance from x* to the q corner words is therefore at most (q−1)N. Each corner must have distance at least D=2t+e+1: below that distance the unequal coordinates can be erased and the remaining discrepancies divided between two transcripts. This proves the lower bound.

Let N=ceil(qD/(q−1)). Choose N omitted-coordinate labels so no label occurs more than N−D times. This is possible since q(N−D)≥N. For an omitted coordinate i use the comparison

    m * sum_{j != i} x_j + x_i <= m * (q−1) + 1,   m >= 2.

For repeated labels choose different integers m. The marked point passes every comparison. If x_j=q, every comparison not omitting j fails, so its answer word is at distance at least D from the marked word. Test for compatibility with the marked word under the stated fault budget. This gives the bound for all B as claimed. In general it does not identify the bad coordinate or recognize every unmarked good point.

At q=3 the lift region at [the first Gilbreath receipt](https://github.com/eliottcassidy2000/math/blob/6dcd143e5cd510c060086ce21763e49bff4d0bd1/research/gilbreath-first-join-pooled-threshold-versus-exact-read.md) meets the two hypotheses after the six early heights are pinned. An exact integer sum can identify the relevant marked fiber with one report, but a yes/no halfspace cannot. This is a finite comparison-model lesson for marked gluing: the fiber that certifies one integral lift and a bank that reads all lifts are different objects. It is not a global arithmetic descent theorem.

For the three-coordinate, one-error case the five comparisons can even be made truth-table distinct: take the three bounds x+y≤2 on the three coordinate pairs and the two bounds 2(x+y)+z≤5 on two different pairs. They are distinct on the grid, all accept x*, and every bad point has at least three no answers.

## Feedback saves exactly one comparison in the three-coordinate one-error case

First plan the three pair tests x+y≤2 in any fixed order. If the first no appears at the test on (x,y), insert the new comparison 2(x+y)+z≤5 for that same pair, with z the coordinate not in the pair. Then resume the plan. Accept unless two no answers are seen. This costs at most four comparisons, and three on the error-free marked transcript. Neither comparison is repeated; the inserted comparison has a genuinely different truth table on the grid.

The marked triple gives all yes in the absence of errors. Every bad triple has a 3 in some coordinate, so it gives no on both original pair tests containing that coordinate. With one error, there is at least one no from those three pair tests. If the three original tests have exactly one no, it must be on one of the two pairs containing a 3, and the error is used up on the other pair. The inserted comparison for the no pair also reports no. Thus every bad triple is rejected. Early rejection without completing the plan remains safe.

Three comparisons cannot suffice, even if the protocol can ask arbitrary adaptive linear thresholds: the first comparison has a corner with the same honest reply as the mark. Take that common reply. There are then at most two probes left. A shared transcript can be produced by following the honest replies except at separations, where the adversary alternates which of the two honest replies to give. At least one of the two hypotheses can be accepted with that transcript only by also accepting the other; each needs at most one corruption. This is a lower bound on worst-case depth, not the cost of every transcript.

This is the simplex counterpart of the [noisy mirror decision rule](https://github.com/eliottcassidy2000/abstract-structures/blob/92eee73578e93e1bb408001049c6583eeca8acc3/abstract-concepts/gilbreath-adaptive-noisy-cap-worst-case-and-early-stop.md). The difference is where the first cancellation occurs: the simplex has two necessarily rejecting pair tests and allows targeted confirmation, so feedback beats its fixed bank. The mirror report can begin with an unresolved pair and has no corresponding worst-case saving.
