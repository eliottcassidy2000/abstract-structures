# Sparse exception charging

**Object.** An order-dependent nonnegative potential, a chain of alleged failures, and a transfer ruling out abrupt loss except for a priced defect.

**Operation.** If each window [x,B(x)] contains a failure, where B(x)≥mx for m>1, jump from n to the *largest* failure in [n+1,B(n+1)]. A second jump must exceed B(n+1). Thus even and odd subsequences are geometric despite possibly very short individual steps.

**Observation.** A transfer can absorb a relative defect bounded by a nonincreasing function ρ with finite integral against dx/x. Sampling on the geometric subsequences makes this defect summable. The geometric subsequences, not per-step expansion, are the invariant.

**Failure and next test.** A constant relative loss is not summable, so the argument cannot cover a fixed additional fraction of the window. Look for a cap-preserving overshoot operation with quadratic rather than linear edge-density loss. Do not treat an infinite collection of full windows as all-order coverage.

**Exact application:** [Erdős #600 proof](https://github.com/eliottcassidy2000/math/commit/a79ce1aafc66d1a2d748c44520bd9fccad0bf77e) · [problem docket](https://github.com/eliottcassidy2000/each-problem/tree/main/erdos-600) · [independent appearance of 2](https://github.com/eliottcassidy2000/numerology/tree/main/2) (index only; no proof transfer from the shared numeral).

[Occupancy at the saturation boundary](https://github.com/eliottcassidy2000/math/commit/50539f3c09859efc552ff8f149eee5f6bb131afd): when duplicate witnesses cost the fluctuation scale, separate a compact saturation band from the sparse high tail. Fixed factorial moments approximate the occupied-row probability, and the rescaled boundary contributes an explicit deterministic integral. This is distinct from requiring collisions disappear.

[Row thinning as a lower-tail certificate](https://github.com/eliottcassidy2000/math/commit/e4e5ef1c496213328ac9e52685bc59fee1860b9b): average the avoidance bound over one independent coin per physical row. A configuration with R certified rows then contributes exactly 2⁻ᴿ, irrespective of witness multiplicity, and no entropy of all deleted sets enters the target exponent. Reshaping mixed pool widths also gives a concave one-ratio budget.

[Critical-window occupancy process](https://github.com/eliottcassidy2000/math/commit/b05e16357de048aa1365df3f311c28f35604654d): transfer absence on fixed sets of rows and labels, then count exact patterns through inclusion–exclusion. The covariance is the average of the conditional row covariances, not the covariance evaluated at the average profile. Fourth-moment bounds give tightness as the window endpoint moves.

[Two-scale overlap fluctuations](https://github.com/eliottcassidy2000/math/commit/b3c6a0ff61372b47ca814e1b7c512d64a77c6657): extended rowwise centered interactions to all residuals, and found the smaller Gaussian scale for actual overlaps. High-residual changes are charged only if a changed row has a hit; the full label totals and smaller overlap deviations have independent limiting laws.

[Outer overlap Poisson clocks](https://github.com/eliottcassidy2000/math/commit/6b54811a96467a7be587cb1b56db547688cecfe5): after the Gaussian saturation band, rare pairs and triples have different outer scales. The last overlapping row follows an explicit extreme law, with a totient mark weighted by the overlap order and independent uniform auxiliary-prime marks.

[Thin witness cluster clocks](https://github.com/eliottcassidy2000/math/commit/090d537daf12d3eed7f0b282d818977e2f361eb8): bounding overlap by connected physical-prime supports gives Poisson cluster laws even when unrelated witnesses saturate the row. At the critical width, one must retain the shared residue environment and distinguish counts of clusters from counts of rows.

[Conditioned arithmetic void](https://github.com/eliottcassidy2000/math/commit/bfd339273ef465a3dd091c9ceab601c17bc46a86): squeeze a dependent row intensity by independent prime factors using disjoint small cofactors below and forced early prime powers above. The resulting Laplace cost gives a sharp residue cutoff and an empirical description of the exceptional environment.
