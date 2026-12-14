# A weighted return graph can retain a bit without more states

A threshold automaton for primitive necklaces decomposes into one deterministic transition plus one reset target. Separate the functional graph cycles and apply the determinant lemma to its rank-one reset. The original closed-walk trace sequence becomes a scalar return polynomial and recurrence. Add an additive character per label to retain a Frobenius trace bit, not just size; longer repeated blocks require the sign rule before Möbius inversion.

The code is relative to an explicit basis and digit order. Trace is intrinsic but threshold selection within a trace class is not. Compare the [normal-basis gcd observer](frobenius-necklace-normal-basis-change-orbits.md). A basis-blind coordinate rule may have to select much larger classes even when the signed rank is easy.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/3fefdc1526c0f7e68abc2fdc33a167a288d1c3a5/research/projective_necklace_rank_one_reset_and_trace_bit_20261214.md).
