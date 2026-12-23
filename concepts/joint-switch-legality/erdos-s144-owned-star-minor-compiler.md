# Owned stars give exact clique-minor legality

A subgraph of K_{m,n} contains K_{m+1} minor iff one full right anchor exists and the remaining right columns can be uniquely assigned to adjacent left owners so every left pair is witnessed in at least one owner's star. This is an exact union-mask compiler, not a subgraph test. At m=4 maximum K5-minor-free edges is 3n+1 for n>=4. For n>=5 extremality is one full anchor and at most two triple types. Planarity tariff 2n−4 and K5-minor tariff n−1 differ; K33-subgraph-free 4x8 triple bank still has a literal K33 minor by merging two right witnesses with the unused left vertex.

[Proof and exhaustive checks](https://github.com/eliottcassidy2000/each-problem/blob/28f2ac9d1f77d2b853285912d19e4d6485813205/graph-theory/erdos-named-02330-s144-k5-minor-four-shore-exact-deletion.md).
