# Every even block count has a sharp pointwise repunit error at global balance

Take a uniform word of 2mL binary digits with exactly mL ones, with m≥2 fixed. Set q=2^L−1 and write ν for its residue law. Then
```
max_r |qν(r)−1| = qν(0)−1
                 = K_m L^(1−m) + O_m(L^(−m)),
K_m = κ_m (2m−1)!!/(2m)^m,
κ_m = 2(2/π)^(2m) (1−2^(−2m)) ζ(2m).
```
Thus four, six and eight blocks have sharp leading constants 1/16, 1/108 and 17/12288, respectively, at rates 1/L, 1/L² and 1/L³. There are no individually balanced blocks in the hypothesis. This extends the [four-block result](https://github.com/eliottcassidy2000/abstract-structures/blob/91a4f9319434845883a41390de4752ffcc123d00/abstract-concepts/four-binary-blocks-uniform-repunit-wheel-global-balance.md) and uses the carry parity from the [general histogram window](https://github.com/eliottcassidy2000/math/blob/0a128cb36805159fecc8c6548298884ab3f83686/research/riemann-hardy-mersenne-sharp-mixing-window-any-fixed-block-count.md) on a different tilt. The latter controls a collision statistic when the histogram moves, not this uniform pointwise error at the center.

## Exact maximum and carry trace

Split into halves, condition on the weight in the left half, and complement the right half. The original sum is then the difference of two independent residues with the same conditioned law. Their relative discrepancy is an autocorrelation of their centered density. Its absolute value at any translate is at most its value at zero by Cauchy–Schwarz; average to obtain the exact maximum.

At zero, let the difference between the two complemented column weights be d, with multiplicity binom(2m,m+d). On carries i,j∈{−m+1,…,m−1}, form M(z)_ij=binom(2m,m+2j−i) z^(2j−i), interpreting an out-of-range coefficient as zero. For congruent halves the unique cyclic carry comes from their weighted difference divided by q and its cyclic rotations. Reaching an extreme ±m forces all differences to equal that extreme, impossible under equal half weights after complementation. Thus the zero count N is [z⁰] tr M(z)^L. The total count D is [z⁰]B(z)^L, with B(e^t)=(2cosh(t/2))^(2m).

## Parity sets the first nonzero term

The signed parity moment of a normalized column difference at z=e^t is
```
ε(t) = (−1)^m tanh(t/2)^(2m).
```
Indeed the unsigned sum is z^(-m)(1+z)^(2m), while inserting (−1)^d replaces 1+z by 1−z and gives the factor (−1)^m. Row sums of M/B are (1+ε(t)(−1)^i)/2, since i+d must be even. At t=0, 2M/B is primitive: moves toward zero exist, moves from each nonnegative state i≤m−2 to i+1 use d=i+2, their reflections reach the negative states, and zero has a loop. Normalize the left Perron vector π(t) to have coordinate sum one. For the dominant eigenvalue λ(t) of M(e^t),
```
2λ(t)/B(e^t)=1+ε(t) Σ_i π_i(t)(−1)^i.
```
Reflection i↦−i corresponds to t↦−t, so the parity sum is an even analytic function. At zero the stationary distribution is the integer sampling of the density of a difference of two independent sums of m standard uniform variables, by the fair-binary leading-bit refinement. Periodization gives normalization and Poisson summation gives its parity sum κ_m (the half-integer sinc-power sum above). See the linked general histogram proof for this same stationary distribution. It follows that on the coefficient contour t=iθ,
```
log(2λ(iθ)/B(e^(iθ))) = κ_m θ^(2m)/2^(2m) + O_m(θ^(2m+2)).
```
The positive sign is important: (−1)^m from the parity moment cancels i^(2m).

The only maximal point on the unit circle is z=1: triangle equality under the irreducible comparison with M(1) forces all loop phases to agree, and loops at 0 and 1 have phases 1 and z. Near zero the trace is λ^L plus exponentially smaller terms; the coefficient integrals off a fixed neighborhood have exponential gap both for the trace and for B^L. On the local arc B(e^(iθ))^L is the binomial Gaussian, of variance 2/(mL) in θ. Subtracting the binomial benchmark before expansion gives
```
2^L N/D − 1 =
 L κ_m 2^(−2m) · (2m−1)!! (2/(mL))^m + O_m(L^(−m)).
```
In detail, restrict the Gaussian-scaled integral to |θ|√L≤L^(1/(12m)); the next Taylor term contributes O(L^(−m)), the squared leading perturbation contributes O(L^(2−2m))≤O(L^(−m)), and the O(L⁻¹) Gaussian moment correction has the same allowed size. The local remainder outside that interval is smaller than all powers by Gaussian decay. Replacing 2^L by q changes exponentially small terms only. For m=1 the squared perturbation is not a remainder and the claim does not apply.

Exact Laurent trace checks at L=4 give N=1360, 207702, 41708624 for m=2,3,4. A reproducible recurrence starts at each carry i, multiplies by the integer binomial edge weight at each of L steps, and adds the destination carry to the sum register. On a closed path this sum is the total digit difference (sum of 2j−i), so collect the diagonal entries at register zero.

## Scope and three historical transfers

A CRT predicate supported on any divisor of q inherits the same relative error, however small its nonempty uniform mass. Independent fixed prefix or suffix bits transport the law by an affine bijection. None of this controls arbitrary positional-moment fibers or the law reweighted by both prime indicators.

- [Ranked subset convolution for tournament cycle packs](https://github.com/eliottcassidy2000/math/blob/52ea1bd6d97c1b2c57364c054c3aeb8fcda91b76/04-computation/alpha_full_ssc.py): preserving the grade through convolution and then extracting it is essential. Forgetting the sum register in the carry trace loses exact balance, just as forgetting ranks in the subset transform loses the disjoint cover grade.
- [Fixed-prime factorial suffix compiler](https://github.com/eliottcassidy2000/math/blob/03de64389281c9b7a4a24d57634a19e3df2757a3/01-canon/theorems/THM-4257-fixed-prime-exponent-orbit-density-one-compiler.md): an exact suffix predicate transports to exponent classes, but the high bits are discarded. The present estimate works for the full wheel; it does not transport to a modulus not dividing q or to an arbitrary further conditioning on those bits.
- [Square-sum paired-block parity](https://github.com/eliottcassidy2000/math/blob/b88df2c4b7fe85e81d92dfe2f724ba99e7c78cbd/05-knowledge/results/session329_activation_and_regeneration_20261114/SQUARE_SUM_SWITCH.md): the 25-block template needs equality of parity signatures at opposite tags, not just a global count. In the carry proof pairing complementary halves similarly retains signed parity information, but the observable there is the stationary parity mean, not a literal Hamiltonian switch.
