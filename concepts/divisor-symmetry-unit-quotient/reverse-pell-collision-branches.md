# Reconstruct a divisor collision by reversing its descent

Keep the squarefree weights, the quotient, and the sign of the constant while applying a decreasing shear/swap. If the terminal state is unique and the inverse is deterministic, there is no branching at fixed weights and height: the rows occur on a single forward recurrence. A sign bit may select only every other step, which changes the growth order of the first exceptional row.

In the Type II short-denominator collision, grouping two reverse steps gives the determinant-one matrix
```
[1  X  ]
[1  X+1]
```
acting on (s,w), with X=md and initial (1,1). The trace is X+2, and the selected rows are d·s·w. Equivalently w_i=U_i((X+2)/2) and s_i=w_i−w_{i−1}, with w_{−1}=0. This is the same transfer-polynomial mechanism as a frieze, but the sign selection and the divisor multiplier are indispensable for reconstructing the actual residue. The first new row is cubic rather than quadratic because the quadratic row has the wrong sign. [Arithmetic classification and replay](https://github.com/eliottcassidy2000/math/blob/5a66eb9e28ee741a45a8eb6eb24358232d205f16/research/erdos_straus_reverse_pell_collision_atlas_20261214.md).

**Count the layers separately.** Every parameter w contributes tau(w) named classes and the inverse recovers w and the layer uniquely. The row polynomial on layer r has degree 2r+1; the divisor sums for the first two layers are separately visible. For F(x)=x log x+(2γ−1)x, the nonbasic class count through K is F((K/m⁵)^(1/3))+F((K/m⁹)^(1/5))+Oₘ(K^(1/6)). [Proof and replay](https://github.com/eliottcassidy2000/math/commit/0441de768d1717665716684e75fc8a1deb978fd5).

**Uniform boundary read.** The two row sums of the positive transfer confine its degree-(2r+1) row polynomial between a monomial and the same monomial shifted by 2/m² in the parameter. Thus only the largest integer allowed by the monomial needs a Pell evaluation at any level. [Sharp bound and exact count](https://github.com/eliottcassidy2000/math/blob/0b8ec0142054b14182c1c50f8e465a688ca4b0e3/research/erdos_straus_pell_uniform_one_parameter_boundary_20261214.md).

**Growing prime tail.** A proof from single-event and pair-event estimates can transfer a Haar union tail without the lcm of the entire menu. For the nonbasic Pell tail, individual moduli and pairwise lcms remain polylogarithmic after truncation; their first and second moments transfer separately. This gives prime probability of order K^(-2/3) log K for K growing up to any fixed power of log T, and the restricted first-rung constant transfers too. [Proof](https://github.com/eliottcassidy2000/math/commit/2daac9bf4315bbaf30eb01d467ffdfe8919ebc76).

**Prime-index seam and height.** At Y=mℓ with ℓ prime all nonordinary rungs vanish. Keeping the two ordinary gcd marks forces every doubled modulus m²ℓ−1 to divide p+m or mp+1. Distinct large factors on many such rows force a superpolynomial lower height for saturation, even though each fixed window can be solved by CRT. [Exact seam and height bound](https://github.com/eliottcassidy2000/math/blob/2dda9f63049840fc1ea4c73cf63fe77eb4edf7a4/research/erdos_straus_extremal_short_bank_requires_large_prime_20261214.md).

**Sharper height:** Nath–Jha's large-factor theorem on the actual polynomial m²ℓ−1 gives log p ≥ cₘK^0.6265 for saturation, with deficit at least order K/log K below that. [Stable transfer](https://github.com/eliottcassidy2000/math/blob/ce412ae24ae2a0178ec572646d4949d38a18adca/research/erdos_straus_extremal_short_bank_requires_large_prime_20261214.md#unconditional-exponent-06265-from-linear-polynomials-at-prime-arguments).

**Square overlap rather than prime square.** [Cubic terminal cutoff](https://github.com/eliottcassidy2000/math/blob/97a072c14d046b251e91e0929b518bd4eac8a0b4/research/erdos_straus_full_prefix_all_numerators_cubic_cutoff_lucas_20261214.md): Vieta descent only requires that the old prefix retain tR from D=tR². Moving a leftover odd prime factor into t makes the test apply already at e≥2j; small-base Lucas prime-power possibilities are then excluded. Above m³ only a large fresh prime or the numerator-five Lucas prime square lane remains.

**Growing numerator.** [Uniform attainable rows](https://github.com/eliottcassidy2000/math/blob/d9e612bda81ebb67c3b50468e86a6b27cfaaa742/research/erdos_straus_fixed_prefix_count_uniform_growing_numerators_20261214.md) separate small cofactors, for which one residue class suffices uniformly, from the omitted tail of the harmonic unit sum. This yields uniform first-terminal counts for m≤(log log K)^(1+o(1)), not a distribution law for input primes.
