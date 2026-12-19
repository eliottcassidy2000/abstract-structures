# Laminar radix capacity is a complete zero-loss interface

**Carrier:** a tree of nested or disjoint sets of named rows, with integer residual capacities. **Read:** at each scale keep the sum of the floors of individual residual capacities in units of a radix power. **Operation:** sum disjoint profiles; put each indivisible radix chunk in the row that needs the shortest borrow. The resulting profile dominates every other placement simultaneously. Batches are monotone, so bottom-up compression loses no carry-free feasibility, even at unbounded cycle rank.

**Failure witness:** a demand supported on a crossing subset can distinguish two residual states with the same profile. A three-row example suffices. Keeping labels before a crossing repair is necessary; keeping them across an entirely nested interface is not.

[Proof, recurrence, and independent replay](https://github.com/eliottcassidy2000/math/blob/6671c6a3cdcde3be2798971aa71299389b27061e/research/fermat-wired-polarization-laminar-zero-loss.md). Related: [guarded ternary allocation](../concepts/guarded-ternary-allocation/README.md) and [block-cut seam](https://github.com/eliottcassidy2000/abstract-structures/blob/5ef261785c4d1b94020c18d15cc3cd5dce0e999a/research/moonshine-wired-polarization-block-cut-exact-seam.md). Next test: what additional joint profile suffices when just one allowed set crosses the tree?
