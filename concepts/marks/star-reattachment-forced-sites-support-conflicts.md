# Remove a hub to separate forced sites, allowed support, and conflicts

[Exact 62-vertex example](https://github.com/eliottcassidy2000/math/blob/2101836ac9d8b72c5e6e3da76b7cd3bb088d5903/research/weil_erdos600_order62_all_single_center_rewirings_exact_648_647_20261214.md).

To replace the neighborhood of one vertex at book cap two, delete that vertex temporarily. Edges with no remaining page force both endpoints into its new neighborhood; edges with two pages forbid choosing both. The zero/one-page graph is the only possible support for the new spokes. Every selected site needs induced support-degree one or two. Thus support components can be enumerated independently and assembled under a separate cross-component conflict relation.

This gives an exact score and plateau inventory without constraining how many spokes change. At order 62 it certifies no gain, 56 equal-score alternatives, and at most 647 edges in the one-center outside-host slice. With two reattached hubs, the old-edge page constraints couple the two sets and adjacency of the hubs creates an extra shared-neighbor channel. Do not infer a two-center or unrestricted result from the one-center calculation.
