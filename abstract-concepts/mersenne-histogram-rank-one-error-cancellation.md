# Mixed collisions expose a rank-one residue error

**Carrier.** Exact binary digit histograms on two blocks modulo a binary repunit. The observable is a density on residue classes, not an individual word or a prime count.

**Marked read.** Compare two possibly different histogram weights in the same cyclic-carry transfer matrix. The mixed collision count is the inner product of their residue densities. Whiten by the two exact marginal binomial totals before reading the joint fluctuation.

**Move.** In a Gaussian-size window, the leading collision kernel is proportional to the product (1−2a²)(1−2b²) of the centered squared weight offsets. It has rank one. The separate error vectors therefore agree up to this scalar and a smaller residual. Each of the two off-center weights with a=±1/√2 cancels the common leading direction; the next term distinguishes the signs again.

**Scope.** This strengthens average mixing in a central window, including a fixed suffix and tests on the same repunit wheel. It neither supplies pointwise uniformity nor inserts prime indicators. [Mixed-rank proof, constants and audit](https://github.com/eliottcassidy2000/math/blob/374aafe342ef8e836c6cc3a15e36ff887caa5976/research/hardy-mersenne-two-block-gaussian-window-mixed-rank-one.md).

**Identify the common direction.** The centered cyclic lag-disagreement sum A=Σ2^(−h)D_h has variance L/12 on uniform residue labels. Differentiating the mixed carry transfer in just the unrestricted second weight gives covariance −1/12 with the balanced density error. This saturates the leading collision bound: the density error is −(A−L/2)/L up to an L² residual of order 1/L. A finite-range central limit argument then gives the sharp total-variation constant 1/√(24π). [Projection and proof](https://github.com/eliottcassidy2000/math/blob/9b519b4aceea64e9121c759321771777ee4fbfb8/research/hardy-mersenne-sharp-total-variation-constant-and-carry-variance.md).
