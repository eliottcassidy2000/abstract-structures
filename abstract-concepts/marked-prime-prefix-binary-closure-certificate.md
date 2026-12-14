# A frozen prefix needs just one continuing boundary check

**Carrier.** An actual fixed prefix of consecutive-prime half-gap columns. Mark a column by its starting prime, not by the adjacent gap ending there. Keep the left-right dependency direction of adjacent absolute differences.

**Exact transfer.** If the fixed prefix is binary at one time, and its rightmost column stays binary afterwards, no higher cell can develop on its left in that window. For later times one local cone replaces the whole prefix replay. This is a closure claim, not a claim that the rightmost boundary caused the initial cooling.

**Worked test.** The 766,532-column prefix is binary from rows 146 through 8,192. The only height two at row 145 starts at 11,113,741 and its input ends before the marked reset packet. Its larger-parent path from a half-gap of 77 loses exactly 75. A second equally large gap does not produce that last survivor.

**What fails.** Same reset word does not determine the subsequent boundary. Two span-66 occurrences have preceding columns first failing at rows 6 and 44. Compare the [marked cooling transport](gilbreath-marked-submask-cooling-transport.md): enough binary ones help certify initial cooling, while simple binary closure suffices once the prefix is already binary. Neither makes an untested right-hand column binary. [Proof, actual prime trace and shape census](https://github.com/eliottcassidy2000/math/blob/d3d49b644eb6cb05925b2ec6333353f0d50a3f4b/research/gilbreath-prime-prefix-last-height-and-8192-binary-certificate.md).

[Cap-five prime-wheel handoff](https://github.com/eliottcassidy2000/math/commit/46a19835a51ce9b238b07f0a31ab780adfaf6b2d): a surviving normalized height three forces the original gaps to walk around a literal five-cycle. The wheel through 11 plus Pascal parity kills this height after depth 40, leaving a cap-two test; mod 105 alone has a persistent periodic witness. This is a local certificate with an entire-cone cap, not boundary control across hotter gaps.

[Actual two-hot prime seams](https://github.com/eliottcassidy2000/math/commit/832a7dd7a9b113296c52f0e4f2e5308783aadfdb): Pintz's bounded prime packets between two large gaps give unbounded right-edge heights at every fixed depth of actual boundary prefixes. The first two-hot comparison depends on the signed gap difference and two bounded charges. A fixed global cap handoff cannot hold; an adaptive overlap must preserve that signed difference.

[The next bit at a dyadic two-sided merger](https://github.com/eliottcassidy2000/math/commit/27ca02f81b3d81c25670c184265231853a5e4526): exactly a sparse Pascal mask of signed comparisons supplies the half-charge mod two. Actual matched prime packets have identical central parity words, starting wheel phase, and outside gaps, but one changed marked fold distinguishes their mergers.

[Signed merger precision census](https://github.com/eliottcassidy2000/math/commit/481c78238c693803b359f8afa797e34d98fcdfff): the forward endpoint coefficient is a short signed-Pascal history, not a reflected binomial entry. A finite digit-state read gives exact support counts at fixed precision, with sharp asymptotic cost for eligible positions.
