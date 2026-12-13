# Two chronology centers: a rank slab reconnects with one swap of slack

**Carrier.** Fixed hot-driver order, marked positions of the unit ticks, unit exchange prices. A schedule is a rectangular order ideal; optionally restrict it to hard timing windows, also an ideal interval.

**Move.** Clip a schedule to the interval between the reference ideals. Every clipping move reduces both distances. Inside the interval, reverse the side removed from the first center and keep the orientation of the side added. Distances become complementary ranks in a product lattice.

**Exact threshold.** When the two integer upper budgets sum to more than the distance of the clipped centers, the feasible rank slab is connected under one exchange. At equality, one rank remains; it is connected under paired exchanges. With the fixed-hot-order fold bound, terminal heights are a gapless parity shelf in the first case and can skip at most one parity rung between neighbors in the second.

**Worked check.** Centers (0,1) and (1,2), hot ticks (3,4), starting height 1 and two units: radius one at each leaves {0,4}; either extra unit of budget restores height 2. This tight example is from [the shared-center weighted note](https://github.com/eliottcassidy2000/math/commit/d2e4d50130d46027c916e3210711385167caaf97). The product reorientation is independent of [nested optimum cuts in weighted Rule 30](rule30-weighted-cover-nested-switch-levels.md); it uses ordinary unweighted distance, not arbitrary weighted accounts with different centers. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/782c6a00a40ad903d6963bd7bd3ee552f4daadba/research/gilbreath-two-chronology-centers-one-slack-connectivity.md).
