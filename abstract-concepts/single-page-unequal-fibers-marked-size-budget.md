# Unequal fibers share one size budget across all pages

- **Carrier:** a cap-one base with one triangle per old edge.
- **Mark:** retain a common size for each vertex fiber across every page through that vertex.
- **Move:** solve a separate tripartite mask for each page, but choose all fiber sizes under one total-order constraint.
- **Read:** on the 27-line base, sizes 2, 3, and 4 yield 969 cap-two edges on 81 vertices, exceeding the equal-size lift's 945. The exact subproblem with a single size-three mark contains both induced-edge count and marked-neighbor count.
- **Scope:** independent page masks compose because old edges have unique pages. The unequal assignment is a construction, not a global optimum or an unrestricted Erdős #600 result.

[Explicit assignment, local solver, and global codegree checks](https://github.com/eliottcassidy2000/math/blob/a1ce39b2230d089c33d0362d560f27487200c716/research/erdos600_unequal_page_lift_969_edges_at_order_81_20261214.md). Compare [the equal-size triple lift](single-page-triple-lift-local-mask-945.md).
