# Isolated Pascal pulses and prime density

- **Carrier:** Iterated absolute differences of a narrow input band with separated large marks.
- **Transfer:** A depth-d window receives at most one mark when marks are d+1 sites apart. The ideal impulse evolves by XOR; perturbations in an input interval of width U cost at most 2^(d−1)U in the output. A sufficiently tall mark thus exposes the Pascal submask stencil over the integers.
- **Run cap:** If d+1 is not a power of two, consecutive threshold hits have length at most 2·2^v₂(d+1). The holes in one stencil prevent joining two seams. Actual primes attain the cap at depth four.
- **Without isolation:** Every hot output traces back to a large input. Charging at most d+1 reads to that input converts short-interval prime density to an upper bound for strictly drifting folds, with no assumption of a periodic sign word.
- **Failure boundary:** No known mechanism forces arbitrary prime runs into the separated-band regime or makes them drift. A fixed-location bound does not control the leading apex.

[Proof and actual-prime examples](https://github.com/eliottcassidy2000/math/blob/a94474c84204e807a0088d885ecd8cb0cccab72e/research/littlewood-gilbreath-isolated-gap-pascal-run-cap.md) · [Previous density transfer](short-interval-density-to-drifting-run-length.md)
