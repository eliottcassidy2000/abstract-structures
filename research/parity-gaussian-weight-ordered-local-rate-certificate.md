# Weight-dependent capacities strengthen the Gaussian certificate

The [uniform local-rate theorem](https://github.com/eliottcassidy2000/math/blob/9a5cbddb75e3c9de644d8896f3b3381a14cd6b1f/research/parity-gaussian-local-rate-fractional-information-bases.md) need not use the same scalar capacity at every row. Fix weights and a tilt, with z_i=|tanh(t w_i)|. Let C_S be the dependency code shortened to the actual row set S. Put D(z)=((atanh z)^2+log(1−z²))/2, and

    f_z(p)=p log(1+z^(1/p)) for 0<p≤1,   f_z(0)=0,
    b_i=max{p in [0,1]: f_(z_i)(p)≤D(z_i)}.

At z_i=0 use b_i=1. Then the independent Gaussian bound holds at the specified tilt if for every S,

    dim C_S ≤ Σ_(i∈S) b_i.

This allows many rows to pay much less than the worst local scalar cost. It is exact for coordinatewise fractional basis feasibility, not necessary for the Gaussian bound itself.

**Proof.** For any nonnegative capacities b_i, a distribution on information bases with marginals p_i≤b_i exists iff these same inequalities hold. A basis must take at least dim C_S columns from S, proving necessity. For sufficiency separate the basis hull from the downward capacity orthant if they do not intersect. The separating weight is nonnegative and would assign every basis greater cost than Σ_i b_i w_i. But an increasing-weight greedy basis uses exactly dim C_{S_t} columns from each high-weight set S_t={i:w_i>t}. Integration in t gives the opposite inequality. This includes zero capacities.

For any such basis distribution with marginals p_i, the positive codeword sum has log at most Σ_i f_(z_i)(p_i). Rewrite the individual factor for row i using exponent c_i/p_i in each basis containing it, and apply weighted Hölder; restriction to each information basis parametrizes every codeword. If p_i=0, omit its factor for an upper bound (since it is at most one). Continuity handles z_i=0. Differentiating shows f_z increasing in p. Hence the total fits the Gaussian slack Σ_i D(z_i).

**Generalized Hamming weights.** If d_j is the minimum support size of a j-dimensional subcode, put k(m)=max{j:d_j≤m}, allowing j=0. If b_(1)≤⋯≤b_(n) is the capacity order, the simpler sufficient test is

    Σ_(i=1)^m b_(i) ≥ k(m) for every m.

It needs only the weight histogram and the generalized Hamming weight hierarchy; the full named test preserves which short supports actually occur on low-capacity rows. For a whole weighting apply the test at each tilt.

**One common budget.** The coordinatewise caps may themselves be replaced by minimizing Σ_i f_(z_i)(p_i) over the basis polytope and comparing that minimum with Σ_i D(z_i). This is convex minimization, since f_z is a perspective of log-sum-exp. It can succeed even when no basis distribution pays every row separately. This remains a sufficient comparison for random signs, not deterministic Chowla cancellation.
