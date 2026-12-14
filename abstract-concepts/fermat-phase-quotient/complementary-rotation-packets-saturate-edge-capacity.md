# Complementary orbit packets saturate edge budgets

**Source:** [exact Fermat deletion staircases and replay](https://github.com/eliottcassidy2000/math/blob/ee066d2024c2f65f46b62f22479aa2302bd8df0c/research/fermat_phase_complementary_rotation_packet_deletion_staircase_20261214.md). **Predecessor:** [nested cut witnesses](nested-cut-staircase.md) add pair obligations. At the other end of the inventory, use the tightest named pairs and budget how often each may be cut by an omitted column.

Put the 64 critical edges in cyclic phase order. A physical slot gives an edge-incidence mask. A geometric progression of slots by multiplier 4^d translates the mask by d each time. The full packet's load at edge j is the count in the original mask's residue j mod d. Two packets with complementary residue counts can attain the summed capacity bound edge by edge, without a search over arbitrary subsets.

At lag 14, two four-residue packets give 32 omitted nonconstant slots at uniform load 9. At lag 28, two eight-residue packets give 16 omitted nonconstant slots at uniform load 5, and disjoint translated copies give an exact eight-point staircase for the mixed-prime quotient. The free zero slot is counted separately. A replay verifies all noncritical lags; uniformity only on the critical lag does not logically imply safety elsewhere.

**Map and loss:** physical slot → named edge mask → subgroup residue counts. The second map preserves the load of every full packet and loses within-residue positions. Two masks with the same counts can behave differently after taking only part of their packets, especially when the error budget moves by one. A proposed extension should either retain the marked mask for partial packets or prove that the target is invariant under the subgroup action.
