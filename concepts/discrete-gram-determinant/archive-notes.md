# Historical notes: discrete gram determinant

[Concept index](../README.md). Original public notes preserved with their stated proof scopes.

## 3. Near-maximal determinant: discrete Gram defect before analytic optimization

[AscendNoosphere, *The Determinant Gap Below the Hadamard Bound*, determinant step](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/SecondLevel.tex#L526-L665). Normalize Gram eigenvalues to 1+x_i. The trace fixes Σx_i=0, the Gram defect fixes Σx_i², and the determinant is their product. The source bounds Σ(x_i−log(1+x_i)) by factoring x_i² times a decreasing integral. It separately classifies Gram patterns with small discrete defect, and only then translates a Gram pattern into a changed entry. **Transfer:** do not infer that a small analytic deficit means one edit; prove the discrete inverse step. Contrast the exact next two [quartic code layers](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170), where distance is over extracted signs.
