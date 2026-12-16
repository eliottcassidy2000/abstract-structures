# Complementary factors: charge two cuts using their sign product

[Proof and integral replay](https://github.com/eliottcassidy2000/math/blob/3a63e7721aaf91ff1e754fd88f809908b94e686b/research/moore57-complementary-factors-uniform-expansion.md).

**Object:** two spanning factors covering a graph and one proposed bad cut in each. For sign vectors x,y, the product z=xy records the XOR of the two cuts. The common crossing is a signed sum of the quadratic forms on x,y,z. Upper spectral bounds for x,y and a lower bound for z control the common crossing even when no single contingency cell is optimal. In odd degree, a parity bound on (A−λ_min I)z can strictly improve that last spectral term.

**Simultaneous selection:** charge each bad-cut claim the cut cost plus a square penalty for its shore imbalance. If two different claimed failures both cost less than half the same global bound, a supplementary cut in one factor cannot trade places with the original bad cut in the other. One factor satisfies both requirements at once.

**Conditional example:** of any covering pair of 29-factors in Moore-57, one has edge expansion at least 569/130 and at least 5,228 crossings for each smaller shore of size at least 301. It stays connected after any edge deletions of maximum degree four. The existence question for the parent graph and the already exact single-board recovery budget are unchanged.