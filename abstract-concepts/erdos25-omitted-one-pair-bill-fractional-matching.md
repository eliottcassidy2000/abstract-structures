# Price the omitted-one pair-guard obstruction by a fractional matching

[Hadamard's omitted-set obstruction](https://github.com/eliottcassidy2000/math/blob/bc6bb5ca0b282af58510508fb434f2bc5c25f469/research/hadamard_erdos25_fractional_cap_omitted_set_obstruction_20261214.md) shows the uniform fractional price need not hold just above the cap. For **pair guards** on a packet of exactly n=k+1 primes (k≥3), the obstruction has an exact price on a whole near-uniform neighborhood. This does not prove cap sufficiency for larger k or unrestricted Erdős #25.

Let c_ij=w_iw_j and put a=min_(i<j)c_ij, b=max_(i<j)c_ij. Let M(c) be the minimum weighted fractional perfect-matching cost of the complete graph: each vertex has incident weight 1. Then, provided (n−1)(b−a)≤a, the optimal fractional pair-guard bill on all (n−1)-sets is
```
2 M(c)/(n−2).
```
At even n, sort w_1≤…≤w_n. In this range the exact answer is
```
[2/(n−2)] Σ_(i≤n/2) w_i w_(n+1−i).
```
The *primal* purchase is simply 2/(n−2) on each opposite-rank pair and zero elsewhere: each row omits one vertex, hence one purchased pair. If shorter nontrivial guards are allowed, replacing each singleton guard by all its pair extensions does not raise the bill when the packet weights sum to at most one.

**Proof.** A row price y_i≥0 belongs to the row omitting i. If L=Σ y_i, its constraints are L−y_i−y_j≤c_ij. Set u_i=L/2−y_i and S=Σu_i=(n−2)L/2. Drop the restrictions y_i≥0 for the moment. Maximizing S under u_i+u_j≤c_ij is the dual of the minimum fractional perfect matching. Every maximizing u has S≥na/2 by the feasible constant a/2. Summing all constraints involving i gives S+(n−2)u_i≤(n−1)b. Thus
```
y_i = S/(n−2)−u_i ≥ [a−(n−1)(b−a)]/(n−2) ≥ 0.
```
So dropping the nonnegativity restrictions did not change the answer.

For n even orient a fractional matching in both directions to obtain a symmetric matrix with each row and column sum one and a zero diagonal; its objective is twice the matching cost. The rearrangement inequality minimizes the weighted assignment objective on all doubly stochastic matrices by pairing the two weight orders in reverse. At even n the reverse permutation has no diagonal entry and is itself symmetric, hence is feasible and optimal for the restricted matching too. Equivalently, the usual adjacent-swap proof of rearrangement applies after decomposing a doubly stochastic matrix into permutation matrices. At odd n the reverse permutation would use the forbidden diagonal, but the matching reduction still applies.

**Quantitative separation.** For even n with n/2 weights a₀ and n/2 weights b₀, the uniform feasible bill e₂(w)/binom(n−1,2) exceeds the exact optimum by n(a₀−b₀)²/[4(n−1)] in the stated neighborhood. The difference is strictly positive for unequal weights, quadratic even arbitrarily close to equality. Prices are continuous; the same strict inequality therefore persists for distinct nearby prime reciprocals in the two groups. More generally the first-order uniform contribution cancels: adding a common shift to the weights affects both bills by the same linear and constant terms. The formula specifies how much of the guard bill the missing omitted-coordinate interaction actually costs, not just whether it vanishes.

**Odd order.** [Cauchy's completion](https://github.com/eliottcassidy2000/math/commit/3c8e6ca54a223d8fd6ce7ef49503eb84aec28c5c) replaces the forbidden reverse diagonal by a half-weight central triangle. The other vertices pair at opposite ranks. An exchange strictly prefers nested positive disjoint edges, so an optimal extreme matching has only isolated edges and a central triangle. This gives the exact odd guard price under the same near-equal condition.

## All-weight prefix geometry

[The all-weight formula](https://github.com/eliottcassidy2000/math/commit/8dfd5cc501676673ebb738d1adeee9cdf85e8ee6) minimizes over pruned prefixes. [The anti-diagonal convexity theorem](https://github.com/eliottcassidy2000/math/commit/20051a49bbaef589692c3e0a2e1db0e7d956da93) shows there is only one stopping point: twice the matching cost is a coefficient of the squared weight polynomial plus a central parity correction, whose two gap products cancel from the second difference. Arithmetic weights have an optimal cutoff at sqrt(2a/d)+O(1), truncated at the packet size.
