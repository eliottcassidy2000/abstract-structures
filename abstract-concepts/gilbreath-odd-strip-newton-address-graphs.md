# Long odd difference strips are Newton address graphs upstream

With half-gaps of consecutive odd primes, one Gilbreath parity row is a forward XOR difference of their labels modulo 4. An all-odd strip at half-gap depth t therefore fixes the Newton degree r=t+1 and forces the corresponding finite input to lie on an exact dyadic-period word. This is the upstream use of the same Pascal addresses that control downstream sign effects.

In each full period P, each label appears at least P/2^popcount(r) times. An extremal minority label appears exactly once over each assignment of the free binary address bits. Its positions form a graph: every occupied bit j of r is a Boolean function of only the free bits below j. This gives an exact extremizer count and a sharp switch budget, not a statistical assertion that primes follow the graph. At r=27 the period is 32 and there are 64 words minimizing a specified label; at r=127 a single occurrence in period 128 is enough. The prime problem left after this translation is control of *consecutive* residue-pattern repetitions. Long even strips are unavoidable by congruent-prime strings, so do not use the same proof target for both colors.

[Proof, exact counts, and replay](https://github.com/eliottcassidy2000/math/blob/8bd74a8f52c4f63eeeaf41761a2732dc5d445add/research/gilbreath_odd_run_pascal_residue_rigidity_20261214.md).
