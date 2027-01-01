# Integer multiplicity quadrature on the line: a sharp parity threshold

Given a nonempty finite list of real points with positive **integer** multiplicities, preserve its mass and its first d raw moments by moving points **only within its closed convex hull**. For d ≥ 1 the sharp worst-case number of distinct nodes needed is

    d if d is odd,  d+1 if d is even.

Only the locations move continuously. Neither rounding weights nor moving outside the packet is necessary. This is different from signed or real-weight Gaussian quadrature. We make no novelty claim about the moment problem.

## Proof

Fix the original list of weights, keeping equal points as separate labels if desired. Among representations with the same first d moments in the given interval, minimize moment d+1. Compactness gives a minimizer. Merge any coinciding labels by summing weights. If d+1 distinct nodes can be chosen, write them as x₀ < ... < x_d with weights w_i. Hold other labels still. The tangent

    v_i = −1 / (w_i ∏_{j≠i}(x_i−x_j))

preserves the first d moments to first order and decreases moment d+1 at rate d+1. Indeed the sums of x_i^k / ∏_{j≠i}(x_i−x_j) are zero for k<d and one for k=d by polynomial interpolation. The moment Jacobian has rank d by the weighted Vandermonde minors; the implicit function theorem gives a genuine local curve with this tangent and the same first d moments, not just linearized conservation.

For odd d the leftmost velocity is positive and the rightmost negative, so this descent stays inside even at both endpoints. For even d both outer velocities are negative: if at least d+2 distinct nodes exist choose the largest d+1 so the leftmost selected one is interior. Again this is feasible. The contradictions prove the bounds.

Sharpness with d distinct unit labels follows from Newton identities: the multiset is determined by its size and its first d moments. For even d take d+1 distinct labels of unit mass including both endpoints. A competing integer multiset expands to d+1 labels. Its monic root polynomial differs from the original by only a constant. It must be nonpositive at the left endpoint (odd degree) and nonnegative at the right. Both old endpoint values were zero, forcing the constant to vanish. In particular (−1,0,1) cannot in general be replaced by two integer nodes inside the interval, but **three** always suffice through the cubic moment.

## Application: the Landau receiver

Use the [paired Landau formula and local ordinate count, XX](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L915-L1000) as hypotheses. For a packet within radius r of c, mass n, and fixed frequency log m, Taylor at c gives discrepancy ≤ 2n(r log m)^(d+1)/(d+1)! since powers through d match. Hence for disjoint interval packets of width ≤2r≤2 and a cutoff T, their total error is O_m(T log T · r^(d+1)+log T) for fixed d. The cut packet costs O(log T) by the local count, with no small-denominator assumption.

At d=3 the scale is r=o((log T)^(-1/4)), without radius inflation. For all positive integer d the nodes remain real, not necessarily ordinates. The limit for each fixed m is preserved, not a finite-prefix inverse theorem. The application uses the source's analytic assumptions, not a verification of them.
