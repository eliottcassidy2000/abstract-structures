# Inverse Pascal before the wheel test

[Exact finite/infinite tape-model proof and replay](https://github.com/eliottcassidy2000/math/blob/f882b4961bb88348ee43a283bec99426f0c5cff8/research/gilbreath-positive-collar-full-wall-code-and-five-wheel.md); concurrent independent [cap-eight cyclic synthesis](https://github.com/eliottcassidy2000/math/blob/728a1f37a1cf5c261938a333b2111178bd935244/research/littlewood-gilbreath-cap-eight-periodic-wall-synthesis.md).

Three registers: the source alphabet {A,A+6} with A=2 or 6, the reversible Pascal phase b, and the post-reset wall c. The wall forgets b_a only when c_a=1. Wall legality is the no-adjacent-ones language. The source is uniquely reconstructible from b, not from c. Thus the arithmetic acceptance problem is existential over the free b-slots, with the wheel running on the reconstructed source.

At A=6 the mod-3 wheel loses nothing after the leading 4, while the mod-5 wheel has return words of lengths 3,3,4. It forces reheat by depth five and strictly lowers language entropy. This does not establish a cap or a return restriction for general consecutive prime gaps. Compare [the Rule 90 carry ledgers](rule90-three-integral-ledgers.md), [Pascal route provenance](gilbreath-odd-route-basis-lucas-provenance.md), and the [fixed-prime read/actual section distinction](../gauss-atlas.md).
