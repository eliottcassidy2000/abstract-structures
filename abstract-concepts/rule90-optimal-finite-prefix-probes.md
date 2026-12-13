# Grow a known interval with one new prefix probe

The [partial-reflection graph](https://github.com/eliottcassidy2000/math/commit/3ef74465e505fb792aea60e3d77344a882735478) tests a given set of Rule 90 observers. The [single-snapshot card](selfridge-two-round-fixed-probe-minimum.md) instead identifies a promised arithmetic seed. This card optimizes the site count for **arbitrary** n-cell seeds when each site may give up to h consecutive readings starting at time zero.

The exact minimum is max(2,ceil(n/h)) for n≥2. Start with adjacent sites to recover an interval of 2h cells; put the next observer immediately beyond the known interval and use the h−1 backward partners to read h more cells. Truncate the last window to recover the seed with exactly n scalar observations. The site lower bound is the bit count together with reflection about a lone observer. The same move works for Rule 150 and over a general field for a reflecting nearest-neighbor rule with nonzero coefficient on both equal sides.

[Proof and 6,400 schedule checks](https://github.com/eliottcassidy2000/math/blob/86e9d216ec12a8b90376e7f8831a0af86ce2d865/research/rule90_finite_prefix_probe_optimal_schedule_20261213.md). This does not recover arbitrary states from one late snapshot, which may have lost a kernel.
