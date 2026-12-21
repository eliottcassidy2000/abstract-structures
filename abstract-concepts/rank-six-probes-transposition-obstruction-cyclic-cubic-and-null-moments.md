# Rank-six probes: transposition obstruction, cyclic cubics, and null moments

Scope: the complementary binary trilinear corner of a putative seven-probe witness. This does not settle existence of the witness or any automorphism-tower stabilization question.

## Every transposition is excluded

Write the tensor as T on three six-dimensional spaces. The initial passing criterion gives rank five at every nonzero contraction on the first leg and bijective right and left null maps. It implies the same on both remaining legs: e.g. at a nonzero second-leg point, the nullspace on the first side has just one nonzero vector, the inverse right partner, and the other side therefore also has corank one. Likewise for the third. The zero-pair relation for any two legs is a bijection on nonzero points.

The [trivial leg-preserving autotopism theorem](https://github.com/eliottcassidy2000/math/blob/e4a2f0c0e684b1e03c698910caf9d5f48bfefb4a/research/hadamard-rank-six-probes-no-fixed-free-jordan-involution.md) makes the map from the leg-permuting symmetry group to S3 injective. A lift of a transposition has square one and can be written after transporting the two swapped charts as T(v,x,y)=T(gv,y,x) with g²=I. For any a with (I+g)a nonzero the slice there equals the slice at a plus its transpose. That is alternating, contradicting rank five. Hence g=I.

Now T is symmetric in the last two variables. The diagonal map x -> T(-,x,x) is linear, and is onto: a nonzero annihilator would give an alternating first-leg slice. In particular it is injective. But the zero-pair map on the two swapped legs is an involution on 63 points and therefore fixes a point x. This gives T(-,x,x)=0, a contradiction. Compare the [fully symmetric chart obstruction](https://github.com/eliottcassidy2000/math/blob/0260349b084995ce25a6e23fbd3fd21117e279a0/research/euler-rank-six-probe-no-symmetric-three-leg-chart.md); full symmetry is not needed.

It follows that the full group is 1 or C3. A 3-cycle has cube one and its three isomorphisms compose to identity, so transporting the chart along the cycle makes the action a plain cyclic shift. No genuine twist survives in this linear model.

## Reduction for the cyclic-only branch

For a cyclic tensor let f(x) be the partner such that T(x,f(x),-)=0, with f(0)=0. Cyclicity gives f³=I and the other partner is f². Put P(X)=T(X,X,X) as a **formal** cubic, not a Boolean reduction. Then (partial P/partial X_i)(x)=T(x,x,e_i); this vanishes for all i exactly when f(x)=x. The number of nonzero binary singular vectors is consequently divisible by three.

A cyclic tensor has 76 binary coefficients: six constant-index orbits, thirty repeated-index orbits, and two orbits for each of the twenty distinct-index triples. The diagonal records 56 coefficients of the formal cubic (both orientations of each distinct triple contribute to the same monomial). Every formal cubic occurs; its lifts are a 20-dimensional affine space, differences being alternating 3-forms. Thus the singular-point test can reject the entire fiber before searching any lift. The polar alternating 3-form of P is A=T+T with one transposition. For x in the radical of A, T(x,-,-) is symmetric, so f(x)=f²(x), which forces f(x)=x. This is an additional cubic-level rejection test. No cyclic witness is asserted.

## Null-moment filter for the fully asymmetric search

For any passing corner, in a fixed basis let the two null maps at a given leg be f,g with zero sent to zero. The contraction matrix M(v) has adjugate f(v)g(v)^t over F₂ (unique nonzero scalar); at zero both sides vanish. Every entry has Boolean degree at most five by the cofactor formula. Summing over all 64 v therefore gives the zero matrix. Use this identity for all three choices of contracted leg. If h is any pairwise null correspondence viewed as a permutation of the whole six-space, this implies sum_x x h(x)^t=0: choose the third leg to contract and change variables using one of its null bijections.

All coordinate functions of h have degree at most four. In fact balance kills the top degree-six coefficient, while summing x_i h_j(x) kills the degree-five coefficient on the five variables other than i, once degree six is zero. A linear h is impossible: identify the two charts along h, then T(x,x,-)=0 implies all slices on the third leg are alternating, contrary to rank five. Thus every pairwise correspondence (both directions) has degree in {2,3,4}. Tests do not use either read border and can be run before fitting a tensor. For a prescribed pair of null tables, the prescribed zeros are linear constraints on tensor entries; rank five and the two linear border checks must still be tested on any survivor.

## Three archive parallels

- [Petersen pentagon/pentagram census](https://github.com/eliottcassidy2000/math/blob/63c2393c477079a2888ee62fe10928ef43b5e6ee/05-knowledge/results/double_five_pentagon.out): retain the orientation and action, not only the undirected cycle-size list. Here an order-three orbit can be read in either direction, and the two directions are different null maps unless the orbit is fixed.
- [Two Mondrian seam registers](https://github.com/eliottcassidy2000/math/blob/b71447693d8e6bb941363c1cd836f52ca1bcef89/research/mondrian-fixed-seam-integrality-polynomial-bit-algorithm.md): validate a candidate by matching named interfaces before testing the whole realization. Here the two seam registers are kernel tables; the cofactor sum checks an exact compatibility before attempting reconstruction.
- [Zeckendorf helix / transfer spectrum](https://github.com/eliottcassidy2000/math/blob/4f7305781218386182a680f7e11c0bd2b45408a9/05-knowledge/results/helix_zeckendorf_eigenvectors_s90.out): the cubic eigenvalue equation compresses the recurrence but does not name a state. Here a formal cubic preserves diagonal singularities yet discards twenty orientation bits. These parallels are proposed transfers of proof methods, not identifications of the underlying objects.
