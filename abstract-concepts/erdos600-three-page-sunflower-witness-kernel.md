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


## Any fixed codegree k≥3: reconstruct from k−2 seed witnesses

The same deletion and packing lemma works at every fixed codegree. Write H_(x,k) for the distinct common-neighbor k-sets at hub x and L=4[g+3(k−2)]. For each (k−2)-set C⊂N(x), mark a set of at most L additional witnesses so that every member of H_(x,k) containing C uses at least one of those marks in its other two positions. Then
```
|H_(x,k)| ≤ (k−1) L² · binom(d(x),k−2).
```
For k=3 this is exactly the preceding bound. The two marked lookups save an entire power of the degree over counting every possible one-lookup (k−1)-set.

**Why the cover survives higher codegree.** Every common-neighbor set for a nonedge xy is independent in the original graph: an edge between two witnesses would have x and y as two pages. Thus, for C contained in such a witness set, the k−2 triangles rooted at x along the members of C are all distinct. Delete those whole triangles. None of their x-link partners is another witness for a y whose witness set contains C, by the same independence. The residual witnesses at each proposed xy are exactly its two outside C. A matching of residual witness pairs again provides distinct y; all lie in the neighborhood of any one fixed member of the nonempty set C. An independent half of these y allows the simultaneous x-spokes at cap two. The cost is exactly 3(k−2), so the residual matching size is at most 2[g+3(k−2)]. Endpoints of a maximum matching supply the claimed cover.

**Why two lookups reconstruct.** Fix any K∈H_(x,k), and for each (k−2)-subset C of K choose one permitted mark in K∖C. The k different (k−1)-subsets of K are vertices of a tournament: any two intersect in C, and the chosen mark makes one of the two (k−1)-subsets by appending it to C. Point the arrow toward that subset. A tournament on at least three vertices has a vertex with both an incoming and an outgoing edge (only one all-source and one all-sink can exist). Use the intersection for its incoming edge as the seed C; its permitted mark makes the intermediate (k−1)-subset. For its outgoing edge choose the corresponding (k−2)-subset of that intermediate set; the permitted mark for this second lookup lies outside the intermediate set and completes K. Count the seed (binom(d(x),k−2) choices), first mark (≤L), second core (≤k−1), and last mark (≤L). This is a tournament on missing witnesses used for reconstruction, **not** a tournament orientation of the underlying host.

This all-codegree version controls **distinct** witness sets with fixed k. At bounded g, its polynomial degree grows with k; it does not exclude typical codegrees growing with n, nor multiplicity of one witness set. The comparison to triangle-repair packing is an exact matching-to-witness transfer, not a solution of either Erdős #600 limit.

**Sharp as a pure witness-family constraint.** Greedily pack k-sets so no (k−2)-subset is used twice. Each chosen k-set excludes O_k(D²) candidates on D labels, so a maximal packing contains Ω_k(D^(k−2)) sets. Every core has a residual matching of size at most one. This shows that the exponent cannot be lowered by the bounded residual-link condition alone. The witness pattern itself can be realized at a cap-one hub: use one member from each pair of the hub link as the D available witness marks, introduce one independent y for each chosen k-set, join it to precisely those marks, and support each such join with a private triangle tip. No extra triangle uses a y or a private tip, since no two allowed witness marks are adjacent. This graph is not an extremizer claim; the private tips provide many other low-page contacts, so the realization demonstrates the limits of this particular test rather than disproving a stronger extremal restriction.


## Repeated signatures: count both relay roles

[Euler’s independent-layer model](https://github.com/eliottcassidy2000/each-problem/commit/ea46c6f849b9348153405b057dc84e0ac063ef3e) retains named induced link matchings. [The nonadjacent-center graft](https://github.com/eliottcassidy2000/math/commit/86fcffe4ec3b77aed8ef454a5e58f1eea94a0d16) shows that a bounded root witness palette imposes external contacts even when the entire class is independent: for each tip, all but O(g+|W|) donor pairs have at least three recipient marks. A Hall allocation matches two slots per donor to three per root pair, up to a deficit g+3|W|; the product of the two local relay degrees records the actual aggregate cost. Use these constraints as a test of whether an abstract independent boundary can live in a bounded-gap host. They do not bound the remaining high-codegree exterior.
