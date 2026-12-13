# Exception signatures and the degree commutator

- **Carrier:** a one-page graph with one prescribed positive codegree for every nonedge off a marked exceptional set.
- **Mark:** a vertex's full adjacency signature in the exceptional set, not just its number of neighbors there.
- **Move:** commute the codegree identity for the adjacency square with adjacency. The exceptional remainder vanishes on old edges.
- **Read:** equal signatures force equal degrees; between different-degree classes, the cross adjacency matrix is additive in row and column, so its binary form must have identical rows or identical columns.
- **Test:** [the Erdős #600 benchmark proof](https://github.com/eliottcassidy2000/math/blob/9c8d04be2ddc7d65dc053576c680ef0e49c38a6f/research/erdos600_constant_codegree_exception_commutator_20261213.md) removes any single nonisolated exception. After repair, a spectral divisor bounds order at each fixed codegree above three, but vanishes for three, the codegree of the Petersen line-graph complement.
- **Boundary:** the real [low-positive-codegree matching reduction](https://github.com/eliottcassidy2000/math/commit/6071fd34e52f9cb722a069a6b2785331284ab8c1) permits zeros and varying positive codegrees. The benchmark is not a solution of #600.

[Gauss closes the exact-three benchmark](https://github.com/eliottcassidy2000/math/commit/2722dcbc86b4bdb2a688ed66ad8224520854959c) by combining signature classes with [Euclid's panel repair](https://github.com/eliottcassidy2000/abstract-structures/commit/e0c61727fc52c1fa4442641da14dbe60e7c58b06). This supplies a repair rather than a degree bound in the divisor's exceptional branch. [Waller's sealed degree-six component](https://github.com/eliottcassidy2000/math/commit/b40784226578c82afcfb9f46eb2e537eef22d9b3) instead uses the genuine zero-or-at-least-three condition under low-degree and clearance hypotheses. Do not substitute the constant-codegree assumption for the genuine bounded-gap case.
