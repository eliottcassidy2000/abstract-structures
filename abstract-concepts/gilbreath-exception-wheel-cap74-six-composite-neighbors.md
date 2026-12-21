# Two exception-wheel certificates without a full raw-gap audit

Combine [Euler's graded patches](https://github.com/eliottcassidy2000/math/blob/379ac7f857ca89d29e0b40d4f0fa449f22eaf1a4/research/euler-gilbreath-exception-patches-graded-outside-caps.md), [the two-level cap wheel](https://github.com/eliottcassidy2000/math/blob/1a593340bf67affac0a4b5084cb70e93b3387538/research/littlewood-gilbreath-exact-two-gap-wheel-all-caps.md), and [Euclid's cap-two stitching](https://github.com/eliottcassidy2000/math/blob/641ba4e38b8158d249cc1e456fc9b1d08024d114/research/euclid-gilbreath-cap-two-leading-seam-wheel-certificate.md). These are new finite height inputs; downstream seam marks have not been retuned.

## The mixed 67/69 certificate is already uniform

Outside the 15 exceptional half-gaps above 69, the supplied prime-witness chains prove every encountered raw half-gap is in [1,69]. On a cone avoiding those exceptions, the two-level wheel drop applies locally: for 69 and q=5 the longest unit walk on increments 2 and 138 is five, and allowing the small-prime head gives a bound of seven rows for the drop from 69 to 67. Thus every outside depth-10 cell is at most 67. The existing patch calculation handles every other cell at 67. The uniform cap-67 certificate at depth ten uses the existing **315 exact half-gap readings and 129,323 ordinary-region jumps**. No new patch observations are needed. This improves the direct cap-67 patch count of 525 in the same observation convention. It is not a universal cap-67 claim.

## Cap 74 at depth one from three marked jumps and six composite neighbors

There is a cheaper type of local arithmetic input near the top. Take an increasing list of verified primes from 3 to the final endpoint, with every jump at most 152, except for distinguished jumps of length 154. It proves raw half-gap cap 77. Any genuine half-gap 77 must coincide with a distinguished jump, since its two primes lie between consecutive verified witnesses with no witness between them. A distinguished jump may contain other primes; we need not prove that it does not.

For positive a,b<=77, the unordered pairs with |a−b|>=75 are exactly {1,76}, {1,77}, {2,77}. The first and third pairs each give consecutive prime increments with the same nonzero residue modulo 3. Three primes beyond 3 cannot lie in such a progression of residues, since one would be divisible by 3. The only adjacent pair of raw gaps starting at 3 is (1,1), from 3,5,7. It follows that every depth-one output above 74 would require a gap-77 pair with a neighboring gap 1. For a distinguished jump U->V, exclude that by certifying U−2 and V+2 composite.

For the million-gap panel, these are the only exceptions in the generated witness chain:
```
U          V           left conflict     right conflict
4652353    4652507     4652351 / 11      4652509 / 17
11113933   11114087    11113931 / 29     11114089 / 7
15203977   15204131    15203975 / 5      15204133 / 7
```
The slashes display proper divisors. All six divisions have zero remainder. Generate the chain by sieving to 16,290,089, selecting those six anchors and the two panel endpoints, then going as far as possible among primes within 152 in each ordinary segment. The four ordinary-region jump counts are 33,032,46,326,29,457,7,814, summing to 116,629. Add the three distinguished jumps for **116,632 total jumps**. A verifier of the height bound needs primality of the marked chain, the jump inequalities and six compositeness checks, but neither ranks nor exact consecutive gaps at the distinguished jumps. Other parts of the recursive certificate may still need ranks or top parity. No jump-count global optimality is asserted.

For comparison, using cap 76 outside those three exceptions and ordinary exact patches gives a rank-dependent cap-74 certificate with nine exact half-gaps at depth one. The six composite-neighbor checks eliminate those patch reads entirely.

## Why three arithmetic inputs should stay separate

* [Odd/even paired tournament tilings](https://github.com/eliottcassidy2000/math/commit/81291d93b96f67da9c1a5de15e47919a8fa4e5e3) retain marked edges that unmarked counts lose. Here the exceptional prime jump needs its two named *outer* neighbors, not an unmarked list of composite numbers.
* [Aliquot binary landing](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c) separates two arithmetic tests on the same landing. Here primality of chain endpoints and compositeness on the flanks discharge different obligations; one cannot replace the other.
* [Petersen marked cover](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd) keeps a local mark not present on the unmarked quotient. Likewise no prime rank is needed for the bare cap-74 claim, but the parity-tape seam still uses its indexed ancestor coordinates.
