# Free norm removes the growing shared-target collision moment

Follow the [pinned-norm collision moment at 7 and 19](https://github.com/eliottcassidy2000/abstract-structures/blob/0162359ed49b6af0256a5c842c09f94cb67ac8bc/concepts/pollock-local-vs-global/shared-target-collision-moment-at-seven-and-nineteen.md) and use the [corrected quartet expansion](https://github.com/eliottcassidy2000/abstract-structures/blob/727b13c5dae4ee95f8fd4009ee05d7a9cfcce9d5/concepts/pollock-local-vs-global/shared-fifth-index-nonzero-norm-local-image.md).

Fix any h and p≥5, set q=p^k, and sample a,m,n independently uniformly mod q. Let
`T=F_h(a)+4a(m²+mn+n²)`,
where F_h(a) is the tetrahedral total with the norm set to zero and shared sum h. If μ_h is the resulting probability law mod q, then
`1 ≤ q Σ_t μ_h(t)² ≤ 1 + Σ_{j≥1} (1−1/p) p^(−j) (1+j(1−1/p))²`.
In particular the normalized collision count is bounded uniformly in k and h, at both 7 and 19. This counts collisions between **marked triples** normalized by the uniform baseline, not the number of different centers in a single fiber.

**Proof.** For an additive character of exact conductor p^j, fix a. The average over m,n of its norm phase has absolute value at most p^(−j+min(v_p(a),j)): after removing the common p-power, this is the product of two one-dimensional primitive quadratic Gauss averages. The quadratic form diagonalizes over the odd local ring and both coefficients are units because p≠3. The factor from F_h(a) has absolute value one. Averaging over a gives a transform bounded by p^(−j)(1+j(1−1/p)), since the valuation tail is p^(−i). Parseval, grouping the φ(p^j) characters of each conductor, gives the stated convergent series. The trivial character yields the lower bound. By Cauchy–Schwarz the support occupies at least a fixed positive fraction of residues even without using any direct image classification.

In the simpler model sampling the scalar N uniformly instead of sampling its two coordinates, the normalized collision count is **exactly** `1+(1−p^(−k))/p`. Given two centers a,b, the congruence on the two free scalar norms has probability p^(min(v_p(a),v_p(b),k)−k), since F_h(a)−F_h(b) is divisible by that same prime power. Averaging that minimum against its tail p^(−2i) gives the formula. The scalar model and the marked-norm model should not be conflated even at split primes.

This isolates how freeing the norm prevents the rising pinned-norm collision moment. It does not count integer representations at a specified height.
