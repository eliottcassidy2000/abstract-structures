# Exact abelianization and central splitting in the actual fifth tall rung

Let p>=5, s=e-1>=2, T>2s, δ=T-2s, and a=s+δ. In the [fifth-group calculation](https://github.com/eliottcassidy2000/math/blob/3498c0e5dd6a23ec0cb83454e20848c7f74a1fb1/research/automorphism-tower-perfect-rotation-fifth-center-exact-borderline.md), G5=L×D with L=J×AGL₂(Z/p^s) centerless and D=M⋊P. The group P acts on V⊕W=(Z/p^s)^2⊕Z/p^a with block entries (A,b;c,d), where c is divisible by p^g for g=δ+1, d≡1 mod p, and b is arbitrary. This extra vanishing on c is important: the unrestricted affine flag formula does not apply unchanged. The three M columns are pV⊕p^δW, pV⊕p^δW, pV⊕p^(δ+1)W.

## Exact quotient and map from the center

There is an abelianization
```
D_ab ≅ (Z/p^s)^× × C_(p^δ) × C_p^3.
```
The first two characters on P are the determinant of its action modulo p^s on (V⊕W)/p^s(V⊕W), and d reduced modulo p^g. For translations the three characters are the first surviving long digit of the respective column.

Proof: modulo p^s the module is free of rank 3; the other character is multiplicative because cb' is zero modulo p^g. Off-block shears lie in P' by conjugation by diag(-I,1), since multiplication by 2 is invertible on these shears. As A is invertible, eliminate b,c to obtain a block diagonal element. Elementary SL₂ operations also lie in P', by a sign on one of the two short coordinates. Write (u,d) for the two remaining units, where u=det A. Multiplying an upper and lower shear on one short and the long coordinate and removing the off-diagonal entries gives (v mod p^s,v^(-1)) for every v≡1 mod p^g; choose the upper entry 1 and the lower entry v-1. These relations generate the full joint kernel: a diagonal pair with trivial two reads has d≡1 mod p^g and u=d^(-1) mod p^s. Both reads are jointly onto by choosing d first and then u. This works even when g>s.

For M/[P,M], the block sign kills the short coordinates and the principal scalar 1+p kills p times each long coordinate. A lower shear on pV lands in p^(g+1)W, strictly beyond every first long digit. Each of the three first long digits is therefore a genuine character, and the preceding sign/scalar relations exhaust the kernel. The semidirect product splits over P, so these independent translation reads give the asserted direct product.

The known fifth center is C_(p^δ)×C_p^3: the scalar is 1 modulo p^s and the translations are the top digit in each long column. The total determinant does not see the scalar. The second determinant sees exactly max(0,δ+1-s) digits of it; those digits lie in p times the principal-unit rail. Neither of the first two translation characters sees the top digit. The third sees it exactly when s=2. Thus the image of Z(G5) in (G5)_ab is
```
C_(p^max(0,T-3s+1)) × (C_p if s=2, else 1).
```
The identification is intrinsic as an image even when no canonical splitting of the coordinates is assumed.

Consequences:
- For s>=3 the whole center is derived through T=3s-1. The first determinant digit emerges at T=3s, the same threshold as [the known one-digit sixth-center lower bound](https://github.com/eliottcassidy2000/math/blob/a32f431e39bddb3f3ffda42bf60b7afb11b1d55e/research/lagrange-tall-sixth-center-one-digit-improvement-by-core.md); this equality of thresholds is not a proof that rung six has no other invariants.
- For s>=3 there is no nontrivial abelian direct factor at any strict tall height: the image of the entire center lies in p times the p-primary abelianization, whereas a generator of a cyclic p-direct factor cannot vanish modulo p there. For s=2 exactly one C_p splits off: split via the third translation character, whose value on the central top digit is a generator. No larger abelian direct factor can split: the scalar rail is invisible modulo p and the only nonzero center image modulo p has rank one; a cyclic factor of larger exponent could not have a generator mapping outside p times the quotient, since every center element with nonzero third character has p-multiple in the scalar subgroup, where the map to the quotient loses at least one digit.
- This computes the actual center-to-abelianization input for the next rung, not the full Aut(G5) action on it. In particular it does not identify the first complete rung of the general tall branch.

## Archive links

1. [Four-slot precision tetrahedron](https://github.com/eliottcassidy2000/math/blob/533125be4e/05-knowledge/results/fermat_recursive_operation_tetrahedron_precision_20261211.md): one excursion uses one entry from each opposite shear, and the mixed product consumes the gap precision.
2. [Chan–Pak joint-move squares](https://github.com/eliottcassidy2000/math/blob/b00114a/05-knowledge/results/chanpak_joint_move_squares_20261201/README.md): the individual moves disappear in abelianization, while their four-corner comparison transfers a unit between shores. This is the same distinction between individual and joint changes, not a Hamilton-path implication.
3. [Petersen/Gewirtz transport](https://github.com/eliottcassidy2000/math/blob/b00114a/05-knowledge/results/petersen_golden_seams_20261203/TRANSPORT.md): keeping both determinant reads, as with slope and offset in a lifted quotient square, detects data invisible to the first shadow. The groups and geometric objects are different.
