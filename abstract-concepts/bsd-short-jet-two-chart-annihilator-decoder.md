# The exceptional chart is a decoder: recovering an elliptic jet support

The [BSD rank preprint's point-recognition step](https://github.com/openai/math/tree/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026) uses a short Taylor-functional to distinguish one point from all others. The [exact jet boundary](https://github.com/eliottcassidy2000/abstract-structures/blob/0011879e9a8065c9e46f3745744d93db3d150c3b/abstract-concepts/bsd-rank-digest-jet-boundary-and-higher-order-seams.md) explains why the strict inequality matters. Here is an explicit finite reconstruction, modeled on the archive's [Hermite annihilator](https://github.com/eliottcassidy2000/math/blob/main/research/hermite-first-long-jet-sharp-cutoff-and-dual-minors.md#duality-for-a-missing-row). It starts with the ordinary section functional already supplied and says nothing about producing it from local sectors or proving rational rank.

Let E be a smooth elliptic curve and L a line bundle of degree b. Work geometrically. Suppose nonzero λ∈H⁰(L)ᵛ is supported on an effective divisor D of degree k and is not supported on a proper subdivisor of D. Say support means λ annihilates H⁰(L(−D)). For a split A⊗B=L form
```
M(s,t)=λ(st),     s∈H⁰(A), t∈H⁰(B).
```
The decoder is:

* At the sharp strict bound **b=2k+1**, any two distinct choices of A of degree k+1 suffice. If both matrices have rank k, take the common zero divisor of the two kernel sections on the A sides, with multiplicities. If a matrix has rank k−1, instead take the zero divisor of its unique kernel section on the **B side**. That exceptional chart is already a complete decoder.
* At **b≥2k+2**, take just one A of degree k+2. If the matrix has rank k, take the common zero divisor of the entire A-side kernel. If the rank is k−1, take the B-side kernel section as above. There are no other ranks under the support premise.

## Proof

Trivializing the line bundles over D makes the induced pairing on its local algebra a multiplication followed by λ. Minimality says the highest jet coefficient at each supported point has nonzero λ weight. This means the pairing is nondegenerate: multiply the lowest nonzero term on that component by the complementary power to reach its top degree, setting the other components to zero. Thus the A-side and B-side kernels are exactly the restrictions that fail to see the local algebra when the opposite evaluation is surjective.

The A evaluation is onto by Riemann–Roch since deg A>k. The B evaluation is onto if deg B>k or if deg B=k and B≄O(D). In these cases the A-side kernel is H⁰(A(−D)). At b=2k+1 its section has divisor D+R, with R the unique point representing the degree-one bundle A(−D). Distinct A yield distinct R. At b≥2k+2 the kernel bundle has degree two, so it is basepoint-free: imposing one more point always drops the dimension from two to one. Its full kernel therefore has precisely D as its common zero divisor.

In the remaining case B≅O(D). The B evaluation loses one rank, since H⁰(B(−D)) has dimension one. Because A evaluates onto the whole local algebra and the pairing there is nondegenerate, the B-side kernel is precisely H⁰(B(−D)). Its generator vanishes on exactly D as a B section. This is why a rank drop is information rather than a failed chart. The ranks follow at once.

For an untrusted functional, check that the candidate divisor has degree k and that λ annihilates H⁰(L(−D)); in the single-point case also check D=kP after trimming the actual order. At b>2k, two supports of degree ≤k would force the functional onto their intersection, because all coordinates on the union are independently prescribable by Riemann–Roch. Thus a minimal support is unique. At b=2k, choose disjoint D,D′ and L=O(D+D′): the two distinct jet spans meet in one line, and any nonzero functional there uses all of each divisor, since dropping any point or jet removes the degree-zero obstruction. Uniform uniqueness really stops at the lower degree.

## Worked rank-drop test

On y²=x³−2 take L=O(5O), D=2O and λ extracting the x² coefficient in (1,x,y,x²,xy). In local parameter −x/y this reads the linear Taylor coefficient after trivialization by its fifth power, so D is minimal. For A=O(3O), B=O(2O), take A columns (1,x,y) and B rows (1,x). Then
```
M = [[0,0,0],
     [0,1,0]].
```
The B-side kernel is the constant function 1, whose zero divisor as a section of O(2O) is exactly 2O. No second chart is needed in this example. As an independent good-chart comparison, take P=(3,5), A=O(4O−P), B=O(O+P). A columns are x−3,y−5,x²−9, and B rows are 1,(y+5)/(x−3), giving [[0,0,1],[0,1,0]]. Its A-kernel section x−3 has zero divisor 2O+[−P], so the ordinary rank-k chart has one residual point that the exceptional chart avoids outright.

The step from a rational local section family to this one fixed functional remains a separate arithmetic question. The decoder uses algebraic restrictions on a supplied functional and does not replace the manuscript's support-existence, specialization, or independence arguments.
