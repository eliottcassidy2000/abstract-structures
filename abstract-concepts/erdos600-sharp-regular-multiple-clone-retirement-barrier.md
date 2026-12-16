# Erdős #600: the sharp barrier for simultaneous clone-and-retire repairs on regular boards

Use the [one-page to two-page gap](https://www.erdosproblems.com/600), and extend the [same-order single transfer](https://github.com/eliottcassidy2000/math/blob/main/research/erdos600-same-order-clone-private-page-transfer.md) to simultaneous multiplicities. A one-page graph has exactly one triangle on each edge. Let r be the number of triangles at each vertex, so the graph is 2r-regular. Choose **k≥4** sites to retire and k other sites to duplicate, with no independence assumption. Keep the arcs of the surviving base triangles by taking complete tripartite graphs between their surviving fibers. Then the maximum possible gain is bounded by
```
4 floor(k²/4) − rk.
```
The bound is sharp over regular one-page hosts whenever r≥ceil(k/2). In particular **no such same-order clone repair can gain an edge with k≤r**, and k=r+1 is attainable as the first gain over this class when r≥3. This is a sharp restricted obstruction, not a bound on arbitrary edits or a solution of the extremal gap. The sharp examples need not be extremizers.

## Exact loss and what must remain marked

Write S for the duplicated sites, W for the retired sites, and (s_T=|S\cap T|) for each original triangle. Any new triangle projects to an old triangle, so an edge has exactly one or two pages, according to the multiplicity of its third base vertex. Surviving base triangles gain (2s_T+\binom{s_T}{2}), while every retired triangle costs three old edges. Inclusion–exclusion then gives the exact identity
```
gain = −rk + e_G(S) + 3(e_G(W)−T_G(W))
       − Σ_{T meets W} [2s_T + binom(s_T,2)].
```
Here (T_G(W)) counts original triangles entirely inside W. The intermediate identity is that the number of triangles meeting W equals (rk-e_G(W)+T_G(W)), since each old pair lies in at most one page. For nonregular hosts the same formula holds on replacing −rk by the sum of twice the triangle-degrees on S minus three times the triangle-degrees on W. In a one-site transfer an edge whose **only** page is the retired vertex cannot be restored by duplicating another old vertex: if that vertex already sees both endpoints, it was already another page. The simultaneous discount comes instead from several retired vertices sharing the *same* old triangle. Compare the [distinct-owner repair matching](https://github.com/eliottcassidy2000/math/blob/main/research/erdos600_legal_nonedge_matching_mutual_conflict_paths_cycles_20261214.md), which changes edge support rather than site multiplicity.

To bound the gain, (e_G(W)-T_G(W)≤\lfloor k²/4\rfloor): remove one edge per internal triangle, then apply Mantel. Also (e_G(S)≤\lfloor k²/4\rfloor) for k≥4. In a k-vertex graph with at most one page on an edge, a triangle meets at most k edges in total (each other vertex has at most one neighbor on it). If a triangle is present, removing its vertices gives the upper recurrence f(k)≤k+f(k−3); if none is present Mantel applies. The bases k=4,5,6 give 4,6,9, using f(1)=0, f(2)=1, f(3)=3. For k≥7 the recurrence is strictly below Mantel whenever a triangle is present. This proves the upper bound. At equality for k≥7, S and W each induce a balanced complete bipartite graph and no base triangle meets both.

## Sharp regular examples

Start from a complete balanced bipartite graph on k sites and give each edge a new private triangle tip. Every edge now has exactly one page, and all triangle-degrees are at most ceil(k/2). To regularize without damaging the biclique, use copies indexed by ({0,1,2}^r). For each original vertex v independently, link its copies along the first (r-r_v) ternary coordinates, where (r_v) is its triangle-degree. Each such coordinate makes disjoint triangles and contributes one to the triangle-degree; a triangle with both a within-copy edge and a between-copy edge is impossible because every between-copy edge joins copies of the same original vertex. The result is (2r)-regular, retains the induced biclique, and still has exactly one page per edge.

Take two disjoint copies of this regular graph, choosing S on the biclique in one and W on the biclique in the other. Both have (lfloor k²/4floor) internal edges and no internal triangles. No base triangle meets both sets. The identity attains the bound exactly. This separates a large coordinated multiplicity change from the earlier one-vertex repair; it does not constrain deletion-and-insertion trades that preserve order by a different operation.
