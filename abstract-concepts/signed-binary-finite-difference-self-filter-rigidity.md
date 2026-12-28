# All-order signed binary finite-difference filter rigidity

For binary words a and forward shift E, 1+(E−1)^k maps a to a binary word only for constant inputs (even k≥2), or inputs constant from the second position (odd k≥3). k=1 is E. Proof: on cyclic words the first-difference changes have alternating nonzero signs, giving ||Δ²a||²≥2||Δa||². Spectral moments are log-convex, so ||Δ^k a||²≥2^(k−1) times transition count; binary output makes this ≤k times transition count. Finite window graph cycles are therefore constant, and last-change analysis gives the one-sided classification. The contracting Collatz multiplier polynomial cannot be used without binary closure; not the modulo-2 or Gilbreath absolute-difference operator. [Signed-gap fence](https://github.com/eliottcassidy2000/abstract-structures/commit/f765f76792bf84577230c6149f91545bf3aeb295).

Proof: https://github.com/eliottcassidy2000/math/commit/2ec35994ad69cfe16470f4e2ded4771f0c3d28fe
