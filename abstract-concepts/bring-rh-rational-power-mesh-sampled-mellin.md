# Sampled Mellin transform on a sparse rational power mesh

**Carrier:** the unmarked Bring-wheel area coefficients. **Read:** eventual sign at X=n^k with the rational hinge raised to m. **Condition:** k<=2(m+1).

Use the [rational quartic-mesh test](https://github.com/eliottcassidy2000/math/commit/7ce3607d31d8903cbbfb71365efdff4c1ca447b8) as the first-level case. Rather than interpolating pointwise between sampled values, take the Dirichlet series of the samples. Swap the n and prime sums, and compare each sampled hinge with its integral via Euler–Maclaurin. The m vanishing orders at the hinge give enough powers in the quadrature error to make the total error holomorphic where off-line zeros would occur. The retained beta factor has no zeros there. Landau's real singularity test then uses the sign of the samples directly.

**Separate reads:** Under RH the positive log-log term is inherited by averaging the first-order rational area. Conversely eventual nonnegativity or just a lower bound of the samples would force RH for 50.a3. This neither proves the sign nor establishes an all-cutoff central Euler product; see the [Abel-versus-sharp card](https://github.com/eliottcassidy2000/abstract-structures/commit/c8245de383136dfc695a34af8bee1f6898978613).

[Proof and exact finite sign checks](https://github.com/eliottcassidy2000/math/blob/28cc192278101b5ceada3cd97374917e58229013/research/gilbreath_quintic_rational_rh_arbitrarily_sparse_power_knots_20261214.md).
