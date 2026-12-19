# Rule 30: distinguish a free exterior from a free retained output

**Correction:** The first version counted a free exterior site as an enforced site. The sharp threshold is **22 enforced right sites**, not 23. See [Paley’s independent exact boundary replay](https://github.com/eliottcassidy2000/math/blob/d647eb302b4ca75771c27cc0ef0b4188021fe6f5/research/rule30-width22-critical-gap-cycle-excluded-linear-deficit.md). The conditional limiting bounds 19/77 for gap share and 304/1001 for elapsed share are unchanged.

## Exact projection explains the discrepancy

For any radius-one rule, consider a strip with sites 1,...,d, but leave the *output* at d unrestricted each tick. Keep the initial bit at d unrestricted too. Project away site d: this is exactly the true (d−1)-site strip with free *input* at exterior site d. Projection is immediate since no other update uses sites past d. Conversely, every exterior input tape of the (d−1)-site system can be appended as the d-th column, since its output was declared unrestricted. The equivalence holds for every finite horizon and infinite tape, for observations supported on sites 1,...,d−1. A free output is therefore a valid overapproximation at width d, but not an exact replay of width d.

For Rule 30 the exact right boundary update is:

    F(x,c,b) = (((x << 1) | c) XOR (x OR (x >>> 1) OR (b << (d−1)))) AND (2^d−1).

Branch on b, not on the resulting high bit. When the old high bit is 1, both branches agree. This applies even without any periodicity requirement on the exterior. In the exact replays at both widths 22 and 23, the first impossible physical ticks of phases 3411, 4113, 1134, 1341 are respectively 74, 92, 82, 78. Width 21 still admits infinite 3411. No Rule 30 center-prize question is settled.
