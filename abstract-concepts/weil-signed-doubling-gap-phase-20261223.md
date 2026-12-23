# Signed doubling and hidden start parity in the one-apex gap chart

[Local unsigned stencil](https://github.com/eliottcassidy2000/each-problem/commit/9bf09ffb794ebbd1ace3fe03cd5d964446478067): if N_g counts ordered binary 01 gaps of length g, H=1+2N_1+Σ_{g≥2}2^(g−1)N_g; mod2^k only gaps≤k are needed and the cutoff is sharp. Familiar Gilbreath/Rule90 local-bit mechanism, but this stencil is directed rather than XOR.

[Signed doubling](https://github.com/eliottcassidy2000/each-problem/commit/6bc1adc74b27f305c668ba2555c335e5513f564d): the signed path sum reads odd gaps with alternating signs of initial addresses, plus adjacent 10 and boundary contributions. Doubling each bit erases the phase in a precise sense: signed R on the doubled tournament equals unsigned H on the original.

[Infinite strong twins](https://github.com/eliottcassidy2000/each-problem/commit/261561353fc0d89ef993210a8c5bdf5096522fa1): fixed equal 01 gap vectors yield equal adjacency spectrum and H on odd/even stretching, but the odd stretches distinguish signed R at all odd factors. This is a physical dilation contrast, not an assertion of arbitrary tournament equivalence. Compare finite-field odd/even Smith fibers and the actual binary address in a marked interval chart; next test is two-apex words with shared endpoint signs.
