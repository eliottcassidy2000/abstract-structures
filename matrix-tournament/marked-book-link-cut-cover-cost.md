# Marked book pages: what a cover can and cannot repair

On a graph G, write L(v) for the link graph on N(v): each link edge corresponds to a triangle through v. A triangle is cyclic in an orientation only if at each corner its two other vertices lie on different sides of the in/out cut. For an ordinary k-sheet graph cover that lifts every base triangle to k triangles (equivalently every triangle has trivial monodromy), all the vertex links are unchanged. Therefore the number C of cyclic lifted triangles satisfies

    3C ≤ k Σ_v MaxCut(L(v)),

and more locally, for every nonnegative weight w(v), the sum over cyclic lifted triangles of their three base-vertex weights is at most k Σ_v w(v)MaxCut(L(v)). The local inequalities are often stronger than the averaged inequality.

## Sharp for independent-bank joins, even after allowing all covers

In a complete join of a triangle-free spine graph H to an independent bank W of size b, every triangle goes through exactly one bank vertex. Taking w equal to the indicator of the bank gives C ≤ k b MaxCut(H). Equal copies of the ordinary maximum-cut orientation attain that value, so after normalization *no number of sheets can improve the optimal fraction of cyclic pages* in this family. On a five-cycle spine the ceiling is exactly 4/5, uniformly in the bank size and the number of sheets, not merely a qualitative bipartiteness obstruction.

This complements the [sharp book-cap tradeoff](https://github.com/eliottcassidy2000/math/commit/89e5d60bc0ca53cf2309f4ab47423f24c6b9eae6) and [the three-cost separation](https://github.com/eliottcassidy2000/math/commit/2173fba1ec56252a17f1106301eaea2d209bb50a). It concerns counted triangles on the marked graph, not every cycle created in a tournament completion.
