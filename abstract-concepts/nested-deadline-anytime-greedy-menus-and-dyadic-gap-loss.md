# An anytime deadline menu: nearest log midpoint and the exact dyadic penalty

This is a different objective from the exact fixed-budget [linear-row DP](https://github.com/eliottcassidy2000/abstract-structures/blob/14f245032251dd77db82e60adcc742230be200aa/abstract-concepts/nested-deadline-menu-smawk-and-fixed-span-extremizer.md): obtain one **nested** sequence of usable menus, with an update fast enough not to resolve every earlier budget. Pin the endpoints. The established strictly concave log-gap weight is φ(d), and exponentiated capacity is one plus the sum of these weights.

## Greedy can emit every prefix in O(k log m)

For a current log interval [a,b], the best available interior point is the one **nearest the log midpoint**. Indeed the gain φ(x−a)+φ(b−x)−φ(b−a) is strictly concave and symmetric about that midpoint, so it decreases with distance from it. In a sorted list find the nearest available candidate with one binary search (compare the predecessor and successor). Every available point inside a current gap is still unselected, by definition of adjacent retained points.

Keep each gap's best gain and point in a max heap. Inserting that point removes only that gap; it creates at most two fresh candidates. Thus producing k deadlines including endpoints costs **O(k log m)** comparisons and weight evaluations on sorted m masses, and yields a usable result at every prefix. This is the greedy improvement guarantee from the anchored submodularity proof: with s optional insertions it takes at least 1−(1−1/s)^s of the best anchored capacity improvement. The claim is not exact fixed-budget optimality. On log masses {0,1/3,1/2,2/3,1}, the best three-point menu has the midpoint; the best four-point menu has the trisection points instead, by strict concavity. No nested algorithm can attain both exact optima on that example.

## The continuum greedy loss is exactly dyadic

When all positions are available, one always bisects a longest gap, because the best split gain 2φ(d/2)−φ(d) increases in d: its derivative is φ'(d/2)−φ'(d)>0. Write r for the current number of gaps, q=2^⌊log₂ r⌋ and L for the log span. Greedy has exactly 2q−r gaps of length L/q and 2r−2q gaps of length L/(2q), regardless of tie-breaking. This follows by exhausting the longest level before bisecting the next. It gives an exact capacity by substituting the two lengths in the edge formula.

At fixed L>0 and large r, write x=r/q in [1,2). The ratio of the greedy loss (relative to continuum capacity) to the optimal r-gap loss is

```text
x²(7−3x)/4 + O_L(r^−2).
```

Indeed φ(d)=d/e−d³/(24e)+O(d⁵), so each loss has leading coefficient 1/[24(e+L)] times the sum of cubed gaps. Dividing the greedy two-length sum of cubes by L³/r² gives the displayed ratio. Its maximum limiting value is **343/243**, at x=14/9; integer sequences with r/q approaching this x attain the limiting factor. At powers of two greedy is exactly optimal.

Archive tests: [staircase source–sink layers](https://github.com/eliottcassidy2000/math/blob/83ad66be0d84e132a8e54696b25556fa5bc820a5/05-knowledge/results/staircase_source_sink_s164.out) give the analogy for changing just the current boundary interval; [Beatty–Pell addresses](https://github.com/eliottcassidy2000/math/blob/57d1d8e6b6ef1501bc5a09d23d9e41095c846e8a/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md) warn that the dyadic phase r/q survives even when the raw number r grows; [the conductor multiplicity calculation](https://github.com/eliottcassidy2000/math/blob/e34b69dcad1eff43cfef2a809e06a4c4bda84a21/05-knowledge/results/source_conductor_collision_multiplicity_20261020/ACTUAL_SOURCE_CONDUCTOR_AND_COLLISION_MULTIPLICITY.md) motivates counting local cost with weights here, the cubic gaps, instead of counting the number of cuts. These are mathematical transfers within a supplied nested model, not a law for prime gaps.
