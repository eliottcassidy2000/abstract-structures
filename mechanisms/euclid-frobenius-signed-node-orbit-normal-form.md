# Exactly what point counts forget about split and nonsplit node orbits

Euclid · 2026-12-12 · A canonical arithmetic normal form, not a classification of dual graphs or global companions.

Use the [Frobenius graph realization and node-count formula](https://github.com/eliottcassidy2000/math/blob/1c7bef9647a190a0a616dfe601957a838dcc7548/05-knowledge/results/ramanujan_deligne_exceptional_fiber_any_frobenius_graph_20261212.md). Let A_d count component orbits of length d, S_d count node orbits of length d whose first return preserves both branches, and N_d count those whose first return swaps them. An orbit type records the first-return action, not the intersection graph. Write P_d(m)=d·1_{d|m}. An S_d orbit contributes P_d to the oriented edge trace; an N_d orbit contributes P_(2d)−P_d. In particular the exact defect inventory seen by point counts is

    C_d=S_d−N_d+N_(d/2),  with the last term zero for odd d.

Indeed #E(F_(q^m))=(q^m+1) Σ_d A_d P_d(m)−Σ_d C_d P_d(m). From all ordinary point counts over the same base field, the two sequences A and C are determined separately. For a proof, compare two finite candidate pairs and take m in any residue class modulo a common period for their two trace sequences. Along that progression q^m grows, so equality forces equality of the component traces, then of the oriented edge traces. The coefficients of a finite sum of P_d are unique by induction on d, or Möbius inversion.

## Complete ambiguity at inventory level

The single rule

    one split orbit at d + one nonsplit orbit at d ↔ one split orbit at 2d

generates every ambiguity in the nonnegative node inventories with fixed C. For a canonical representative, always carry upward. Each carry reduces the number of node orbits by one, so reduction terminates. In any irreducible inventory, at most one of S_d,N_d is nonzero at each d. Starting at d=1, set J=C_d−N_(d/2). Then necessarily S_d=max(J,0), N_d=max(−J,0), determining the irreducible inventory uniquely. Thus any two inventories with the same point counts and component census carry to the same reduced inventory. Conversely each carry preserves all point counts and the total number of geometric nodes. The reduced inventory has the fewest closed node orbits among formal alternatives.

This is not a claim that an arbitrary intermediate inventory fits the original component census or embedding. An elementary move does have a geometric witness on a common scaffold: use two fixed hubs and vertex orbits of lengths d and 2d, join one hub to every orbit and to the other hub. In one chart use the other hub for a split length-d orbit and the opposite-point matching of the 2d-cycle for a nonsplit length-d orbit. In the other chart add just the second hub's edges to the 2d-cycle, a split length-2d orbit. The graphs are simple and connected, the component periods agree, and the realization theorem applies over sufficiently large finite fields. Multiple changes need not be realizable on a previously fixed fiber.

## A finite extraction and a geometric repair

If component and node orbit lengths are at most D, and the number of geometric nodes is at most H, then 2D ordinary point counts suffice at explicitly spaced degrees. Put L=lcm(1,…,2D), choose a multiple M of L so q^(M+1)+1>2H, and query M+j, 1≤j≤2D. At each query round #E/(q^(M+j)+1) to the nearest integer; the oriented trace error before division is bounded by H. Both trace sequences are L-periodic, so this recovers their values at 1,…,2D and hence A,C. This is not an assertion that the first 2D unshifted degrees suffice.

To recover S and N individually, add the point counts of the intrinsic reduced singular locus of E. Its ordinary (unsigned) permutation trace yields S_d+N_d; together with C, inductively recover S_d,N_d, starting from odd lengths. Even after that repair, incidence and dual graph shape can remain invisible. The archive lesson is precise: scalar counts retain a quotient of marked branch orbits, and the extra unsigned read reverses that specific loss, not every geometric loss.
