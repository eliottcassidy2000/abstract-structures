# Exact two-batch shared-edge erasure cost via marked degree covers

This extends the [complete-graph two-erasure calculation](https://github.com/eliottcassidy2000/math/blob/acb09ce3c84efaeec5d6850df3458a0f5f0ee79a/research/shared-edge-complete-two-batch-exact-two-erasures.md) and the [cycle/Petersen one-erasure analysis](https://github.com/eliottcassidy2000/math/blob/47a0c89bcd37b4fbc80a7462d509cece4af995b4/research/shared-edge-erasure-round-gap-cycles-and-petersen.md) to a uniform exact formula for testing any opening on **any simple graph** with any number of erasures. It is for the physical edge-read game: each rival marks its incident edges, and live zero excludes both queried endpoints. It is not a pooled XOR model.

Let the graph G have minimum degree at least e+1. Otherwise a vertex can have all its flags erased even with full feedback, so the game is impossible. Let A be the first queried edge set. For a vertex set U let (p_A(U)) be the number of A-edges touching U, counting an internal edge once. Let (\nu_b(H)) denote a maximum-cardinality simple b-matching in H: select edges once, with selected degree at most b at each vertex. Then the exact cost for this opening is
```
|A| + max over U with p_A(U)≤e of
       [ b|U| − ν_b((G−A)[U]) ], where b=e−p_A(U)+1.
```
Minimize this quantity over A for the exact two-batch optimum. In particular the **fixed** optimum is ((e+1)|V(G)|-\nu_{e+1}(G)). The residual graph for matching is always G−A, not G minus only the erased opening edges: even a live physical flag cannot be read again.

## Why the second batch is exactly a b-matching complement

On an all-zero opening, let W be its erased edges and U the set still uncovered. Each u∈U needs b=e−|W|+1 fresh distinct incidences, because the remaining erasures can delete b−1 of them. Each u has at least b available edges by minimum degree: every opening edge incident to u was erased.

For a lower bound charge b packets at each u to distinct incidences of the second bank. An edge charged at both endpoints saves one query, and the edges doing this form a b-matching in the residual induced graph. For sufficiency take a maximum b-matching on U. Two deficient vertices cannot share a fresh unselected edge, or the b-matching was not maximal. Finish each deficient vertex with arbitrary distinct unselected incident edges; every such new edge meets at most one initially deficient vertex. Therefore the number of extra edges is exactly the residual deficit and the lower bound is attained. A live one can always stop early with the rival answer; hence the all-zero/erased transcript prices the worst branch.

## Compress the adversary to a set of vertices

For a given uncovered set U, all its opening incidences must belong to W. If some erased edge does not meet U, making it live leaves U unchanged and restores one erasure to the tail. This never helps the reader. Thus an adversary need only use W equal to **all opening edges touching U**. Conversely every candidate U with this incidence cost at most e can be made uncovered by erasing exactly those edges; other vertices may become uncovered too, which can only make the tail harder. These two implications give the formula even without a closure test on U.

The matchings here live on precisely those vertices that still need repeated coverage; occupied, unqueried edges to resolved vertices are only singleton repairs. This is analogous to the [Erdős #600 matching ledger](https://github.com/eliottcassidy2000/math/blob/f07538b63faec38e54f40511f120c5f139d06a14/research/erdos600_low_codegree_repair_matching_20261213.md) keeping physical contacts, though the two optimizations are different and neither solves the other.
