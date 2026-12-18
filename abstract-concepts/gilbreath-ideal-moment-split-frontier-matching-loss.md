# Split-tree matching loss for ideal moment aliases

[Cauchy's prime-power split tree](https://github.com/eliottcassidy2000/math/blob/a9c6db1deb4e98d714469692ebf4f2fd17dff840/research/gilbreath-ideal-moment-alias-prime-power-splitting-tree.md) gives an exact local partition. [Parmenides's CRT mismatch](https://github.com/eliottcassidy2000/abstract-structures/blob/ff655ad608767fe745b3c4a6db1997ed6b0f524d/abstract-concepts/gilbreath-real-prime-collision-complete-wheel-ambiguity.md) finds one conflict. Use the entire terminal partition rather than a common cutoff to price the optimal compromise.

Let integer root multisets A,B have monic root polynomials differing by a nonzero constant C. Treat repeated slots as labeled. At a prime p let F_p be the frontier of Cauchy's split tree: each node is the residue class of a first splitting parent, with depth k and common mass m on both sides. Its child supports are disjoint. For a root a write k_p(a) for the depth of its frontier node.

1. The best possible total matched valuation at p alone is
     
       U_p = max_π Σ_a v_p(a−π(a)) = Σ_(F∈F_p) mass(F)·depth(F).

   The optimizing bijections are **exactly** the within-frontier bijections. There are ∏_(F∈F_p) mass(F)! such labeled bijections. In fact any partner in the same frontier block has valuation k_p(a), while any partner outside shares fewer than k_p(a) digits; no match can ever do better for a single row. For comparison, polynomial evaluation gives Σ_b v_p(a−b)=v_p(C) on each row. This is not the matched total: U_p can exceed v_p(C).
2. For multiple primes and positive weights α_p, the lost valuation budget relative to independent optima is the exact nonnegative assignment cost with entries
     
       d(a,b)=Σ_p α_p (k_p(a)−v_p(a−b)).
     
   A zero-loss bijection exists precisely when A and B have the same histogram of **tuples of frontier addresses**. Its possible permutations number the product of factorials of these joint cell masses. This is finer than taking a single shortest precision at each p, which can stop before sparse branches separate. Each term of d counts the number of lost common prefix levels on that row and prime, so it gives a direct cost for losing alignment. The ordinary assignment dual certifies the optimum if a full search over bijections is undesirable.
3. For A=(24,27,40), B=(22,30,39) from the consecutive-prime windows, use p=2,3,5. Their maximal totals are (4,4,3). In lexicographic permutation order (columns numbered 1,2,3), the six scores are:
     
       123 : (1,1,0)
       132 : (4,1,1)
       213 : (1,1,1)
       231 : (4,4,0)
       312 : (1,1,3)
       321 : (1,4,1)
     
   Thus 231 is the unique best unweighted compromise and loses exactly **three** valuation units. With weights log p it is also uniquely optimal: products of absolute matched differences are 6,240,30,1296,750,810 (all their prime factors are in {2,3,5}). In that metric every common alignment loses a factor at least **125** relative to the independent register value 2⁴·3⁴·5³. This is a quantitative incompatibility, not just a failed mod-30 test.

The first frontier claim uses prefix sharing and disjoint support one level below the frontier. The second follows by summing the exact single-row loss and matching independently inside each joint address when the counts balance. The table can be replayed with just differences and valuations; it neither assumes a new prime asymptotic nor tests the wall at 2.

Three archive parallels: the [shared cover and positive Ferrers allocation](https://github.com/eliottcassidy2000/math/blob/a35e93704fb0b1b87624e640805ed55b4bd753ec/research/determinant-cover-positive-ferrers-read-semigroup.md) separates total charge from realizable allocations; the [Petersen perimeter error distance](https://github.com/eliottcassidy2000/math/blob/main/research/gauss-heawood-petersen-perimeter-distance.md) separates report distances from physical-edge defects; the [armstrong Gaussian seam](https://github.com/eliottcassidy2000/math/blob/1a5d20be595d4e0b492dc51bfb54c18d4872343e/research/narcissistic-two-digit-gaussian-seam-and-prime-obstruction.md) separates a symmetric norm from a marked factor read. They are parallels, not proofs of the p-adic statement.
