# A tetrahedral bridge between cubic noise and quartic distance

Status: exact labeled comparison identity. This is an example of combining two archive reads to recover a missing joint statistic.

Take two tournaments with the same named vertex set. On each unordered edge record the product of the two orientation signs in increasing-label order. Let t count triangles whose resulting edge product is negative, q count unoriented simple four-cycles with negative edge product, and B count four-vertex sets whose four triangle products are all negative. Switching either tournament leaves all these numbers intact. Global reversal changes the triangle census but not the four-cycle census.

## Exact identity

    q = (n−3)t − 4B.

On four vertices the product of the four face signs is +1. They contain therefore 0, 2, or 4 negative signs. Each of the three four-cycle signs is the product of two triangular faces with common diagonal, so they correspond to the three pair partitions of the face set. At face counts 0,2,4 their negative counts are respectively 0,2,0. Sum over vertex sets. Equivalently B counts discrepancy-induced graphs which are a disjoint union of two cliques, namely K4, K3 plus an isolated point, and 2K2. In a triangle-free discrepancy graph only the last type survives. No claim is made that the two unmarked counts reconstruct the whole tournament.

This identifies the **same** B appearing in the [global unit-phase cubic trace fourth moment](https://github.com/eliottcassidy2000/math/blob/9f47efb415478e03a1714949a67b6d9131bb3c0f/05-knowledge/results/euclid_all_triangle_trace_exact_fourth_moment_and_noise_margin_20261212.md). If F is the difference of the two cubic traces divided by 12, then

    E F²=t/2,     E F⁴ = [3t²+(3n−10)t−3q]/4.

Thus variance and fourth moment of the cubic probe law determine the exact full quartic distance, with no phase or reconstruction hypothesis. Inferring integer counts from a finite rounded sample is a separate question.

## Exact triangle bands and loss of edit ordering

For k cut-minimal arc edits with k≤floor((n−1)/2), the triangle distance ranges between k(n−k−1) (a star) and k(n−2) (a matching). The upper bound counts each flipped edge in n−2 triangles and subtracts twice the adjacent-pair count, adding four per fully flipped triangle; each fully flipped triangle uses three distinct adjacent pairs, so equality forces a matching. Both examples are cut-minimal because every nonzero cut has at least n−1 edges. Their successive band gap is exactly

    bottom(k+1) − top(k) = n−2−k(k+1)

when both budgets are in the stated range. Thus the distance ceases to order edits around sqrt(n); for n=k(k+1)+2 a k-matching ties a (k+1)-star whenever the two budgets fit. The [quartic edit bands](https://github.com/eliottcassidy2000/math/blob/1020290c773140d35b856b52127bd799516b55da/05-knowledge/results/kaczynski_quartic_edit_bands_exact_envelope_20261212.md) have a distinct correction term despite the same change of scale.

The identity was checked on all 33,864 rooted discrepancy classes across n=4,5,6,7. The four-face proof is all-order. This card is a concrete example of the distinction between a shared numeric scale and a real compatibility law.
