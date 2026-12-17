# One-form repair: tangent escape and constant nonzero value

**Carrier.** A finite affine coordinate library over a field, with a selector required to span tangent space using only nonzero-valued coordinates. A required zero pattern gives an affine flat L (allowing additional zeros) and the optimistic available tangent span H.

**Exact criterion.** On each nonempty flat with H deficient, adjoining one affine form works precisely when H has corank one, its new gradient lies outside H, annihilates the direction of L, and its value at one point of L is nonzero. The value is then constant nonzero throughout L. Apply sufficiency to the exact zero pattern of any failed point; use necessity on the entire optimistic flat. Empty required patterns and full-rank optimistic spans do not restrict the repair.

**Witness.** Two four-coordinate counterexamples over F₁₁ are both repaired by 1−x₁−x₂−x₃, or by the sparser 1+2x₁+x₃, over all residue extensions. Their nine failed flats are points. The common repair-parameter space is a central hyperplane-complement with count q⁵−18q⁴+152q³−757q²+2066q−1444 at q=11ʳ. [Proof and replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9bcc3511a45908d1f6f74d72b810c0a138ccde0a/research/polynomial-values-one-extra-affine-form-repair-at-a-fixed-prime.md).

**Next test.** If a deficient flat has positive dimension, intersect its annihilator constraint with the gradient constraints for other flats before counting remaining candidates. This is a local selector check, not global descent.
