# Rigidity of the optimal leave-one-out retraction bank

The [actual retraction-bank theorem, M49307.w392675](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M49307.lean#L109-L143) controls one extension by a simultaneous average of retractions. Here is a sharp finite equality model for its bank constraint, not a claim about that extension's intrinsic metric.

Let q≥3. A row X=(X_1,…,X_q) has values in [q] with X_i≠i. Assume initially the marginal of X_i is uniform on [q] without i. For each unordered pair the cost is P(X_i≠X_j). The optimal maximum pair cost is 2/q. More strongly, the optimal joint law is **unique** and every optimal bank uses q(q−1) distinct rows. Its minimal equal-weight realization uses each such row once.

Each row induces a partition by its values. It is not constant, and its number of disagreeing pairs is minimized exactly for the partition (q−1,1), giving q−1. This follows by moving mass from smaller parts toward the largest part, or by maximizing the sum of the squared part sizes subject to at least two parts. If the maximum pair cost attains the average lower bound 2/q, then every pair cost equals 2/q and the joint law is supported on these minimizers. Any such row is indexed by an ordered pair (j,k), j≠k: all sites except j receive j, and site j receives k. Indeed the forbidden diagonal forces the unique outsider to be site j. Let p_j be the mass of rows with majority j. The pair cost is p_i+p_j, so q≥3 and equality for every pair force p_j=1/q for all j. The off-diagonal marginal at site i and value j then forces weight at row (i,j) to be 1/(q−1)−p_j=1/[q(q−1)]. Directly these weights give exactly the required marginals and pair costs. The case q=2 is the one deterministic reversed row; uniqueness of the majority index is not used there.

## Nonuniform marginal feasibility on the equality face

For arbitrary prescribed marginals μ_i(j) with μ_i(i)=0, a coupling with the absolute minimum **sum** of pair costs q−1 exists if and only if
    Σ_j min_{i≠j} μ_i(j) ≥ 1.
Every equality coupling is obtained by choosing probabilities p_j≤min_{i≠j}μ_i(j) with sum one, and taking mass μ_i(j)−p_j on row (i,j). Necessity is the same row criterion. For sufficiency these masses are nonnegative and their row sums are precisely p_i, so the marginal equations hold. On this face the pair-cost matrix is exactly p_i+p_j off diagonal. This characterizes the full face without asserting that a nonuniform minimax optimum always belongs to it.

## Robustness for almost optimal uniform banks

Suppose the maximal pair cost is ≤2/q+δ. Put b=P(row not of type (q−1,1)). A nonminimal partition has at least g_q=max(1,q−3) more disagreements: for q≥4 the second-extremal partition is (q−2,2); for q=3 it is (1,1,1). Therefore b≤binom(q,2)δ/g_q. On the good rows the majority masses p_i sum to 1−b. Summing p_i+p_j≤2/q+δ over j≠i gives
    p_i−1/q ≤ [b+(q−1)δ]/(q−2).
Consequently the ℓ¹ distance from p to the uniform majority vector is at most b+2q[b+(q−1)δ]/(q−2). On the good row (i,j), the mass is 1/(q−1)−p_j−b_ij, with b_ij the bad-row contribution to the marginal at (i,j). Summing Σ_{i,j} b_ij=q b and adding the bad mass itself bounds total variation from the unique optimum by
    (1/2)[(q−1)||p−unif||₁ + (q+1)b] = O(q²δ).
In particular an o(q^−2) additive error still forces an almost full bank in support, since omitting r of its equally weighted rows costs at least r/[q(q−1)] in total variation.

The named rows matter: optimal values alone do not construct a bank. Compare the archive's [shared-endpoint decomposition](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [marked nondiagonal Bézout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), and [hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). This is an equality and stability theorem about equidistant marginals, not a proof that the source's bound is sharp for its intrinsic φ′.
