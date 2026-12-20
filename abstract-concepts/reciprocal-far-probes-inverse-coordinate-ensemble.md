# Far reciprocal probes form a universal inverse-coordinate ensemble

**Exact limit, fixed active names only.** Take the normalized staircase cofactor projection and condition on h inactive names beyond radius R. For the randomly ordered inverse coordinates t_i=R/j_i, the limit is the polynomial ensemble on [−1,1]^h with density proportional to ∏t_i²∏_(i<j)(t_i−t_j)². The active configuration affects how rarely the conditioning event occurs, but not the limiting conditional geometry. This follows by divided differences, which remove one Vandermonde without a spacing assumption.

**Two-name test.** When h=2 the full unnormalized integral is 8/15. The two same-sign quadrants have combined integral 1/60: the positive quadrant contributes 2/15−1/8=1/120 and reflection doubles it. Thus two far names fall on opposite sides with limiting probability **31/32**, not 1/2. For general h, the probability generating polynomial of the positive count is det(M_−+zM_+)/det(M_−+M_+), where (M_+)_(i,j)=1/(i+j+1), (M_−)_(i,j)=(−1)^(i+j)/(i+j+1), 1≤i,j≤h. Expanding the two Vandermondes and splitting each integration at zero proves the formula.

[Proof and numeric check of the conditional law](https://github.com/eliottcassidy2000/math/blob/d85f365e9a6356712d3b6a72bbaed0f5e3d424f4/research/weil-staircase-reciprocal-cofactor-multifar-tail.md). [Independent tail exponent and constant](https://github.com/eliottcassidy2000/math/blob/6c2204679e83be07278488c101edd97d6e650d11/research/cauchy-staircase-reciprocal-far-seam-repulsion.md). Neither result controls adaptive motion of the active names.

## Closed one-sided probability at every order

The [independent inverse-coordinate proof](https://github.com/eliottcassidy2000/math/blob/822550a5acc732a4bc4cd5d30fa44f024958ceb9/research/nemenyi-staircase-cofactor-joint-far-column-tails.md) gives the same conditional ensemble. Its probability that all h far sites lie on the same side has a closed form:
```
P_h = 2^(1−h) ∏_(1≤i<j≤h, i+j odd) ((j−i)/(i+j+1))².
```
The probability is 2 det(M_+)/det(M_++M_−). The denominator splits into the odd and even index blocks with entries 2/(i+j+1). Divide the Cauchy determinant for all indices by the Cauchy determinants for each block: all within-parity factors cancel, leaving exactly the displayed across-parity factors. For h=2,3,4 this gives 1/32, 1/2304 and 1/1179648.

As h grows *after* the fixed-order R→∞ limit, log(P_h)/h²→−log 2. The parity-filtered Riemann sum for twice the log product has limiting integral over 0<x<y<1 of log((y−x)/(x+y)). The logarithmic diagonal is uniformly negligible on a δ strip, by summing log(h/d) for gaps 1≤d≤δh and bounding the scaled sum by O(δ(1+|log δ|)); away from it, ordinary two-periodic Riemann sums apply. Substituting x=yu evaluates the integral as (1/2)∫₀¹ log((1−u)/(1+u))du=−log 2. This does not interchange the two limits.
