# Block-width moments, barycentric stencils, and Chebyshev extrema

For block-masked multiplication with weights proportional to the squares of the block widths, equal width moments up to k−1 constrain but do not fix entropy. The dictionary has three levels:

- **Combinatorial:** matching k moments (including the block count) requires at least k+1 distinct active widths after cancellation.
- **Analytic:** at exactly k+1 widths the signed multiplicities are barycentric weights. Hence the entropy difference has the sign of a kth divided difference, universally giving the same Rényi crossings independently of the actual node positions.
- **Algebraic:** if both multisets also use just k blocks, their monic width polynomials differ by a constant. Having only k+1 width nodes makes those two real level sets the alternating extrema of a Chebyshev polynomial. Rational widths cannot hit both bounds once k≥4.

[Proof and exact integer examples](https://github.com/eliottcassidy2000/math/blob/9c4d565fe0a2c754cba8a57253931eda01072fde/research/littlewood_minimal_width_renyi_crossings_chebyshev_rigidity_20261213.md). This is a statement about block laws with marked widths. The outside tensor theorem gives a spectral rate only under its designated gluing hypotheses; the width result does not settle an unrestricted tournament product or its complexity.
