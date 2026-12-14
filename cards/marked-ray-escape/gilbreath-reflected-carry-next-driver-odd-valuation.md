# Reflected carry: the next driver reads odd valuation

**Use this when:** two prime-gap collars share an exact right tape, and a left-edge sign split leaves opposite residues. A zero/nonzero flag or a squared read immediately after that split cannot tell which sign survived.

If the two distances are u and −u modulo p^a, the next common driver b compares u−b and u+b, up to reflection. At odd p, unequal truncated valuations of u and b force both output valuations to their minimum. Equal valuations below a permit extra cancellation at at most one output, determined by the *relative* sign of the normalized residues. This is a relative sign on a named driver, not an absolute label on a residue class. Compare the [shared-driver distance budget](gilbreath-common-driver-straddle-budget.md).

The [depth-eleven prime fixture](https://github.com/eliottcassidy2000/math/blob/ab5e3bda7677f57738e9f4b1b7830aee28aa717b/research/gilbreath_depth_eleven_delayed_odd_divisibility_carry_20261214.md) agrees modulo 6 through row nine and in squares through row ten, then gives 0 and 10. For each fixed depth, an integer tape can split all odd places together with seeds exactly one modulus apart, even with both apices positive. Realizing the whole family on consecutive primes is conditional on Dickson. Neither statement bounds long divisible runs.
