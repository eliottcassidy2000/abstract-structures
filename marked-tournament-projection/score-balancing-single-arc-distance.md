# Exact single-arc distance to a balanced tournament score layer

Compare the [physical blue/black score transport theorem](https://github.com/eliottcassidy2000/math/blob/0dee06b84c470a709851f456c88864135502143a/research/heraclitus_blue_black_metagraph_exact_geodesic_to_balanced_peak_20261213.md) with [single-arc ascent](https://github.com/eliottcassidy2000/math/blob/5f47635178d91479530d1c91a043868709aa66ef/research/littlewood_tournament_spectrum_physical_flux_and_geodesics_20261213.md). Here a move reverses just one arc. Vertex names are retained, but the target orientation is free.

Fix a balanced target score vector t whose entries are k for n=2k+1, or k or k−1 in the required equal numbers for n=2k. Let d be the original outdegree vector and L=Σ_u(d_u−t_u)_+. Form a bipartite network of excess sources and deficit sinks: u has supply d_u−t_u, v needs t_v−d_v, and each ORIGINAL arc u→v across these two sets can carry one unit. Let F be its maximum integral flow. Then the exact minimum number of single-arc reversals to the prescribed score vector is

    2L−F.

In even order, minimize this expression over the balanced target assignments to get the distance to the maximum-triangle layer. The formula is not the distance to a specified tournament carrying those scores.

**Lower bound.** For any candidate target, the arcs on which it differs from the original, directed as they were originally, give an integral flow with divergence d−t. Decompose into L excess-to-deficit paths plus cycles. At most F of the paths can be length one, because those paths alone are a feasible flow in the specified bipartite network. Every other path costs ≥2 arcs. Thus at least 2L−F changes are necessary.

**Upper bound.** First reverse the F arcs in a maximal-value direct flow; their sources and sinks stay on the correct side of their target scores throughout. Then repeatedly choose an excess source u and a deficit sink v. For either balanced target convention, the current score at u is strictly higher than that at v. Either u→v exists, or there is a path u→w→v: if v→u and no two-step path exists, then v beats u and all of u's outneighbors. Reverse the path (one or two arcs). The score of w is unchanged at the end of the pair. Exactly L−F units remain, each costing at most two. The lower bound makes the construction optimal.

For odd n a shortest route can also be nondecreasing in cyclic triangles. The initial direct moves strictly increase them. On a two-step route choose u and v at maximum and minimum current degree. If d_w is greater than d_v+1, reverse w→v then u→w; otherwise use the opposite order. The step identity Δ=d_sender−d_receiver−1 makes both increments nonnegative and at least one positive.

**Sharp separation.** In odd order the physical-line distance on the merged metagraph is L. For n≥5 take singletons A and B and a regular middle tournament M of odd size n−2, with A→M→B→A. Only A has excess and only B has deficit, and the original arc points the wrong way, so F=0 and single-arc distance is twice physical distance. The obstruction is the direction of the available routes, not the score histogram or reachability topology.

**Finite check:** multi-source breadth-first search from the balanced layer, checked against this formula for every labeled tournament at orders 3, 5 and 6 (8, 1,024 and 32,768 states respectively). At order 6 all 20 balanced assignments were included in the formula's minimization.
