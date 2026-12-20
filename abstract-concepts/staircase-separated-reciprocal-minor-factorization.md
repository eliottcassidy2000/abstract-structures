# A separated reciprocal minor has exactly one excess-active block

**Exact limiting factorization for a fixed finite set of reads.** This answers the five-read seam question left by the [four-read split bound](https://github.com/eliottcassidy2000/abstract-structures/blob/3f418986c8e1338a934add51351143ff054f2289/abstract-concepts/gilbreath-four-adaptive-reads-forced-two-location-split.md), using the [signed squared-determinant score](https://github.com/eliottcassidy2000/math/blob/24c9cd701acfa5ad54de183bcd17aaf34a46df5b/research/euler-staircase-five-read-reciprocal-area.md).

For r active sites and r−1 inactive sites, the coefficient magnitude is the square of the determinant of [1 | B], with B the reciprocal kernel. Under diverging region separation at a common bulk point, B becomes block diagonal in the limit, with rectangular local blocks B_i of a_i active rows and b_i inactive columns. The all-ones column does not split.

The determinant vanishes unless every region has a_i=b_i except exactly one region with a_i=b_i+1. Indeed b_i>a_i makes those local columns dependent before using the all-ones column. If all b_i≤a_i, their deficits sum to one, proving the claim. In the surviving case only the one excess region can use the all-ones column in a perfect row–column assignment. Up to sign the determinant therefore equals det[1 | B_excess] times the product of the ordinary square determinants det B_i over balanced regions. For distinct lattice addresses of fixed offsets within regions, each factor is nonzero by the Cauchy and augmented Cauchy determinant formulas.

For three active and two inactive sites forced to span separated regions, this gives exactly three surviving shapes, written as (a,b) region sizes:
* (1,0)+(2,2): invisible in a direct sum, but the area coefficient is the squared balanced 2×2 Cauchy determinant.
* (2,1)+(1,1): the local triple coefficient times a local reciprocal square.
* (1,0)+(1,1)+(1,1): the product of two local reciprocal squares.

A region containing just an inactive read cannot contribute to the limiting quintic. Nor can a (3,1)+(0,1) layout. This prices which terms to keep in a five-read split search, not yet its optimum. The formal resemblance to a unit travelling through a product is literal: balanced regional determinants remain present even when cross-region entries are zero, because the shared ones column finances the single surplus.
