# Digit contraction for marked Pascal wheel counts

**Carrier:** Newton evaluations modulo p, indexed by base-p words. **Kept mark:** a vector of color weights on every named position, with constant vectors on the intervals between marks.

Eliminate the highest digit using the [Lucas split](https://github.com/eliottcassidy2000/math/commit/98c0276ffcac4fa492efa38aa3c6f441bea0ff43). Sum the unrestricted lower coefficients in each fiber, but keep its top coefficient as a color. The resulting vectors have breakpoints only at the old breakpoints reduced modulo the lower block size, so their number never increases. The same recursion yields a rootless count, a histogram of zero hits in a prefix, or a count with an exact first-gap color. It includes the [affine finite-prefix cutoff](https://github.com/eliottcassidy2000/abstract-structures/commit/41addf4d59b18d2a8b9b4e8a7185625b75b2c145) but is not limited to leading digit one.

**Archive dictionary:** [Residue-tree precision](../concepts/residue-tree-precision/README.md) also folds high digits while preserving data that do not descend under a coarse read. Here the preserved data are weight vectors and interval boundaries; those are not Smith invariants. Rootlessness is not consecutive-prime occurrence.

[Exact recursion and 29,523-vector replay](https://github.com/eliottcassidy2000/math/blob/3e9ab45613ad1d50233fbc362ea1c94d878c4fb9/research/gilbreath_newton_wheel_digit_contraction_with_marked_prefixes_20261214.md).
