# A periodic wall's clock is not its cooling rate

- **Carrier:** width-d integer corridor against a fixed nonzero periodic binary wall. Maximal initial height M can grow while the same width and wall stay fixed.
- **Mark:** after taking temporal differences, retain the smallest density δ of ones among compatible binary drivers at any interior column, not just the least eventual period.
- **Move:** follow an actual high parent; its vertical segments pay the corresponding driver's parity density, and it can move toward the wall at most d−1 times. A single tall column with a minimizing binary driver attains the leading bound.
- **Read:** exact worst retirement is M/δ+O(1); even farthest-column retirement alone has that leading coefficient, by the binomial bound carrying any sufficiently tall inner cell to that column. For a unit wall the coefficient is the largest power of two at most d, not d in general.
- **Example:** width five with walls 1000 and 1100 (same period four) gives slopes eight and four. Walls 100 and 110 have different eventual clock histograms but equal slope three.
- **Boundary:** no uniform wall in actual primes has been certified by the calculation. [No-period zero-run bounds](https://github.com/eliottcassidy2000/abstract-structures/commit/bb6f53306561dd2ea29529d715475401c6301139) and [periodic parity clocks](https://github.com/eliottcassidy2000/math/commit/e114ab28ec5c4c70dddf5e03541a84cd2d6c84f3) answer distinct questions.

[Proof and 159,258 checks](https://github.com/eliottcassidy2000/math/blob/18d874e00b108060427c7f2963ebd0f912a3b2c3/research/gilbreath_periodic_wall_sharp_large_cap_cooling_slope_20261213.md).

**Exact optimizer.** [Marked Pascal min-plus recursion](https://github.com/eliottcassidy2000/math/blob/625c2d541741852f639a6ec71d98d3caf4d6640f/research/hardy_gilbreath_cooling_pascal_min_plus_20261213.md) obtains the minimum driver weight and the number of optimal launches without enumerating parity rows. Depending on the kernel dimension, a dyadic split either repeats a half or eliminates one freely chosen bit per pair. Applying the same weighted recursion on finite windows gives exact latest cooling for a single tall launch with binary inner columns. It does not give the exact arbitrary-launch transient.
