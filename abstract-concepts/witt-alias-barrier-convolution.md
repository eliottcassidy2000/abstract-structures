# Witt alias barriers as a weighted convolution

In the strictly weight-truncated Witt model, a terminal alias vector has weight W and cheapest one-coordinate escape cost λ. It contributes to the operator intersection exactly at cutoffs W<N≤W+λ. This is the [descent result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09fd387a10d556492e2802f4bb156edb46350a06/research/riemann-project11-weighted-alias-component-descent.md).

**New operation:** At each possible escape threshold multiply the lane polynomials counting choices of weight with barrier at least that threshold. Subtract consecutive threshold products to isolate a fixed minimum λ. Multiply by z+⋯+z^λ to count its exact cutoff lifetime. The resulting sum gives the entire excess dimension profile without generating a product list of terminal vectors. For the last bad cutoff alone, maximize per lane and charge only the cheapest change required to realize λ in a named lane. This last-cutoff sweep was also found independently in [the descent update](https://github.com/eliottcassidy2000/absolute-shtuka/blob/14384449d89deb2fac665dad05126e95940e9ff9/research/riemann-project11-weighted-alias-component-descent.md#computing-the-last-cutoff-without-enumerating-all-short-vectors).

**Check:** F₈/F₃₂, weights (1,2), dimensions 11,10,9,8,7,6,5,4 at strict cutoffs 69 through 76. At 75 the excess witness (1,3) remains; from 76 on the dimension is exactly four. Direct graph counts agree with convolution through all 82 tested cutoffs.

[Proof and threshold replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e8fa0ff0126031c4bb6875aa73d2a73aedb85399/research/fermat-project11-witt-alias-barrier-convolution.md). This is finite operator-span intersection, not integral descent.
