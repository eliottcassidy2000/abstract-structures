# A named seam can force a color without raising the cost

**Carrier:** a weighted periodic path graph whose charged sites each have a color. **Mark:** the named transition state and the color of every charge. **Move:** refine the scalar potential on cycles and then join paths with the two seam positions identified exactly.

The zero-slack critical graph controls the asymptotic color polytope: normalize each simple cycle's color inventory by length, then take the convex hull. A path with bounded primary excess has bounded positive slack and bounded residual path length after tight cycles are removed. Exact finite optimal paths can still require colors absent from this polytope. On wheel 105, the only recurrent gcd colors at minimum charge are 3, 7, 21 and 35; their color mixtures form a tetrahedron. At parameter 99,998 a primary optimum costs 7,618 whether the ends are joined exactly or optimized independently under their common seam-color pair. Yet the joined optimum needs two gcd-5 labels and the independent optimum can use zero.

Compare [named seam vs end profiles](finite-transfer-cost-separability-and-seam-matching.md). [Proof, all cycles and lexicographic replay](https://github.com/eliottcassidy2000/each-problem/commit/e5b478d08efb87723abff319be9d4a9a26e2d4fa). This is a wheel-state obstruction, not a prime occurrence.
