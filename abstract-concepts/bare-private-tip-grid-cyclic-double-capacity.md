# Bare private-tip grids: two edges per cell by whole-grid routing

**Intake.** The 2×2 cell keeps six insertions on four tips; that density need not be the wide-grid rate. On a bare h×b grid, h≥2 and b≥3, each tip sends to the next column and links to the next column's tip in a different row, using a row derangement. There are hb new spokes and hb new tip edges. Inbound and outbound tip links use different column arms, and any tip-only cycle of length three gives only one extra page per tip edge.

**Exact menu.** If no extra shore-to-shore edge is inserted and each added tip–tip edge is required to have a shore page, 2hb is the ceiling. New spokes consume one old cross page and one old arm slot each; they can return at most one spare slot each. The remaining 2hb arm/spoke slots pay for at most hb tip edges. This is a budget with a particular page requirement, not a claim about arbitrary insertions.

**Boundary.** Exterior witnesses can overload edges already using both spare resources. The bare-grid cyclic repair does not establish an augmentation in an arbitrary Erdős #600 host.

[Proof](https://github.com/eliottcassidy2000/math/blob/7297a2fcb3a56f85f4dd5ada4d5758b65ae3d360/research/erdos600-bare-grid-cyclic-double-capacity.md).
