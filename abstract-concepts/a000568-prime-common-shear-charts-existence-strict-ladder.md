# Exactly when the common elementary/extraspecial shear chart admits a prime tournament

**Direct constructive theorem, independent of evaluating the recurrence.** Extends [our all-rank common-action recursion](https://github.com/eliottcassidy2000/abstract-structures/blob/743301ecab04acf8f3dc6d04179cb36a0de138b6/abstract-concepts/a000568-common-elementary-extraspecial-shear-prime-recursion-all-ranks.md), [Riemann's p³ common intersection](https://github.com/eliottcassidy2000/math/blob/edc685891a75cdb204592e03bbd4c3a3fbb60962/research/riemann-a000568-common-abelian-heisenberg-prime-tournament-intersection.md) and [Euler's biregular center obstruction](https://github.com/eliottcassidy2000/math/blob/7b6e2c7aa235c4b18196c398ac90e5d398f6d6d4/research/euler-a000568-biregular-forced-module-criterion.md).

Let p odd, X=F_p^a,Y=F_p^b,Z=F_p, b>=1. The full shear family (x,y,z)->(x,y,z+f(y)) with f all linear forms on Y acts alongside elementary translations. Its common invariant tournaments admit a prime board **if and only if a>=1**. In the extraspecial bilinear charts, a is the right-kernel dimension of the chosen cocycle C, and b the rank. Thus a positive nullity, not the abstract isomorphism type or elementwise cycle index of either regular action, is exactly the existence criterion.

If a=0, all nonzero y fibers are z-independent, so every coset of Z outside Z has constant orientation from Z. Hence Z is a proper nontrivial subgroup module in every common board.

## Explicit prime board construction for a,b>=1

A translation and shear invariant board is an odd sign function f on nonzero V. On y!=0 it ignores z. Choose bases x_1,...,x_a of X and y_1,...,y_b of Y. Prescribe only the following profiles:

- For each x_i, on (x_i,0,z) take any nonconstant sign function of z, with the opposite sign on (-x_i,0,-z).
- On each selected y_j choose a nonconstant sign function g_j(x)=f(x,y_j,0), with the opposite sign on (-x,-y_j,0). Require g_1 to have no nonzero additive period in X. For example take g_j positive at x=0 and negative at every other x, for all j.

All other legal signs are free. There is no inconsistency between these prescribed profiles: p is odd, distinct basis vectors are not negatives, and the y=0 and y!=0 layers are disjoint.

Suppose K is a nontrivial proper subgroup module. Translation invariance makes the module through zero a vector subspace, and the strong-module argument for vertex-transitive tournaments makes it stable under the shear stabilizer. A module requires f to be constant on each coset of K outside K.

- If K does not contain Z, shear stability forces K into X+Z and projection to X is injective. Choose a nonzero v in K with x-projection h!=0. The cosets through y_1 are outside K. Translation by v there changes g_1 at some x because g_1 has no period h. Contradiction.
- If K contains Z, each selected x_i must lie in K: otherwise the coset through (x_i,0,0) sees both signs of its z-profile. Hence X+Z is contained in K. Since K is proper, at least one basis y_j is missing from its image in Y. The coset through this y_j lies outside K and the arbitrary x variation within that coset sees both signs of g_j. Contradiction.

Thus every completion of the prescribed profiles is prime. For fixed profiles this gives at least 2^(log2 B(a,b)-ap-bp^a) distinct marked prime boards, with total B(a,b)=2^((p^(a+b)+(p-1)p^a-1)/2). One may multiply that bound by the number of allowable profile choices. An aperiodic profile on X exists by the singleton construction; its exact number is sum_{k=0..a} [a choose k]_p (-1)^k p^(k(k-1)/2) 2^(p^(a-k)), by Möbius inversion over its subgroup of periods.

## Strict chart ladder

Take a nested chain of right kernels X_a; the shear groups decrease as a increases. At each step the invariant board families (and their prime subfamilies) are nested. For any a>=1, choose a basis of the new X_a with one vector in X_a\X_(a-1). Its required nonconstant z-profile violates invariance under the previous larger shear family, which can shift z freely at that vector. Therefore **every step strictly increases the prime count**, not just the total board count. The first positive nullity is the exact existence threshold.

For extraspecial exponent-p groups, every nullity 0..d is realizable in dimension 2d by the triangular versus alternating symplectic block choices: their skew parts coincide, so the abstract group is fixed, while the common-action observer changes. This yields an actual strict prime-intersection ladder, from zero at the alternating chart to the maximal triangular chart.

## Central-module asymptotic at a fixed positive nullity

The exact recurrence also gives a useful contrast with the a=b regime: fix p and a>=1 and let b grow. The central line module term is B(0,0)P0(a+b), asymptotic to 2^((p^(a+b)+p-2)/2). All other proper module terms have exponent at most (p^(a+b-1)+p+(p-1)p^a)/2 up to constants, as in the earlier recurrence proof. The number of subspace terms grows at most p^O((a+b)^2), so they are negligible. Consequently the fraction of nonprime common boards tends to the **positive** constant

    2^(-(p-1)(p^a-1)/2).

For a=1,p=3 this is 1/4. It is also the probability that all the fixed-space noncentral z-profiles are constant, forcing the center module. This explains why the p=3 nullity-one chart at 243 vertices is already near the three-quarter prime fraction while the maximal-nullity chart is overwhelmingly prime.

## Three archived structural lenses

- [June S517 observer predicate zoo](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-observer-predicate-zoo-s517.md): named local blocker registers distinguish properties invisible in a quotient; here selected basis profiles explicitly defeat every stable module.
- [July Ore boundary acyclicity and Euler termination](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/from-Ore-boundary-acyclicity-to-LRC14-Euler-termination-codex-20260721.md): local formal compatibility needs a global completion. In this model the basis profile conditions really do admit every remaining sign choice, and the module argument checks completion.
- [July S175 wrapping-gap extraction](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/hlink-discharged-mergesort-argmax-and-the-wrapping-gap-opus-S175.md): separates two boundary branches in an exact proof; here modules containing or missing the center require distinct blockers. No conclusion about LRC is imported.

Marked action result only, with no unlabelled A000568 formula, Moore graph construction, or resolution of the other global conjectures.
