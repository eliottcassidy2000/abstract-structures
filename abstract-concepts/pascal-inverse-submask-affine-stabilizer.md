# Pascal inverse phase sets: only two affine slopes survive

**Carrier:** the guarded inverse of a two-contact binomial for operator (1+z)^r, P/2<r<P. Its phase set is a translate of the binary submasks of b=P-r. Divide out g, the lowest set bit of b, to obtain an odd submask shape inside the smaller circle Q=P/g.

**Move:** stabilize the reduced submask set by an affine permutation. Its reflection is a real symmetry, but composing reflections prohibits nontrivial translations. A slope other than ±1 would iterate to the antipodal translation after the center congruence is imposed. Thus a block multiplier gives simultaneous two-contact returns exactly when u=±1 mod Q.

**Correction:** The [two-phase note](https://github.com/eliottcassidy2000/abstract-structures/commit/8c3c73bd3c4f2dc6913a08e0b7d8785271b3b79c) has an off-by-one: for its displayed r=P-1-2^j and operator (1+z)^r the inverse exponent is 1+2^j. The true quarter-spacing width for multiplier 3 is r=3P/4. Its physical 4-cycle rewiring remains valid there. This is an affine-versus-physical distinction, not evidence about sparse contacts among prime gaps.

[Proof and 5,334 finite checks](https://github.com/eliottcassidy2000/math/blob/9460de1d6f172076e1055e9ec60b62f528127e13/research/gilbreath_pascal_inverse_submask_affine_stabilizer_20261214.md).
