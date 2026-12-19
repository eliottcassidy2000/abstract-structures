# A real prime-run exit leaves an exact dyadic Rule-90 clock

Let p be the first odd prime after a maximal string of L≥2 consecutive primes in one class modulo 4. Its class must be the other reduced class, so the exit half-gap is odd. Before exit, the first L−1 stored half-gap frontier cells are even. The fold through each of those preserves oddness, so the L-cell right-frontier prefix at exit is exactly all ones modulo 2. By [Shiu](https://doi.org/10.1112/S0024610799007863), these genuine exits exist with arbitrarily large L, arbitrarily late. This is not a claim that the full heights are all one.

Let y_j denote the right-frontier parity k appends later, and let Δy_j=y_j+y_(j+1) over F₂. The append recurrence gives the previous frontier as Δ applied to the new one, since absolute difference is XOR modulo 2. Thus Δ^k y_j=1 for 0≤j<L, regardless of which actual or synthetic half-gaps were appended.

Put P=2^ceil(log₂(k+1)). Then Δ^(k+1)y vanishes on the range where defined. In characteristic two, Δ^P=1+E^P (E is unit shift). Consequently the first L+k cells of y obey period P on that finite interval. When L≥P, P is the least period of the **repeated tile**: any shorter period of the cyclic tile divides P after taking a gcd; it would be a power of two ≤k, would make Δ^k vanish, and would contradict the all-one exit. A too-short finite prefix can of course have another apparent period. For k=0 the tile is 1.

Equivalently the pattern on this interval is
```
y_j = binom(j,k) + Σ_(0≤i<k) c_i binom(j,i)  (mod 2).
```
The Newton coefficient at degree k is forced to be one, and all lower coefficients are named by the first k parity reads. At k=2^s−1 the period is 2^s and the tile has **odd** Hamming weight, since Δ^k is the all-one length-2^s stencil. The even-period statement is about the tile, not its magnitude profile. When k=2^s instead, the two halves of the 2^(s+1)-tile are complements, and exactly half its cells are odd.

Replay: the consecutive primes 463,467,479,487,491,499,503 are all 3 mod 4. The exit 509 is 1 mod 4. The first seven exit bits are 1111111. Subsequent appends 521,523,541,547,557 yield initial strings 01010101, 110011001, 1011101110, 10010110100, 100011011000 respectively. Trial division verifies the prime window, and the strings come from direct integer folds, not from guessed future parity. For the last two rows the sample does not show two full eight-cell tiles.

This complements the [positive Pascal mass theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/6f7f83022c48edfc627d0f239348306149b5d7c9/abstract-concepts/gilbreath-shiu-exit-pascal-heat-persistence.md) rather than strengthening its height bound. The binary clock certifies parity only; the prime-2 apex remains separate. The [Hankel observable-clock archive](https://github.com/eliottcassidy2000/math/blob/951dfeafe94865ebd360e40e97136a863d07bc86/05-knowledge/results/observable_hankel_clocks_20261020/OBSERVABLE_HANKEL_CLOCKS.md) suggests distinguishing the forced highest Newton coordinate from the free initial-register digits; the [sixty-clock comparison](https://github.com/eliottcassidy2000/math/blob/1db47033a7417c4aa48f85c24118f7c239ad073c/01-canon/theorems/THM-4035-sixty-clock-separation-and-finite-kakeya-spine.md) warns against reading an identical period as identical heights.
