# Omitted-one pair guards choose their own matching prefix

**Carrier:** every row omits exactly one prime; a fractional purchase of a pair costs the product of its weights. **Move:** divide guard multiplicities by total purchase minus one. The omitted-row inequalities become degree-at-most-one fractional matching inequalities, with projective cost C/(H-1).

An extreme fractional matching uses unit edges and half-weight odd cycles. For a given saturated support size t, relabel onto the t lightest weights. Even t reverse-pairs; odd t uses Cauchy's central triangle plus outer reverse pairs. Multiply by 2/(t-2), then minimize over all t>=3. This extends the [near-uniform matching reduction](erdos25-omitted-one-pair-bill-fractional-matching.md) to arbitrary positive weights by allowing unused vertices.

**Failure case:** Full-packet matching can be much too expensive. At (1,1,1,100,100), the three-lightest bank costs 3, versus 401/3 for the full-packet formula. The cut-count proof also shows the odd reverse-pair correction is the product of the two median gaps. These are finite fractional prices, not a density theorem or an integral Turán result.

[Closed formula and independent replay](https://github.com/eliottcassidy2000/math/blob/b46116b77ae196a92afcc94e59a23b3529e7f1f3/research/erdos25_omitted_one_fractional_pair_guard_all_weights_exact_prefix.md).
