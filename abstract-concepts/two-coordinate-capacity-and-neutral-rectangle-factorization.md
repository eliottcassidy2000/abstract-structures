# Two coordinate capacities before a local route count

## Reusable move

A matching constraint on each coordinate is stronger than one on the union of the two exceptions. Count the incidences separately even when both exceptions live at the same vertex. Then compare their minimum load with an independently bounded local route count. This can turn a small allowance for exceptional neighbors into a zero bound on the original defect.

In the [Moore-57 saturated 30-cell calculation](https://github.com/eliottcassidy2000/math/blob/82cd5f47bd84fb25e2a8a1b754d9a416caebbaa9/research/ramanujan_moore57_core30_no_sign_crossings.md), a site with t dirty coordinates and k opposite-sign neighbors has 4+t+k same-sign neighbors. Each occupies two coordinate incidences, but only 8+t incidences can be clean. The minimum dirty load is t+2k. Girth and marked lines then give t+6k≤5, eliminating sign-crossing edges without eliminating the conditional core.

## Next dictionary entry: a rectangle partition with forbidden pairs

Once the signs are anticomplete, any pair on opposite signs differing on both coordinates has exactly one neutral common neighbor. A pair sharing a coordinate has none in the grid. If B₋ and B₊ are the neutral-to-negative and neutral-to-positive incidence matrices, the cross product B₋ᵀB₊ is exactly the binary matrix of coordinate-eligible pairs. Equivalently, the neutral neighborhoods give an edge-disjoint biclique partition of that bipartite matrix; the named neutral bridges at the weight-two root are singleton rectangles on one side. This is a consequence of the route equation, not a converse characterization of Moore grids.

The analogous bookkeeping distinction appears in the archived [ordered minimum overlap bank](https://github.com/eliottcassidy2000/math/blob/11d11d4faff67ab893faa240136588091eea6a35/research/ramanujan_gilbreath_two_width_overlaps_and_oriented_wall.md): forgetting which address supplied a local contribution can lose the wall bit. No theorem is transferred merely from matching numbers.
