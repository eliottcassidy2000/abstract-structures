# Dyadic period histogram of an affine prefix quotient

This is a standalone finite-dynamics consequence of the [moving-prefix affine quotient](https://github.com/eliottcassidy2000/math/commit/58218ba2d93810db06cfe2339d916d5d22e957e2). It does not concern the stationary Rule 30 center.

Let M be the k-dimensional read space of the quotient and W = F₂·1 ⊕ M its space of affine reads. Write Δ = F* − I, where F is the quotient update and F* acts by pullback on W. Let U_j = im Δ^(2^j) in W. Set C_(-1)=0. The complete orbit histogram is given by
```
C_j = 0                      if 1 ∈ U_j
C_j = 2^(k − dim U_j)        otherwise
orbits of length 2^j = (C_j − C_(j−1)) / 2^j.
```
In the original finite transfer each such orbit is a component with 2^(N−k+j) vertices and period 2^j, by the quotient theorem.

Proof: in characteristic two, (I+Δ)^(2^j)−I = Δ^(2^j). A point is fixed precisely when its evaluation on W kills U_j. A subspace containing 1 cannot be killed by evaluation. Otherwise its projection to M is injective and imposes exactly dim U_j independent affine equations, which are consistent because evaluation ranges over all of M's dual. Nilpotence gives only power-of-two periods. Subtract successive fixed counts and divide by orbit size. The U_j are nested, so inconsistency is an initial range of dyadic levels rather than an arbitrary set of gaps. This computation uses only repeated squaring and binary elimination, not state traversal.

## The complete full-tree count

For a full tree with 2^t last leaves and t≥2, there is a read q with Δ^⌊t/2⌋q=1. To see it in the indexing with the two scalar layers 0,1 followed by prefix layers 2 through t+1, start in layer 3. Select both sibling-pair reads over the two layer-2 children of a common layer-1 vertex. Their linear grandparent reads cancel, while their complementary phase labels leave the constant 1. Every later two-level lift is available because on the full tree the sibling-pair-to-grandparent map is onto: lift each selected old coordinate with one distinct sibling pair. Its affine difference equals the previous read plus an irrelevant constant. The top available layer is t+1. This supplies the asserted power by induction. All reads are killed by one more difference: the linear part drops two layers, layers 0–2 have no retained linear reads, and constants are killed.

Thus if P=2^j≤⌊t/2⌋, the constant belongs to im Δ^P and no point has period dividing P. For the first dyadic P>⌊t/2⌋, Δ^P=0. **Every** component therefore has the same period h=2^ceil(log₂(⌊t/2⌋+1)), not merely a marked component reaching the maximum. There are exactly 2^k/h components, each with 2^(N−k)h states. At depth 4, k=8 and h=4: 64 components of 2^26 states each. Depths 0 and 1 have no retained reads and just one component.

For general affine quotients the rank of the linear part does not tell the whole story: the identity and translation by 1 on one bit have the same linear part and different period histograms. The protected constant is the test, not an extra free state bit.

## Controls and archive paths

Enumeration of all 1,099 affine unitriangular binary maps in dimensions 0 through 4 checked the fixed-count rule against direct iteration for periods dividing 1, 2, 4, and 8. The general result follows from the evaluation argument, not the census.

* The [prime-exit Rule 90 clock](../abstract-concepts/gilbreath-genuine-prime-exit-dyadic-rule90-clock.md) is another setting where the source is a named constant, not a movable bit.
* The [Pascal decimation ledger](../abstract-concepts/pascal-decimation-rank-and-constant-mode.md) distinguishes retaining the constant mode from retaining rank.
* The [marked compensator trace–determinant](../abstract-concepts/marked-stabilizer-compensator-trace-determinant.md) separates previously protected reads from new information, analogous to taking the nested images before deciding which return times are possible.
