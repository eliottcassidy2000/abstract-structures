# A matched seam can reset before either folded track is known

Combine the [signed charge ledger](https://github.com/eliottcassidy2000/abstract-structures/commit/8fd7f1f18af5532ced861bc0715819d8af04110a) with the [nonlinear sorting law](https://github.com/eliottcassidy2000/math/commit/b8e519d34976c7d3b8487864be9f4e258a8013f6). Split two driver words into possibly different prefixes and a physical common suffix. Suppose their inputs equal their respective prefix charges minus a common deficit d≥0 (and both inputs are nonnegative). At the suffix entrance, the two heights are in the same arithmetic progression
```
I_d = {d mod 2, d mod 2 + 2, …, d}.
```
Indeed each prefix map is 1-Lipschitz, vanishes on its charge, and has final parity equal to input minus charge mod 2. This gives a uniform comparison certificate even without knowing the two prefix itineraries. In particular a matched deficit zero or one never produces a discrepancy, irrespective of either prefix word.

**Exact suffix test on this uncertainty set.** If a progression with step two has endpoints a,b and the next shared driver is e, its image has endpoints
```
b' = max(|a−e|, |b−e|),
a' = min(|a−e|, |b−e|)       if e is outside [a,b];
a' = (a−e) mod 2              otherwise.
```
All intermediate points of step two are attained: along each monotone side of the fold they are consecutive and the two image intervals meet at their minimum if both sides occur. Therefore the test can propagate just the two endpoints. At any stage b'−a' is the exact worst possible discrepancy over the original uncertainty set. As soon as the endpoints agree, every matched pair has merged; this persists under any continuation. This is a stronger simultaneous test than tracing one revealed center and width, and uses the actual common driver word rather than substituting a fabricated one.

**Sharp design cost.** If one is designing a suffix to erase *all* possibilities in I_d, rather than checking the available physical suffix, the minimum length is ceil(log₂(floor(d/2)+1)). One fold has at most two preimages per height, giving the lower bound. Choose e=(a+b)/2 at each step, an integer since the endpoints share parity. This takes a progression of K points onto exactly ceil(K/2) points, proving the upper bound by iteration. No claim is made that these drivers can be chosen in the prime array or that every member of the uncertainty set can be realized by a specified pair of prime prefixes.

This supplies a concrete join between the two previously separate techniques: subtract the signed charges to bound the full set of possible first turns, then propagate the exact interval image until it is a singleton. It does not require the actual prime-gap array to be globally capped, but it still needs physical common drivers and an anchored comparison to apply to Gilbreath.

[Physical common-suffix capacity](https://github.com/eliottcassidy2000/math/commit/1154a044652470360333d357828a7ad8c22a41b6): a shared suffix from one difference triangle ends in b,b,0. The repeated pair has at most three inverse branches, with a sharper parity-sensitive loss budget of b. Exact reset capacities at widths 4–11 are 6,12,22,44,86,172,342,684 for either input parity. Actual-prime packet capacities are separate finite observations.

[Half-integer reset identity and prime-wheel limits](https://github.com/eliottcassidy2000/math/commit/48836e79df638fe93f40348911eaf09b0bfcc5ed): doubling an admissible physical row preserves all local prime tests and turns a marked zero reset into an odd-rail reset to one. The normalized odd-rail capacity of a doubled word is max(0,2Z_even−1,2Z_odd). Mod 3 already enforces the sharp full-wheel unmarked bounds through width eleven; the width-eight bounds are 84 and 85.

[Scale obstruction and translation repair](https://github.com/eliottcassidy2000/math/commit/cf12bf6c912c42f406637cdb8146148661bf92f9): multiplying by missing-wheel primes can repair admissibility only at the cost of separating the first two heights on both normalized rails. Translating the whole raw row instead changes just the first driver; CRT on its offset shear and a reflected interval inverse give the exact repair test.

[Even-palindrome obstruction](https://github.com/eliottcassidy2000/math/commit/a69ec87e1a1db1e5ab21647d1998272dbf4a6fe3): mod 3 forces every gap of an admissible even palindrome to be divisible by 3, precluding any nonsingleton normalized reset. At width four the only full-wheel maximizers, up to reversal, are (5,3,7,5) and (6,4,8,6) for the respective entrance parities.

[Single-odd-driver padding](https://github.com/eliottcassidy2000/math/commit/9fcb585b6c260352a0c11a5aeff6eccbcff4e4e4): common left/right readings force a palindromic Pascal parity row. With one odd driver at depth d, the length n obeys n−d≡0 modulo the least power of two exceeding d. Thus the multiscale inverse-branch examples cannot be made physical by bounded even terminal padding.

[Anchored neighboring-order onset bound](https://github.com/eliottcassidy2000/math/commit/46ed51797a3119fabe6205d412b3e6a658cb2b5a): two parity-common suffixes at orders n,n+d force a dyadic-periodic mismatch tape. A long constant raw rail run then rules out bounded onset for any fixed d on the actual prime tape. The anchored replay through twenty million finds only three parity-palindromic prefix lengths.
