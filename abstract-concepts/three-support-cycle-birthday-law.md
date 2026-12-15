# Three connected supports: from a Helly failure to a birthday law

**Status: exact in the complete unit-cost, squarefree comparison model.** [Proof and replay](https://github.com/eliottcassidy2000/math/blob/6ba0565a6a6e7b098c0ca826aee91f1a54302dd2/research/witt-three-primary-one-cycle-optima-and-birthday-law.md).

- **Input:** three named supports A, B, C meet pairwise but not all together. Mark each chart by its exact support membership.
- **Obstruction:** three pairwise-intersecting subtrees of a tree have a common vertex. Here a minimum support bank therefore has one cycle, with three marked pair blocks and optional singleton blocks between them.
- **Map:** root everything outside the cycle toward it. Along a parent edge the support membership may only grow. This separates the directed forest count into marked atom counts, with external parents in strict supersets.
- **Exact comparison:** atom M has n_M charts and e_M potential parents in strict supersets. Its contribution to the entire census is (n_M+e_M)^(n_M); the cycle-length tail is (n_M)_j/(n_M+e_M)^j. The factorization is a telescoping matrix-tree identity, not an independence assumption on inputs.
- **Countertest:** remove edges from the allowed menu or add a fourth support. Neither the symmetry in the parent choices nor the six-block cycle word persists automatically. A good next test is to constrain the cycle menu itself and keep the forest determinant separate.
