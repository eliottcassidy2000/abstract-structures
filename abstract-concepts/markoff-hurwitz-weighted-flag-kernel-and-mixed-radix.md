# What weighted triangular flags can and cannot recover

Abdón et al., [arXiv:2612.27711v1, §5.2, Eq. (8)](https://arxiv.org/html/2612.27711v1#S5.SS2), count triangular affine points by the first zero coordinate. In the diagonal subfamily with nonzero constant, let U(S) count roots of exact support S. The triangular substitution y_{π(j)}=x_1⋯x_j identifies the torus of each prefix S_j with its diagonal torus. The scalar returned by querying order π is W(π)=Σ_j w_j U(S_j), where w_j=q^{n-j-1} for j<n and w_n=1. The empty support never contributes. This is not the [named prefix oracle](https://github.com/eliottcassidy2000/abstract-structures/blob/1cfe943e59872d8e184002ed3a4369d6575bf390/abstract-concepts/markoff-hurwitz-affine-support-flag-budget.md).

## Exact information loss of all orders

For arbitrary rational profiles U and V, every order gives the same scalar for U and V iff U(S)−V(S)=c_j solely as a function of j=|S|, and Σ_j w_j c_j=0. Indeed swapping adjacent entries j,j+1 changes exactly S_j. Any two j-subsets differing in one element appear as the two prefixes in such a swap. The Johnson graph is connected, so ΔU is constant on rank j; rank n has one set. The converse follows by substitution. The same description holds for integral profiles.

Thus the rank of this linear read is exactly 2^n−n, so some 2^n−n scalar flags determine everything that all n! flags determine about arbitrary profiles, and no smaller bank does. This holds even for adaptive exact reconstruction of the entire read, by the kernel of the rows along an all-zero transcript. It is not a complexity lower bound for polynomials given by coefficients. One known anchor on each of any n−1 distinct ranks suffices to recover the whole profile from all orders: the swaps give relative counts, the anchors set n−1 constants, and the remaining constant follows from one W.

## A real, not synthetic, ambiguity

If exponents are not disclosed, no number of orders suffices in general. For any finite field with q>2 and n=2, compare y_1+y_2=1 with y_1^{q-1}+y_2^{q-1}=1. The profiles on the two singletons and on the full support are respectively (1,1,q−2) and (q−1,q−1,0). Both orders give W=q−1, since both weights are one, but the diagonal counts are q and 2q−2. This collision is not for a fixed public exponent list.

## With public exponents, one scalar can encode an entire named chain

For a fixed order write d_i=gcd(e_{π(i)},q−1), m_i=(q−1)/d_i, and D_j=∏_{i≤j} d_i. For that prefix, U(S_j)=D_j R_j: each nonzero power value has precisely d_i preimages. The reduced count R_j is at most B_j=min_{i≤j} ∏_{h≤j,h≠i} m_h, because fixing all but one powered value leaves at most one possibility for the last value. If B_j<d_{j+1} for each j<n, W determines every R_j. Subtract the terms through j−1 and divide by D_j. Here all later terms vanish modulo d_{j+1} and w_j is invertible modulo d_{j+1}, so the resulting residue, multiplied by w_j^{-1}, gives R_j exactly in [0,B_j]. Finish by dividing the remainder by D_n. No powers or roots in the field need to be enumerated by the decoder.

For common d>1 the simple sufficient condition is ((q−1)/d)^{n−2}<d (n≥2); in particular it holds for all n when d=q−1. For a public exponent list satisfying the condition in *every* order, a symmetric-chain bank of binomial(n,floor(n/2)) scalar flags recovers the entire affine count. When d=q−1 and q is a sufficiently large prime, the hidden-single-support construction in the named-flags note gives the matching adaptive lower bound: a query that misses that support has scalar zero. Thus replacing named chain counts by one affine scalar costs no queries in that public family, even though the scalar observation can fail entirely with undisclosed exponents.

For n=2, public exponents always suffice. If one exponent is coprime to q−1, the affine diagonal count is q. Otherwise d_1,d_2≥2, so each of the two orders decodes its singleton modulo the other d_i, and both together recover the diagonal count.

## Three cross-archive prompts

- [Russell cylinder retained-cokernel audit](https://github.com/eliottcassidy2000/math/blob/f50b9777be875a8822984f3a0cd899c6aaa1fd6f/01-canon/theorems/THM-3683-russell-cylinder-sixth-debt-quartic-on-the-zero-fourth-parabola.md): characterize the residual invisible subspace instead of simply comparing ranks.
- [Pfaffian / staircase inclusion–exclusion](https://github.com/eliottcassidy2000/math/blob/f956c7e43ef77fe89ff68f5dba88b49cfddd05d1/01-canon/theorems/THM-442-pfaffian-translator-IE-tiling-third-difference-and-maxH-minimal-pfaffian.md): a first difference isolates the additive read, but recovering a structured instance requires a separate multiplicity argument.
- [Converse and split projections on a refinement](https://github.com/eliottcassidy2000/math/blob/a741f3b14dda401069bea8cac8816f7ac89be614/05-knowledge/results/perpendicular_refinement_20261116/BLUE.md): different quotients can have similarly small outputs with different fibers. Here named and weighted flags have different kernels, until the multiplicative restrictions give a decoder.
