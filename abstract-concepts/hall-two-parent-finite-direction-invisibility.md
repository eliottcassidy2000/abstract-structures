# Any fixed finite bank of direction reads misses some two-parent Hall seams

The [breakpoint observation](https://github.com/eliottcassidy2000/abstract-structures/blob/eb2158176f4b4bfe9ece1b8ad34a012e9bb83476/abstract-concepts/hall-two-parent-seam-many-breakpoints.md) produces a physical boundary cost H_R(u,v)=Σ_(r∈R)|u−rv|, realized by one two-edge branch per positive rational r in the multiset R. Even a fixed arbitrary finite list of additional boundary directions cannot reconstruct this message without a bound on admissible ratios.

For a test with v=0 the read is just |R|·|u|. For every other test it is |v| times H_R(u/v,1). Choose a positive rational midpoint m in an open interval disjoint from all the finitely many test slopes u/v. Choose rational 0<a<b so m±b are still in that interval. Let R={m−a,m+a} and S={m−b,m+b}. Outside the chosen interval, the two terms have the same sign and their sum uses only the common total 2m, so every test read agrees. At (u,v)=(m,1) the costs are 2a and 2b and differ. Thus failure occurs with just two parallel branches, without any high treewidth or a nonbipartite guard.

**Numerical correction to the example in the breakpoint card.** For R={1,3}, S={3/2,5/2}, both witnesses also agree at (1,1); use (5/4,1), at which their costs are 2 and 3/2. The breakpoint argument itself is unchanged.

This obstructs fixed sampling of separator directions, not an extended linear program that retains the branch variables. It is distinct from preserving the exact scalar at a one-parent seam.

## Adaptive reconstruction costs linearly many reads

[Adaptive query bound](https://github.com/eliottcassidy2000/math/blob/ee947c059ba4287afb8dc1caf92f978971b172ec/research/erdos600_hall_two_port_adaptive_oracle_query_bounds_20261214.md): even on a defect-free K_(2,N) with known topology, an exact deterministic value oracle needs N−1 queries to reconstruct the whole trace. Run the adaptive transcript on fixed distinct knots, then move a pair inward across an untouched gap while preserving both moments. Same-sign directions and out-of-gap directions agree exactly. Value-plus-slope queries still need Ω(N), and intersecting the endpoint affine supports reconstructs the hinge list in O(N) such reads. A decoder that only minimizes a trial can bypass these bends; this is a representation/query bound, not computational hardness.
