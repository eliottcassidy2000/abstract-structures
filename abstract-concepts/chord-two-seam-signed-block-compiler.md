# An exact block compiler for two overlapping chord seams

The [signed block compiler for a matching](https://github.com/eliottcassidy2000/math/blob/13ad74af565b78450e930f2d46322a8ac8caf6ad/research/gauss-outer-chord-collatz-two-rail-matching-and-hamilton-compiler.md) keeps named endpoints instead of replacing them by a cap count. For the [two neighboring square seams](./chord-two-neighboring-square-seams-path-components.md) the reversal graph is a disjoint union of paths rather than a matching. There is still an exact compiler; a whole selected path, not an edge, is now the block. In addition, the interactions between two marked edges sharing a vertex have an explicit sign and size.

## The path-block expansion

Start with the increasing transitive tournament on [n]. Fix a graph E of candidate reversals and independent flags z_e∈{0,1}. Write H(z) for the Hamilton count as a multilinear polynomial in the flags. In the coefficient of ∏_(e∈F)z_e, every e∈F is required to be used consecutively in the permutation (in one of its two orders). Its coefficient is +1 if the order is backward and −1 if forward; all links outside F must agree with the original increasing tournament. This follows by expanding each adjacency entry as baseline plus z_e times the difference. A Hamilton permutation uses a given pair at most once.

A subset F has zero coefficient unless its nonisolated components are paths: a Hamilton permutation cannot contain all selected adjacencies around a cycle or at a vertex of selected degree three. For a path component, exactly two oriented blocks are possible, traversing the component in either direction; give the block sign (−1)^(number of ascents inside the block). Order all nontrivial blocks in every possible way, rejecting orders where the previous end is not strictly below the next start. A free vertex can go in the initial gap if it is below the first start, in the final gap if above the last end, and in an internal gap if between the preceding end and following start. Multiply its number of legal gaps over all free vertices, then multiply the signs and sum over block directions and orders. Assignments within a gap are sorted, giving exactly one permutation each.

Setting all flags equal to 1 gives the actual two-seam Hamilton count. Since the marked graph is a union of paths, its F-components are precisely runs of selected seam edges in the named path registers. This gives a finite all-size recurrence over selected runs and ordered blocks, not a claimed polynomial-time algorithm. It also shows why multiplying independent per-component Hamilton counts is not valid: the legal gaps depend on the *ordered* block endpoints across components.

## Two intersecting marks already see the pivot's position

Let distinct marked edges meet at x, with their other endpoints y<z, and assume z−y≥2. The coefficient of their joint flag is

    +2^(z−y−2),   if y<x<z;
    −2^(z−y−1),   if x<y or x>z.

Indeed the only candidate blocks are (y,x,z) and its reversal. The increasing endpoint order is impossible as at least one free vertex would lie between y and z, except when y<x<z and z−y=2. The descending endpoint order lets each free vertex between y and z choose either gap, giving the displayed powers. The sign is positive when both selected moves within the descending block are backward, and negative when exactly one is forward. For the exceptional case y<x<z and z−y=2, the exact coefficient is 2 rather than 1 because both orders contribute one. Thus the displayed formula in the middle-pivot case applies for z−y≥3; all neighboring square seam applications have gap ≥5.

For neighboring square sums s=k² and t=(k+1)², the two outer labels at a shared pivot are s−x and t−x, so their gap is exactly δ=2k+1. For k≥4, among the k²−4 shared pivots, exactly k lie strictly between s/2 and t/2. These k yield +2^(δ−2); the other k²−k−4 yield −2^(δ−1). This identifies the overlapping degree-two coefficients of the Hamilton polynomial. It is not the sum of *all* degree-two coefficients, since disjoint edges also interact through their gap choices, and it does not settle the Chan–Pak spectrum.
