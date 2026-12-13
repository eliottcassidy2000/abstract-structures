# Erdős #600: bounded-gap extremizers cannot have small vertex separators

**Read-first inputs.** The [delete-and-clone proof](https://github.com/eliottcassidy2000/math/blob/4d75dacde56b33339fc41042a014f9552db8b34d/05-knowledge/results/erdos1033_600_triangle_degree_book_profile_and_clone_erdos_20261212.md) constrains degrees in a small-gap extremizer. The [Petersen repair atlas](petersen-farey-cap-two-minimum-deletion-trade.md) protects an old triangle budget by identifying where a new triangle can meet it. Instead of arranging saturated panels at a single edge, apply that protection to an entire vertex separator.

Write Fᵢ(n) for the maximum edge count when every edge lies in 1 through i triangles, and g=F₂(n)−F₁(n). Let δ,Δ be the minimum and maximum degree of a cap-one extremizer G. If G has a partition A,S,B with both A and B nonempty and no edges from A to B, put s=|S|, choose B as the larger shore, and set B′=B minus all neighbors of S. Then
```
g ≥ 2 min(|A|, ν(G[B′])),
e(G[B′]) ≥ [δ|B| − (δ+Δ)sΔ]/2,
|A| ≥ δ−s+1.
```
The edge estimate may of course be replaced by zero when negative. No local no-collision assumption on the actual host is needed, apart from the protected endpoints.

**Proof of the repair.** Each u∈B′ has no neighbor in either A or S. For every edge uv of a matching in B′ allocate a distinct anchor x in A, and insert xu,xv. The new spokes have no old common neighbor at all: an old neighbor of x lies in A∪S and an old neighbor of u or v lies in B. A triangle with two new spokes has to lie in one of the vertex-disjoint triples (x,u,v), so these are the only new triangles. The two inserted edges have one page each and the old matching edge gains exactly one page; every other old edge is unchanged. This proves the gain inequality at the same order. The number of vertices of B lost is at most sΔ. Counting old degree at B′ and charging edges from there to B∖B′ against the degree bound of the removed vertices gives the displayed lower bound. Any vertex of A has all neighbors in A∪S, giving the last inequality. Greedy matching yields ν(G[B′])≥e(G[B′])/(2Δ−1).

## Asymptotic consequence for the open problem

Along any hypothetical sequence of orders with bounded g, **every** cap-one extremizer has growing vertex connectivity. More precisely for all sufficiently late orders every separator has
```
s > min(δ/2, n/(32Δ)).
```
To check this, the degree payment is 3d(u)/2 for deleting u and its unsupported edges: each link is a matching. Cloning a maximum-degree vertex after that deletion loses at most two of its incident edges. The cited degree ledger therefore gives g≥Δ−(3/2)δ−2 unless all degrees are equal, when δ=Δ directly. Its averaged version gives Δ≤(3/2) average degree +g+O(1). Ruzsa–Szemerédi gives F₁(n)=o(n²); the [Behrend lower bound](https://github.com/eliottcassidy2000/math/blob/4d75dacde56b33339fc41042a014f9552db8b34d/05-knowledge/results/riemann_erdos600_all_caps_progressions_behrend_gap_20261212.md) gives F₁(n)/n→∞. Consequently Δ=o(n), δ→∞, and eventually δ≥Δ/2.

Now suppose s≤δ/2 and sΔ≤n/32. Then eventually s≤n/4, |B|≥3n/8, and δ+Δ≤3δ. The finite bound gives e(G[B′])≥9δn/64, hence ν(G[B′])≥9n/256. Also |A|≥δ/2. The allowed matching and anchor supply both grow without bound; the displayed same-order gain contradicts bounded g. Using the Behrend lower bound also gives δ≫n/Δ in this regime, so the n/(32Δ) term is the smaller one for large n.

This rules out small separators and disconnected modules as the source of a bounded first gap. It does not rule out highly connected hypothetical extremizers and does not resolve [Erdős #600](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean). The reusable marked operation is a three-vertex wedge with no possible old cross witness, rather than a degree sum or a triangle count alone.
