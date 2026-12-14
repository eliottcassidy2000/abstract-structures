# A two-parent Hall seam has unbounded exact breakpoint complexity

The [one-parent Hall decoder](https://github.com/eliottcassidy2000/each-problem/blob/cbb7af30f21aa3aba62a940673acbaebbeb4f98e/erdos-600/sparse-hall-articulation-block-decoder.md) passes one scalar per articulation because the trial objective is globally even and homogeneous. Already on a **bipartite graph of treewidth two**, an exact message at two parents may require an arbitrary number of breakpoints. This is a limit of scalar or bounded-piece message passing, not a hardness result for bounded treewidth.

Take two boundary parents u,v and k interior parents w_i, with no other parents or exits. For arbitrary distinct positive rational ratios r_i, let the two exit rows at w_i be u+w_i and r_i v+w_i. At the leakage trial λ=0 the exact boundary value is
```
H(u,v) = min_w ∑_i (|u+w_i|+|r_i v+w_i|)
       = ∑_i |u−r_i v|.
```
The equality for each term is the triangle inequality, attained at w_i=−u. Hold v=1. The derivative increases by 2 at each r_i, so there are exactly k distinct knots. Their order and positions recover all the named ratios (with multiplicities if repetitions are allowed). The graph is K_(2,k); although its sign is switchable, arbitrary magnitude ratios remain visible on the separator. This example has a short extended LP, so it does not rule out symbolic messages with auxiliary variables. In fact a wholly bipartite host has an exact LP without *any* magnitude-gauge hypothesis: switch one shore and use the coordinatewise absolute-value contraction before normalizing the source.

The [guarded allocation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) keeps the block mark through inversion. Here the disappearing mark is not the child's total cost but the entire relative boundary ratio u/v. Keeping one parent's value, or keeping only the two coordinate-axis costs, loses the locations of all the knots: for instance r_i={1,3} and {3/2,5/2} have the same sum and count and agree on both axes but differ at (u,v)=(1,1).
