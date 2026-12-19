# The delayed Pascal feeder is optimal for every pulse deadline

The [non-dyadic staircase examples](https://github.com/eliottcassidy2000/math/blob/659bda0b83fe18566a2dd9ec7ab9a0a401c18ba3/research/weil-gilbreath-fixed-synchronizer-nondyadic-staircase-lower-bound.md) give a lower bound for the fixed 1,2,2,… synchronizer. They are **exact among all binary feeders**. More strongly, for each marked slot, one and the same phase minimizes its number of pulses up to *every* deadline. This is an application of the [folded Pascal reserve](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-nondyadic-ordered-pulse-reserve-min-plus.md) with a constant right-hand side and monotone weights.

## Simultaneous prefix minimizer

Use the constant-one moving boundary and a slot numbered d starting from 1. Its feeder is the preceding d−1 slots, all binary at entrance and hence binary forever. Let x_i be the bit it feeds at time i+1. For the temporal backward difference D=1+E^{-1}, this stream (extended backwards by the invertible binary evolution) satisfies D^(d−1)x=1. All solutions have period L, the smallest power of two >=d, because D^L x=0. Conversely these solutions are precisely the feeder phases: the inverse recurrence reconstructs all the named feeder slots from consecutive stream bits, and the constant forcing is the last difference.

Fold a prefix of any length T into this period. The weight of residue i is the number of prefix times in it, nonnegative and nonincreasing from i=0 through L−1. Put r=d−1 and split a current period of length 2m into two halves.
- If r<m, D^m x=0, so both halves agree. Combine paired weights by addition, preserving their order, and retain r on period m.
- If r>=m, the halves are (u,u XOR v), where D^(r−m)v=1. When v_i=0 the zero pair is cheapest. When v_i=1 the lower-weight member of the pair is the later site. Thus one may always take u=0, yielding new weights equal to the second half and again in the same order.
- At r=0 the constant-one word is forced.

Consequently the same minimizing phase works for *every* T: x_i=1 exactly when the set bits of i contain all the set bits of d−1. It agrees with the reverse-zero construction. This argument proves optimality over phases, not just the minimum period weight. In the binary range, each pulse applies |h−1| to the carried height, so height H takes exactly H−1 pulses to become binary.

## Maximum over slots through width n

Let q be the largest power of two <=n and d* the largest number 2q−2^a at most n and at least q. For H=2, the first minimizing pulse at slot d occurs at time d, giving n. For H>=3 put k=H−1. The exact maximum over all slots and all binary feeder phases is
```
k even: kq
k odd:  (k−1)q+d*
```
For d<=q the kth pulse is at most kq. At any d>q the period is 2q. If the phase has two pulses per period, d=2q−2^a and the pulses are at d and 2q; these give exactly the stated maximum, with d=q also supplying kq. Otherwise there are at least four pulses per period. Then the kth pulse arrives by 2q ceil(k/4), which is no greater than kq for even k and no greater than (k−1)q for odd k>=3. This proves the formula.

Checked the prefix minimizer against all 8,191 feeder phases of lengths 0 through 12, at all first 64 deadlines, and checked the width formula against the explicit pulse supports through width 500 and k=25. The remaining conjecture is precisely whether a feeder that itself starts with nonbinary cells can delay cooling longer. Neither the fixed control word nor this optimality claim is a consecutive-prime realization.
