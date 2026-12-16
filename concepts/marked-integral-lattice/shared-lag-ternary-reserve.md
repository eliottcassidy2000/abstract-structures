# Shared-lag ternary reserve

Carrier: signed product masks, fixed physical occupancy, one chosen alternative per place. Operation: shift the opposite mask by the smallest lag, using distinct powers of three in the other lags. The shared slots have matching initialization, giving a three-way integer read at cost 3/2 of one mask. Mixing radix places then fills an interval. The overlap is valid for alternatives, not for consecutive execution on one board.

[Test and replay](https://github.com/eliottcassidy2000/math/blob/6dcd89a8b472653956a4e7e147935593a778247c/research/heraclitus_gilbreath_overlap_balanced_ternary_smaller_reserve.md): the long-run reservation gain over one-orientation binary is about 5.36%, at the cost of different shape constants in the physical span. A real board must still pass the cutoff, signed placement and rounding-margin tests.
