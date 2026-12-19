# Nested-partition minority capacity for adjacent runs

**Carrier and marks.** A multiset of vertices colored by nested coarse and fine partitions. An edge is legal if its endpoints share a coarse color but differ in fine color. Order is not retained. In one coarse block let m be its cardinality and M its largest fine-class cardinality.

**Exact law.** A maximal run can reuse the two incidences of every minority vertex, with one boundary vertex free. Thus its vertex capacity is B=min(m,2(m−M)+1). Sum (B−L)₊ over the coarse blocks for the exact number of available length-L edge-window starts in the best order. One order attains every maximum at once.

**Failure witness.** Equal numbers of A and A+q, for q>0, can be put into one long positive q-divisible run by alternation; putting equal values together leaves only one qualifying edge. The histogram cannot certify the actual order. Exact heights are fine marks, not just residues.

**Links and next test.** [Proof and finite consecutive-prime replay](https://github.com/eliottcassidy2000/math/blob/bc7714025b567a1b2b2f9d637bc863a1b6a2d6b9/research/weil-gilbreath-exact-histogram-capacity-for-modular-runs.md); compare [fixed-count shuffle](balanced-shuffle-midpoint-first-return-tiles.md), [Catalan matching budget](catalan-fibre-edge-loss-perfect-matching-budget.md), and [binary seam erasure](absolute-difference-seam-direction-versus-binary-erasure.md). Try adding the inventory of ordered adjacent pairs, which imposes an Euler-trail constraint between the sites used by consecutive edges. The all-order theorem is exact; the actual prime computation is finite.
