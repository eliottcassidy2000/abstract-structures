# Cut switches average block-concatenated paths exactly, without endpoint balance

Given a tournament partitioned into r named nonempty blocks B_i, keep every within-block arc fixed. Choose bits x_i with x_1=0 and reverse all arcs between B_i and B_j iff x_i≠x_j. For a cross-seam multiplexer, these are 2^(r−1) relevant boards, even when endpoints of internal paths are unbalanced.

For each board count only paths visiting each block in one uninterrupted run. The exact mean of that count over the switch bank is

    (r! / 2^(r−1)) × product_i H(B_i).

Fix an ordering of the blocks and one internal Hamilton path per block. Each of the r−1 joins dictates a unique bit difference x_i⊕x_j on the consecutive-block graph. This graph is a spanning path, so the prescribed differences determine exactly one switch with x_1=0. Thus the bank doesn't merely satisfy averaging: it partitions the abstract concatenation addresses, once for each switch. It generalizes the averaging idea in the [two-connector endpoint-flux repair](https://github.com/eliottcassidy2000/math/commit/8bfb1df9c6ada2c9ff786ff0bf9f05da272fd28d), in a different sector: here **every** block must be contiguous. If the original board has a diagonal automorphism preserving the blocks, every switch retains it.

The bank is cardinality-minimal for the stronger address-by-address uniformity guarantee: fix one block order. Its r−1 seam directions can be prescribed in all 2^(r−1) ways by choosing the endpoints' original cross-arcs. A uniform universal bank of arbitrary block-pair toggles must realize every such prescription equally often, so needs at least 2^(r−1) masks. Cuts attain this simultaneously on every spanning tree of requested comparisons, not just paths.

There is an exact obstruction to keeping one cyclic return for free. If a join also specifies the comparison from last back to first, the XOR of all required toggles on that cycle must vanish. If it does, exactly one cut meets them; if not, none does. More generally a marked comparison graph has a compatible cut iff every cycle has zero XOR. This keeps the precise missing bit when a linear concatenation becomes circular. Allowing one extra fixed toggle on a named closing seam repairs an inconsistent single cycle and doubles the relevant switch bank. No claim is made that the maximizing switched board is the originally prescribed board or has a prescribed Chan–Pak total.
