# Linear maximal correlation in squared-minor channels

**Carrier:** two uniformly independent-sign registers whose cross-Walsh channel is block diagonal by degree, with block r equal (up to a scalar sign) to the entrywise square of the r-th exterior power of a contraction C.

**Preserves:** the largest cross-correlation is the top singular value of the entrywise square of C; degree r cannot exceed its r-th power. Positive singular-vector product weights make the bound a Cauchy–Binet/Hadamard inequality. Independent erasures and flips rescale the two edge lists before applying the same criterion.

**Forgets:** maximal correlation does not itself give a Bayes decoding threshold or infer latent-clock sensitivity. A smooth bulk weight on the fair opposite-star staircase gives correlation 1−O(1/m), a separate finite-kernel comparison. [Exact proof and checks](https://github.com/eliottcassidy2000/math/blob/473f086e80c0608081f030b24a8344714818812f/research/heraclitus-staircase-cross-parity-maximal-correlation.md).