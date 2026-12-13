# Several near-ceiling reads can erase most of the inverse Pascal rails

Start with [budgeted Pascal rails](https://github.com/eliottcassidy2000/math/commit/30fc8717a9714287c0bf1762534b2e91ebf9982f) and the [reverse-wall lattice filter](gilbreath-reverse-wall-lattice-filter.md). Fix one wall word and one finite inverse triangle. At a marked read (v,x) let d(v,x)=(B_v(x)−Y_v(x))/2 be its measured half-deficit below the known all-addition height. The exact identity is
```
d(v,x) = Σ_(j,i) binom(v−j,i−x) q(j,i)
```
where q is the nonnegative integer right-parent height at a positive subtraction and zero elsewhere, and out-of-range coefficients vanish.

For every site whose coefficient in at least one marked read exceeds that read's deficit, q must be zero. Thus the relevant geometric support is the **intersection** of the allowed regions supplied by each read, with sites outside a read's causal cone unaffected. A saturation read (d=0) clears its entire causal subtriangle, not just its rim. Also, sum any family of observed deficit rows to cap the **number** of positive marks in their union by the sum of their deficits. The exact legal-branch replay then needs only the surviving scope, provided the final queried apex bounds all relevant ancestors (otherwise restrict the claim to the union of the marked causal cones).

For a particularly useful arrangement, measure both immediate predecessors (n−1,0),(n−1,1) of the final coordinate. Their half-deficits are D_L,D_R. A mark at column j<n in their overlap contributes binom(n−1−j,i) and binom(n−1−j,i−1) respectively, which sum to its final Pascal coefficient. If both predecessors saturate, the **entire earlier cone** is fixed to all additions: their union sees every earlier gate. The only possible end values are then the sum and, if legal, the difference of those two measured predecessors. For nonzero budgets, all earlier marks cost at most D_L+D_R regardless of the final deficit. The final mark itself is not covered by the two observables and can take a large toll, so an endpoint far below its global ceiling can still have a sparse and checkable interior. This is a marked gate distinction, not a parity-only reconstruction.

It supplies a reusable way to combine partial near-ceiling findings from separate views rather than incorrectly requiring the endpoint itself to be near saturation. Neither the existence of such measurements on actual prime walls nor their implications for Gilbreath is established.
