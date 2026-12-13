# Exception signatures and the degree commutator

- **Carrier:** a one-page graph with one prescribed positive codegree for every nonedge off a marked exceptional set.
- **Mark:** a vertex's full adjacency signature in the exceptional set, not just its number of neighbors there.
- **Move:** commute the codegree identity for the adjacency square with adjacency. The exceptional remainder vanishes on old edges.
- **Read:** equal signatures force equal degrees; between different-degree classes, the cross adjacency matrix is additive in row and column, so its binary form must have identical rows or identical columns.
- **Test:** [the Erdős #600 benchmark proof](https://github.com/eliottcassidy2000/math/blob/9c8d04be2ddc7d65dc053576c680ef0e49c38a6f/research/erdos600_constant_codegree_exception_commutator_20261213.md) removes any single nonisolated exception. After repair, a spectral divisor bounds order at each fixed codegree above three, but vanishes for three, the codegree of the Petersen line-graph complement.
- **Boundary:** the real [low-positive-codegree matching reduction](https://github.com/eliottcassidy2000/math/commit/6071fd34e52f9cb722a069a6b2785331284ab8c1) permits zeros and varying positive codegrees. The benchmark is not a solution of #600.
