# Trusted absolute-difference transcripts and binary triangle distances

**Objects.** Two nonnegative integer input tapes, their absolute-difference cones, and a trusted transcript of cell parities plus adjacent comparison signs (ties included).

**Exact translation.** Half the difference between the two tapes is integral. Its parity at a cell equals the XOR of the two second bits. A trusted sign makes the same signed linear difference act on both tapes, and the sign drops out after reduction modulo two. Thus the *entire observation error mask* is the binary Pascal forward-difference triangle, not a nonlinear prime-gap evolution.

**Global read.** The [triangle-weight result](https://github.com/eliottcassidy2000/math/blob/af1fe1052f27353205f7ebaf05f705775639586a/research/riemann-gilbreath-second-bit-distance-pascal-triangle.md) gives first two nonzero weights n and n−1+floor(n/2) for width n≥4. The minimum masks are the two named boundary traces and the full base. The next level is an alternating base whose successor is constant. When all three minimum masks are excluded by a particular admissibility filter, the budget jumps over every intermediate distance without testing those distances individually.

**Failure mode.** Equality modulo four of the input tapes with matching signs gives zero distance; no second-bit bank can recover a target on which such tapes disagree. A sign error is outside the translation, since the two operations would no longer use a common sign.

**Where to use it.** In [transcript-selected mixed-fault tests](https://github.com/eliottcassidy2000/math/blob/5e58e3e99fb5cb3c7bbb7654fc645ede3aedcae1/research/heraclitus-gilbreath-width-seven-personalized-fault-budget.md), the arithmetic and the read budget are separate: arithmetic decides which signed transcript fibers can occur and whether they contain conflicting targets; the Pascal mask prices the number of fresh bits needed. This is a local prime-gap model, not a proof at the anchored Gilbreath column.
