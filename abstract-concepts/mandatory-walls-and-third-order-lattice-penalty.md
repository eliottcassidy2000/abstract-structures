# Mandatory walls first cost at third order

**Carrier.** An adaptive partition minimizing the left-bin cost sum h² f(left) for a positive decreasing smooth function. Straighten by sqrt(f)-mass; call its length L and let b be minus the log derivative of sqrt(f) in this coordinate.

**Mechanism.** Uniform mass minimizes the quadratic bulk. Complete the square at the next free order to subtract the integrated variance of b times (L/R)^3. Fixed walls break the variance into within- and between-segment terms. Integer bin counts, with one fixed total, make the between-segment charge exactly a weighted squared distance to an affine lattice at that same order. The target for segment j is R L_j/L + L_j(mean_j b − mean b). An exact algorithm for the coefficient is to round via increasing marginal costs (2r+1−2 target_j)/L_j, keeping at least one bin per segment and adding the cheapest available increment until the total holds.

**Failure test.** Equal-mass halves may have distinct second-order target shifts. A single wall can alternate different third coefficients on even and odd totals. This is not a loss in the leading constant or a failure of local analytic optimization.

**Boundary.** Mandatory walls model only the source's same-integer-part requirement, not the common normalization or overlapping arithmetic observations. [Proof and archive crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e5636bbd08ab6e3c3c6c0d23c54ae9025f9caa12/sources/fermat-artin-adaptive-third-order-and-integer-wall.md).
