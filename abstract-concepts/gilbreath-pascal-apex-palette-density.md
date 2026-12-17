# Pascal support changes the exponential rate of the nonzero-apex palettes

The [admissible palette density](https://github.com/eliottcassidy2000/abstract-structures/blob/790ac1c22d20e17d61a8fdae40d001bba6197bd2/abstract-concepts/gilbreath-two-gap-palette-cutoff-density.md) decays as exp(−n/2+o(n)). Requiring a **nonzero** apex can make the exponent twice as large, depending on the binary shape of n−1.

For n≥5 put m=n−1 and let P be the largest power of two at most m. Among odd multiples of three b, ask for an admissible length-n half-gap word in {1,b} with nonzero apex. As a density among all positive integers b, the answer is
```
δ_n^+ = δ_n × ∏_(p≤P+1, p odd prime) 1/A_p(n),
A_p(n)=1+max(0,min(p−1,2p−1−n)−1),
```
where primes above n+1 have no role. In particular
```
log δ_n^+ = −P+o(n).
```
The estimate is uniform as n grows. Thus the ratio of the exponent's size to n approaches one for n=2^j+1, and one half for n=2^j. This is a statement about admissible tuples, not actual occurrence rates.

## A named cold address forces an extra primorial

By the [full local cap](https://github.com/eliottcassidy2000/math/blob/aaa8212290acd2a67c20e109059faae0dfab8c39/research/gilbreath-two-gap-palette-exact-global-admissibility-and-actual-witnesses.md), an admissible word has at most one cold site. Its nonzero apex requires a cold address j that is a binary submask of m. Write m=P+R, 0≤R<P. A submask either omits P and is at most R, or contains P and is at least P. Both of the inner endpoints R and P are themselves submasks. Hence
```
min_(j submask m) max(j,m−j) = P.
```
The two hot runs therefore require smallest missing odd prime q≥P+2. Conversely, when q≥P+2, taking j=R (or j=P) puts both runs within q−2. For any palette already passing the global length-n local caps, this address is then admissible and gives nonzero half-gap apex b−1. The new constraint is exactly that every odd prime through P+1 divide b. CRT replaces each of their local factors A_p(n)/p by 1/p, proving the exact ratio.

## Control the remaining local factors

Including the factor 1/2 for oddness, the newly forced factors give −θ(P+1)=−P+o(n) in the logarithm, since n/2≤P≤n. The remaining primes lie above the original forced region at n/2. Their total logarithmic charge is o(n), uniformly over the chosen P, by the small-interval bound in the palette-density proof: outside a relative η-neighborhood of n/2 each factor is bounded below by a positive constant, and inside use the sum of log(2n/j) over at most ηn integers. This proves the rate.

The zero versus nonzero distinction does not wash out when the palette runs grow: it is a dyadic oscillation in a genuine arithmetic divisibility cutoff. Real consecutive-prime witnesses still require a separate existence argument.
