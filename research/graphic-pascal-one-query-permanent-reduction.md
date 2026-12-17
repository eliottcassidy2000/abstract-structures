# One total-count query recovers the entire graphic Pascal polynomial

[Shannon's graphic reduction](https://github.com/eliottcassidy2000/abstract-structures/blob/75539c0fd2f5053a118000f8531ac8e5fc85f631/abstract-concepts/affine-pascal-graphic-tjoin-and-permanent.md) extracts the permanent through polynomially many total-count queries. A longer series replacement reduces this to one query and retains simple Eulerian bipartite inputs.

Let G be the marked simple Eulerian bipartite graph for the old report enumerator F(z)=Σ f_k z^k, and let E be its edge count. Replace every edge by one path of even length l≥E+2, using private internal vertices, all unmarked. The replacement graph is simple and Eulerian, since original degrees are unchanged and each new degree is two. It is bipartite: put every old vertex on the same side, and alternate within each even path. Consistency, the nonzero mark, and the complement symmetry of the affine mask all survive.

An old edge is selected exactly if its entire replacement path is selected. There is one way to complete the path and B=2^l−1 ways to select a proper subset of its edges. Every component of a partial path meets at most one old vertex. It can therefore create neither an extra cycle nor a parity restriction on the old marked components; components consisting only of new vertices are unmarked. Conversely every cycle in the lifted report must trace a cycle of complete paths. Thus for the single queried total count C we get

    C = Σ_k f_k B^(E−k).

Each f_k is at most 2^E, strictly below B. So the base-B digits of C recover every coefficient directly, without interpolation. The new graph has O(E²) edges and the total count has O(E²) bits. Reading any desired digit is polynomial-time exact arithmetic. In particular apply this to Shannon's graph G*, constructed with two length-three paths per original edge: the digit at the perfect-matching degree of G* is 2^n times the original perfect-matching count. This proves #P-hardness of total count under a single-query polynomial-time metric reduction. Membership remains the forest and marked-component parity test.

Long paths are a way to price an exact count, not a claim about counting actual prime-wall reports. The old degree-by-degree witness count remains the same polynomial; the new board's one integer value keeps it by placing each degree in a distinct radix slot.
