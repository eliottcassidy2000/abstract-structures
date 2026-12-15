# Pair checks suffice for joint free gluing, but not for best nonfree gluing

Use the [joint binary-shadow criterion](https://github.com/eliottcassidy2000/math/blob/a075b4893d09eb4a0cde27f5e82bf5ac78dbad07/research/bott-joint-diagonal-gluing-marked-shadow-radical.md). Keep the same low-two-bit labels, and let every other chart be obtained from a base p by adding 4 on a named even mask D_i. In the even binary quotient V=1^⊥/⟨1⟩, let q be its induced quadratic form and W the span of the masks. A common physical gluing with binary image of rank r is equivalent to a totally singular (r−1)-space in W^⊥.

## The exact pairwise test for free gluings

Suppose every pair of charts admits a common free gluing. In particular the base quadratic space is split. Comparisons with the base give q(D_i)=0. Comparisons between charts i,j give q(D_i+D_j)=0: adding 4 leaves q unchanged, and their difference mask is D_i+D_j. The polarization rule makes all D_i,D_j orthogonal, so their entire span is totally singular. It extends to a singular Lagrangian, giving a shared free subgroup. The converse is immediate.

This is the precise analogue of the [shared CRT sign](https://github.com/eliottcassidy2000/math/blob/4eddda5375d4a48eedb312faa3fa6fa26fc236c4/research/heraclitus_fermat_offset_bott_wedge_two_sided_collatz_rail_20261215.md): among nonempty subsets of {+,−}, pairwise intersection already implies total intersection. In both cases the compatibility predicate on a pair is essential; separate existence does not suffice.

## A first nonfree obstruction, already at six labels and three charts

Take p=(1,1,1,1,1,3), with p-sum 8. The quotient V has dimension 4 and is nonsplit since the mod-four imbalance is 4 modulo 8. Thus each chart individually has maximum shadow rank 2. Let D_1=e_1+e_6 and D_2=e_2+e_6, and form the two additional charts by adding 4 on the corresponding mask. Both masks are singular and have dot product 1, so they span a hyperbolic plane W. The complementary plane W^⊥ is anisotropic, by the Arf invariant, so with all three charts the maximum shadow rank drops to 1: the only shared type is Z/4×(Z/2)^4, with two lifts.

In each pair of charts, one nonzero difference mask gives a hyperplane of V. Every hyperplane of this nonsplit 4-space contains a singular nonzero vector: the restricted polar form has a 1-dimensional radical, whose vector either is singular or toggles the quadratic value of every vector under addition. Consequently every pair attains the individual best rank 2, with type (Z/4)^2×(Z/2)^2. This phenomenon cannot occur at four labels or fewer: a split four-label base is covered by the free theorem, and a nonsplit base has best rank one, whose all-ones shadow always lifts jointly. Two charts cannot distinguish pairwise from global existence, so three charts are also minimal.

This is different from the four-vertex tiling packet (1,1,1,5), where the rank-one obstruction is already visible in a single chart. Here the same rank-one shadow is forced only after a genuinely collective compatibility test.
