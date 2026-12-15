# Fixed residue occupancy before introducing a new marked direction

- **Carrier:** first three exact dyadic power sums; an extra corrected power sum given only modulo 32.
- **Mark:** the actual parity populations and, at the new bit, the number of entries in residue class 2 modulo 4.
- **Move:** choose a residue chart, then vary only three entries inside their residue classes. The new bit is preserved by the move, though it can constrain the choice of chart.
- **Test:** arbitrary compatible targets need 21 slots. A five-slot three-moment target also exhibits a minimal bad unequal-precision rectangle.
- **Limit:** see [four marked inputs for the exact fourth moment](https://github.com/eliottcassidy2000/abstract-structures/blob/19a294ee018081bb3fc51e7409e5e4e5ddca170d/abstract-concepts/four-marked-dyadic-moments-observation-versus-control.md). Fixed coarse observations are not the same as independent full-precision moves or membership in released Roth rows.

[Proof](https://github.com/eliottcassidy2000/math/blob/6297da4baef5e2f256fe4d14cce410e2d293e50b/research/heraclitus_roth_mixed_moment_six_slot_cutoff_20261215.md).
