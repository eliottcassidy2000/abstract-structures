# Rule 30: a masked neighbor is enough to force stationary boundary disagreement

In the single-impulse orbit, write c(t)=u_t(0), r(t)=u_t(1), and retain only the **masked** right bit m(t)=(1+c(t))r(t). A right bit at a center-one time is irrelevant. This strengthens the [two-column left-rim decoding](https://github.com/eliottcassidy2000/math/blob/9e20032440601081e47b8d0e8b4f1cba0119ab27/05-knowledge/results/rule30_two_spatial_columns_finite_rim_decoder_20261211.md) in a way that matters under a proposed center period.

## Masked finite-time obstruction

Rule 30 yields

    u_t(−1) = c(t+1) XOR c(t) XOR m(t).

So L center bits and the first L−1 masked bits, starting at t=a, already recover the bit at (a,−d) for every d≤L−1. First recover the −1 column through time a+L−2, then use the ordinary left-permutive inverse to extend left, shortening by one tick per spatial step. The raw right column is never needed.

Compare windows beginning at a and a+h, h>0 and a≥0. It is impossible that they agree in all the center bits at offsets 0,…,a+h **and** all masked bits at offsets 0,…,a+h−1. Otherwise the inverse recovers identical bits at fixed site −(a+h) in those two rows. In the first row that site lies strictly beyond support; in the second it is precisely the occupied left edge. This proves an exact finite deadline for a joint disagreement, without needing to tell which trace supplies it.

In particular suppose the center is eventually p-periodic. For **every positive multiple h of p** and every sufficiently late a, there must be a time in [a,2a+h−1] with m(t)≠m(t+h). That time is in a **zero phase** of the center. At least one zero phase's sequence of right bits, read once per period, must itself fail eventual periodicity: if all zero-phase sequences were eventually periodic, use a common multiple to make m periodic too. Equivalently at least one zero run in the proposed period has a nonperiodic switch rank in its neighboring column. This does not rule out a periodic center with such a neighboring trace.

## Bounds on constant center runs

For the actual impulse, the two leftmost cells are both one at every positive time. At a start s≥1, a constant full center-one interval has at most s ticks, or s−1 if s is even. Indeed its mask is identically zero, and its decoded left half alternates, with u(−1)=0. If the interval were longer, the fixed leftmost two actual ones would be recovered as two alternating bits; for even s the first mismatch is already forced at depth s−1.

On a center-zero interval the right bit is nondecreasing: its update is r(t+1)=r(t) OR u_t(2). Thus split the interval into a zero-right piece of length a and a one-right piece of length b. In the zero-right piece the sideways inverse gives an all-zero left prefix, so a≤s. In the one-right piece the decoded left prefix alternates with u(−1)=1. It starts at s+a, so b≤s+a (one less if s+a is odd). In particular a full center-zero run starting at time s≥1 has length at most 3s. The argument also covers empty pieces. These loose linear bounds imply both bits recur infinitely often; they do not give positive density of transitions, let alone nonperiodicity. The monotone neighboring rank uses the [zero-run Ferrers observation](https://github.com/eliottcassidy2000/math/blob/9e20032440601081e47b8d0e8b4f1cba0119ab27/research/rule30-rank-ferrers.md), here with a moving-edge obstruction at the far end.
