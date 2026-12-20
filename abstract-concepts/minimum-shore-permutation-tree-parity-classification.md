# Parity at the minimum number of cross-shore swaps

Split the named labels of the full permutation chart into shores of sizes a and b. Condition a uniform spanning tree on the *minimum* possible number of cross-shore swaps. Write F=binom(a+b,a). There are F fibers, with internal graph the Cartesian product of the two full shore charts. The cross minimum is F−1. The [named-lift law](https://github.com/eliottcassidy2000/math/blob/440cf77bdb03d41e5a4ac05999935fdbef3f7349/research/erdos-gilbreath-permutation-shore-named-lift-law.md) gives F independent uniform fiber trees and F−1 independent cross labels, each a uniform pair with one label from each shore, even after fixing the Johnson quotient tree.

**For a+b≥4, the full parity ledger is uniform on its allowed shore-parity coset except for 3+1 or 3+b with b≥3 (up to reversing the shores).** In the exceptional family b≥4 the size-b shore is independently uniform on its own coset. The size-three shore has a nonzero, symmetric three-character bias given below. Thus an all-size full-chart uniformity theorem does not automatically persist under optimal cost conditioning.

## Factors and exact cancellation

The two shore parity sums are both F−1 mod 2. For a character with r marked names in shore A and s in B its expectation is
```
D(r,s)^F [(1−2r/a)(1−2s/b)]^(F−1),
```
where D is the signed tree cofactor of one fiber divided by its unsigned cofactor. Its eigenvalues come from a Kronecker sum of the signed transposition Laplacians, as the fiber is a Cartesian product.

- If a shore has size ≥4 and its character is nontrivial, the [full-chart uniformity proof](https://github.com/eliottcassidy2000/abstract-structures/blob/974c2edd7e85cc6e367285619ffeba2294a5b9de/abstract-concepts/full-permutation-repair-tree-uniform-named-prime-parity.md) supplies a mean-zero signed null mode. Tensor it with the constant mode of the other shore to make D=0.
- Size two with a nontrivial character gives zero from the named-lift factor.
- For size three it suffices to test one marked name up to complementation. Its signed spectrum on the regular representation is (0,−2,1,1,−3,−3). The ordinary S₂ has eigenvalue 2, the ordinary S₃ has eigenvalue 3. So a nontrivial size-three shore against an unmarked size-two or size-three shore gives a signed null vector in the fiber. A singleton opposite shore has no positive eigenvalue and leaves the size-three signed cofactor nonzero.

## The 3+3 dependence and the exact 3+b formula

For 3+3 with *both* shore characters nontrivial, the signed cofactor is nonzero because no nonzero eigenvalues in the signed spectrum sum to zero and its zero has multiplicity one. The lift factor is also nonzero. Both single-shore marginals are uniform, but they are not independent. The exact cofactor ratio for this both-marked case is −625/50031545098999707, obtained by multiplying the 35 nonzero pairwise signed sums and dividing by the analogous unsigned product.

For 3+b with b≥4 or b=1 and trivial character on the b-shore, let Λ be the list of nonzero ordinary transposition-Laplacian eigenvalues for S_b, with regular multiplicities. For b≥4 the least is b by the content formula, so none cancels a size-three signed mode. For b=1 the product is empty. Then
```
D(1,0)=−(1/27) ∏_{λ∈Λ} [(λ−2)(λ+1)^2(λ−3)^2 / ((λ+3)^4(λ+6))].
```
The −1/27 is the signed versus unsigned tree ratio of the size-three chart (λ=0). For λ>0 the common λ term cancels. The nontrivial A-shore characters with r=1 now give D(1,0)^F / 3^(F−1), nonzero for b≥4 and b=1. All terms in the product are strictly between 0 and 1. Nontrivial B-characters vanish regardless of A; hence the stated independence. This is an exact statement about conditioned repair trees, not about consecutive prime runs.
