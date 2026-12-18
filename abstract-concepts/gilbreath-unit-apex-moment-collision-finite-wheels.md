# A unit Gilbreath apex can hide behind two moments and any finite odd wheel

[The width-six moment collision](https://github.com/eliottcassidy2000/math/blob/e1956704f637a89c930e83fc6eb512dca7461033/research/heraclitus-gilbreath-moment-hierarchy-width-five-six.md) gives free triples (6,21,25) and (7,18,27). Dilation alone loses the unit apex. Here a common displacement of the last pin recovers it without changing any comparison sign or the two moment equalities.

For integers M≥1 and 1≤t≤M take cumulative half-offsets
```
A = (0,4M,6M,21M,25M,53M,53M+t)
B = (0,4M,7M,18M,27M,53M,53M+t).
```
They have the same pinned first and last half-gaps and span, and share the free-offset moments 52M and 1102M². Their complete strict comparison signs are identical, yet their final unsigned differences are **t** and **5M+t**.

Proof. The initial half-gap rows are (4M,2M,15M,4M,28M,t) and (4M,3M,11M,9M,26M,t). In every subsequent row take adjacent entries right minus left before taking absolute values. The two signed rows, respectively, are:

| Depth from half-gaps | A | B |
| --- | --- | --- |
| 1 | −2M,13M,−11M,24M,t−28M | −M,8M,−2M,17M,t−26M |
| 2 | 11M,−2M,13M,4M−t | 7M,−6M,15M,9M−t |
| 3 | −9M,11M,−9M−t | −M,9M,−6M−t |
| 4 | 2M,t−2M | 8M,t−3M |
| 5 | −t | −5M−t |

The signs are independent of both parameters in the stated range. This is an exact formula, not an asymptotic or search.

**What the wheel forgets.** Fix any finite bank of odd moduli and choose M odd and divisible by them. The two half-offset lists agree position by position modulo every named modulus. At t=1 the apices are 1 and 5M+1, hence they have opposite parity. Modulo 2, absolute differencing of half-gaps is Rule 90 in one-sided coordinates: the depth-five half-gap apex equals the sixth difference of cumulative half-offsets, supported at positions 0,2,4,6 by (1+X)^6 mod 2. Here the changes at positions 2 and 4 sum to 3M; that is the bit the odd wheel and two moments cannot certify. An ordered half-offset residue read modulo 2 is not part of this obstruction; it sees the bit exactly.

**Joint admissibility.** Increase odd M so every odd prime ≤14 divides M. Double the half-offsets to get actual offsets. Put a translated copy of B beyond A with an even translation divisible by M. The fourteen marked offsets have only the two residues 0 and 2t at each odd prime ≤14, one at 2, and at most fourteen at larger primes. Both marked lists can therefore be realized as consecutive prime windows *conditional on Dickson’s conjecture*: for each unmarked position inside either window fix a different guard prime exceeding the whole joint span and use CRT to preassign divisibility. No guard kills a marked offset. After the affine restriction, admissibility still holds at non-guards because the CRT modulus is invertible there, and at guards because all marked forms are nonzero constants there. This does not prove any unconditional prime realization or a statement about the prime-2 boundary.

**Atlas connection.** The [marked even-shore switch](https://github.com/eliottcassidy2000/abstract-structures/blob/deda0b2f4c670276e08c6789fe8d36bf5172da43/abstract-concepts/gilbreath-even-shore-marked-switch-moment.md) also separates the actual relative placement of binary marks from moment information, but concerns a fourth moment over sliding prime windows, not offset identification. The [signed-cut prime screen](https://github.com/eliottcassidy2000/abstract-structures/blob/42f10ad50f3def37035f23c50acee7a5fa3009bf/concepts/exact-vs-noisy-traces/nonbipartite-perimeter-offset-frustration-screen.md) separates the characteristic-two defect from odd-prime screening. Here the exact missing linear functional is the XOR at positions 0,2,4,6. Reading it repairs the parity, not the full integer apex.
