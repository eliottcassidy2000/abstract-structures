# Local Satake collision threshold: simple unit roots are protected exactly

2026-12-12. The [sharp worst-case moment stability](https://github.com/eliottcassidy2000/abstract-structures/blob/29dd82943242caa265f9d5ab347408ab93f8db98/tracks/euclid-ramanujan-sharp-moment-stability.md) occurs at a completely repeated spectrum. Here is the refined local statement: each repeated cluster has its own exponent, and an isolated simple unit parameter has **zero radial error** under sufficiently small self-inversive perturbations.

Let P have all roots on the unit circle. Its distinct roots are β_i, with multiplicities m_i. Let Q be another monic degree-n polynomial whose root multiset is invariant under z↦1/conj(z), with the same unit determinant as P. Put E equal to the maximum coefficient difference. Choose r_i=min(1/2, min_(j≠i)|β_i−β_j|/4), taking r_i=1/2 if there is only one distinct root. Let
```
C_n = n(3/2)^(n−1),     W_i = ∏_(j≠i) (|β_i−β_j|−r_i)^m_j.
```
Assume C_n E < min_i r_i^m_i W_i. Then:
1. Each disk |z−β_i|<r_i contains exactly m_i roots of Q and is invariant as a root multiset under reciprocity with conjugation.
2. A simple disk contains an exactly unit-modulus root, not merely one close to the circle. A disk of multiplicity m_i contains at most 2 floor(m_i/2) off-unit roots.
3. For every root z in that disk,
```
||z|−1| ≤ |z−β_i| ≤ (C_n E / W_i)^(1/m_i).
```
The radial exponent is sharp at every multiplicity m_i≥2 within the reciprocal-conjugate model, with the determinant fixed and all the other clusters held fixed.

## Proof and threshold

On the boundary of a disk, |P(z)|≥r_i^m_i W_i and |Q−P|≤C_n E, since monicity cancels the highest coefficient and |z|≤3/2. Rouché gives the multiplicity count, and these counts exhaust the degree. For any z inside, with β_i on the unit circle,
```
|1/conj(z)−β_i| = |z−β_i|/|z| < 2r_i .
```
The image is another root of Q. It cannot be in a different disk: if the center separation is d, both radii are ≤d/4, and the distance from β_i to the other disk is at least 3d/4≥3r_i. Thus each cluster is invariant. Singletons must be fixed by the involution, and all off-unit roots occur in pairs in their cluster. At a root Q(z)=0, |P(z)|≤C_n E while its other-cluster product is at least W_i, proving the estimate.

For sharpness replace just the factor for β_i. After writing z=β_i w, use (w−1)^m−εw^(m/2) when m is even, and (w−1)^m−iεw^((m−1)/2)(w+1) when m is odd. Both are monic, reciprocal-conjugate, and keep the constant term; restoration of the factor β_i^m preserves the global determinant. Rescaling w−1 by ε^(1/m) gives a limiting equation u^m=1 or u^m=2i, respectively, both with a root of positive real part. This yields a matching outward displacement while the other factors and their roots remain fixed. For a local spherical packet, the sufficiently small off-unit pairs lie in the usual unitary complementary range, and the unchanged unit-circle parameters are unitary characters.

With the exact determinant and first floor(n/2) noisy traces, use [Newton and reciprocity](./riemann-gl-n-ramanujan-first-tests-20261212.md) to bound E by a constant times their error on a bounded family. Thus a finite *noise threshold* certifies temperedness in the simple-spectrum chart: the first radial departure along a continuous reciprocal-conjugate deformation must pass through a collision. There is still no assertion that a global cuspidal argument supplies the reference packet or coefficient comparisons at every place.

**Archive link.** This is the opposite of the vanishing-part obstruction in the [multipartite stability ladder](https://github.com/eliottcassidy2000/math/commit/44e4e53fb09e88c050ab8548f1bbe770004a6ef9): here isolation and an involution protect a coordinate exactly. In both cases the worst exponent is a boundary phenomenon, not the typical behavior in a separated chart.
