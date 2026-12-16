# One-lie shared-edge read budget: a universal vertex floor

## Model

A finite simple graph has one physical bit per edge: the XOR of unknown binary labels at its two ends. Read it at most once; an adversary may flip one reply. Decide only whether the hidden labeling is constant. Assume a connected graph of order n≥4. This extends the [shared-edge seminar proof and examples](https://github.com/eliottcassidy2000/math/blob/7268109a75177521c0280058a79041978a2d2300/research/moore-one-lie-physical-edge-switch-cut-budgets.md), not the literal modular-table budget or a Collatz descent claim.

## Universal bound: at least n+2 reads

A stopping prefix on the all-zero transcript must be spanning and 2-edge-connected: otherwise a nontrivial cut crosses at most one observed edge and can explain that transcript. In particular its length is at least n.

Prune the tree so that the all-zero branch stops at the first such prefix. Let its length be b and its final edge be uv. There is a nontrivial cut of size at most one in the previous prefix; it must have size one there and size two now, with uv in it (adding one edge cannot increase a cut size by more than one). A lie on the last answer yields a transcript consistent with both the zero word and that cut. Hence the worst-case depth is at least b+1.

If b=n, the zero prefix is an n-cycle. Under a budget n+1 there would be only one extra query on the branch which flips the last answer. For correctness the resulting queried graph must have three edges across *every* cut separating u and v. Otherwise the cut containing uv of size ≤2 explains the observed singleton one with at most one lie. In particular both u and v must have queried degree ≥3. The only single edge capable of raising both degrees is uv itself, which cannot be reread. Thus the worst-case depth is at least n+2 in both cases.

## When n+2 is attained by keeping entirely to a Hamiltonian cycle until the first one

Fix an n-cycle C. For each uv∈C, orient the path C−uv from u to v. Find chords ua and bv such that b occurs at or before a on this path (they may meet at a=b). The two chords supply an alternate route for every edge of the path: the chord from u covers its initial segment through a and the chord from v covers its final segment from b. Thus every u-v cut in C+{ua,bv} has at least three edges: one from uv, one from C−uv, and if the path crosses just once at least one from the chords. Conversely, if b lies strictly after a, the path cut between them crosses only uv and that path edge. No pair of chords not supplying one extra edge at each endpoint can work. This proves the exact condition for keeping the whole cycle and allowing just two added reads on each singleton-one branch.

Algorithm: query the cycle until a crossing is seen; under the zero hypothesis this is the sole wrong reply. Finish the cycle and take the two chords for the first crossing. A second one immediately rejects the zero hypothesis. If it never occurs the queried graph is connected and all cuts containing the reported edge have size ≥3, so the singleton-one transcript certifies the constant labeling. For an all-zero transcript the cycle alone suffices. Complete graphs K_n satisfy the chord criterion: for n≥5 take any common interior vertex not immediately next to either endpoint on C−uv, and for n=4 take both diagonals. Thus their exact adaptive budget is n+2.

## Finite-stock exceptions

The characterization of this particular policy is not a converse for all n+2-query strategies; another strategy may replace edges after the first one. In a cubic Hamiltonian graph the two candidate chords per uv are forced by the complementary perfect matching, so the test is an exact order test on that matching. At Petersen size the all-zero prefix cannot be a cycle, and b≥11. The cited replay attains b=11 and worst case 12, paying for non-Hamiltonicity on the all-zero branch rather than increasing the ultimate n+2 budget.

## Related proof mechanisms

- [Gilbreath directional-profile replay](https://github.com/eliottcassidy2000/math/blob/7abb476fb92fd63ceb6c3791995e6651285e148a/research/gilbreath-shift-fifteen-directional-eleven-profile-frontier.md): restriction to a fixed menu can conceal an adaptive optimum. Here the single reported one specifies two endpoints and only those endpoints need extra local protection. This is a finite decoder mechanism, not a prime-wall bound.
- [Hidden Collatz merger budget](https://github.com/eliottcassidy2000/math/commit/8a84f86fba0cdec22cdedfa5b81c7cb62f00b99b): shared edge versus private scale flags changes the lower-bound certificate.
- [Dyadic odd-cycle veto](https://github.com/eliottcassidy2000/math/commit/e1ed9f011eb2028550d11baea34e38e68918ec69): the carrier geometry and comparison chart must be tracked separately. Here a longer odd cycle still has distance two, while the marked chord pair gives the exact added protection.
