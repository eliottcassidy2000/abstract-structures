# Binary mass certifies an integer ceiling, not an integer reset

For a right-edge word of the genuine prime-2 array, all positive-depth nonterminal entries are even and the wall entry is odd. Each nonterminal residue 2 mod 4 contributes at least two units of actual mass. A shallow prefix with K such entries therefore gives the endpoint cap p+2+2K, regardless of the unknown exact entries or earlier odd wall heights.

Its evolution is exact under clipping: insert one new half-gap parity bit and prefix-XOR the shifted prior bits. This is a certificate for the inequality on the actual next prime, not for the reset interval to be complete. [Exact 100-million census, with sharp 224-bit shallow prefix](https://github.com/eliottcassidy2000/math/blob/a6556b50b07e5f226afcacc9d125d3a30bd65231/research/fermat-gilbreath-next-prime-cap-from-224-local-parity-bits-through-100-million.md).

A fixed cap-width cannot prove the inequality at arbitrary heights, since prime gaps are unbounded. What transfers is a local submask lower bound on integer mass, not a global claim about all signed comparisons.