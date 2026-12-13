# The longest run of width bits controls two-flag cancellation

- **Carrier:** a reset cap-two strip, one left-wall parity-zero block, and at least r further observed zero flags after the last failure. On aligned clocks, contacts are (1+z)^r times left flags over F₂.
- **Single flag:** it needs all 2^popcount(r) contacts of the Pascal submask support B. A single displacement d superposes two such supports by symmetric difference.
- **Two flags:** write τ for the longest run of consecutive binary ones in r. The minimum number of contacts is 2^(popcount(r)−τ+1). The best spacings are exactly 2^j at the beginnings of longest runs. Through the least changed bit, adding d forces a carry choice before the next zero bit; higher shifts can only lose overlap.
- **Marked K₄:** factor the inverse into two-read XOR gates at offsets 2^j and keep the delay labels on the two anchors. The observed zero from a double-one is a cancellation, not an absent port. This is a symmetric-difference count; the [batched contact read union](gilbreath-batched-contact-read-union.md) prices the union of probes and is a different question. No assertion about contact occurrence on consecutive primes.

[Exact proof and replay](https://github.com/eliottcassidy2000/math/blob/cfff527de6eba9ac8655775c65463faac64cf103/research/gilbreath-two-wall-flags-lucas-collision-price.md).
