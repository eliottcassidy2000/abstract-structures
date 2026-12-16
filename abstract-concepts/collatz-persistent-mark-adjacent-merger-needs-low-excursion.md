# Persistent mod-3 marks force a low excursion before adjacent starts can merge

**Proved for either positive signed Collatz shortcut:** there is an absolute Y₀ such that two adjacent starts cannot merge at equal times if (i) both finite premerger paths have distinct heights individually, (ii) their heights stay at least Y₀ before the merge, and (iii) every odd source through the first common odd source has a table divisible by 3 in the labeling m=4n+s. This is a restriction on marked trajectories, not a test of whether any start escapes. It contrasts with [arbitrarily late unmarked adjacent mergers](https://github.com/eliottcassidy2000/abstract-structures/blob/34dbc15a3463966e399d62da3a961107560e46f9/abstract-concepts/collatz-adjacent-starts-arbitrarily-late-mergers.md).

## The clock forces different odd counts

The initially odd member of the pair must be −s mod 3. Its even neighbor must have nonzero residue modulo 3 to reach a marked first odd; by adjacency, it must therefore be s mod 3. To turn its residue into −s before the first odd move, the even neighbor must take an odd number of initial halvings, since each halving negates the residue. The two first odd-source times thus have opposite parity.

After an odd shortcut, the resulting height is −s mod 3. The next odd source is marked exactly if the number of intervening even shortcuts is even, since each of them negates that residue. Successive marked odd-source times therefore alternate parity in each path. If both paths meet at time K, let u be their first common odd-source time at or after K. The counts o and o' of odd moves before K also count the odd moves before u, so they must have opposite parity. In particular |o−o'|≥1.

## A high nonrepeating path cannot pay the marked merger bill

Writing b=0 or 1 for parity, the marked size update is m ↦ 3^b(m+s)/2. Its natural log telescopes to
```
log m_K − log m_0 = o log 3 − K log 2 + R,
R = Σ_(j<K) log(1+s/m_j).
```
At a same-time merger of adjacent starts, subtraction gives
```
|R−R'| ≥ log 3 − log(1+4/m_0),
```
where m_0 is the smaller initial label. Because all corrections R and R' have the same sign, one of the paths must spend at least this much absolute carry. In particular, if every height is ≥Y, a merger requires K≥(4Y−2)[log 3−log(1+4/m_0)] even without assuming nonrepetition, since each term is at most 1/(m_j−1).

In fact the absolute carry on any finite distinct-height segment staying above Y tends uniformly to zero with Y. Here are the details to make the application to finite, not necessarily closed, segments precise. Let F(X) count its heights ≤X and k=floor(log_2 X). O(k) terminal heights lack k remaining steps. For all other heights, the proof of [the same-orbit occupancy recursion](https://github.com/eliottcassidy2000/math/blob/f424d5cdf976e4ae06a9d949f4a7812c0aaeab7d/research/collatz-recursive-occupancy-entropy-threshold.md) still applies: a slope ≤1/9 and carry ≤(3/2)^k put the destinations below X/2 for large X, and within this fixed-time cohort those destinations are distinct and in the segment. All higher slopes pay O(X^θ/sqrt(log X)) for parity words, with θ=H₂(log_3 2), since each word is one class modulo 2^k and the odd counts exceed k log_3 2−O(1). Thus F(X)≤F(X/2)+O(X^θ/sqrt(log X)+k); iteration absorbs the terminal k at every scale and yields F(X)≪X^θ/sqrt(log X) uniformly in the segment. Summing reciprocal height over dyadic bands starting at Y gives absolute carry O(Y^(θ−1)/sqrt(log Y)). This goes to zero, contrary to the merger bill as Y grows. Neither the implicit constant nor the conclusion depends on the clocks' length.
