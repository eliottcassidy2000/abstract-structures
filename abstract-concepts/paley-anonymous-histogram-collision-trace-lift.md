# Anonymous Paley histogram collisions persist in arbitrarily large fields

The [smallest centered collision](https://github.com/eliottcassidy2000/math/blob/9d9209dc21b9daa240c6275e2f21be355d3689d8/research/riemann-paley-unnamed-histogram-five-vertex-collision.md) consists of A={0,±1,±2}, B={0,±1,±3} in F₁₁. In every odd-degree extension F_q/F₁₁, the trace preimages A',B' have the **same entire unnamed shift-count histogram**, yet their induced Paley tournaments are not isomorphic. Their size is 5q/11. This is an unbounded counterexample family for the anonymous readout, not a claim about rational elliptic-curve rank.

Let L=q/11, let χ be the quadratic character on F_q, and write χ₀ for the one on F₁₁. For odd extension degree, the restriction of χ to F₁₁ agrees with χ₀. Thus the sum S_d of χ over trace fiber d is κχ₀(d) for d≠0, by multiplying by d; at d=0 it vanishes by multiplication by a base nonsquare. Expanding the quadratic Gauss sum with additive character exp(2πi Tr(x)/11) then gives G_q=κG₁₁. Their magnitudes yield |κ|=sqrt(L), nonzero. In particular the number of nonzero squares in trace fiber d is (L−1)/2 for d=0 and (L+κχ₀(d))/2 for d≠0. No Gauss-sum sign formula is needed.

For any base support A of size a, define N_A(t)=#{y∈A: t→y} in the base Paley tournament, counting even shifts outside A. A vertex of trace t in the large tournament has exactly

    κ N_A(t) + (L−κ)a/2 + (κ−1)1_A(t)/2

outneighbors in A'. This follows from the fiber counts; it is constant across all L vertices of trace t. For the two base supports the joint histogram of (N_A(t),1_A(t)) is identical: their full shift histograms coincide, and their internal score multisets coincide. Hence the displayed affine formula gives identical large-field histograms.

Nevertheless the internal degree map is one-to-one on base degree values (possibly order-reversing when κ<0). The large-field minimum and maximum internal degree classes are therefore each one named trace fiber, coming from the base singleton degree-1 and degree-3 vertices. In the two base tournaments the arc between those two vertices points opposite ways. Between the corresponding large-field extreme degree classes, the two directed edge counts differ by L|κ|=L^(3/2), because each of the L source vertices sees (L±κ)/2 neighbors in the target fiber. Relabeling cannot change that count. Thus no induced-tournament isomorphism exists at any extension level.

More generally, any base collision sharing both inside and outside shift histograms lifts in the same way. An arc discrepancy between singleton score classes then survives as an edge-count discrepancy between entire degree classes. This is a finite-field tournament construction, not a cryptographic or prime-start inference.