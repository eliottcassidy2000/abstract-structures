# Square-contact growth with residue seams

Read [the ordered residue forest lift](square-forest-residue-marks-and-rank-order.md), [the two-contact conic](../concepts/square-sum-endpoints/two-contact-rational-square-sum-compiler.md), and [edge-specific seam quotients](../matrix-tournament/periodic-seam-quotients-and-coupled-cycles.md). A forest has only an edge congruence test. A cyclic graph can present the same local tests but fail in their simultaneous lift.

**Exact positive test.** In a two-contact insertion at odd modulus m, if at every prime dividing m at least one of the two specified roots is a unit, the local conic can realize the marks. Use its parameter v−u when unit and the reciprocal parametrization v+u otherwise. Approximate the required real rank interval and the finite congruences together. Clear denominators by a square with root 1 mod m, so the original marks survive. This works throughout any 2-degenerate insertion order satisfying the unit test, without a polynomial height bound.

**Exact failure.** On a four-cycle all labels can be 0 mod 9, with desired edge roots (3,0,0,0) mod 9. Every edge passes mod 9, but the four sums would be (9,0,0,0) mod 27 and their alternating total must vanish. At the first lift in general, the edge-specific tests are sum-incidence equations modulo gcd(m,2s_e), with s_e the root mark. The proof does not identify a first lift with a global solution in singular cases.

[Proof and two modular counterexamples on math/main](https://github.com/eliottcassidy2000/math/commit/68b4e03aaf3e996ed0043f514f0c67e8aa58da1d).
