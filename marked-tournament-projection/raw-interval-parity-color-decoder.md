# The same sharp color budget for raw interval parity

A precision correction to [the adjacent-XOR oracle note](./color-from-interval-parity-query-budget.md): one RAW interval parity query gives F, not its mixed difference G. Obtaining a single G from raw queries can take up to four readings. Nevertheless the same exact color query bounds hold for raw queries, by the following separate argument.

Use the affine-offset-adjusted interval parity F from the [interval jump identity](https://github.com/eliottcassidy2000/math/blob/5c16844e8dfbd541e0af2b78175ab8fa3c3aef77/research/metagraph_interval_triangle_flux_smith_tower_20261213.md). Values at spans at most two are identically zero. All F coordinates for spans at least three are jointly uniform and independent on uniform marked physical lines: the invertible mixed-difference transform on these coordinates maps them to the independent adjacent chord XORs. Taking one tiling per complement pair does not alter the observed parity.

A line is blue exactly when its adjusted raw interval parities satisfy:
1. every noncentral interval agrees with its reflected interval;
2. every centered interval has zero adjusted parity.

Indeed the mixed-difference map commutes with reflection, and the adjacent-XOR criterion says that G must be reflection symmetric and vanish at each centered coordinate (the center corresponds to an even-length chord row). Reflected equality for F is equivalent to reflected equality for G. Under this equality, in the mixed difference at a centered interval the two one-step restrictions are reflections and cancel. Thus the centered G is just centered F XOR the centered F two vertices shorter. Vanishing all centered G is equivalent to vanishing all centered F, by induction from the identically zero shorter spans.

There are a=floor((n−2)/2) centered intervals of span at least three; the other intervals come in b=(binom(n−2,2)−a)/2 mirrored pairs. The constraints are disjoint, with singleton cost one, pair cost two, independent fair failures. The optimal policy checks centered intervals first, then compares reflected pairs, stopping at a failure. Its exact mean is 2(1−2^(−a))+4·2^(−a)(1−2^(−b)), by the task lower bound of the companion note. The worst-case cost is every binom(n−2,2) nonconstant raw interval parity, not the larger set including identically zero intervals. In particular average cost tends to two, although every blue certificate is quadratic. The criterion uses adjusted parity, so the known interval-length constant must be subtracted when the oracle reports the raw triangle jump.
