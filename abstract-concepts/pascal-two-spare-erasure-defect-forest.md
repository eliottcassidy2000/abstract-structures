# Two-spare Pascal erasure certificates force a small defect forest

**Carrier:** k fixed raw lane reads on the D-bit Boolean cube, unrestricted unread outputs. The target is k−2 paid outputs after any one erased lane. Choose the columns at the queried addresses as a basis; its observed completion has at most two inactive coordinates.

**Two protected cuts:** the basis coordinates of output address 0 include every minimal read, so a small allowed weight saving limits the number of minima. Each erased raw lane toggles an inverse-zeta column, which contains that lane and its whole set of upper covers. Analyze zero, one or two inactive coordinates separately.

**Result:** with all coordinates active, the layout is a chain or has at most five lanes. One inactive permits at most eight lanes; two permit at most nine. Consequently k≤max(D+1,9) without assuming meet closure. On nine bits this eliminates any large fixed design with only two spare lanes. It agrees with the separate universal minimum 38 for protecting 35, but does not settle whether 38 suffices.

**Distinctions:** meet-closed layouts have an exact bucket parity model, but the output-zero and cover argument works for non-meet-closed layouts as well. Redundancy in reports already computed, adaptive replacements after observing an erasure, and a guarantee using arithmetic correlations among unread prime inputs are different models.

[Proof and small-cube replays](https://github.com/eliottcassidy2000/math/blob/58c3dece82f7cd3530a3013f57015fdea06303ab/research/weil_gilbreath_meet_closed_near_saturated_lane_erasure_barrier_20261214.md) · [one-erasure bucket geometry](pascal-optimal-read-single-erasure.md) · [exact equality and meet closure](../cards/marked-ray-escape/pascal-raw-read-saturation-meet-closure.md).
