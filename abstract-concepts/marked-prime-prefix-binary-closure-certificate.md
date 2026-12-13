# A frozen prefix needs just one continuing boundary check

**Carrier.** An actual fixed prefix of consecutive-prime half-gap columns. Mark a column by its starting prime, not by the adjacent gap ending there. Keep the left-right dependency direction of adjacent absolute differences.

**Exact transfer.** If the fixed prefix is binary at one time, and its rightmost column stays binary afterwards, no higher cell can develop on its left in that window. For later times one local cone replaces the whole prefix replay. This is a closure claim, not a claim that the rightmost boundary caused the initial cooling.

**Worked test.** The 766,532-column prefix is binary from rows 146 through 8,192. The only height two at row 145 starts at 11,113,741 and its input ends before the marked reset packet. Its larger-parent path from a half-gap of 77 loses exactly 75. A second equally large gap does not produce that last survivor.

**What fails.** Same reset word does not determine the subsequent boundary. Two span-66 occurrences have preceding columns first failing at rows 6 and 44. Compare the [marked cooling transport](gilbreath-marked-submask-cooling-transport.md): enough binary ones help certify initial cooling, while simple binary closure suffices once the prefix is already binary. Neither makes an untested right-hand column binary. [Proof, actual prime trace and shape census](https://github.com/eliottcassidy2000/math/blob/d3d49b644eb6cb05925b2ec6333353f0d50a3f4b/research/gilbreath-prime-prefix-last-height-and-8192-binary-certificate.md).
