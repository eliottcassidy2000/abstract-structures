# Four-copy bridge repair is a weighted matching for every price ratio

Extend the [four-copy frustration formula](https://github.com/eliottcassidy2000/math/blob/7a1479a6303545eba405b86e0e7dfad46f7f406c/research/gilbreath_four_copy_joint_edit_frustrated_bridge_formula_20261214.md), which gives a closed form at a≥b and an interval scheduling rule at general prices. No enumeration of long flip intervals is needed.

Cut the tied-XOR edges and eliminate balanced corridors as in that proof. In each interior component, gauge the strict majority to zero. Every strict vertex has positive unary flip cost if the sign price a>0. Every remaining edge has weight at least 2b if the gap price b>0. Only the frustrated edges prefer one, and every such edge has weight exactly 2b.

List the frustrated edges in their physical order e_1,...,e_F. Construct a path graph on that list. Between consecutive indices i,i+1 put a matching weight
```
  max(0, 4b − sum of unary flip costs of the strict vertices
                 strictly between those two boundary edges).
```
Then the exact interior penalty above the local floors is 2bF minus the maximum weight of a matching on this path. The formula holds for a,b≥0, using the same construction when some weights are zero. The pinned endpoint components still need the original two-state decoder.

Proof: partition a flip assignment into maximal intervals of flipped strict vertices. Relative to the all-majority assignment, an interval pays its unary costs and changes only the two boundary edges. If either boundary prefers zero, the interval cannot improve: the penalty on that side is at least the only possible saving 2b at the other. If a boundary is absent, remove the balanced open tail from the component before optimizing; the argument in the cited note treats it separately. For a strict flip interval touching a free end, there is a separate one-ended option, described below. For two present frustrated boundaries, shortening the interval to end at the first intervening frustrated edge preserves both possible savings and never increases unary cost. This can be done simultaneously by shortening each interval in place. The resulting intervals have consecutive frustrated boundaries. Two such intervals are compatible iff their boundary pairs do not share an edge: distinct ordered boundary pairs leave at least one unflipped strict vertex between their intervals. This is exactly path matching.

## Free strict endpoints: append two dummy edges

A free end can give a real improvement with just one frustrated boundary: it saves 2b rather than 4b. Handle this by adding a dummy boundary at each free end to the ordered edge list, of saving value zero. Allow a pair of consecutive endpoints in this augmented list with weight given by the sum of their two saving values minus the unary sum between them, clipped at zero. The same shortening proof holds, since replacing an absent boundary by an intervening real frustrated edge can only increase the available saving. A pair of two dummy edges, if there are no frustrated edges, has no positive weight. This augmented formula is the one to use for an interior component with free ends after cutting tied edges. It is not used on a physically pinned end or a charged repetition seam.

For a≥b, a one-ended interval gives no gain because it pays at least 2a. A positive two-ended match then flips exactly one 3–1 column between two frustrated bridges, recovering the published equal-price formula. At lower sign prices a match can deliberately flip a whole interval, still using just two consecutive named bridge addresses. Prefix sums of unary costs and the path matching recurrence give O(B) time. This is a structural edit formula, not information about integer Gilbreath heights.
