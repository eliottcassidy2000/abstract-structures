# A realizable restart-walk count is Pell, not Fibonacci

**Carrier.** The [unit-walk reset criterion](https://github.com/eliottcassidy2000/math/commit/9ae48f9783a8a5764b04c63dc10e29fd4281f988) makes the preceding row a constrained walk. To require an actual cap-three predecessor, read each candidate height as an allowed distance between two states of the previous row. Fix initial parity up to reflection, then keep the set of possible endpoint states (inner/outer), rather than counting predecessor paths.

**Exact calculation.** Distinct attainable words of even length 2l and fixed alternating parity satisfy T_(l+2)=4T_(l+1)−2T_l. The words that also have only unit jumps satisfy the Pell recurrence S_(l+2)=2S_(l+1)+S_l. The latter are a fraction of order 2^(−n/4), not the unconstrained Fibonacci fraction. Eg. (3,2,3) is a unit walk but has no capped predecessor.

**Long histories.** A cap-three history at least as long as the stretch minus two allows at most one height 3 in a passing stretch. Nevertheless paired 0/1 and 0/3 arrays can share the entire parity triangle and give opposite results at any chosen depth. Neither the counts nor the paired tapes impose prime arithmetic.

[Proof, 87,380 comparisons, and the deep-history obstruction](https://github.com/eliottcassidy2000/math/blob/8a8188ea85649c8ecd37b86833dc00f6bdee0ece/research/gilbreath_cap_three_restart_walk_pell_preimages_20261213.md).
