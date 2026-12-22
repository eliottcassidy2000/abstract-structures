# Exact weighted geodesics between arbitrary legal palettes of a triangle-free cone

Riemann's sink-to-source geodesic is a special case. Let H be any triangle-free graph, not necessarily bipartite, and cone it at a vertex c. Take any two legal NAE edge colorings s,t of the cone, with arbitrary changes to SOME spokes and SOME base edges. Each physical edge e has nonnegative flip cost w(e). Put F={v:s(cv) != t(cv)}. Define a dependency digraph D on F. For an edge uv of H with u,v in F and unchanged base color, create the arc i->j if changing only the spoke ci from s would make that triangle monochromatic. The two starting spoke colors necessarily differ, so there is exactly one such orientation.

**Exact length.** The shortest legal single-edge-flip path from s to t costs
```
sum_{e:s(e)!=t(e)} w(e) + 2 min_weight_feedback_arc_set(D).
```
The result covers even different prescribed initial/final base colorings, and covers nonbipartite H. It is about a standalone cone, not arbitrary edges attached to the base and not unrestricted #151.

## Lower bound

Order vertices of F by the first flip of their spokes. If an arc i->j points from an earlier to a later first flip, the unchanged base edge ij must already have been reversed when ci first flips: cj still has its initial bit, so otherwise that triangle would be monochromatic. Since ij is unchanged between endpoints, this requires at least two changes there. The arcs violating the order required by the dependencies form a feedback arc set; every directed cycle would otherwise be ordered strictly backwards throughout. All endpoint differences have to flip at least once. The two costs are on disjoint physical edge classes.

## Upper bound

Take an order on F minimizing these backward-order violations (equivalently min weighted feedback arc set by topologically ordering the remaining digraph in reverse). Before moving their spokes, reverse the unchanged base edges corresponding to violated arcs, and restore them after all spokes. Both ends of such base edges have different colors before either spoke changes and after both change, so these temporary flips are legal. Reversing the base bit reverses the corresponding local dependency, making every intermediate spoke step legal on all unchanged base edges. Unchanged base edges with at most one changing spoke are automatically legal, by endpoint legality.

Each changed base edge is flipped exactly once. Schedule it independently as follows:
- If no spoke changes, the spoke bits differ at both endpoints, so any time works.
- If one spoke changes, the pair is equal at exactly one endpoint. Flip the base during its unequal state.
- If both spokes change and start equal, they end equal in the opposite color; flip the base between the two changing spoke steps, when the spokes differ.
- If both start unequal, their intermediate equal bit needs the base to be its opposite. Flip the base before the first spoke or after the second accordingly.

No two base flips interact in a triangle of the cone: every triangle uses exactly one base edge because H is triangle-free. Hence the schedule is simultaneously legal everywhere. Direct BFS checked 768 sampled start/end pairs on five-site triangle-free links against the unweighted formula, including an actual detour.

For fixed base colors this connects [the forced flip closure](https://github.com/eliottcassidy2000/abstract-structures/blob/a8017be9aef9d5b64baf145f7966027342a69e7e/frontier/erdos151-exact-opposite-star-forced-flip-closure.md) to legal reconfiguration: with the entire base frozen throughout, a feasible endpoint change is attainable by single-spoke moves iff its induced dependency digraph is acyclic. If base moves are allowed but must restore, the formula gives their exact surcharge. It does not imply those base moves remain legal in a larger host where they belong to exterior triangles.

Archive splices: [asymmetric pendant reset rotations](https://github.com/eliottcassidy2000/math/commit/f02c07c3fbe4d43f61291d15658bf7d51ae44e7e) retain the legal order, [geodesic convexity of an invisible tournament cube](https://github.com/eliottcassidy2000/math/commit/2e43bb3ce6dbf56eb04157ba020c548c9b101e58) distinguishes Hamming coordinates from a constrained route, and [the two dodecahedral pencil lifts](https://github.com/eliottcassidy2000/math/commit/c50bdc4280e191516b3ee589cc3feb633c345923) keep a shared carrier fixed while switching its internal state.
