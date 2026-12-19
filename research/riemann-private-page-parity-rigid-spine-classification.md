# Classification of parity-rigid simple spines

The [named covariance sign criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/c4a6b37fad745ca50ed94f7f6e34c96f633cc5ae/research/euler-named-page-covariance-parity-criterion.md) reduces sign flexibility under independently tunable positive rewards to opposite-parity induced paths in the line graph. The [square with a pendant](https://github.com/eliottcassidy2000/abstract-structures/blob/5ca8eeba46dcaf568534749d7b6ad2b346e1eab1/research/riemann-private-page-bipartite-covariance-reversal.md) already shows that bipartiteness of the original spine is not the right classification.

**Theorem.** For a connected simple spine G, every pair of distinct named edges has a reward-independent strict covariance sign exactly in these cases:
1. G is a tree with any number of pendant triangles attached, each triangle meeting the rest only at its attachment vertex (the isolated triangle is included).
2. G is a pure even cycle.
3. G is the diamond or K4.

For disconnected G apply the list to each component; cross-component covariances are identically zero. This concerns independent positive rewards at all names, not the roots of the covariance as a function of a single common reward.

## Obstructions

An induced path in the line graph of length at least two is exactly an ordered simple edge path in the spine, with the named edges at its ends. Nonconsecutive edges must be disjoint. Extra edges of G not used in the path are immaterial. Named edges sharing an endpoint already have their length-one route, and that direct adjacency forbids any longer induced route.

- On any odd cycle of length at least five, choose two cycle edges with one edge between them. The two circular routes have opposite parity. Chords in G do not change the disjointness of the chosen cycle edges.
- If an even cycle of length at least four has an edge e leaving its vertex set, name an edge f on the cycle not incident to the attachment vertex. From e there are two simple edge paths to f around opposite sides, with line-graph lengths summing to the even cycle length plus one. Their parities differ.
- If all simple cycles are triangles, two triangles cannot share an edge: their union would contain a four-cycle. If a triangle has edges leaving from two distinct vertices, those edges cannot share their exterior endpoint (that would also give a four-cycle using the long triangle route). Name these two outgoing edges. The direct triangle side gives length two; the other two sides give length three.

Consequently, if a parity-rigid connected spine contains an even cycle C of length at least four, it has no vertex outside C. If C has a chord and length at least six, the two shorter cycles split by the chord either are both even, or are both odd. In the even case a shorter one has an edge leaving to an omitted vertex of C. In the odd case at least one has length five or more. Either contradicts rigidity. On length four the only chord options produce the diamond and K4. If there is no cycle of length at least four, the last obstruction forces every triangle to meet the rest at at most one vertex. Removing the two non-attachment vertices of every triangle leaves a tree.

## Sufficiency

On a bare even cycle the line graph is bipartite. The diamond line graph is a four-cycle plus one universal vertex; the K4 line graph is the complete tripartite graph with all parts of size two. In each of the latter two, a nonadjacent pair has only induced routes of length two. For a tree with pendant triangles, a route cannot pass through a triangle unrelated to its named endpoints, because it would have to revisit its attachment vertex. At an endpoint triangle a name incident to the attachment ends the route immediately, while the opposite edge is reachable in exactly one extra step, with two equal-length choices. Thus the unique tree corridor fixes the parity; any triangle-tail alternatives have the same length. Two names in the same triangle are adjacent and need no further case.
