# Erdős #600: connected sharpness and stability for batch cloning on regular boards

Use the [one-page to two-page gap](https://www.erdosproblems.com/600), and start from the [same-order single transfer](https://github.com/eliottcassidy2000/math/blob/main/research/erdos600-same-order-clone-private-page-transfer.md) to simultaneous multiplicities. A one-page graph has exactly one triangle on each edge. Let r be the number of triangles at each vertex, so the graph is 2r-regular. Choose **k≥4** sites to retire and k other sites to duplicate, with no independence assumption. Keep the edges of the surviving base triangles by taking complete tripartite graphs between their surviving fibers. [Weil's batch ledger](https://github.com/eliottcassidy2000/math/blob/1b8f7270194a83174720945651246031e78df339/research/erdos_600_simultaneous_clone_delete_sharp_regular_barrier_20261214.md) proves that the maximum possible gain is bounded by
```
4 floor(k²/4) − rk.
```
Weil's bound is sharp over regular one-page hosts whenever r≥ceil(k/2). Below we prove **connected sharpness for r≥3** and a near-equality inverse bound. In particular **no such same-order clone repair can gain an edge with k≤r**, and k=r+1 is attainable as the first gain over this class when r≥3. This is a sharp restricted obstruction, not a bound on arbitrary edits or a solution of the extremal gap. The sharp examples need not be extremizers.

## Exact loss and what must remain marked

Write S for the duplicated sites, W for the retired sites, and (s_T=|S\cap T|) for each original triangle. Any new triangle projects to an old triangle, so an edge has exactly one or two pages, according to the multiplicity of its third base vertex. Surviving base triangles gain (2s_T+\binom{s_T}{2}), while every retired triangle costs three old edges. Inclusion–exclusion then gives the exact identity
```
gain = −rk + e_G(S) + 3(e_G(W)−T_G(W))
       − Σ_{T meets W} [2s_T + binom(s_T,2)].
```
Here (T_G(W)) counts original triangles entirely inside W. The intermediate identity is that the number of triangles meeting W equals (rk-e_G(W)+T_G(W)), since each old pair lies in at most one page. For nonregular hosts the same formula holds on replacing −rk by the sum of twice the triangle-degrees on S minus three times the triangle-degrees on W. In a one-site transfer an edge whose **only** page is the retired vertex cannot be restored by duplicating another old vertex: if that vertex already sees both endpoints, it was already another page. The simultaneous discount comes instead from several retired vertices sharing the *same* old triangle. Compare the [distinct-owner repair matching](https://github.com/eliottcassidy2000/math/blob/main/research/erdos600_legal_nonedge_matching_mutual_conflict_paths_cycles_20261214.md), which changes edge support rather than site multiplicity.

To bound the gain, (e_G(W)-T_G(W)≤\lfloor k²/4\rfloor): remove one edge per internal triangle, then apply Mantel. Also (e_G(S)≤\lfloor k²/4\rfloor) for k≥4. In a k-vertex graph with at most one page on an edge, a triangle meets at most k edges in total (each other vertex has at most one neighbor on it). If a triangle is present, removing its vertices gives the upper recurrence f(k)≤k+f(k−3); if none is present Mantel applies. The bases k=4,5,6 give 4,6,9, using f(1)=0, f(2)=1, f(3)=3. For k≥7 the recurrence is strictly below Mantel whenever a triangle is present. This proves the upper bound. At equality for k≥7, S and W each induce a balanced complete bipartite graph and no base triangle meets both.

## The same bound is sharp in connected regular hosts

Start from a complete balanced bipartite graph on k sites and give each edge a private triangle tip. The triangle-degrees are at most ceil(k/2), with some equal to one. Use Weil's ternary-coordinate regularization on copies indexed by ({0,1,2}^{r-1}), linking copies of each original vertex v along the first r−r_v coordinates, where r_v is its triangle-degree. A triangle cannot mix an edge within an indexed copy and an edge that changes the index. The result is 2r-regular and still has one page per edge.

Unlike the two-disjoint-host construction, this uses **one** regularization of the connected base. Every one of the r−1 coordinates can be changed at a private tip of triangle-degree one. Inside every index one can travel from any original vertex to that tip. Hence the entire lifted graph is connected. When r≥3, choose the marked bicliques S and W at two copy addresses differing in at least two coordinates. There is no edge between such addresses, so no old triangle meets both marked sets. Both sets have floor(k²/4) internal edges and no internal triangles. This realizes equality in the same bound without a disconnected host.

## Near the bound, both edit sets are nearly bipartite

Let (M_k=\lfloor k²/4\rfloor), and let δ be the shortfall from Weil's bound. For k≥7 assume
```
δ < M_k − k − floor((k−3)²/4).
```
Any triangle on a marked k-set would give an internal edge count at most (k+\lfloor(k-3)^2/4\rfloor), by the same deletion argument. The exact ledger has three nonnegative deficit terms, so this would consume more than δ. Thus both S and W are triangle-free. Write their Mantel deficits (D_S=M_k-e(S)) and (D_W=M_k-e(W)). Then (D_S+3D_W≤δ), and at most δ/2 triangles meet both sets.

A triangle-free k-vertex graph of deficit D is at edit distance at most 3D from a complete bipartite graph with each part within (sqrt{D+1/4}) of k/2. To see this, take the independent neighborhood A of a maximum-degree vertex, write d=|A|, and let B be the other part. If Q cross edges are missing, the sum of the degrees in B gives (2e(B)≤Q). Then
```
D = (M_k−d(k−d)) + Q−e(B).
```
It follows that (Q+e(B)≤3D), and the size imbalance bound follows from the nonnegative first term. Applied to both marked sets this gives **at most 3δ total edge edits**, plus the separate mixed-triangle bound. The membership and page constraints are counted before the clone move. This describes the only near-sharp batch geometries at that accuracy; it does not exclude larger or different graph surgery on true Erdős extremizers.
