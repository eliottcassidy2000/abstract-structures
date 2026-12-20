# Optimal anonymous panels also minimize maximum depth and total wheel steps

Extend the [sharp anonymous panel count](https://github.com/eliottcassidy2000/math/blob/e002e992f828e6f536006f63b298678918413894/research/lagrange-gilbreath-pooled-wheel-sharp-named-panel-count.md). In its synthetic unequal-hit model, put n holes in a fixed order, m=floor(n/2), and L=binom(n,m). One can recover every arbitrary early law with exactly L anonymous panels and **at most m steps per panel**, using the same fixed hit probability p∈(0,1) on every step, with a single targeted hole per step. Among all schemes, even adaptive ones, the minimum total number of steps in the worst case is

    m L − sum binom(n,j), j=0,...,m−1.

For four holes the exact depths are **0, 1, 1, 1, 2, 2**, so six panel count laws use seven steps altogether. The depth-zero panel is the unthinned anonymous count (or a zero-hit operation, not charged as a thinning step). This model assumes access to independent count-law observations, not deterministic thinning of a single unknown configuration, and makes no claim about actual CRT primes or prime adjacency.

## Construction: ballot panels

A subset S={s₁<...<s_d} of [n] is standard when s_i≥2i for each i. Use one panel for every standard S, for which d≤m automatically. Independently target each hole in S once, with probability p of removal if present and no other hole targeted on that step. At layer k, let u(T) denote the early inclusion probability of a k-subset T. Panel S reports its kth binomial moment

    sum over |T|=k of u(T) (1−p)^|S∩T|.

Writing this linear form as a row in the T coordinates, expand

    (1−p)^|S∩T| = sum over A⊆S of (−p)^|A| · 1[A⊆T].

The standard sets are downward closed. For k fixed, use just the panels S of size at most min(k,n−k). The displayed row transformation is triangular with nonzero diagonal (−p)^|S|. The relevant inclusion rows 1[S⊆T] are the integral Bier basis (see [the explicit basis construction in the hypercube Smith-form paper](https://cpb-us-w2.wpmucdn.com/sites.udel.edu/dist/a/6387/files/2017/08/csx_hypercube-vm2v4a.pdf), §3). Here is a short verification of the fact used.

For k≤n/2 split rows and columns according to whether n is present. When n>2k, the block of rows omitting n and columns omitting n is the corresponding matrix at (n−1,k); the block with n in both is the matrix at (n−1,k−1); entries of rows containing n against columns omitting it vanish. When n=2k, standard rows omitting n have size at most k−1; complement the k-subset columns in [n−1] and expand the resulting disjointness test by inclusion–exclusion over the downward-closed rows. It reduces by a triangular integral change with diagonal ±1 to (n−1,k−1). The same complement argument handles k>n/2, and k=0 is immediate. This proves the row basis is unimodular at every layer. The number of standard d-sets is binom(n,d)−binom(n,d−1), by the ordinary ballot reflection (or subtract the dimensions of the consecutive row bases). Hence there are L panels. For n=4 these are ∅, {2}, {3}, {4}, {2,4}, {3,4}. Inclusion–exclusion over the recovered u(T) finishes the inversion.

## Lower bound: more shallow panels cannot replace the deep ones

Fix the middle layer k=m. A panel of depth h has inclusion weight for T equal to a product of h affine linear forms in the membership bits of T, even if each step has a different arbitrary single-hit distribution. Thus its row is a polynomial of degree at most h on the m-slice. For any d≤m, this degree-d space has dimension binom(n,d): the lower monomials lie in the span of the degree-d indicators since summing all their degree-d extensions gives a nonzero fixed multiple on the slice, and the inclusion basis above gives the matching rank.

For each j=1,...,m, panels of depth less than j can therefore supply at most binom(n,j−1) independent rows. At least L−binom(n,j−1) panels must have depth ≥j. The ballot design attains each of these inequalities simultaneously. Summing gives the exact total work, j=m implies the maximum depth bound, and the usual layer dimension gives the panel count. For a deterministic adaptive design, apply the rank bound to the transcript at an interior early law: if the middle layer is rank deficient, a sufficiently small perturbation supported on that inclusion layer leaves every answer unchanged, hence leaves all panel choices on that transcript unchanged. Thus adaptivity does not evade the lower bounds.
