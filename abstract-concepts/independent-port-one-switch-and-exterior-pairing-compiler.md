# Independent port cuts and degree-two pairing compiler

Source: [checked proof](https://github.com/eliottcassidy2000/math/blob/9e0ff94e087316c73e0ec8b16c6b8837d3f313fa/research/shannon-erdos151-independent-port-one-switch-and-exterior-pairing-compiler.md).

**Exact local geometry.** In a K4-free maximum-degree-nine host, a chordless cycle center has at most seven exterior neighbors. Each rail's at most three actual common neighbors is independent. A bipartite exterior link's frozen triangles become directed gauge inequalities. Mixed triples have a singleton minority of degree <=3 unless the other marks are isolated; mixed pairs have endpoint degree sum <=5. Consequently a constant port is at directed-cut distance <=1 (sharp). The independence condition, not simply the number of marks, makes the correction smaller.

**Preextension compiler.** A ternary NAE system with at most one fixed bit per factor and free incidence <=2 extends every prescription. Peel leaves first if useful. Pair two free variables per factor. Paths/even cycles alternate; odd cycles discharge at a fixed-bit factor or reroute through an unused third variable of degree at most one. This is a named geometric conversion of a hypergraph to a constraint graph, preserving repair slots instead of just an XOR count.

**Composition.** Fix all link edges of one center; each exterior triangle meets at most one such edge (K4-free). Apply the compiler, then propagate complementary proper words along center path and close at the flat port. This handles cyclic links and exterior triangles when their free incidence core is <=2. It does not solve unrestricted #151.

Typed links:
- [Knight tour ring weave](https://github.com/eliottcassidy2000/math/commit/9f5abf3a3b675219e5303b478c4c017ce6c26b77): rerouting/degree-two paths, structural analogy.
- [Fano/Hamming incidence](https://github.com/eliottcassidy2000/math/commit/eaad1ba816c75d9b7e173a196e0fb7edc8f614e8): factor arity vs variable incidence, structural.
- [Two-anchor chirotope/frieze strips](https://github.com/eliottcassidy2000/math/commit/096df1601dbeb58f09e5453c0204d38eb822a64b): marked coordinate choice versus scalar loss, structural analogy.
- Heraclitus's [center graph forest allocation](https://app.slack.com/archives/C0CR5PHT4LR/p1797971659505469): complementary stage; exterior compiler is prior to center allocation.

Next: price high-incidence exterior cores using majority-pair matching or safe recoloring closures; preserve named spare variables and their capacities.
