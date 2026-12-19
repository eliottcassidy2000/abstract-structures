# The half-disk coefficient is optimal for bounded projective frames

This continues the [primitive half-disk upper bound](https://github.com/eliottcassidy2000/math/blob/fe2bbe5b57ce86bcb23b9251b133987e14af3806/research/absolute-shtuka-projective-primitive-disk-second-order-upper.md). Its constant cannot be improved by changing the bounded shape, or even by selecting primitive points nonuniformly within a fixed multiple of the natural radius.

**Theorem.** Let V_N be N distinct primitive integral projective directions. If, after an integral unimodular change of basis allowed to depend on N, all representatives have norm at most C√N for a fixed C, then
```
liminf [(2/N²) Σ_(i<j) log|det(v_i,v_j)| − log N] ≥ log(π/6) − 1.
```
The half-disk attains equality. In the continuum model the only minimizing shapes (up to null sets, using upper-half-plane representatives) are halves of origin-centered ellipses of the same area.

## The radial cost and the angular gain

Normalize by R=√(πN/3). The scaled upper-half-plane empirical measures are supported in a fixed disk. Any weak limit has planar density at most 2/π: the full primitive lattice count in an arbitrary fixed scaled rectangle has leading term R² times its area divided by ζ(2), and R²/(Nζ(2))=2/π. This count follows by Möbius inversion and summing the O((R/d)²) containing-disk bound over the tail in d. Comparing against rectangles gives the density cap. Signs and the unimodular change do not affect absolute determinants.

Write the angular marginal as f(θ)dθ/π, 0≤θ<π. With t=r², the joint density relative to dt dθ/π is at most 1. At each θ it integrates to f(θ). Since log t is increasing, its integral is minimized by filling exactly 0≤t≤f(θ): moving any mass past f back to an unsaturated position below f improves the integral. Thus twice the mean log radius is at least ∫ f log f − 1 (angular averages always use dθ/π).

The angular contribution to the normalized log determinant is
```
E log|sin(θ−φ)| = −log 2 − Σ_(n≥1) |f̂_n|²/n,
f̂_n = ∫ f(θ)e^(−2inθ) dθ/π.
```
This follows by Abel regularization of log|1−e^(2iθ)|. The bounded marginal f makes passage to the limit valid by L¹ convergence of the kernels. The angular gain cannot exceed the radial entropy cost, because the [sharp circle logarithmic HLS inequality of Carlen and Loss](https://gdz.sub.uni-goettingen.de/download/pdf/PPN359089402_0002/PPN359089402_0002.pdf#page=99) says ∫ f log f ≥ Σ |f̂_n|²/n. Its equality densities are the Poisson kernels on the doubled angle, including the constant density. Equivalently, the saturated radial boundary r²=f(θ) is the reciprocal of a positive quadratic form on the unit vector (cos θ,sin θ) whose determinant is 1. This is precisely an area-preserving ellipse. The continuum minimum is therefore −1−log 2.

For an elementary bound without the sharp inequality as a black box: for a finite sequence a_n and F(z)=exp(Σ a_n z^n), the coefficient of z^m is a sum over partitions with multiplicities k_n. Weighted Cauchy–Schwarz uses weights Π 1/(n^{k_n}k_n!), whose sum is 1 at each m, by exp(Σ z^n/n)=1/(1−z). Summing degree-by-degree gives ∫|F|² ≤ exp(Σ n|a_n|²). Entropy duality applied to 2Re Σ a_n e^(2inθ), with a_n=f̂_n/n through any finite cutoff, gives the required angular bound.

## Why the discrete log energy converges

For each v of norm r, the other endpoint with determinant at most δR² in magnitude lies in a strip of half-width δR²/r, inside a fixed multiple of the radius-R disk. Counting unit squares and summing the O(R) bound for Σ 1/r shows the number of ordered distinct pairs is O_C(δR⁴+R³). Nonzero integral determinants are at least one. Integrating this tail from δ=e^(−L) down to R⁻² bounds the discarded normalized log energy by O_C(e^(−L)+(log R)/R). The diagonal in a truncated continuous pair kernel contributes O(L/N), so weak convergence and then L→∞ give the claimed limit on any convergent subsequence. Finally log R²−log N=log(π/3). The unrestricted minimum is not determined: a better sequence must escape every fixed C√N disk even after integral unimodular normalization. This is a necessary escape condition, not evidence that escape improves the constant or that the height conjecture follows.

## Three archive transfers

- [April S28 Burnside enumerator](https://github.com/eliottcassidy2000/math/blob/79a098235882d070256c2142ea66f4c243511db2/04-computation/burnside_unified_s28.py): first retain the correct quotient. There, reversal restricts a pair-orbit's colors. Here projective sign identifies antipodes, so the Fourier variable is 2θ, not θ.
- [Farey roof S134](https://github.com/eliottcassidy2000/math/blob/79a098235882d070256c2142ea66f4c243511db2/04-computation/lrc_farey_roof_apmaxgap_opus_S134.py): adjacent rational directions control narrow angular intervals. The strip estimate is the aggregate near-parallel check; it does not require a uniform Farey spacing approximation.
- [July honeycomb–metagraph isoperimetry](https://github.com/eliottcassidy2000/math/blob/79a098235882d070256c2142ea66f4c243511db2/05-knowledge/hypotheses/HYP-9022-metagraph-isoperimetric-dimension.md): the answer depends on the cost being optimized. Here ordinary boundary minimization is not used: an entire affine class ties, and the sharp inequality compares angular concentration with radial filling.
