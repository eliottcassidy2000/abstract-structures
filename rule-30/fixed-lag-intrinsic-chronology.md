# Fixed-lag intrinsic chronology

**Operation.** Put free payload on arcs at a fixed finite set D of time lags; orient every other arc forward. Competing chronological orders are bounded-displacement permutations because the indegree differs from its intended rank by at most |D|. The finite-state inversion test eliminates incompatible pairs, while an expiry rule recovers surjectivity on the one-sided chain.

For one through four bits the minimum maximum lag is 3, 5, 7 and 9. The four-bit set is {6,7,8,9}. This extends the [distance-three construction](distance-three-chronology.md). Once a row block has nine predecessors all four incoming Rule 30 bits fit inside it with no ambiguity. The first nine rows and recovery of the row block are not supplied by this result.

[Proof, explicit obstructions and replay](https://github.com/eliottcassidy2000/math/blob/7b6f5a5d7ec18eecdcd3409c78257d2ee67e3bb2/research/tournament_chronology_four_lag_20261213/README.md).
