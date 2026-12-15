# Split an occupancy one digit deeper without changing the named packet

- **Carrier:** the width-24 exceptional dyadic four-moment label, with a short monochromatic rail and two colors on the opposite rail.
- **Exact step:** two +8 moves on the short rail preserve (first mod16, second mod32, coupled cube mod64, coupled fourth mod128). They reveal a split modulo 16 whenever it was not already present.
- **Weight/precision:** for split distance of valuation v, moving only four named entries at scale 2^(v+1) has a unit Jacobian after subtracting the lower rows and dividing the final read by 2^(v−1). The mod-2 value correction is in the span of the earlier rows.
- **Outcome:** all 240 reachable finer labels admit exact first-three control and a fourth continuation in one coupled higher residue class. The missing 16 above the impossible mod-64 label remain impossible. This does not give all exact fourth continuations or new legal Roth inputs.
- **Vocabulary:** preserving a finite label, being able to split its hidden support, and controlling the entire fourth-value fiber are different tests.

[Proof and exhaustive finite replay](https://github.com/eliottcassidy2000/math/blob/871b71b04c8448ccb7f51babe5fdc2bd4288b2fa/research/roth_width24_all_240_refined_labels_have_full_continuations.md).
