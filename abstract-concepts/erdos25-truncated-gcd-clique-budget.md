# Erdős #25: charge the low gcd kernel only on compatible row cliques

Refine [the truncated gcd transfer](https://github.com/eliottcassidy2000/math/commit/4b7c8d7fdbcb36be707fb24e6a3d2dc465fea1ad). Keep its conditional Haar mass β, arithmetic mass A, large-label cost B_D, and cutoff factor L. For a finite conditional board, define a real symmetric matrix K with zero diagonal: for two distinct compatible rows set K_ij=min(d_ij,D), where d_ij is their projected gcd; for incompatible rows set K_ij=0. Put

    κ_D = max { xᵀKx : x_i≥0, Σx_i=1 }.

The exact conditional argument now gives

    A² ≤ β[L(1+2B_D)A + κ_D A²].

Indeed use x_i=c_i/A for the disjoint assigned arithmetic masses in the source proof. The only altered step is the low-gcd term, where its ordered contribution is at most κ_D A² instead of D A². Thus κ_D replaces D in the denominator; no change in the fractional ownership constraint on the large-label excess is needed.

## A support certificate and a clique-size bound

For D>0 the maximizer can be supported on a compatible clique. Choose a maximizer of minimum support. If two support vertices i,j are incompatible, K_ij=K_ii=K_jj=0. Fix x_i+x_j, and slide all its mass to whichever endpoint has larger coefficient in the linear dependence on that split. The objective cannot fall while the support decreases, contradiction. Hence with ω the largest compatible clique size,

    κ_D ≤ D(1−1/ω).

This follows from Σx_i²≥1/ω on that support, and equality holds whenever a compatible clique of size ω has all pair weights D. In particular triangle-free compatibility costs at most D/2 in this term. For congruences a finite compatible clique is exactly a set of rows that can hit at a single common centre, by the general CRT, including nonsquarefree moduli. The clique bound therefore uses a genuine multiplicity constraint, not an independence assumption. The weighted κ_D can be smaller still, by keeping actual low labels on each clique.

For infinite boards apply uniform bounds to finite restrictions, or carry the class-by-class limsup as in the source proof. If all rows are compatible and have many near-cutoff labels, this may offer no improvement; it does not establish unrestricted #25. The distinction is that leaving small labels unpaid does not require pretending incompatible row pairs exist.
