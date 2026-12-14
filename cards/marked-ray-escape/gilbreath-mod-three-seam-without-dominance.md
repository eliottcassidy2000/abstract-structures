# A mod-three seam needs an orientation mark when the cliffs do not dominate

The [actual-prime modular boundary theorem](https://github.com/eliottcassidy2000/math/blob/a5f53df740d4bc4ddf1ec7571014b549b5e02aa1/research/gilbreath_modular_run_boundaries_almost_all_short_intervals_20261214.md) proves noncancellation when both cliffs dominate their middle-edge losses. Without dominance there is an exact replacement for that numerical hypothesis: the parity of the strict undershoots on each side.

Use unshifted half-gaps. In a maximal run of consecutive primes in one unit class mod 6, every middle half-gap is divisible by 3, and the two exterior half-gaps have opposite nonzero residues mod 3, provided the neighboring primes are both above 3. At step s, write L_s and R_s for the two exterior heights and ℓ_s,r_s for the corresponding endpoints of the middle row. The named updates are

    L_(s+1)=|L_s−ℓ_s|,   R_(s+1)=|R_s−r_s|.

Each middle endpoint is divisible by 3. Each exterior height is nonzero mod 3, so equality at these comparisons is impossible. An undershoot L_s<ℓ_s reverses the sign of its residue; a descending comparison preserves that residue. Define ε_L and ε_R by counting undershoots modulo two. At first meeting, the seam is zero **modulo 3** if and only if ε_L xor ε_R=1. If they have the same parity, the seam is nonzero mod 3. Dominance is sufficient because it sets both parities to zero, but far from necessary. In the four-vertex tournament XOR chart, the two marked inputs are accumulated orientation parities, rather than the raw values of the two boundary cells. Its odd directed-triangle read detects modular cancellation, not an integer zero.

## The final comparison pair can be analyzed exactly

Immediately before the common last middle cell c, let the exterior heights be A and B; note c≡0 mod 3 and A,B≠0 mod 3. Their last folded outputs meet with exact height

    ||A−c|−|B−c|| = min (|A−B|, |A+B−2c|).

To prove the equality, compare signs of A−c and B−c. If both lie on one side, the first expression in the minimum is smaller; if on opposite sides, the second is smaller. Thus the last common cell can supply a reflection seam as well as a difference seam. The [large-cliff formula](gilbreath-exact-double-cliff-seam.md) uses the difference branch and cancels c from the signed budget; discarding the reflection branch without dominance loses information.

For a fixed middle word, a one-sided height as a function of its exterior input is a composition of maps x↦|x−a|, each piece having slope ±1 and intercept divisible by 3. Therefore the good seam condition in the (L,R)-plane is exactly a union of strips of integer width three around slope +1 or −1 lines, restricted to the rectangles of the two branch partitions. Modulo 3, zero seams occur precisely on the opposite accumulated-orientation rectangles above. This is an exact finite observer; it does not show which branches the real prime runs favor or that the prime-3 wall is safe.
