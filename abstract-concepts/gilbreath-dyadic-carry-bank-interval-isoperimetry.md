# Consecutive outputs uniquely minimize the dyadic carry bank

Split requested starts by parity into E and O. For mod-four signed-fold reads, the next-level bank is the sum of four lower banks on E, O, E∪O and E∪(O+1). The interval profiles have decreasing increments and a strict slope-ratio bound, so the optimal parity split balances the sizes; equality aligns the two intervals. At depth 32, 32 starts require at least 1,520 sites; only a consecutive strip attains it. This prices named carry sites, not sign mixing or the prime-2 wall.

[Proof and checks](https://github.com/eliottcassidy2000/math/blob/6a79d9dc3620b5009950239853e67309ccfe3484/research/gilbreath_mod4_carry_bank_interval_isoperimetry_20261215.md). Compare [Rule 90 conjugate clocks](rule90-conjugate-clocks-and-arithmetic-carries.md).
