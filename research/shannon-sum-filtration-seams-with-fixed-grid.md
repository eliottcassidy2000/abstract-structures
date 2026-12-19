# Exact simultaneous sum-filtration jumps with fixed grid reads

This combines [Paley's fixed-grid single-seam result](https://github.com/eliottcassidy2000/math/blob/176daf7320540960afdc474d888e94481e13c8dc/research/sum-filtration-finite-rank-grid-exact-hidden-jump.md) and the thread's two-seam competition. Work with uniform marginals on [0,1] and set z=1−y, so a sum threshold c becomes the seam z=x+1−c. Reverse the columns of the observed grid accordingly. Thresholds and grid boundaries are fixed data, not variables. The atom on a seam equals the left-hull repair in this atomless measure-algebra model.

## One seam, arbitrary grid and offset

For row interval I_i, column interval J_j, translation t=1−c, and observed mass m_ij, the largest invisible jump is
```
sum_ij min(m_ij, |I_i ∩ (J_j−t)|).
```
Both bounds on each summand are necessary: the grid quota and available row capacity. To attain them, put uniform line density on each overlap to realize its minimum. Each overlap is disjoint from the other overlaps on both axes, so no marginal density exceeds one. For each row, allocate its residual measure proportionally to its remaining cell quotas; for each column do likewise. In each cell couple the two allocations by their normalized product. Residuals are absolutely continuous and contribute no line mass. Zero jump follows the same residual construction without any seam, and mixtures fill the entire interval.

## Exact finite optimization for several commensurable offsets

Suppose all shifts lie in t0+dℤ, d>0. In row coordinates cut [0,1] at all points in the residue classes modulo d of (i) all original row boundaries and endpoints and (ii) all column boundaries and endpoints shifted back by t0. In column coordinates cut at the same classes shifted forward by t0, restricting to [0,1]. This includes the originals, and each allowed translation either maps a refined row interval to a whole refined column interval or outside the domain. Endpoints have zero mass.

Assign a nonnegative real variable to each allowed seam edge between refined intervals. Its units are mass. Bound the totals at interval vertices by their lengths and bound the total of edges in each original cell by m_ij. These constraints describe the exact projection onto the vector of seam jumps (sum the relevant edge variables). Necessity is restriction of the coupling. Sufficiency is constant-density routing on each edge followed by the residual product construction above, paying the remaining old-cell quotas exactly. In particular this is an exact finite linear program for any linear objective on the jumps. Two distinct shifts are always commensurable in this sense.

## Two half-bin reads destroy a full-mass repair

Take the independent 2×2 grid (all four cells have mass 1/4) and sum thresholds 3/4,5/4. Refine to four quarters labelled 0,1,2,3; allowed edges in reflected coordinates connect neighboring indices. Let L be combined seam mass crossing the middle, on edges 1→2 and 2→1. In each same-half grid cell the internal seam mass is bounded by both 1/4 (grid quota) and 1/2−L (the two outer edges compete at the middle sites for capacities). So total repair is at most
```
L + 2 min(1/4, 1/2−L) ≤ 3/4.
```
Put mass 1/8 on each of the six directed seam edges to attain equality. Either seam can also individually attain 3/4 under the same grid, by putting 1/4 on its three edges. Thus the exact two-jump region is the triangle x≥0, y≥0, x+y≤3/4, by convexity. Without the grid the two seams can carry total mass 1: swap the quarter intervals 0↔1 and 2↔3 by translations (with unchanged phase inside each quarter). The hidden budget belongs to the grid and both seams together.

Structural archive links: [tiling seam extrema by matching](https://github.com/eliottcassidy2000/math/blob/0e4ddf8186c02c71cea3fe9cc5114c8ed5cfe182/research/hardy-sum-filtration-diffuse-boundary-and-seam-extrema.md), [block-cut prescribed boundary charges](https://github.com/eliottcassidy2000/abstract-structures/blob/5ef261785c4d1b94020c18d15cc3cd5dce0e999a/research/moonshine-wired-polarization-block-cut-exact-seam.md), and [four-read exact Smith clock](https://github.com/eliottcassidy2000/abstract-structures/blob/85b6eec2df52d37fd627ad846735c7f2d649f3ee/research/moonshine-three-site-four-read-exact-smith.md). The constraints are analogues of fixed margins, not statements about the Lean code or cross-prime comparison.
