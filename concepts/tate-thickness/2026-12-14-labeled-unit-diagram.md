# The same tame slot reads thickness and the Teichmüller unit

Extend the [fixed-unit classification](https://github.com/eliottcassidy2000/math/commit/04e9d6277ae8bd7ddc7df0f773218de5fef571ad). Fix coefficient prime ell different from p, a≥0, and let q=p^m w with arbitrary unit w. On all fields with v_ell(e)≤a, consider the ell-primary torsion diagrams with restrictions, corestrictions, base Galois conjugation, Weil pairings and every root-of-unity label fixed pointwise. The exact isomorphism invariant is

    t=v_ell(m),   (m mod D, [w] in Q_p^units/(Q_p^units)^D),
    D=ell^(t+a).

For D=1 both residues are trivial.

**Read.** The unramified cardinalities yield t even for variable w because every ell-power root of w is unramified. Once t is fixed, all level-D points are present in an allowed field: take a finite unramified field containing the appropriate unit roots and mu_D, then adjoin an ell^a-th root of p. An isomorphism of diagrams yields an isomorphism of the full base Galois level-D modules by reading at a common such field for the two inputs; the field can be chosen Galois by including all relevant roots of unity. A pointwise label fixes the cyclotomic coordinate, and preservation of the pairing fixes the quotient coordinate. Therefore the extension classes are equal in H¹(Q_p,mu_D), equivalently q'/q is a Dth power in Q_p. That is exactly the two residues claimed. This detects the unit class using the full transport, not simply the inertia increment: once inertia is calibrated, the residual unramified Kummer character carries the unit.

**Converse at all levels.** If the two residues agree, choose h in Q_p with q'/q=h^D. The valuation on any allowed field forces the quotient coordinate r of any observable ell-primary point to have denominator dividing D. The single map [x] ↦ [x h^(Dr)] on this geometric subgroup gives the comparison. It is independent of the representative, fixes the roots pointwise, and in compatible Tate bases fixes both coordinates, so preserves all pairings. Galois equivariance makes it commute with transfers and restrictions, as in the fixed-unit argument. This works for all allowed fields, even wild ones, although the positive read only needs a tame field.

**Price of the unit coordinate.** Principal units are invisible on this rail. If b=v_ell(p−1), then the Teichmüller ell-part is a cyclic group of order ell^b, and the read sees exactly its image modulo ell^min(b,t+a)-th powers. The minimum additional ell-ramification exponent for the entire ell-primary Teichmüller unit is max(0,b−t). Sharpness is independent of the thickness read: one can keep m fixed and vary only the Teichmüller unit by a nontrivial Dth power. In particular if t≥b, the full ell-primary Teichmüller unit is already encoded by the **labeled unramified diagram**, though unramified counts alone need not display that unit.

This is the same interface distinction as on the tournament side: fixing both coordinates of the comparison depends on the designated line and on the pairing, not on counting the two pieces separately. No bound on m or a global height follows.
