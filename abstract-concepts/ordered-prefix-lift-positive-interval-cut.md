# Ordered prefix lift for positive interval cuts

**Status:** exact for nonnegative interval coefficients and arbitrary unary fields.

**Carrier and marks.** An ordered sign word, with named intervals and a weighted sum of their squared sign imbalances. Retain the prefix plus-count y_i and its constrained increment y_i−y_(i−1)∈{0,1}. Forgetting the order or keeping only total imbalance destroys this lift.

**Operation.** Each named interval contributes a convex quadratic in y_r−y_(l−1), with a nonpositive bilinear coefficient in the two endpoint labels. Write labels as nested threshold bits. Directed nonnegative arcs realize the mixed terms and hard implications preserve the unit increments. This converts the finite optimization with arbitrary unary fields into a min-cut on the expanded state, though a signed MaxCut graph on the original labels cannot be changed into a min-cut by sign flips. Testing the best competitor to alternation is a union of forced equal-neighbor cases; optimize each by the same network.

**Witness and limitation.** The [proof and 576 exact controls](https://github.com/eliottcassidy2000/math/blob/cd743f7a19504c5f372b545f4a489e7a95aaf25e/research/weil-bsd-packed-anchor-prefix-mincut-arbitrary-fields.md) include arbitrary fields and fixed walls. It applies to equal-displacement-mass packed BSD height models through [positive mixed differences](https://github.com/eliottcassidy2000/math/blob/baff7e2688e392eb01f4b5d25800217ef3d87d94/research/nemenyi-bsd-equal-charge-irregular-packed-cut-alternation.md); it does not prove that the Chapter 15 mixed-family endpoint has this interval form. Negative interval coefficients invalidate the direct construction.

**Next test.** Compare the exact nonalternating margin and the sum of local wall prices on the same named irregular pack; retain the prefix coordinates on both sides. The archived [square-sum radial cut](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/square_sum_radial_cut_gram_and_alternating_strips_20261214.md) offers another positive-square candidate.
