# One choice per prime: fractional capacity versus one physical start

**Carrier:** a binary incidence matrix whose columns are composite positions of a guarded interval, whose rows are residue classes, and whose row buckets are primes. Every legal row avoids every marked endpoint.

**Move:** first price the columns. For each bucket, take its greatest legal row price. If these maxima sum to less than the total column price, even a fractional cover is impossible. Conversely, clearing the fractional threshold does not make the per-prime selections integral, and it does not give a physical CRT start.

**Checked split:** the two translated Gilbreath six-gap packets fold to the same second row. For shift 3, three tickets per prime certify fractional cap 41 but a single shared start needs cap 43. For shift 6, weighted column demand 590 exceeds capacity 589 at cap 47, and both optima are 53. [Exact certificates and gap-by-gap profile](https://github.com/eliottcassidy2000/math/blob/5b90bf4cab65381e73b5ee15f600f4e9116bae2d/research/gilbreath-six-gap-exact-fractional-versus-integer-crt-caps.md).

**Reuse:** distinguish the [global read from local update](../local-update-global-read/README.md), choose one consistent row over all contacts as in [joint switch legality](../joint-switch-legality/README.md), and use per-position charges as in the [signed Young area](README.md). This is an exact set-cover relaxation, not a prime-tuple theorem. The next useful test is the extra-endpoint or two-packet seam version.
