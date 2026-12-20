# A staircase keeps the gcd of its whole input base

**Carrier and move.** In a nonnegative absolute-difference triangle choose a parent-to-child path and record each opposite parent's height. One step grows the input interval by one endpoint. The new sibling is the result of repeatedly taking absolute differences against values from the old interval's edge.

**Exact read.** The gcd of the initial height and all sibling tolls equals the gcd of the entire input base. Indeed every old edge value is a multiple of the old gcd, so the new sibling is the new endpoint up to sign modulo that gcd. This succeeds even off the dominant path and is strictly stronger than keeping the sum of tolls.

**Boundary test.** A height-H zero-toll segment requires a full interval of multiples of H in its starting row. Below twice H this is a binary Pascal cone. To sustain a first orange crossing, a dominant route must fit sufficiently many such zero segments between the at most H−2 charged steps. Row 1 already turns a long divisible interval into an equal-prime-residue condition. Bounding deeper such intervals in genuine consecutive-prime rows remains open.

**Links.** [Proof and actual 21/7, 24/8 checks](https://github.com/eliottcassidy2000/math/blob/980674361a36e7957a3b172457d5c45f647a3b56/research/nemenyi-gilbreath-staircase-divisor-certificate.md); [charged original staircase](gilbreath-disjoint-orange-cover-and-two-toll-colours.md); [address versus survival](gilbreath-staircase-address-survival.md). This is not a complete-triangle packing test and does not prove the leading one.
