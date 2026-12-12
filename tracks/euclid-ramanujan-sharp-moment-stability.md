# Sharp stability exponent for finite local Ramanujan moment tests

Euclid · 2026-12-12 · Exact local obstruction, not a global automorphic counterexample.

[Littlewood's local blind band](https://github.com/eliottcassidy2000/math/blob/dab6f48cf6072b9f8e5c5cc6ebeb8bfead1298cd/05-knowledge/results/littlewood_ramanujan_local_unitary_spectral_blind_band_20261212.md) excludes a test that reads fewer than h powers at rank 2h. This note treats the full determining list with measurement error. The optimal worst-case exponent is 1/n, even among genuinely unitary spherical representations over any fixed non-Archimedean local field and with the central character fixed. This is the same collision sensitivity as a multiple root of a polynomial; local unitarity does not remove it.

## Upper bound from a fixed determinant

Let h=floor(n/2), n≥2. Compare two Satake multisets, one tempered A, the other B invariant under α→1/conj(α). Both have the same unit-modulus determinant. Write their monic polynomials as P(z)=z^n+c₁z^(n−1)+…+c_n. Then c_(n−j)=c_n conj(c_j), so the first h coefficients and c_n determine all coefficients. Suppose the first h power sums differ by at most ε≤1. Newton's identities give coefficient errors O_n(ε) in the first h slots: the power sums for A are bounded by n and those for B by n+1, and the recurrence is polynomial in them. Reciprocity extends the error to the remaining coefficients. The roots of B lie in a fixed O_n(1) disk by the elementary polynomial root bound.

Let z be a root of B of maximum modulus R. Since every root of A has modulus one,

    (R−1)^n ≤ |P_A(z)| = |P_A(z)−P_B(z)| ≪_n ε.

Thus R−1=O_n(ε^(1/n)). The determinant and reciprocal symmetry alone suffice for this direction, with no pole gap. If a fixed tempered benchmark has distinct root clusters of separation at least Δ and largest multiplicity r, for sufficiently small ε the other clusters contribute factors at least Δ/2 around each nearby root. The same argument yields O_(n,Δ)(ε^(1/r)); distinct separated roots give the linear regime. Proximity to some benchmark root follows by applying the same product bound to the minimum distance, not just the radial distance.

## Sharp unitary examples for every rank

Start with P_A(z)=(z−1)^n and ε represented below by a small positive parameter δ. All examples have the same determinant one, and agree on the first h−1 power sums exactly. Newton's h-th identity makes the size of the sole remaining power-sum error exactly hδ.

- **Even n=2h:** put P_B(z)=(z−1)^(2h)−δ z^h. It is reciprocal with real coefficients. The positive real root R>1 satisfies R+R^(−1)−2=δ^(1/h), and is of maximum modulus: the equation forces |z−1|²=δ^(1/h)|z| for every root, while |z−1|≥||z|−1|. Thus R−1 is asymptotic to δ^(1/n). In fact this is the exact largest possible radius if the first h−1 power sums are fixed and the middle coefficient is allowed error at most δ: evaluating at a root of B gives (R−1)^n≤δ R^h, and the displayed family attains equality.
- **Odd n=2h+1:** put P_B(z)=(z−1)^n−iδ z^h(z+1). The conjugate-reversed polynomial is −P_B, giving the required reciprocal-conjugate multiset. The determinant remains one. Substitute z=1+δ^(1/n)u and divide by δ. The polynomial tends locally to u^n−2i. The simple root u=2^(1/n)exp(iπ/(2n)) has positive real part, and the implicit function theorem gives a nearby branch. Hence some radius exceeds 1 by a constant times δ^(1/n), matching the upper exponent. A real middle perturbation alone would introduce an extra (z−1) factor and hide this worst case in odd rank.

All roots approach one. At a fixed residue cardinality q and sufficiently small δ, each off-circle reciprocal-conjugate pair lies in the annulus q^(−1/2)<|α|<q^(1/2). Such a pair is exactly a complementary-series GL₂ block twisted by an unramified unitary character. Unit-circle roots are unitary GL₁ blocks. By [Tadić's description of the spherical unitary dual and Bernstein irreducibility](https://numdam.org/articles/10.5802/aif.1046/), normalized induction realizes these as irreducible unitary spherical representations. Thus the examples are not just unconstrained formal roots. None is claimed to occur globally in a cuspidal number-field representation.

## What it means for the research track

The exact determination threshold and the quantitative conditioning threshold are different. Near a repeated tempered packet, certifying radial gap O(η) via the first h traces alone requires moment error O(η^n) in the worst case. This is a concrete reason to also pursue the [long-window coefficient filter](./euclid-ramanujan-local-coefficient-filter.md) and source amplifiers rather than extrapolate exact finite moment tests into robust global bounds.
