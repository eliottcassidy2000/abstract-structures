# Mixed-digit Newton probes factor after normalization

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/d361693dfc9e906ea9ed190e3315dfdea7f6ad3f/research/witt_mixed_digit_newton_tensor_and_inverse_erasure_20261215.md). On a mixed-radix Witt grid, if each digit alphabet is an affine additive subspace of the residue field, a normalized Newton read reduces to the product of the separate digit Newton reads. Unit factors from repeated digit classes are derivatives of the alphabet node polynomial; they cancel because this derivative is constant on the alphabet. A different set of labels need not share that cancellation.

Applied to a lattice of marked inverse probes over an unramified ring, this identifies the **whole** residue evaluation code, not just its number of lanes. For a three-element head and a nine-element second alphabet, with six retained inverse lanes, the 27-center bank has exact erasure hierarchy 8, 9, 17, 18, 26, 27. Four mixed-radix controls give 8,748 exact checks.

This is a separate invariant from [delayed inverse degree](delayed-witt-field-inverse-degree.md). The original fixed layout has not been shown to contain this mixed grid or to support the corresponding named reads.
