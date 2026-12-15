# Joint Gilbreath parity flags as zero-XOR interval packing

A mark at one prime is a bit; a half-gap parity is an edge difference. A connected block of queried edges still has a common flip. It needs one label if any target uses that flip, equivalently the XOR of the sites' joint target masks is nonzero. Relative to buying each used label, the only savings are all-used intervals with XOR zero: one saved read apiece, maximized by interval packing. A deterministic adaptive transcript has the same unmarked flips. Weighted probes instead give a shortest path through interval endpoints.

This gives exact prices for the four charge flags at common depths 0,1,k,k+1, and gives a reusable optimizer for neighboring gates with different stencils. Their *integer* gcds are extra data: an inexpensive joint parity bank cannot replace separately normalized gcd/height comparisons, nor does it give the unknown wall. The same distinction between a connected relative read and an absolute mark drives the [Petersen decoder](petersen-face-loss-and-octahedral-seam-decoder.md), although this proof uses interval components rather than an octahedron.

[Proof and 500 independent interval-DP replays](https://github.com/eliottcassidy2000/math/blob/e6d20881352d472156589ffe0f08999fd42e9d82/research/gilbreath_first_penultimate_joint_four_flag_read_cost.md).
