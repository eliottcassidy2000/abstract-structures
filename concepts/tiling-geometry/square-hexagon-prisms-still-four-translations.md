# Equal-height square and hexagon prisms still need four translation vectors

Extrude an equal-area square and regular hexagon to the same positive height with parallel axes. In the usual polyhedral dissection model (pieces may be disconnected; count distinct offsets; no rotations of pieces), the minimum is exactly four even if the allowed translations can move pieces vertically. In this statement the placement of the bases and the axial offset of the prisms are arbitrary for the lower bound; the upper bound chooses the base placement from the [planar paper](https://github.com/kanicoro0/regular-polygon-four-translations/blob/main/paper/main.tex).

## The projection can be rounded if the offsets generate a lattice

Normalize one horizontal shift to zero by translating the entire target. Label the other distinct horizontal shifts v. Divide each piece's vertical fiber length at x by the common height to get f_v(x), grouping pieces with the same horizontal shift. Up to null sets, the source equation is Σ_v f_v(x)=1_P(x), and the target equation is Σ_v f_v(y−v)=1_Q(y).

If the horizontal shifts generate a discrete rank-two lattice Γ, restrict to each coset z+Γ. The source and sink points from P and Q are finite. The fractional weights give a doubly stochastic bipartite flow on the edges x→x+v. Hall's condition follows by summing the flow over any source subset, giving a perfect matching. Moreover the matching can be chosen polygonally: subdivide a half-open fundamental parallelogram in z by the boundaries of the finitely many translated P and Q that can meet it. On each open cell the two finite label sets and their adjacency graph are fixed, and a generic z in that cell certifies a matching. Choosing a single matching per cell and taking polygonal closures gives a planar translation dissection with the same horizontal shifts. The cell boundaries have zero area and shared closed boundaries are allowed. This applies to the noncollinear at-most-three-shift case, because after normalization there are at most two generators and they are linearly independent. It contradicts the planar four-shift lower bound.

## Collinear horizontal shifts

For collinear shifts, integrate the projection equations over a line parallel to them. The square and hexagon would have identical chord-length profiles, after aligning translations. This cannot occur.

- The square profile is constant with jumps when the projection direction is normal to a side. Otherwise it vanishes continuously at both ends, with a trapezoid profile (possibly a triangle when the plateau has length zero). This follows by writing the projection as a sum of two independent uniform coordinates, or from the four projected vertex levels.
- A generic hexagon direction has six distinct projected vertex levels and four strict interior slope changes. When the direction is normal to a side, the profile has endpoint jumps but is not constant: its central chord is strictly longer than the supporting side. The remaining reflection-axis case projects along a vertex diameter. The support length is 2R, with flat central length R, where R is the circumradius. These are the only degenerate cases: among the three antipodal projection magnitudes, the largest is the sum of the other two, so repetition means either the smallest is zero or the two smaller magnitudes coincide.
- To match the final case, a square with side L and projection direction making angle θ∈[0,π/4] with a side must have plateau fraction (cosθ−sinθ)/(cosθ+sinθ)=1/2, so tanθ=1/3. Its support length is 4L/√10. Equal area gives L²=3√3 R²/2, so the squared ratio of its support length to 2R is 3√3/5, not 1.

This also covers a single horizontal shift (choose any projection direction). Finally four shifts suffice by extruding each piece of the planar construction, with no axial shift in the aligned placement.

## What this preserves and what it does not

The axial coordinate can change each fiber into fractional weights but cannot buy a cheaper cardinality of the translation bank in this example. This is separate from angular holonomy in the Petersen surface and from a common nonzero period of two equal-area tilings. The rounding proof does not extend automatically to four horizontal shifts that generate a nondiscrete group, or to polyhedra without a common interval fiber.

Archive comparisons:
- [Mondrian one-axis reconstruction](https://github.com/eliottcassidy2000/math/blob/be150368e0d4028795da5f91d75ca4baca9221b8/research/mondrian-one-axis-overlap-orders-and-strip-dp.md): a finite strip state preserves enough geometry to reconstruct an entire missing axis. Here cells of the quotient parallelogram, rather than ordered strips, have constant completion state.
- [Unequal-mass residue-tree assignment](https://github.com/eliottcassidy2000/math/blob/be150368e0d4028795da5f91d75ca4baca9221b8/research/absolute-shtuka-fractional-layer-unequal-mass-prime-tree.md): its layer also first becomes a fractional bipartite flow; integrality works when the margins are supplied. Here the margins become one only because the prism fibers have equal height.
- [Gilbreath fifth Pell prefix](https://github.com/eliottcassidy2000/math/blob/be150368e0d4028795da5f91d75ca4baca9221b8/research/gilbreath-pell-half-wheel-fifth-prefix-superloglog.md): prime-wheel feasibility has a further comparison-of-sites constraint, not merely a matched mass. Its identified opposite-sign collision is an example of the arithmetic restriction absent from the prism rounding; the rounding does not certify consecutive primes.
