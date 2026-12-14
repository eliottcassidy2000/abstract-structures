# Meet fibers turn read erasures into a Möbius column

For a meet-closed raw read set Q, every covered output address maps to its least read container. The read bits are the zeta transform of the resulting disjoint fiber XORs; the exact minimum number of paid outputs is the weight of that fiber vector. Erasing one read toggles one column of the inverse zeta matrix, yielding the exact new guarantee. On the 35-lane prime 84,047 witness the worst one-lane erasures remove 16 payments, while a different lane costs only one.

No k-read transcript with k≥3 can still certify k−1 outputs after every one-lane erasure: every deletion would have to be meet-closed, forcing a chain, but deletion of its first read merges two forced odd fibers. Thus a 35-payment guarantee protected from one lost lane requires at least 37 distinct lanes. This is about a completed free-input transcript, not external prime constraints or an adaptive recovery protocol.

[Proof and replays](https://github.com/eliottcassidy2000/math/blob/49c7083cbbfe0a097c53aea5acb14fd61ac23645/research/fermat_pascal_optimal_lane_fibers_and_single_erasure_20261214.md).
