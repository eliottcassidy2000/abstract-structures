# Deterministic Pascal borrow row digit test

**Carrier:** a fixed base-b row M, uniform column J≤M, two-state borrow ledger in subtracting J from M. The marks are row digits and the terminal borrow zero.

**Operation:** count threshold crossings at each low-digit cut. Pairwise crossing counts give the exact conditioned covariance; the free affine recursion gives a summably close variance. Interior digits and direct extreme switches both generate local path pairs with carry totals differing by one, providing Fourier contraction.

**Preserves and forgets:** for prime base, the total is the Pascal coefficient valuation, not its unit part. The digit-count diagnostic characterizes diverging variance and a Gaussian limit, not the finite law. A power-of-base row has a geometric deficit; alternating binary rows have variance 2k/3+O(1). The modulus scale is the square root of the number of counted digit events. [Proof](https://github.com/eliottcassidy2000/math/blob/bd44e6fb3a368dfe154af8e58809a98e82a4630e/research/heraclitus-pascal-fixed-row-exact-covariance-digit-gaussian.md).