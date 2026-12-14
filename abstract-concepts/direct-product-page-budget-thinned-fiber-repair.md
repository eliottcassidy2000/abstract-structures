# Multiplicative page budgets and a thinned-fiber repair

**Two moves.** Independent fibers over a graph with exactly one page per edge can be thinned to sizes one or two: every kept edge sees exactly the size of its unique old page fiber. A direct product, by contrast, multiplies common-neighbor counts coordinate by coordinate. Therefore replacing a single tensor factor by a one-or-two-page graph retains the cap-two bound at all orders.

**The seam that cannot simply be spliced.** In the 27-line graph a doily subgraph has exterior pages, so the internal 15-vertex patch cannot be copied unchanged. Replace the entire factor by a doubled then thinned doily on the same 27 labels, preserving all 45 internal doily edges and a controlled part of the exterior. The eight edge-disjoint triangles in the outside-clone graph bound what any bipartition can keep. The explicit repair keeps 103 edges and gains 12. Applying it in one tensor coordinate gives exactly the same gain ratio for a product whose every old nonedge otherwise has too many pages to insert.

[Construction and integer replay](https://github.com/eliottcassidy2000/each-problem/blob/d8d6a5522dc80fa80761dd15955166029e4092b9/erdos-600/schlafli-27-thinned-doily-factor-repair.md). **Row ledger correction:** the six outside overlap degrees on the a-side in the displayed labeling are 3, 3, 4, 4, 3, 5 (sum 22), not the prose list in that note. The labels, executable replay, all totals, and all proofs are unchanged.

**Scope.** The 27-vertex input is an actual cap-one extremizer, unlike the product powers which are not asserted to be extremal. The repair does not settle unrestricted Erdős #600. Keep the difference between local insertion impossibility, boundary-edge overlap, and a legal global rewire.
