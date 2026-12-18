# End-gap intervals for a shared strict sign tape

**Carrier.** Two fixed internal gap strings, with one additional common gap x to be attached at an end.

**State.** On a surviving integer interval, both new boundary values have the same affine slope s in {−1,+1} and separate constants A,B. The old edge values r,r' are fixed. Keep the physical common gap, not two independently chosen interval representatives.

**Move.** For each common comparison sign, cut the interval by strict inequalities on sx+A−r and sx+B−r'. Apply the common sign to the two residuals. They still have the same affine slope. The zero locations are omitted because this card is for strict tapes. Prepending and appending reverse the comparison orientation, but preserve the equality test.

**Read.** Once the two end expressions are known, a prescribed apex 1 on either board selects at most two integer points per final interval. Admissibility can be checked on these points rather than on every last gap. One can first process the left gap, then reuse the new right edge as the fixed input for the right gap.

**Scope.** Exact optimization for fixed offset seeds and placements, not a classification of all equal-moment seeds or a transfer to consecutive primes. Applied to one Choudhry quintet pair, it improves the jointly prime-admissible half-span from 2179 to 1393 and proves the latter minimal for that seed's dilation family. [Proof and complete replay](https://github.com/eliottcassidy2000/math/blob/c968de0acd698aeb4b2cf2e58a41ab4ee8acb696/research/gilbreath-width-eight-choudhry-sharp-pin-spans-487-1393.md).

**Large coordinates: trade interval scanning for a span certificate.** Within a prescribed full tape, the two apex forms have the same coefficients on the common pins. A unit-apex equality eliminates one end gap. If the span is a positive weighted sum of nonnegative strict-comparison slacks plus a fixed baseline, one small slack budget certifies the entire range of smaller placements. In the [width-nine example](https://github.com/eliottcassidy2000/math/blob/bba4e07c69b1bd1b4011ac0e46a77f6364b34944/research/gilbreath-width-nine-repinned-admissible-scale-three.md), three slacks reduce a span above 21 million to 18 integer candidates. Moving the pins removes a mod-5 wheel obstruction that was not forced by the free sites.
