# Visible mass and growing-filter cost of a heat phase field

**Objects.** A real subfield of an odd cyclotomic field represented by the stabilizer of a marked sparse tournament heat signature. Costs distinguish fixed visible site count and the lcm of sizes that grow.

**Composition.** Conductors join by taking the compositum of their phase fields. Physical compatibility is stricter: all selected block sizes must share one growing lcm. At an essential minimal conductor D, only one signed coset is needed for the minimum visible mass. The [compression proof](https://github.com/eliottcassidy2000/math/blob/a0b00b190f15220921ffc6854df608ae94b5ce58/05-knowledge/results/cyclotomic_heat_conductor_compression_exact_visible_cost.md) retains a lift instead of summing unrelated projected weights.

**Preserved data.** At normalized phase weight 2D the odd representatives t>1 force both multipliers t and 2D−t. The smallest compatible filter is the minimum of their coset lcms. For fixed-degree fields of large prime conductor, it grows at least stretched-exponentially despite a cubic visible price. At conductor 17 the quadratic field needs 2,312 visible sites and has minimum filter lcm 389,025.

**Lost data.** The visible count does not retain the filter size; the filter lcm does not specify one individual block or their total growing mass. Combining fields can also have a compatibility premium: the [13-cubic and 5-quadratic example](https://github.com/eliottcassidy2000/math/commit/9f5f920ac94b19177eee60706b4c8dc1be5842be) costs 155 together, not 135.

**Third cost.** The cheapest family with lcm G uses one species for each exact prime power dividing G, and its total species size is their sum. At conductor 41 the quartic's least-lcm coset costs 264 by this metric, while a larger-lcm coset costs only 213. [Saturation theorem and replay](https://github.com/eliottcassidy2000/math/blob/c0b9ea7d6305ef895136eda6f3d1daa5f7138f7d/05-knowledge/results/ramanujan_heat_field_saturation_hidden_filter_20261212.md). The next question is the joint frontier across all three costs below and at saturation.
