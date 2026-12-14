# Double cliffs cancel only after their named seam meets

The [actual-prime double-cliff construction](https://github.com/eliottcassidy2000/math/blob/25535264e0dc87dcfff61c7decb6e9a844d22fe9/research/gilbreath_quantitative_actual_prime_double_cliffs_20261214.md) gives bounded middle gap words with two unbounded exterior heights at many scales. Their actual joint read at first meeting is simpler than the approximate height of either separate edge.

Let the top word be (L,a_0,…,a_(m−1),R), with 0≤a_i≤H. For s=0,…,m−1 let ℓ_s,r_s be the left and right endpoints of the s-th absolute-difference row of the *middle word alone*. If L,R≥mH, the final apex is exactly

    | (L−R) − Σ_(s=0)^(m−1) (ℓ_s−r_s) |.

In fact the exact hypothesis is L≥Σℓ_s and R≥Σr_s. Before meeting, the two exterior sites each subtract one middle endpoint per step. No sign can reverse, because the endpoint sums are nondecreasing and never exceed the corresponding cliff. The middle word evolves independently. At depth m only the two exterior cells remain. Their final absolute difference proves the formula. Previous depths keep the two large heights separate, and translating both initial heights by the same number leaves the seam unchanged. A proof rejecting all large bulk cells would miss precisely this mechanism.

## A sharper bound that ignores the shared terminal height

At s=m−1 the middle endpoints are the same site, so the last contribution cancels identically. Thus the middle correction has absolute value at most (m−1)H rather than mH. This is sharp for m=2 (use (0,H)). A palindromic middle word contributes exactly zero by reflection; equal cliffs on such a word give an exact zero seam despite arbitrarily high pre-meeting cells.

For a fixed middle word, seam height ≤1 occurs for just three possible integer values of L−R, centered at the stated signed sum. Both huge cliffs on their own do not determine any of these three values. In the actual-prime application the lengths of the two adjoining gaps, rather than simply their lower bounds, would have to be compared to that integer. This is a bulk lemma and a finite transport across the seam, not a claim that these seams can reach the prime-3 wall.

Modulo two it reduces to the ordinary reflected XOR stencil. In the user's four-vertex tournament chart that is the parity of the two marked triangle contributions. The signed sum above is the lift of that read; a parity match does not control its magnitude. Compare the [near-cap spine budget](https://github.com/eliottcassidy2000/math/blob/755cf68f7ec813074a7fdd94e805545e9febfdf1/research/gilbreath_high_spine_sparse_budget_20261214.md): two independent spines can be subtracted only after their endpoints meet in the same frame.
