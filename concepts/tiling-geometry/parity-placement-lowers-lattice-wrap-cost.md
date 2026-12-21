# Parity placement lowers a lattice wrap's move count

When a shape and a box are fundamental domains of the same lattice, a canonical translative dissection cuts along translates of the box. Its cost is the number of lattice vectors whose corresponding box has positive-volume intersection with the shape. Choosing a box's placement can change this cost even though the domain and lattice are unchanged.

For the normalized 24-cell and the parity lattice 2Z^4 ∪ ((1,1,1,1)+2Z^4), the box of dimensions 2×2×2×1 wraps in six shifts, not nine, if its short interval and exactly one or two long intervals start at zero while the remaining long intervals are centered. The lattice offset fixes whether each horizontal seam belongs to the upper or lower half. Splitting the three seams 1+2 then costs 2^1+2^2, instead of 2^0+2^3.

This is a geometry-dependent cost rather than an abstract spanning-tree count: the same transfer path after the wrap has fewer surviving net translations. The six-shift optimum concerns axis-aligned lattice wraps, not arbitrary polyhedral dissections.
