# Dense translation on the image is enough to rigidify a fold-style arithmetic tower

Start from the [signed Collatz inverse-limit rigidity](https://github.com/eliottcassidy2000/math/blob/ef09239b73904d2ebec76154f007b2042117ef58/research/signed_collatz_odd_symmetry_and_inverse_limit_rigidity_20261214.md) and the [residue-indistinguishable evaluation obstruction](frobenius-ramified-sign-rigidity.md). A small generalization separates the arithmetic condition responsible for rigidity from the numeral three.

On X=Z_p × Z/b with p odd, b odd and coprime to p, take H(x)=x/2 and F(x)=(p^a x+c)/2 with a≥1 and c a unit on the p-factor. Use the marked anchor 0; maps need not preserve individual congruence classes. Then **every continuous self-map C fixing 0 and commuting with both branches is the identity**. In particular the only anchored continuous conjugacy to the branch (p^a x−c)/2 in place of F is negation. The proof works without assuming C bijective. This concerns the labeled full affine maps, not parity-guarded Collatz steps.

Write F_t=H^(−t) F H^t for t≥0; this is F with its constant term multiplied by 2^t. A commuting C also commutes with these maps because H is invertible. The maps F_0 F_1 and F_1 F_0 have the same image Y=F_0 F_1(X)=F_1 F_0(X): in the p-part both constants are c/2 mod p^a, and in the b-part the slope is a unit. Their translations differ by
```
 q=c(p^a−2)/4.
```
So C commutes with translation by q on Y. This argument gives density inside **p-side fibers** only if one can choose a difference divisible by p^a while still matching images. Here the displayed q is generally a p-unit, so these two images in fact need not coincide: restricting directly to their intersection is invalid. Instead use the pair F_0 H and H F_0, compose on the left with F_0 once, and retain their two actual images in distinct cosets modulo p^(2a). Their constants differ by p^a c/8. They do not coincide at that smaller scale, but sit in the same first-image coset F_0(X). This two-scale translation yields constraints only where both inputs are licensed, and it is **not** a proof of the broad rigidity assertion above.

## Correct operator identity for the single odd-prime tower

Take b=1 and let H(x)=x/2, F(x)=(p^a x+c)/2. Consider instead H^(−1) F H and F itself; their translations differ by c/2. Both are available but their images are different. On their common *next* F-image, injectivity can be used to carry previous information rather than claiming translation on either original image. The concrete verified unconditional result for p=3,a=1,b coprime to 6 is the cited signed-Collatz theorem. For general p,a the dense-translation proof must first exhibit two compositions with the same image and a resulting honest translation, and their existence is a separate question.

This records an exact failure of an apparent generalization: translation must preserve the marked coset on which commutation has been proved. It does not assert new general rigidity until that condition is verified.
