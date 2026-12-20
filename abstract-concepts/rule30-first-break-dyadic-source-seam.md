# First break, not nominal depth: the dyadic source seam

**Carrier:** the stationary single-impulse read of Rule 30 written as a Rule 90 Pascal kernel on named run-boundary sources in moving coordinates.

**Operation:** if the source period divides 2^b and bit b of the Lucas mask is free, exchange the two times across that bit. Complete aligned pairs vanish. A clipped boundary has a remaining endpoint, not an extra interior source.

**Exact output:** at H=2^e, cancel every depth strictly before the actual period break D(H). At 2H all those layers give zero; at 2H−1 they give exactly one, from the outer boundary. The all-one row immediately before the prefix returns to the impulse accounts for that one.

**Failure of transfer:** a moving clock does not evaluate the remaining stationary deep layers, and mod-2 Gilbreath has no known periodic integer lift on consecutive primes. A marked law must be preserved separately from any claim about a realized prime tape.

[Proof and independent forward replay](https://github.com/eliottcassidy2000/math/blob/f2486135ba5c84d0a64a6afb2b9df34677ea6bb4/research/fermat-rule30-full-period-strip-at-paired-dyadic-centers.md). [Earlier Lean cutoff](https://github.com/WolframInstitute/Rule30PrizeKit/blob/main/equivalents/Rule30Equivalents/DyadicSources.lean). [Marked K4 XOR and integer overflow](marked-k4-xor-and-gilbreath-even-block-restart.md).
