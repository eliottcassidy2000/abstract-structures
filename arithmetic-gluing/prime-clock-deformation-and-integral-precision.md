# An exact prime-clock deformation, with a sharp integral comparison budget

The [prime-log tournament dictionary](https://github.com/eliottcassidy2000/math/blob/main/research/schanuel-release-audit-and-prime-log-tournament-kernel.md) identifies polynomial relations at a single marked logarithmic point conditional on the algebraic-log consequence of Schanuel. There is a different unconditional bridge if we are allowed to move the **same** marked chart before taking its arithmetic section.

Fix distinct primes p_i and a finite set of distinct exponent vectors α. Set u_α=∏ p_i^(α_i), allowing negative indices, and take an integer polynomial array of coefficients c_α. Sample the one-parameter return

    F(t)=Σ_α c_α u_α^t.

With m exponent vectors, its first m integer samples t=0,…,m−1 determine all coefficients over Q. More strongly, fix any prime ℓ outside the marks. The exact number of extra ℓ-adic digits needed to recover **all** coefficient vectors modulo ℓ^s, for any s≥1, is

    D_ℓ=max_α Σ_(β≠α) v_ℓ(u_α−u_β).

Allowing *every* integer clock time does not improve this worst-case precision. Thus the complex issue of whether a fixed log read vanishes is replaced, in this moving model, by an exact arithmetic measure of which multiplicative phases coalesce and at which depth.

## Proof and marked implementation

Unique factorization makes the rational u_α distinct. In the first m samples the matrix V has columns (1,u_α,…,u_α^(m−1)). The row of V⁻¹ that extracts c_α is the coefficient list of the Lagrange polynomial

    ∏_(β≠α)(X−u_β) / ∏_(β≠α)(u_α−u_β).

The numerator is integral at ℓ and monic. Hence this row has denominator exponent exactly the indicated sum; there is no cancellation in its last entry. Taking the maximum gives the largest Smith exponent and both sufficiency and necessity at every target s. Explicitly, if v is the final column of V⁻¹, x=ℓ^D v is integral with at least one unit coordinate, but Vx=ℓ^D e_(m−1); multiply by ℓ^(s−1) for the witness. Rational ℓ-integral vectors can be replaced by integer representatives modulo the needed precision. The recurrence with characteristic polynomial ∏(X−u_α) expresses every later sample integrally in these first m, and its constant term is an ℓ-adic unit, so it also expresses every earlier sample. No unmarked sample repairs the collision.

The real path is t↦(exp(t log p₁),…). It can carry marked tournament gluing polynomials: take a weight p_i^t for the use of each labeled contact i, sum over legal paths or cycle collections, and compare coefficient arrays rather than a single specialization. Identical exponent tags should be grouped first; the theorem does not separate witnesses with the same tag. An explicit gluing implementation stores the weighted path counts indexed by named incoming and outgoing ports, then contracts those indices before the prime-clock sample. Ordinary path counts are the t=0 section. A lift that generates a missing odd path total still has to construct a legal tournament at t=0; motion of the weighted chart is not a substitute.

The same calculation gives a toy model for integral transport comparison in the Spec Z direction. The valuations are local pair-contact depths. Their sum over ℓ for a fixed positive integer node bank and fixed α is exactly log |∏_(β≠α)(u_α−u_β)| after weighting by log ℓ (omit a marked prime if it is not a unit in the prescribed local comparison). This is a product-formula height budget for a finite packet, not an absolute shtuka or a uniform Diophantine height inequality. [Scholze’s Spec Z program](https://www.mpim-bonn.mpg.de/node/12330/) requires additional geometric and cohomological data.

## The two-clock example

Use the m nodes 1,2,3,6 at ℓ=5. The packet has two independent multiplicative generators but 1 and 6 merge in the first residue digit; D₅=1. More markedly, use nodes 1,6,6²,…,6^(m−1). Every pair is congruent modulo 5, and v₅(6^i−6^j)=1+v₅(i−j) for i≠j. D₅=(m−1)+v₅((m−1)!), attained at an endpoint (the remaining factorial terms divide that endpoint factorial). So rank one can cost linearly many digits to reconstruct. This is a concrete separation of transcendence rank, interaction width and integral precision.
