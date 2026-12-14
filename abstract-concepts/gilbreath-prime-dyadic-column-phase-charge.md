# Endpoint charge on dyadic column phases

**Map.** Reduce the finite defect polynomial of an opposite-ending corridor modulo `z^P−1=(z+1)^P`, for P dyadic and above the row depth. The resulting vector is the parity of physical odd-cell counts by column phase. The projection preserves exact (z+1)-multiplicity below P, not multiplicities or locations inside a phase.

**Decisive test.** At depth P−1 each phase is a chain of comparisons of prime endings P positions apart. Its XOR is the endpoint color contrast: every phase is odd across opposite constant blocks, every phase even across equal ones. For depth P−Q+e with Q a dyadic divisor of P, the folded word is P/Q copies of a Q-bit strip of exact multiplicity e for opposite endpoints. This follows by dividing by 1+z^Q+⋯+z^(P−Q).

**Transfer and limit.** The [opposite-block support count](gilbreath-prime-opposite-block-pascal-support.md) and the short-interval existence of both prime-ending runs now witness odd cells in *every phase* at depths P−1. This is not an integer height or prime-3 apex estimate; canceling pairs of defects are invisible to the phase read. Compare repairing a phase in the [periodic repair chart](https://github.com/eliottcassidy2000/math/commit/ea7c6dd6d49fb659a2443164db457b46c9be591f), versus measuring its actual endpoint charge here.

[Proof and 15,330 exact corridor checks](https://github.com/eliottcassidy2000/math/commit/2e0aea3070e587d074b73379bd5a2595f2a20ba7).
