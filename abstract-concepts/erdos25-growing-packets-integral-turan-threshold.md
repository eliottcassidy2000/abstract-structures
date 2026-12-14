# Integral Turán covers preserve the growing-packet guard threshold

**Start here from:** [the growing fractional packet obstruction](erdos25-variable-width-fractional-guard-obstruction.md). **Carrier:** prime factors in one packet, with reciprocal weights. **Operation:** pull back an integral clique-cover template through independent colors; include all repeated-color sets, so a collision can never evade a guard. **Kept information:** the actual divisor of each physical row, not merely the marginal mass per packet.

The finite weighted bill is at most the asymptotic unweighted Turán-system density times the corresponding elementary symmetric sum. This is a packet-by-packet transfer; it remains true when the uniformity parameter grows across packets. Liu–Pikhurko's uniform near-diagonal bound then raises the fractional upper bill by at most O(1+J log(2+J)) at subcritical omission J. That factor is too small to change the leading omission constant one in log log j/log log log j. The lower obstruction was already fractional. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/c14b03f5313c958fe2d4d68020ff33535e453be9/research/fermat_erdos25_integral_growing_guard_threshold_20261214.md).

**Failure case.** No constant-factor equality between integral and fractional costs is implied; even a triple packet shows a strict gap. At the exact transition the resulting weighted summability criteria differ. This controls the cost of a specified divisor certificate on one board, not arbitrary activation effects or unrestricted #25.

**Next test.** Compare the two bills at the boundary, or quantify soft coverage with a small allowed mass of missed rows without conflating that mass with the guard union's Haar excess.
