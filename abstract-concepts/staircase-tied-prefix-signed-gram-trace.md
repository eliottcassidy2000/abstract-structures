# Signed Gram trace after a tied staircase prefix

**Exact:** Use signed Cauchy–Binet with active sign matrix X to sum the squared reciprocal cofactors. With v=Bᵀx and U=BᵀXB, the tie kills the top-left entry of the Gram matrix and leaves the derivative of a determinantal law with kernel (I−U+t vvᵀ)/2. Monotone coupling bounds the mean absolute raw score by ||v||², even when the chosen batch depends on the entire active prefix.

**Sharp:** For any fixed number q of separators chosen as one batch after a tie, the best leading slope increment is q times the single-separator gain. Signed blocks engineered with an inner all-plus core and a broader aligned shell make U tend to the identity and preserve the logarithmic harmonic scan. Higher cofactors genuinely matter even though they do not produce a superlinear leading gain here.

**Boundary:** Feedback *within* the separator batch, untied prefixes, and prime behavior are not covered. This uses the same determinantal trace idea as the fixed-bank bound, but for a sign-dependent kernel rather than the original unconditional staircase kernel.

[Proof and direct replay](https://github.com/eliottcassidy2000/math/blob/4042c6e51fd16354d0c840ae2d77bc9b6f78fdc7/research/lagrange-staircase-balanced-simultaneous-separators-trace.md)
