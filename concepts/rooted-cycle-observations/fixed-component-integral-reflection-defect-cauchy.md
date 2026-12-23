# Fixed components determine an integral reflection defect

Sources: [S170 historical graph thickening](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/metagraph_topology/NOTE.md), [proved integral refinement and n=7 census](https://github.com/eliottcassidy2000/each-problem/commit/bfafbf9d312ecc29b1d24194e09b3795ef99aeb8).

**Object and move:** a finite connected graph (parallel lines and loops retained) with no-edge-inversion reflection. Contract fixed spanning forest and lift a multi-root quotient forest. Residual fixed-loop cycles give trivial Z modules; choosing one edge from each reflected connecting orbit gives one sign module per seam between fixed components, remaining paired cycles give free Z[C2] modules.

**Preserved invariant and repair:** the integral coinvariant torsion of graph H1 is (Z/2)^(c(F)−1) when fixed subgraph F is nonempty. To avoid sign summands, ensure F is connected, not just the full graph. The reflection-fixed empty case instead has one invariant generator and free module pairs. Rational eigenspace dimensions alone miss the integral split. A quotient mass frame is separately needed for spectral or determinant statistics, as in [signed-lift determinant](https://github.com/eliottcassidy2000/each-problem/commit/29ebd37021879f70fbe9af43f366fa29612b60bc).

**Smallest failure:** two fixed vertices connected by two swapped parallel lines; the difference cycle is sign and gives coinvariant Z/2. The actual complement-line metagraph's blue fixed graph is connected through order seven, verified, but no all-order connectivity assertion follows.
