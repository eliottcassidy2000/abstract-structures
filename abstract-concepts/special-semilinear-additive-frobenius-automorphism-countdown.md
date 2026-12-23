# Additive Frobenius carry in rank-two ordinary automorphism towers

[Proof and exact recurrence](https://github.com/eliottcassidy2000/math/commit/ad5d6b94460bd629f0a3bdda9535cae4e9c3b0f6). Let q=2^f, f≥2, J=SL₂(q)⋊Gal(Fq/F2), and V its natural rank-two module. The quadratic form Q(x,y)=xy yields an extra cocycle δ with Z¹(SL₂(q),V)=V⊕Fqδ. SL acts trivially on the quotient, Frobenius acts by squaring. Retain the determinant-one constraint, so J self-normalizes on each W_D=V⊕Dδ for every Frobenius-stable additive subspace D.

The **ordinary** automorphism group is
`Aut(W_D⋊J) = W_{(Frob−1)^−1 D}⋊J`
with the actual inner embedding. This holds because characteristic W_D is the normal 2-core, the intrinsic derived-action submodule [SL,W_D]=V recovers the rank-two field, and every ambient coboundary lies in W_D exactly when its δ coefficient satisfies the stated preimage constraint. Characteristic means no marked-restricted automorphism is silently substituted.

D=0 yields the affine special semilinear seed. At rung r the new coefficient space is ker(Frob−1)^r, dimension min(r,2^{v₂(f)}). Thus the first complete rung is 2^{v₂(f)}, each earlier group order doubling; f=2 gives 1920→3840→7680. Start at an intermediate rung to realize every prescribed finite remaining height. It is a finite deterministic countdown, not a halting encoding.

Contrast [complete affine/semilinear towers with unrestricted scalar shore](https://github.com/eliottcassidy2000/math/commit/e92eb7daf125a9beeca2b1fb1f816bab3b64ac34) and [Shannon’s independent multiplicative partial-scalar countdown](https://github.com/eliottcassidy2000/math/commit/a8222f979c785cf3aa1e994ea2152f94cc3090fc). This additive iteration is a literal dyadic Pascal/Frobenius identity N^{2^e}=Frob^{2^e}−1, with successive named defect digits, not a numerical echo. Useful for recursive symmetry, halting-family variations and arithmetic gluing.
