# Tournament first-bit tape → Rule 90 → Gilbreath obstruction

**Bridge.** For even order 2m, the bit in position m of A000568(2m) is 1 precisely at m=2 and powers of primes congruent to 3 mod 4. This integer-indexed source uses the same Pascal operator as the parity layer of Gilbreath's difference triangle, but is not the consecutive-prime-rank source.

* [Proof and checks](https://github.com/eliottcassidy2000/math/blob/263ec6e311352ff165b233c7bf270cec64f4d506/research/littlewood-a000568-binary-gilbreath-pascal-obstruction.md): at each fixed depth r the count through N is asymptotically 2^popcount(r)·N/(2 log N), yet no fixed number of shifted masks represents arbitrarily long rooted prefixes. Every sufficiently late unshifted dyadic address shell forces a new Newton charge.
* [Tournament sector parity](https://github.com/eliottcassidy2000/math/blob/d7da35c98e42388ed07b1ef885d3fc1f9d61dd19/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md): coprime two-loop diagrams contribute phi(2m)/2 mod 2.
* [Prime-rank counterpart](./prime-half-gap-prefixes-unbounded-shifted-pascal-complexity.md): same compactness lemma, different arithmetic witness. There Shiu supplies both constant colors; here Dirichlet fills every admissible dyadic class despite a zero-density global source.
* [Gilbreath finite charge model](https://github.com/eliottcassidy2000/math/blob/26c3de4f7d8290007e629c38e96ea460fab63bfd/research/littlewood-gilbreath-exact-fixed-physical-read-bank.md): exact fixed read budgets for one spike and a binary background.

**Do not infer:** uniformity in depth, a leading-wall estimate for actual primes, or a formula for the higher tournament bits. The generalizable pattern is: a globally thin source with full occupancy of a positive-density clopen set of 2-adic addresses cannot be a finite sum of infinite-address limits of Pascal masks after its periodic backbone is removed.
