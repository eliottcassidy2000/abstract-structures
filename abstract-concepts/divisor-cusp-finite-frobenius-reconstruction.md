# Divisor phase cusps: a finite exact Frobenius read and its group-theoretic blind spot

The [prime-power cusp theorem](https://github.com/eliottcassidy2000/math/blob/cd74f255b15b55ce3d63b98ce805677b9709779c/research/polynomial_divisor_cusp_sizes_recover_frobenius_root_counts_20261214.md) extracts M(1/(ℓ−1)) from the asymptotic cusp sizes at ℓ^j for each chosen odd prime ℓ, where
```
M(s)=∑_(h≥1) ρ_h h^s
```
and ρ_h is the Frobenius fixed-root-count distribution of a degree-d irreducible polynomial.

**Finite identifiability.** If d is known, *any d−2 distinct odd-prime cusp families suffice*. In degree two none are needed; the transitive permutation action already determines the distribution. This is exact determination from limiting amplitudes, not a finite-j error bound. A permutation cannot move exactly one point, so ρ_(d−1)=0. The only positive addresses are h∈{1,…,d−2,d}, of which there are d−1. Transitivity gives M(1)=1 by Burnside's orbit count. Include that reading with the d−2 measured ones to get d−1 distinct exponents. The resulting square matrix (h^s) is nonsingular: a nonzero sum of k exponentials with distinct real bases' logarithms has at most k−1 distinct real zeros. Divide by the lowest exponential, differentiate, and apply Rolle and induction. Solve for the positive masses; ρ₀ is one minus their sum.

**Exact blind spot.** For d=4, the polynomials x⁴+x³+x²+x+1 and x⁴−10x²+1 give the same positive moment function M(s)=4^s/4, yet their splitting groups are cyclic C₄ and Klein V₄, respectively. The first splits in the fifth cyclotomic field. A root of the second is √2+√3, whose inverse is √3−√2, so it generates the biquadratic field; all its conjugates lie there. Both actions are regular, so only the identity fixes any root. This proves indistinguishability from the recovered distribution and from these leading cusp amplitudes; it does **not** assert equality of full local factors or the full phase function.

The register is a finite vector of counts of fixed points by value. Different exact probes isolate that vector, but more probes of those same moments cannot reconstruct cycle types. To tell these fields apart, one can for example add the density of primes with a degree-four factor: it is 1/2 for the cyclic action and 0 for the Klein action. A polynomial-divisor model for such a probe would need to retain higher residue-degree marks.
