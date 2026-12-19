# When identical updates or states stop implying identical continuation

## Rule 30 and Rule 86: earliest orbit-level rank crossing at time 9

The [reflection transport lemma](https://github.com/eliottcassidy2000/math/blob/c442345cda54aaca0983014c12dc05923ded1d2d/research/wolfram-all-reflection-pairs-stochastic-transport.md) compares two updates of the **same** input. On the separate single-impulse orbits, Rule 86 is the spatial reflection of Rule 30 at every time: reflection commutes with the corresponding change of local rule and the seed is symmetric. If the occupied sites of Rule 30 are ranked (x_1<\cdots<x_w), then the sorted-pair differences are (x_i+x_{w+1-i}).

Both rows are symmetric at times 0 and 1. At time 2 the nonzero differences are negative; at time 3 they are positive. Thus even the direction of stochastic order reverses. Up through time 8 the ranked lists are comparable at each time. At time 9 the Rule 30 list is
```
-9,-8,-6,-5,-4,-3,-1,0,3,7,8,9
```
and the ranked differences are
```
0,0,1,-2,-4,-4,-4,-4,-2,1,0,0
```
so neither row is stochastically to the left of the other. The raw optimal transport cost for displacement power p≥1 is (2+2\cdot 2^p+4\cdot 4^p), by sorted matching on the line. These short rows are obtained by the stated local tables (one bit at position zero); the test is about spatial profiles and does not address a Rule 30 center-column prize.

## Gilbreath: 144 measured endpoint units outlive state recovery

Extend the [two-cut Pareto calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/b83c633bbda2e60f0baeb64cb0d8561c8a9b7a99/abstract-concepts/rule218-two-pulse-first-contact-and-gilbreath-endpoint-frontier.md) on the same 8192-gap cap-36 panel, fixing the true first 44 half-gaps and exact endpoint at 1985. At cut 2000 enforce excess ≤384 or ≤416 endpoint units. These are nested restrictions, not the two possible carries at the pivot. At 2000 the tighter restriction admits one shallow state and the looser one two.

The **first** row at which the two backward-supported state sets agree and their minimum costs differ by a constant is **2025**. There are five states, each with minimum endpoint excess **144 higher** under the tighter restriction. That difference persists on every state through the end of the panel: each future min-plus transition preserves adding the same constant to an identical state domain, and so does restricting to the full-suffix support.

| Cut | Supported states (tight, loose) | Minimum excess (tight, loose) |
| --- | --- | --- |
| 2000 | 1, 2 | 384, 384 |
| 2056 | 19, 19 | 544, 400 |
| 5803 | 129, 129 | 160, 16 |
| 5872 | 25, 25 | 144, 0 |
| 8192 | 34, 34 | −128, −272 |

The earliest ordinary true-upper endpoint that can be passed moves from **5872 to 6739** (867 appends later). For each restriction, one full bad tape passes **all** true upper reads from its own first cut onward, checked by imposing those upper bounds jointly. Thus each feasible post-2000 cut bank is exactly a subset of the appropriate suffix. Bounds involve upper reports, not exact endpoints or later lower constraints.

**Replay.** Take the previous equal-cost pivot replay, build `snap[n]`, `backs[n]`, and `pref[n]` (forward minimum by state, full-suffix state support, and true cumulative sum in half-gap units). Filter `snap[2000]` at `pref[2000]+192` and `pref[2000]+208`. For each cut compare only states in `backs[n]`; inspect the Boolean equality of state domains and the set of twice-differences of costs. Propagate without endpoint constraints to check the first single pass. Separately propagate from the same starts, applying `pref[n]` as upper cap at every (n\ge6739) or (n\ge5872), respectively. Nonempty terminal maps (5 and 25 states, respectively) certify joint witnesses. The first successful times are statements about this finite integer-fold relaxation only.

## Archive links

- [Order-six Pfaffian/Betti census](https://github.com/eliottcassidy2000/math/blob/e4df087e2b385ec2605f97aa96c7eaa2d9d2164d/05-knowledge/results/pfaffian_topology_deep.out): a scalar has disjoint values for two classes at this size but overlaps a third. Row 9 is a reminder that one signed spatial moment is not a rank-by-rank transport certificate.
- [Sylvester Egyptian fraction residue](https://github.com/eliottcassidy2000/math/blob/f37752205e21c1c6a7af16f9719aca1b7b7adc09/05-knowledge/hypotheses/HYP-3724-phi6-is-the-sylvester-map-egyptian-fraction-tower.md): the identity (1/(x-1)-1/(x^2-x)=1/x) tracks what remains after a step. Here the remaining difference is an additive constant preserved exactly by a min-plus update, not a decaying reciprocal.
- [Pell square-sum matching in equal fifths](https://github.com/eliottcassidy2000/math/blob/6f9c5d59b0d4a5616397be00f4a08edda15f4d17/05-knowledge/results/first25_spread_target_returns_20261116/QUINTILES.md): two reversing rail matchings can compose only after the middle block is fixed. In the carry problem the middle states also match, but cost is another mark that must be transported.
