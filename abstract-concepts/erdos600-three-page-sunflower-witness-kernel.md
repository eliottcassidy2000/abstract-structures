# Erdős #600: a small witness kernel for three-page nonedges

Start with the [triangle-deletion conflict graph](https://github.com/eliottcassidy2000/math/commit/61fc18433e36b7903f9919d8fa2b1a23bd2aabcc) and the [repeated-witness repair](https://github.com/eliottcassidy2000/math/blob/cd4f99d7aeed256a2f4a1d4ca06571e57ca5b9f3/research/hardy_erdos600_repeated_witness_link_repair_20261213.md). The latter handles already eligible one- or two-page spokes; a three-page nonedge first needs to lose a witness. The useful mark is its precise residual pair of witnesses, not the number three alone.

Let G have every edge in exactly one triangle, g=F₂(n)−|E(G)|, and s=g+3. Fix x. Form a simple 3-uniform hypergraph Hₓ on N(x): take the distinct sets N(x)∩N(y) of size three as y ranges over nonneighbors of x.

**Three-page kernel theorem.** For each a∈N(x) there is a set Cₐ⊂N(x)∖{a} of at most 4s vertices such that every triple of Hₓ containing a contains a member of Cₐ. Consequently Hₓ is supported on a directed graph of maximum outdegree 4s (each vertex of each hyperedge has an outgoing arrow to another vertex in it), and
```
|Hₓ| ≤ 32 s² d(x).
```
In particular at bounded gap one cannot have a growing sunflower of witness triples at a single marked witness with disjoint residual pairs. Repetitions of the same triple are not counted here; the result is a necessary local structure, not a bound on how many nonneighbors have codegree three.

## Proof: protect the residual pair

Let xab be the unique triangle through xa. The link graph of a among all its neighbors is a matching. For a nonneighbor y of x with witness triple containing a, it cannot also contain b: otherwise the old ab edge has both x and y as pages. Delete the three edges of xab. All surviving old edges retain their unique original page, and every proposed xy now has exactly the other two common neighbors, both ordinary neighbors of x outside {a,b}.

Consider the graph of these residual witness pairs. If it has a matching of size r, choose one y per matching edge (distinct pairs imply distinct y). All those choices y lie in N(a) in the original graph. Their induced graph is a union of edges and isolated vertices, so take an independent subset of size at least ceil(r/2). Add precisely the corresponding xy edges. Each gets its two old pages. The new edges all meet x and their other endpoints are independent, so no triangle uses two new edges. No surviving old edge is used twice: old spokes from x are disjoint by the residual matching, and all other supports join a distinct chosen y to its two witnesses in N(x). Thus the same-order gain is at least ceil(r/2)−3. It follows that r≤2s. Take Cₐ to be the endpoints of a maximum residual matching, a vertex cover of that residual graph of size at most 4s.

Put an arrow a→c for c∈Cₐ. In each witness triple choose one guaranteed internal outgoing arrow at each vertex. The resulting directed graph on those three vertices contains either a directed 3-cycle, or a directed 2-cycle with the third vertex pointing into it. With L=4s, ordered witnesses of the first kind number at most d(x)L² by choosing the first vertex and two successive arrows. The second kind have the same bound by choosing the outside vertex, its arrow into the 2-cycle, and the partner of that target. Every distinct triple appears in one of these two counts, giving the bound.

The conclusion complements, rather than assumes, strong saturation. It applies even if other missing edges have zero, one, or two pages. The obstacle for [Erdős #600](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean) is to rule out hypothetical extremizers where the witness triples concentrate in these kernels, repeat, or mostly have codegree at least four. Counting only the three-page candidate list cannot establish the open gap.
