# Ramanujan: the local obstruction is an indefinite joint Gram matrix

**Target.** Temperedness at every place for unitary cuspidal GL(n) over a number field. The construction here tests one unramified local multiset. It does not prove automorphic positivity or control ramified places.

For an unramified unitary Satake multiset, the distinct nonzero parameters z are closed under z ↦ 1/conjugate(z), with multiplicities constant on pairs. Let r be the number of distinct values, m_j their multiplicities and s_k=sum m_j z_j^k (use negative k as well). Form the r×r Hermitian Toeplitz matrix H_ab=s_(a−b), 0≤a,b<r. Then:

- The positive inertia index is u+b, the negative inertia index is b, where u counts distinct unit-circle parameters and b counts reciprocal-conjugate pairs off the circle.
- In particular H is positive semidefinite iff the parameter is tempered at the unramified place.
- A taller Hankel-style test with the same differences has only extra zero eigenvalues once it includes r consecutive rows.

Proof: let V_aj=z_j^a. Replacing negative powers with the conjugate of the paired positive power gives H=V D P V*, with D=diag(m_j), P the involution permutation. Distinct values give an invertible Vandermonde. Inertia is preserved by congruence, and each two-point block of DP has eigenvalues ±m_j. This is the same signature mechanism as a Hermite root-count test. What looks like an ordinary Gram matrix becomes indefinite precisely because conjugation is paired across sheets, not on each sheet separately. The finite identity is independently proved here.

**Quantitative certificate.** If an off-circle pair has multiplicity m, prescribe on that pair the values (1,−1), zero elsewhere, and interpolate a degree <r polynomial f. The marked quadratic form on its coefficient vector is −2m. Equivalently λ_min(H)≤−m σ_min(V)^2. This explains why scalar moment bounds or individually benign places cannot simply stand in for uniform joint positivity. The poor condition number of V near collisions is a real cost. Retaining the pair as a local two-sheet block avoids losing its negative direction in exact arithmetic.

**What to import from sources.** [Lafforgue's original article](https://www.laurentlafforgue.org/math/fulltext.pdf) places function-field results in cohomology of shtuka moduli; the needed weight/purity information is not provided by an arbitrary finite-field specialization. For the finite root-location analogy compare [the matrix Schur–Cohn paper](https://www.cambridge.org/core/journals/proceedings-of-the-edinburgh-mathematical-society/article/schurcohn-theorem-for-matrix-polynomials/5AB9F1B5788EC10C3C510CB2218B26FE/S0013091500004806a). The [adelic comparison manuscript](https://github.com/openai/math/blob/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L210) contributes the shared-marking principle, not the automorphic inequality.

**Concrete remaining target.** Exhibit a representation-theoretic positive form whose restriction to the r consecutive selected Hecke coefficients equals H, or prove an inequality that recovers its negative direction at a single arbitrary place rather than averaging it away. Positivity of a Rankin–Selberg Euler product alone is not that statement. A modulus-one global class determinant or product formula alone also cannot exclude a reciprocal pair.

## Why a few low moments cannot pay for the global test

For any m≥2, let ζ be a primitive m-th root of unity and take the union of two regular m-gons R ζ^j and R^(−1) ζ^j, with R>1. This multiset has reciprocal-conjugate symmetry and unit-modulus determinant, but every point is off the unit circle. In degrees 1,…,m−1 all trace powers vanish, exactly as for the genuine tempered multiset of 2m-th roots of unity. The whole Toeplitz window through size m agrees. At size m+1 its corner entry m(R^m+R^(−m)) exceeds 2m: the two end coordinates already give a negative direction. This is a linear blind window in the rank even for exact comparisons. This formal fixture is not asserted to occur as a Satake parameter of a unitary generic irreducible representation.
