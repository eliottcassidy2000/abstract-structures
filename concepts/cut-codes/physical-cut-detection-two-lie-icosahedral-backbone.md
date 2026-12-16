# Cubic clean backbone with a two-error local finish

**Aliases:** two-lie physical cut detection; icosahedral backbone repair; disjoint endpoint residuals.

**Carrier:** degree-five icosahedral graph, G copies, null versus one nontrivial cut in one copy, at most two bad named edge readouts. A cubic spanning subgraph has 18 edges and edge connectivity three.

**What it preserves:** the clean transcript rules out every nonzero cut in each copy. With at most two positives, every surviving cut must be in the same one copy as all positives. The backbone does not determine the cut; up to three adaptive nonbackbone reads decide the class. Fixed reads must retain every five-edge star (30G).

**Exact lower test:** at a shortest clean transcript, change the final answer to one. On the saturated cubic backbone, the two endpoint singleton cuts each spend both lies on the transcript and retain disjoint unread two-edge supports. The clean input has one lie left, forcing three more reads in the worst case. The resulting adaptive budget is 18G+3.

**Scope and source:** [proof and replay](https://github.com/eliottcassidy2000/math/blob/b5f747df927216e72c3ca57fa8e5000ba30c2f38/research/heraclitus_icosahedral_cut_two_bad_reads_exact_many_bands.md). This is different from reading face parities with correlated edge faults or reading cells in a multiplication table.
