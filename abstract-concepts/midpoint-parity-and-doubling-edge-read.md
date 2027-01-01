# A matrix entry becomes an edge of a permutation

[Green half-step and sharp error/erasure budget](https://github.com/eliottcassidy2000/each-problem/blob/fc49aa399be11500dfbf42a0878424a896be35b3/tournaments/lagrange-green-coordinate-mod-eight-half-step-and-erasure-budget.md). In a regular tournament the inverse skew operator on the zero-sum subspace, reduced modulo eight, returns the direct orientation and the parity of the directed two-step count. In a translation-invariant tournament on an odd abelian group, the intermediate points pair by reflection in the midpoint, leaving only that midpoint. One entry therefore reads the sign of the step and the sign of its half-step.

On antipodal step pairs, doubling is a permutation. The observation set is precisely an edge cover of its cycles. An odd-length cycle costs one more bit slot than its number of vertices. For example at order 23, eleven sign choices require six mod-eight reads. This is different from the 23-site square-sum construction: there the ordinary slot constraint forbids one bit pair, while here all four bit pairs can occur on a non-loop edge.

Precision is not a traversal of the cycle: even the full rational entry can miss the next half-step at order 17. The edge-cover lower bound is only for residues modulo eight, not all exact rational queries.
