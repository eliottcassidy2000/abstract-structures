# A marked DFS orientation hits every maximal line-graph clique

**Domain.** Finite simple root graph B, its line graph L(B), and independent false-twin blow-ups. A line-graph vertex is a root edge, and the root DFS marks the edge order and parent relation.

**Map.** Orient tree edges away from roots and nontree edges to ancestors, rooting each component at a leaf or a cyclic vertex. Join incident root edges in the line graph when one enters and one leaves their common vertex. For each directed root triangle, remove its resulting comparison at the deepest vertex.

**Preserved predicate.** The comparison graph is triangle-free and contains an edge of every nontrivial maximal line-graph clique. At a root star the edges form a bipartite cut and at most one is removed. A degree-two star that loses its only comparison was contained in a triangle and not maximal. Root triangles get exactly one or two retained comparisons.

**Tournament check.** A complete root gives a marked tournament by DFS: consecutive edges forward, longer edges backward, exactly one directed triangle per consecutive triple. The line-graph certificate needs the incident-edge map and the DFS parent marks, not just an unmarked isomorphism type.

**Consequence.** The triangle-free Ramsey guarantee yields Erdős #151 on this class and its independent blow-ups; the unrestricted result does not follow.

[Proof and labelled replay](https://github.com/eliottcassidy2000/math/blob/8a9379c2dcabd83febe917655f3b47d8c1040e3b/research/erdos151_line_graphs_dfs_triangle_free_clique_hit_20261213.md)
