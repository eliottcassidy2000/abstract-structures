# Private-tip grids after triangle-clean deletion

- **Carrier:** a one-page graph, with the old triangles partitioning its edges.
- **Mark:** the named tip on every edge across a complete bipartite rectangle. The tips are distinct and no tip touches another vertex on either shore, although the tips may have edges between themselves.
- **Move:** when excluding a vertex, remove whole old triangles rather than orphaning their other edges; a neighborhood sampling step then finds another large rectangle with original tips.
- **Read:** [the packing bound](https://github.com/eliottcassidy2000/math/commit/b7ab79a019719af576c20f57efc558825e637d7f) yields n^(1−β−o(1)) vertex-disjoint grids with shores of order √log n and n^β for any fixed 0<β<1. [Hardy's parallel count](https://github.com/eliottcassidy2000/math/commit/7d5ea6c1ff87923e3b5db4646de1e3ec9fb6dc7d) gives one wider rectangle when the first shore is fixed.
- **Boundary:** the isolated-model spoke shift adds many edges, but in the actual cleared bounded-gap host each proposed spoke already has at least three pages. A repair needs either to retire exterior pages or use a different move. This is not the unrestricted Erdős #600 limit.

[The two-by-two cell has exact insertion ceiling six](https://github.com/eliottcassidy2000/math/commit/f2a18b9a16668d47fb4f9405ed0940d7cc7f5f7a): four cyclic spokes and both diagonals use no new shore edges, so repetitions pack on a bare grid. Internal page budgets forbid a seventh even if an exterior could supply supporting pages. This does not force exterior clearance in extremizers.
