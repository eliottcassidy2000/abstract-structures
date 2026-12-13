# Height-graph diamond rings: cuffs, graph torsion, and Pascal reads

Begin at the [first two-height branch](https://github.com/eliottcassidy2000/math/commit/367523cd9d07a220d2643b249b357ba349dbabd3), then distinguish the [all-cap cylinder](https://github.com/eliottcassidy2000/math/commit/d55c6dce6f12ef21ddbe139acae95bba79e4981e) from this closed Smith calculation in its first tranche.

**Carrier and mark.** With allowed heights differing by a or b, a<b, phase is modulo a+b; preserve the height lift and mark b-edges. At caps a+b through a+b+a−1 the duplicated phases are independent, so a q-cycle carrying s of them becomes a necklace with s two-branch diamonds. Its simple cycles are s squares and 2^s once-winding cycles. Its planar thickening has s+2 boundary circles. Beyond this tranche planarity persists but the isolated diamond computation need not.

**Integral side.** Take the winding cycle and s local squares as an integral cycle basis. Their Gram matrix has diagonal q,4,...,4 and winding/square pairings 2. The critical group is its cokernel and has order 4^s(q−s). The example allowed differences 2 and 3 with cap 6 gives a pentagon with two diamonds, 48 spanning trees, and C4×C12. This is graph-Jacobian torsion, not topological torsion of a surface and not a new elliptic curve.

**Lost information.** Winding keeps the total long-step parity but kills the diamond cycles. Traversing a diamond moves one long mark between two adjacent positions; a Lucas probe distinguishes the choice iff it selects precisely one. Rank of the resulting two-slot probe matrix measures how many local choices are still visible. Prime-label residue updates are a separate register, particularly on a backtrack.

[Exact group formula, proof, and component checks](https://github.com/eliottcassidy2000/math/blob/3ef27b0d5dec58f945856214dfcae16ee802ff08/research/gilbreath_height_graph_diamond_ring_jacobian_and_pascal_marks_20261213.md).
