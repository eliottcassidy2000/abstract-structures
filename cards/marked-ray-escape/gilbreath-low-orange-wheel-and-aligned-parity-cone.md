# Low orange: force the first two tolls, then align the parity cone

Read after the [ordered rise budget](gilbreath-boundary-residue-rise-budget.md) and [borrow lift](../../abstract-concepts/rule90-borrow-and-tournament-edge-register.md). Neighboring nonzero half-gaps of equal residue mod 3 are impossible after the initial triple. Thus origin 4 cannot start by paying 1, and after paying 2 it cannot pay a zero: that would need (4,4) or (2,2). It is extinct by depth two throughout the prime triangle. (89,97,101) attains depth one.

If a route to an even target has a last odd sibling, its row is the last odd bit in the column through the target: the aligned base there is all odd, and the next base all even. This follows by endpoint coefficients/inverse Pascal. Applied to origin 3 (which must immediately pay 1), it uses the anchored prefix (1,1,2) to forbid wall orange. It does not impose the same deadline on interior origins.

Any origin-5 route to the wall must pay (1,1) first; up to reversal the initial three half-gaps are (4,5,1), (6,5,1), or (5,1,2). Odd targets then have a unique parity candidate at row two; even targets fix the one remaining possible odd toll at the last odd wall bit. The consecutive-prime block starting 21529 shows interior survival through depth 15 at height 2, so the next argument needs placement.

[Proof and finite replay](https://github.com/eliottcassidy2000/math/blob/0d299f1b83b236449e9f91cf680c8d4c4f7c5717/research/gilbreath_height_four_prime_wheel_extinction_20261214.md).
