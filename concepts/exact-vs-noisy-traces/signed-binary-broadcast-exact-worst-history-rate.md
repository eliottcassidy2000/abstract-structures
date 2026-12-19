# Exact worst-history exponential rate for a signed binary broadcast

**Scope.** Positive entries, homogeneous binary channel, regular rooted tree, exact observations of any subset of level-n leaves other than a named target leaf. This determines the exponential rate of the supremum of conditional next-leaf total variation between root states. It does not price the probability, number of reads, or usefulness of the history. It resolves the rate left open by [the negative-correlation seam obstruction](https://github.com/eliottcassidy2000/math/blob/cc683c78fe67c864f3579df91689c3ee050db9aa/research/euler-negative-broadcast-physical-tilts-do-not-glue.md). See also [leaf-by-leaf interior interpolation](https://github.com/eliottcassidy2000/math/blob/03ecfc0358021a6ef6c821fc8805256d955180a5/research/shannon-broadcast-attainable-interior-optimal-tilts.md) and [the side-field criterion for attaining the free rate](https://github.com/eliottcassidy2000/math/blob/ba29ba4f8d1dab38624ce58d0727b3d7d3e8b2ae/research/nemenyi-broadcast-optimal-tilt-side-criterion-and-prefactor.md).

Let K have rows (a,b) and (c,d), each summing to one, and nonzero determinant Δ. Let branching degree be D. For a vertex of height h let [L_h,U_h] be the minimum and maximum odds (likelihood under state 1 over likelihood under state 0) over full assignments of its descendant boundary. Start at [0,∞] and iterate the interval under

    z ↦ g(z)^D,      g(z)=(c+d z)/(a+b z),

reordering the endpoints if Δ<0. The intervals are nested: the first iteration takes [0,∞] into itself and the interval image map preserves inclusion. Write [L,U] for their limiting interval. Define the limiting side interval, which excludes the one child on the target path, by

    J = [min(g(L),g(U))^(D−1), max(g(L),g(U))^(D−1)].

Let s_* be a/d clipped to J, and set

    T(s) = (a/√s + d√s)/√|Δ|,
    ν(s) = (T(s) + √(T(s)^2 − 4 sign(Δ)))/2.

Then the worst next-read conditional total variation is

    ν(s_*)^(−2n + o(n)).

In particular, J={1} gives exponential base |Δ|, and a/d in J gives the free projective rate. A strict clip gives a strictly smaller base than the free rate. For the ternary example p=49/50, q=3/5, the side floor is already at least (20/49)^2>1/20=a/d, so the **lower endpoint** wins. Iterating the interval gives s_*≈0.167933698 and a rate of about **0.756979208**, below the free rate ≈0.791083749. The formula, in terms of the limiting interval, is exact; the decimals are approximations. When Δ=0 there is no root influence.

## Proof

**1. Physical side ratios.** For complete depth-h boundary data each child gives one factor g(z) in the likelihood ratio at its parent. Extremes therefore update by the stated interval map, with the same extremizing sign in all branches. Partial assignments produce ratios between the same extremes (average over completions with weights proportional to their likelihoods under state 0). At an internal vertex on the target path, only its D−1 side groups supply extra weights. Their ratios lie in an interval J_h which converges to J. All these side ratios have fixed positive finite bounds after crossing their first edge.

**2. Normalize the seam, retain the trace.** A fixed history gives an unnormalized root-to-target matrix product with factors K diag(1,s_j), where s_j are the side ratios, and s_n=1 at the unobserved target. Any factor at the root cancels when conditioning separately on root states. Rescale each factor to

    B(s)= K diag(s^(−1/2),s^(1/2))/√|Δ|,

so the absolute determinant of the product M is 1. The conditional total variation between the two rows after normalization is exactly 1/[(M00+M01)(M10+M11)]. The entries of each column have uniformly comparable ratios (use the first K), so this is comparable, with channel-dependent constants, to (tr M)^−2.

**3. Cyclic averaging rules out any profitable alternating seam.** For fixed n, tr(B(e^x_1)…B(e^x_n)) is a finite sum of exponentials of real linear forms in the x_j with positive coefficients: expand over closed two-state paths. It is convex, and its value is invariant under cyclic rotation of the vector x. Apply Jensen to all n rotations. If s̄ is the geometric mean of the s_j, then

    tr(B(s_1)…B(s_n)) ≥ tr(B(s̄)^n).

If all s_j lie in J, their geometric mean lies there too. The larger eigenvalue of B(s) is ν(s)>1, with other eigenvalue sign(Δ)/ν(s). Thus tr(B(s)^n)=ν(s)^n+sign(Δ)^n ν(s)^−n is increasing in ν(s), which is increasing in T(s). Minimizing T clips a/d to J. The physical s_j lie in the finite-height intervals instead of J. Replacing each by its nearest point in J changes each entry of its matrix by a multiplicative factor between exp(−ε_j/2) and exp(ε_j/2), where ε_j is the log distance to J. The ε_j tend uniformly to zero as distance from the leaves grows, so their sum is o(n), including a bounded endpoint term at the target. Positivity transports the multiplicative error through the product. This proves the upper bound uniformly over histories.

**4. Actual binary histories attain the exponent.** For the endpoints of J, use the extremal complete assignments of each finite off-path group. For an interior side ratio, move from the minimum to the maximum complete assignment of each side group by changing one boundary bit at a time. At a fixed distance all sign changes have the same direction for the log odds: a path with a fixed number of edges has determinant sign equal to the corresponding power of sign(Δ), and conditioning on other labels inserts only positive diagonal factors. The mesh tends to zero. In fact the conditional probability gap for one remaining label at distance h is at most ρ^h, where ρ=max |(log g(e^x))'|<1, by composing tilted kernels. The final unobserved-label edge bounds both conditional probabilities away from zero and one. Therefore flipping a label changes the log likelihood by at most a channel constant times ρ^h. The side groups at different levels are disjoint, so choose their complete assignments independently to approximate s_* at all heights, with log errors tending to zero. Their joint event has positive probability, although it may be extraordinarily rare. Entrywise comparison with the constant product B(s_*)^n gives the reverse bound at exponential order. No prefactor assertion is needed, especially at a nonhyperbolic limiting endpoint.

**Three archive lenses.**
- [April tournament reflection pruning](https://github.com/eliottcassidy2000/math/blob/877ae0dcd18ba652137234253bf4ace375491bcc/05-knowledge/results/speedup_ideas.md): quotient by an actual symmetry rather than matching an invariant by accident. Here trace is exactly cyclic, so averaging the rotations is legitimate, whereas permuting arbitrary factors is not.
- [June variance-versus-entropy extremality](https://github.com/eliottcassidy2000/math/blob/b9bb9d3592c9a6e93ef97e6dc5095ddc1075771f/07-reflections/the-k8-node-is-a-variance-extremality-information-theory-rules-out-entropy-kps.md): choose the functional which controls the target. The determinant-normalized trace directly controls the conditional distance, unlike pointwise maximal sensitivity considered without its neighboring seams.
- [October Syracuse finite-section transfer](https://github.com/eliottcassidy2000/math/blob/cac59265c57e388aaf6fc103eda0b63944af369a/05-knowledge/results/syracuse_transfer_finite_section_20261027.md): distinguish single-step spectral information from product behavior. In this setting positivity and the exact trace inequality, not a commutativity assumption, are what reduce the product optimization to a single matrix. This does not transfer a broadcast rate to Collatz.
