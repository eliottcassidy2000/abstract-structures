# Sharp outer redundancy for separate odd-moment fan blocks

Amplify a k-bit field moment independently so every nonzero moment hits at least e−1 probes. Shortened BCH codes, extended by parity when needed, give exactly floor((e−2)/2)·log₂ k + Oₑ(1) overhead. The Hamming-ball lower bound matches under this blockwise requirement. To keep fans distinct, retain positions where every nonzero check word has at least three ones and zeros; the original trace words have density near one-half by Weil. This prevents zero or duplicate generator coordinates, including the optional parity bit.

Within a fixed coprime odd-power trace block, the cyclic interval window rescales the trace functional; it does not change whether its physical fan is balanced. Across different powers the trace-polynomial rotation orbits distinguish the legal fans. Joint fan banks might do better than independently amplifying every field message.

[Derivation and source links](https://github.com/eliottcassidy2000/math/blob/93ac48e68d39edea668b02c34f7b3caf5fb109f5/research/balanced_bch_mersenne_dyadic_four_port_fans_20261212.md#concurrent-stronger-leading-coefficient-and-optimal-block-wise-outer-overhead).
