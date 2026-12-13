# Erdős #600: balanced hyperplane rounding makes the clone cut spectral

Use the [no-guard bisection clone ledger](https://github.com/eliottcassidy2000/math/commit/8c56de47e4d5ac928d8e979a8b20c8e7f1500ba2), the [marked integral lattice](../concepts/marked-integral-lattice/README.md) intake principle, and the [Goemans–Williamson random-hyperplane identity](https://www-math.mit.edu/~goemans/PAPERS/maxcut-jacm.pdf). The marked datum needed here is the off-diagonal correlation on **old edges**, coupled to a separate covariance estimate for balancing the cut.

## A certificate without assuming a regular host

Let G be one-page on even n vertices, with m edges and maximum degree Δ. Suppose each vertex has a unit vector u_v, with Σ_v u_v=0. Put

    Σ = (1/n) Σ_v u_v u_v^T,
    σ = (1/m) Σ_{uv∈E} (2/π) arcsin(<u_u,u_v>).

Then the gap g to cap two satisfies

    g ≥ (m/2)(3σ−1) − (3nΔ/2) sqrt[(1−2/π) tr(Σ²)].

In particular the certificate is useful when old-edge correlations are strongly positive but the vector covariance has small squared trace. No exterior clearance enters.

For a Gaussian random hyperplane let s_v be the signs and M=n^−1Σs_v. Its expected cut is m(1−σ)/2 by the hyperplane identity. Write ρ_uv=<u_u,u_v>. The sign correlation is (2/π)arcsin ρ_uv. The linear term cancels from E M² because Σu_v=0. By the positive-coefficient arcsin series,

    |(2/π)(arcsin x−x)| ≤ (1−2/π)|x|³ ≤ (1−2/π)x²

for |x|≤1. Thus E M²≤(1−2/π) n^−2 Σ_{uv}ρ_uv²=(1−2/π)tr(Σ²). Flip n|M|/2 majority signs to make a bisection, changing at most Δ edges per flip. The expected upper bound on the resulting cut is m(1−σ)/2+(nΔ/2) sqrt(E M²). Some bisection attains at most this cost. The exact clone ledger says g≥m−3c for that bisection, proving the formula.

## A spectral certificate and the dodecahedral example

If G is vertex- and edge-transitive and d-regular, take an adjacency eigenspace orthogonal to constants of eigenvalue λ and rank r. Normalize the rows of its orthogonal projector to unit length. Vertex-transitivity makes the diagonal r/n, so the row vectors sum to zero and have covariance squared trace 1/r. Edge-transitivity gives the same row inner product on every old edge; tracing the eigen-equation gives that value λ/d. Consequently

    g/m ≥ 3 arcsin(λ/d)/π − 1/2 − 3 sqrt((1−2/π)/r).

So a fixed normalized eigenvalue above one half in a growing nonconstant eigenspace forces a positive fractional gain. This conclusion is about these spectral certificates, not arbitrary one-page extremizers.

As an even-order example, take the line graph of the regular dodecahedron and its categorical powers. The base line graph has 30 vertices, degree four, and exactly one triangle per edge: the unique old page comes from the three edges at a dodecahedral vertex, since the dodecahedral graph has no triangles. Dodecahedral symmetry is transitive on flags and hence induces vertex and edge transitivity on the line graph; the product actions retain this on each categorical power. To check the eigenvalue without a spectrum table, in the usual golden-ratio coordinates the dodecahedral vertices have squared norm three and adjacent vertices are at distance 2/φ. Each vertex's stabilizer makes the sum of its three neighbors radial. Taking the inner product with the vertex gives that sum as √5 times the vertex. The three independent coordinate functions are therefore eigenvectors of the old graph with eigenvalue √5. For the line graph the unsigned incidence matrix shifts this eigenvalue by one: BB^T=3I+A and B^TB=2I+A_line. Its normalized eigenvalue is (1+√5)/4=cos(π/5). On the k-th categorical power the same normalized eigenvalue has multiplicity at least 3k (choose one coordinate function in one factor and constants elsewhere). Pages still project coordinatewise uniquely. The bound above gives **gain at least (2/5−O(k^(−1/2)))m** from the golden eigenvalue.

The example illustrates what the certificate can see. The proof does not show that an actual bounded-gap extremizer has positive edge correlation in a large-rank balanced kernel.


## Tensor-only alternative without transitivity

[One scalar tensor witness](https://github.com/eliottcassidy2000/math/commit/0fe0c16fd2adba285da44681b2818550551db40b) replaces growing whole-host eigenspace dimension by independent product coordinates. Center the same f both under uniform vertices and under degree-weighted vertices. Vertex balance and edge crossing then follow from separate central limit theorems. Rebalance by moving low-degree vertices, which is essential for irregular tensor powers. This gives a positive cap-two fraction for edge correlation >1/2 in tensor families, not a spectral characterization of general near-extremizers.
