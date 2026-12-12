# Exact torsion gluing for affine-line tournament reads

[The affine-line bank](https://github.com/eliottcassidy2000/math/commit/99973a284a95a6d388f2eeeee379040f538117db) gives independent blocks on lines of F_q^d, q≥4. For a finite additive palette A with nonzero A[2], every line introduces a potentially different invisible constant in A[2]. These are genuine choices, not an artifact of the decoder. One can couple them with an exact graph ledger.

Retain the full bank on each line. Add any multiset of comparisons between leaf-edges on distinct intersecting lines; the compared leaf-edges must meet at the intersection point. Let C be the multigraph on affine lines with one edge per such cross-comparison. Let D=2(q−2), the standalone line-code distance. Then the distance of the augmented bank modulo the single global A[2] shift is at least min(D,λ(C)), where λ is the minimum size of a nontrivial cut (zero if disconnected). If λ(C)≤D this is exact. Thus distance at least D is equivalent to λ(C)≥D, and when there are B≥2 lines at least ceil(DB/2) cross-reads are necessary.

Indeed if a difference assignment is visible on any standalone line then it already costs at least D. Otherwise it is constant in A[2] on each line, so a cross-read is nonzero exactly when the two line constants differ. Any nonconstant assignment contains a nontrivial color-class cut. Choosing two colors on either side of a minimum cut attains λ(C). The lower bound on the read count comes from the minimum degree of C. This proof does not require A[2] to have just two elements.

A deterministic robust realization uses D repeated copies of each edge of any spanning tree of the line-intersection graph. That graph is connected: intersecting lines are adjacent, and disjoint lines are joined by a line through any point on each. A cross-comparison can use any one leaf-edge along each line through their shared point. The added cost is D(B−1), less than twice the incidence lower bound. Each line can first be decoded locally modulo its constant; with q and the palette fixed this is a constant-size computation per line. Subtract the chosen representatives and recover every tree-side phase by voting among its D repeats. Twice the total corruptions plus known erasures below D suffices for both stages. The construction is linear-time in the total number of comparisons and does not claim that the lower bound is attainable using distinct probes only.

**Transfer:** The ambient board can have correct data on every single line and still be wrong as a joint object. Here the missing datum is literally a graph of 2-torsion phase differences. Individual line decoding and inter-line synchronization are separately priced, unlike a scheme that commits to the first locally allowable phase.


## Optimal distinct reads

[A Hamiltonian intersection bank attains the exact lower bound](https://github.com/eliottcassidy2000/math/commit/8d0c48d3c0f8a0bad44f3101a2005dc265421d74). This is the active directory for the method.
