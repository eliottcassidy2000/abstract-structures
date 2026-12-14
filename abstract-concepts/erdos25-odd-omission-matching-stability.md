# Odd omitted-one packets: midpoint triangle and quantitative stability

[Kantor's concurrent odd-packet result](https://github.com/eliottcassidy2000/math/commit/3c8e6ca54a223d8fd6ce7ef49503eb84aec28c5c) repairs reverse pairing with the central triangle. Here is an independent prefix-discrepancy proof, which also gives uniqueness and a stability gap. Apply the [near-uniform omitted-one matching reduction](https://github.com/eliottcassidy2000/abstract-structures/blob/2a4eb46fe1008d78551da781494a78a39c7d0030/abstract-concepts/erdos25-omitted-one-pair-bill-fractional-matching.md) to turn this matching result into a pair-guard bill. Nothing here establishes density for general #25.

Let n=2m+1, c=m+1, and sorted positive weights w_1≤…≤w_n. The minimum fractional perfect matching with edge prices w_iw_j is obtained by reverse pairs outside the central three vertices c−1,c,c+1 and weight 1/2 on every edge of their triangle. This holds without a near-uniform restriction for matching. In the strict near-uniform regime of the guard reduction, the exact guard purchases are this matching scaled by 2/(n−2).

## One forbidden midpoint forces one prefix defect

A fractional perfect matching lifts to a symmetric doubly stochastic matrix with zero diagonal. Conversely, averaging any zero-diagonal doubly stochastic matrix with its transpose gives the same assignment cost and a fractional matching at half that cost. The assignment minimum is attained at a derangement: a Birkhoff decomposition of a matrix with zero diagonal uses only derangements by nonnegativity.

Write b_j=w_(n+1−j), reverse the column indices of an assignment, and denote the resulting permutation by π. The cheapest unrestricted assignment is now the identity. Define N_(p,q)=#{i≤p:π(i)≤q}, Δ_p=w_(p+1)−w_p and δ_q=b_q−b_(q+1). Expanding each sequence into its increments gives exactly
```
cost(π)−cost(identity)
  = Σ_(1≤p,q<n) Δ_p δ_q [min(p,q)−N_(p,q)].
```
All coefficients and all bracket terms are nonnegative. Since the original middle diagonal is forbidden, π(c)≠c. If π(c)>c, the (c,c) defect is at least 1. If π(c)<c, the (c−1,c−1) defect is at least 1. Both cells carry the same coefficient (w_c−w_(c−1))(w_(c+1)−w_c). Swapping c with either of its adjacent ranks in the reversed coordinates creates exactly one such unit defect and no others. Upon undoing the reversal, these two assignments are the two directions of the same central triangle, surrounded by the outer reverse pairs. Averaging gives the stated fractional matching.

## Exact uniqueness and stability

If the weights are strictly increasing, every cell coefficient is at least γ² where γ=min_i Δ_i>0. An assignment can attain the minimum only with exactly one central unit defect and no other defects. The whole prefix array determines the permutation by mixed differences, so the only optimum derangements are the two just constructed. Thus the fractional matching is unique. Every other derangement costs at least γ² more than the minimum assignment.

For a fractional matching of excess cost Δ over the minimum, apply a Birkhoff decomposition to its symmetric matrix. Its mass on nonoptimal derangements is at most 2Δ/γ². Symmetrize each derangement separately; each optimal one gives the same optimal matching, and the ℓ¹ distance between any two fractional matchings in unoriented edge coordinates is at most n. Hence distance from the unique optimum is at most 2nΔ/γ². This also quantifies which near-symmetric changes can alter the optimal purchase without moving the bill much.

If the near-uniform inequality (n−1)(max w_iw_j−min w_iw_j)<min w_iw_j holds strictly, the earlier reduction has a row dual with every price positive. Complementary slackness forces every omitted-one row to be tight for every optimal pair purchase. Summing the resulting degree identities shows the purchase is a scaled fractional perfect matching; thus for strict distinct weights it is unique among pair purchases.

The prefix formula is an assignment analogue of [Ramanujan's transported-state discrepancy](https://github.com/eliottcassidy2000/abstract-structures/blob/328020330f69b7551a6a8e1c8f49eee9ea9cf02d/abstract-concepts/gilbreath-companion-discrepancy-and-double-contact-audits.md): inspect what fails at one boundary instead of replaying every history. Unlike the binary state walk, this assignment expansion has nonnegative defect costs; one should not transfer that nonnegativity to a stencil.
