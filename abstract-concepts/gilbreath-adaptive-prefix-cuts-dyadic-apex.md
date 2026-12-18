# Dyadic apex bits from prefix subtotals

**Carrier.** Sorted cumulative offsets inside a realizable strict absolute-difference sign chamber. The boundary pins and total free-offset sum are known. The apex is a known linear form on that chamber.

**Mark and read.** Keep the boundary between adjacent *free* offsets whenever their apex coefficients differ modulo the requested modulus. The subtotal of the preceding prefix is the read. This is a different instrument from the [individual-slot budget](gilbreath-modular-moments-exact-named-slot-budget.md).

**Move and obstruction.** Move one unit across a missing cut. Far enough inside the strict chamber, the sign tape survives and every other subtotal is unchanged, including if reads were chosen by feedback. If the target changes, the cut was indispensable. Conversely, summation by parts uses exactly the indispensable cuts. This gives an exact rank-free repair rule even when the number of cuts grows.

**Dyadic instance.** For the all-positive sign tape at width 2^m−1, signed Pascal coefficients have jumps (up to sign) binomial(2^m,j). The cut at j is first needed at precision 2^(m−v₂(j)+1), giving a hierarchy of physical prefix cuts. At width 15 the numbers of extra cuts from mod 2 to mod 32 are 0,1,3,5,11. All of the first bit is carried by the total, but the next bit already requires a half-width separator.

**Composition and scope.** This is the adjacent-transfer witness from the [exact prefix read budgets](https://github.com/eliottcassidy2000/math/blob/c14c8e5d9df68edcfbb0e1504635c9d650ca194f/research/gilbreath-zero-mixed-output-optimal-prefix-reading.md) in a different model: here the error is an indistinguishable valid alternative, not a faulty report. The 2-adic first-visibility profile resembles a Hasse cutoff, but the cost here is the valuation of a signed coefficient jump, not a Witt tail power. No consecutive-prime realization of the perturbation is asserted. [Proof and checks](https://github.com/eliottcassidy2000/math/blob/2740869ed302e3f80dadca6478485fa51a6f2b51/research/gilbreath-width-seven-moment-gap-and-lucas-parity-cutoff.md).
