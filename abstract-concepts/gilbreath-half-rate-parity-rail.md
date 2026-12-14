# Half-rate parity rail in the absolute-difference triangle

ID: `gilbreath.two-tick-parity-barrier`. **Proved tape identity.**

The three-point inequality ||x−y|−|y−z||≤|x−z| decimates the height bound onto one spatial parity every two ticks. At depth 2k the only input cap needed is the largest gap between neighboring points of that same parity in its cone. Arbitrary unseen pulses on the other parity do not affect the cap. The adjacent [dominant-pulse return lanes](gilbreath-dominant-pulse-cooled-return-lanes.md) keep extra sign and debt information, but require a dominance condition.

For exact transport take a common lattice a+B·Z and restrict the marked rail to adjacent heights a and a+B. At two ticks the middle point cannot lie strictly between unlike endpoints. The output is their XOR, scaled by B, without any restriction on how far outside those heights the opposite rail may wander. Under recentering this is a binary Rule 90 stencil. An off-grid midpoint is an exact failure witness for the decoder, though not for the bound.

The source mark is even-time spatial parity, not prime-index parity after reordering the tape. This does not supply a two-height rail at the prime-3 wall, does not constrain odd times, and does not read arbitrary comparison signs. Next test: locate literal neighboring-height stretches on one parity in actual prime-gap windows and distinguish the exact persistence due to the rail from ambient coincidence.

[Proof and two independent comparison counts](https://github.com/eliottcassidy2000/math/commit/3140496c8a79dfd8e46a4224110857ade32e26b7)
