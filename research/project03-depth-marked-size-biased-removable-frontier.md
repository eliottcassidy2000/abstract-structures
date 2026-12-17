# A marked removable read has uniform depth, but its depth changes the rare frontier

In the [removable-frontier law](https://github.com/eliottcassidy2000/abstract-structures/blob/be148124f249c3c1853991dc4332501d8419bca7/research/project03-removable-frontier-critical-cutoff.md), let R_d count removable reads on a binary tree of depth d. Draw uniformly from *pairs* of an optimal cover and one marked removable read. This size-biases covers by R_d. If J is the marked read's depth measured from the root, then:

1. J is exactly uniform on {0,...,d}.
2. Conditional on J=j, the frontier size has the law of 1 plus the sum of **independent** ordinary frontiers R_(d−1),...,R_(d−j).
3. If j/d tends to t in [0,1], the conditional Laplace transform at scale d² tends to
```
E[exp(−uR_d/d²) | J=j] → [cosh((1−t)√u/2) / cosh(√u/2)]².
```

This distinguishes where a rare reversible read sits from the [unmarked joint Gaussian/rare limit](https://github.com/eliottcassidy2000/abstract-structures/blob/87607150031f19ff54be843f3984ad6027b06fd1/research/project03-joint-rare-frontier-and-gaussian-internal-probe-law.md). It does not depend on an arithmetic orbit model.

For the uniform depth, delete the marked maximal cylinder. The resulting separating bank has one uncovered panel; reversing the operation means adjoining exactly one cylinder along that panel's root path. The depth can be chosen arbitrarily and uniquely on that path. For the conditional sum, first fix a particular cylinder at depth j. Every ancestor on its path must be unselected for the marked gate to be removable. At each such split both children must separately carry minimum covers, by the exact optimal-cover recursion. The side branches are therefore uniform and independent as physical choices, and contribute their entire removable frontiers. Inside the marked cylinder, the selected root is the only maximal read, contributing one. The fixed-cylinder law is identical for each cylinder at the given depth, so averaging over their positions changes nothing.

For the transform use the notation x_l=1−E[exp(−uR_l/d²)] for ordinary covers. The Euler scheme in the rare-frontier proof gives uniformly for 0≤l≤d that d x_l converges to w(l/d), where w(v)=√u tanh(v√u/2). Indeed the sum of all errors from the unfixed root probabilities is O(d^(−2)) before multiplying by d; the remaining fair recursion is a bounded Lipschitz Euler scheme. The conditional sum gives the product of (1−x_l) over d−j≤l≤d−1 times exp(−u/d²). Its logarithm tends to −∫_(1−t)^1 w(v)dv. Integrating yields the displayed formula. Thus marking a top gate suppresses the large frontier even in the size-biased ensemble, whereas marking a gate near a leaf retains its full truncated branching fluctuation.
