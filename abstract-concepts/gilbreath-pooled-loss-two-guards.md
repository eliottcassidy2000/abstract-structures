# Pooled Gilbreath loss forgets the wall; two integer guards recover it

Write D(a)_i=|a_{i+1}−a_i| on a finite nonnegative integer row and write a^(t)=D^t(a). The elementary loss identity
```
2 sum(a) − sum(D(a)) = first(a) + last(a) + 2 sum_i min(a_i,a_(i+1))
```
separates the endpoint and overlap costs, but not the two named endpoints. This question came from the [pooled-loss discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797386119369309?thread_ts=1797200239.324729&cid=C0CR5PHT4LR).

## Obstruction even on actual consecutive-prime windows

Including the multiset of all overlap sums, grouped by window length, at every row does not recover a named left boundary. Reflection preserves these multisets and all row masses. For a genuinely consecutive-prime instance, the windows starting at 81,017 and 664,661 have respective positive half-gap words
```
1 2 4 5 1 2 1
1 2 1 5 4 2 1
```
and are reversals. The seven row masses are (16,10,8,5,7,1,1) in both. The first four left-edge values are respectively (1,1,1,0) and (1,1,0,3): one passes the threshold 1 at depth three and the other fails. The two prime lists are (81017,81019,81023,81031,81041,81043,81047,81049) and (664661,664663,664667,664669,664679,664687,664691,664693); trial division through the square root of the respective upper endpoint verifies both lists by checking every integer in the displayed interval. These are *interior prime windows*, not the wall anchored at prime 2.

An arbitrarily delayed unrestricted version uses the constant half-gap word 1, with a single entry changed to 3 at distance d from the left, and at distance greater than d from the right. Reverse the word to form its partner. All parity traces match, all row masses and reflection-invariant overlap totals match, and both ends stay ≤1 through depth d−1. At depth d the original left endpoint reads 2 and the reversed one reads 0. The nonzero perturbation travels up its unique extreme path; this argument does not assert a consecutive-prime realization for arbitrary d.

## Exact boundary recovery with two scalar mass differences per depth

Use the original row and two guarded copies, prefixed respectively by 0 and 1. Applying D preserves the original row as the suffix of each guarded row, with exactly one extra leading cell. Let g_t^0 and g_t^1 be the two extra cells. Subtracting the original row mass from each guarded row mass reads the corresponding g_t. If x_t is the original left endpoint then
```
g_(t+1)^0 = |x_t − g_t^0|,   g_(t+1)^1 = |x_t − g_t^1|.
```
The two guard positions stay adjacent integers, because distance to any integer sends adjacent integers to adjacent integers. At each time the two *named* distances therefore recover x_t uniquely: subtract their squares and divide by twice the signed difference of the two guard positions. No signs or cells elsewhere in the triangular array are required for this inverse.

For the threshold-1 question, even the individual distances can be discarded if their run is known to have stayed valid to that point: the two guards remain in {0,1} precisely as long as all previous left endpoints do. At a first violation x_t≥2 the outgoing endpoints are {x_t−1,x_t}. One fixed integer guard is insufficient for universal exact inversion, even allowing later rounds: starting with guard c≥1, constant rows c−1 and c+1 give the same first guarded difference and then zero original edge at each later depth. For c=0 use rows (1,0,0,...) and (1,2,2,...); both give the same old-edge tape (1,1,1,...) and do not prove non-inversion at zero. An explicit obstruction at c=0 instead uses rows (1,1,1,...) and (1,3,1,...), with zero padding after the comparison cone if working finitely. Their guarded excess masses agree through depth two while x_1=0 versus x_1=2. This suffices to rule out one-guard recovery at its first possible decision time (and one-guard certification using only the live guard threshold). The two-guard result is an information statement, not a bound on those two masses on the true prime tape.
