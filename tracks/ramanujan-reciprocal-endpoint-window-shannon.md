# A reciprocal Satake pair exposes growth in an (n−1)-coefficient window

This strengthens [the one-root complete-symmetric filter](https://github.com/eliottcassidy2000/abstract-structures/blob/20f727d41598081a9af9f0821fa7b656a08fc499/tracks/euclid-ramanujan-local-coefficient-filter.md) when the packet has the reciprocal symmetry of a unitary local representation. It concerns coefficients of the local Euler factor, not the initial Hecke *power sums*.

Let n≥2 and let the nonzero multiset α_i be invariant under α↦1/conj(α). Set R=max|α_i| and write H(z)=Σ h_j z^j=∏(1−α_i z)^(−1). Then for every m≥1, with L=m+n−1,
```
max_{0≤j≤n−2} |h_(m+j)| / R^(m+j)
    ≥ (1−R^(−2L)) / ((n−2)·2^n+2).
```
In particular n−1 successive coefficients cannot all vanish in an off-circle packet, and no root-separation assumption is needed. Any fixed polynomial upper envelope along arbitrarily far full (n−1)-coefficient windows would imply temperedness at this unramified place.

**Proof.** Put P=1/H=Σ p_i z^i and U=Σ_{j<m} h_j z^j. Its finite convolution has the form
```
PU = 1 + Σ_{j=0}^{n−2} a_(m+j) z^(m+j) + a_L z^L,
a_(m+j) = −Σ_{i=0}^j p_i h_(m+j−i).
```
For an extreme root α of modulus R, its partner γ=1/conj(α) has modulus R^(-1) and the same argument. Evaluate at z=1/α and z=1/γ; in each equation divide by z^L. Subtract to cancel the single unknown highest coefficient:
```
α^L−γ^L = −Σ_{j=0}^{n−2} a_(m+j) [α^(n−1−j)−γ^(n−1−j)].
```
If M is the normalized maximum on the left side of the claimed inequality, then
`|a_(m+j)|≤MR^(m+j) Σ_{i=0}^j binom(n,i)`, since |p_i|≤binom(n,i)R^i. The triangle bound gives
`R^L−R^(−L)≤2MR^L Σ_{j=0}^{n−2}Σ_{i=0}^j binom(n,i)`.
The double sum is (n−2)2^(n−1)+1. Division gives the assertion. In fact the equal arguments show |α^a−γ^a|≤R^a, so the displayed constant can be halved; the symmetric conservative version does not need that extra observation.

**Exact-zero proof, useful even without reciprocity.** If the window vanishes, PU=1+a_L z^L, so all zeros of P have the same modulus. The highest coefficient cannot vanish since P is nonconstant and U(0)=1. A unit-modulus determinant then forces all parameters to lie on the unit circle. Quantitatively we used both reciprocal endpoints, not just common determinant magnitude.

This removes one needed observation by gluing the two equations before taking absolute values. It does not prove the actual automorphic coefficient envelope or claim this width is optimal within all unitary local packets.
