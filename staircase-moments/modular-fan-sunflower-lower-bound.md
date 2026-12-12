# Sunflowers force higher logarithmic coefficients in the modular fan decoder

The [six-error octahedral obstruction](https://github.com/eliottcassidy2000/math/blob/462ba9ac9b46065986b25eda0fd427805f1d10ee/05-knowledge/results/binary_fan_error_coefficient_jump_at_six.md) extends from pairs to all subset sizes. For e≥2 wrong bits, every integer h≥1 satisfying 3h²≤2e gives the lower bound
```
2^r ≥ binom(n,h)/(2^h h!),
r ≥ h log₂ n − O_h(1),
```
where r is the number of extra fans, even including all extra-to-extra comparison reads. In particular the coefficient is at least 3 already at 14 errors, and at least 4 at 24 errors. This theorem concerns the single dyadic orientation digit in the invertible cyclic frame, not exact-valued data.

For each of the n old ports let f_i∈F₂^r be its fingerprint. Group the h-subsets by their XOR of fingerprints. If three sets in one class form a sunflower, remove their common core C. Their three nonempty disjoint petals U,V,W have the same size l≤h and the same fingerprint sum (subtract the common core sum). Put a comparison difference on every edge between two distinct petals, and none within a petal. This is the complete tripartite graph K_(l,l,l). Each vertex has degree 2l, so the difference is an even-degree pattern. Each extra fan evaluates to zero in every old row: at a port in one petal the XOR over each of the other two petals is equal and hence cancels. This also kills every extra-to-extra read. The old weight is 3l²≤2e. The [Eulerian realization theorem](https://github.com/eliottcassidy2000/math/commit/3266c0d75555dc3fca546198fe0ce37ecb1f521e) turns this difference into two legal regular tournaments in the binary frame. Unique correction would fail.

Each XOR class therefore has no three-petal sunflower. Here is the elementary constant bound, with no conjectural sunflower estimate. In an h-uniform family without such a sunflower, any maximal disjoint subfamily has at most two members. Their union hits every set and has at most 2h points. For each point, the sets containing it, with it deleted, form an (h−1)-uniform family without a three-petal sunflower, since adding it back would extend the core. Starting with at most one empty set at h=0 gives at most 2^h h! members by induction. Divide the number of h-subsets by this class bound to obtain the result.

At h=2 the maximal petals have six ports and twelve comparisons, giving the octahedron. For larger h the common core matters: one need not locate three disjoint equal sums; the parts shared by all three sets cancel. This improves the coefficient sqrt(e/2) from the two independent zero-sum masks to sqrt(2e/3), up to flooring. No matching upper bound is claimed for h≥3.
