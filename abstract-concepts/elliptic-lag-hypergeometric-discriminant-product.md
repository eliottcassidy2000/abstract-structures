# A product discriminant for the hypergeometric lag quotient

Start with [Gauss's terminating quotient polynomial](https://github.com/eliottcassidy2000/math/blob/af393079f83bc556c8bd330037a8509846fa87c4/research/gauss-elliptic-lag-quotient-quartic-hypergeometric.md). Write F(z)={}_2F_1(−m,γ;1;z), so the monic Q_p(B)=(B+8)^m F(16/(B+8)). Let a be the leading coefficient of F, let G_j=F^(j), and assume m≥1. Then the exact discriminant is

    disc Q_p
      = 16^(m(m−1)) · (−1)^(m(m−1)/2) · (m! a)/a
        · ∏_(j=1)^(m−1) [G_j(0) G_j(1) / ((m−j+1)(γ+j−1))^(m−j)].

All quantities on the right are rising factorials:

    a = (−1)^m (γ)_m/m!,
    G_j(0) = (−m)_j (γ)_j/j!,
    G_j(1) = G_j(0) (1−γ)_(m−j)/(j+1)_(m−j).

In particular, taking the square character of the product gives the exact parity of the number of irreducible quadratic quotient factors, as all generic B-values lie in F_(p²). This is a field-of-definition read of the quotient, not a count of named lag lifts or a BSD conclusion.

## Derivative resultant recursion

Differentiating the hypergeometric equation k times gives
     
    z(1−z)G_k'' + [k+1−(2k−m+γ+1)z]G_k'
      + (m−k)(γ+k)G_k=0.

At each root β of G_(k+1), solve this for G_k(β) in terms of G_(k+2)(β). Write R_k=Res(G_k,G_(k+1)), d=m−k, and a_(k+1)=lc(G_(k+1)). Since d(d−1) is even, reversing the resultant costs no sign. In the product of G_k(β), the factors β(1−β) contribute (−1)^(d−1)G_(k+1)(0)G_(k+1)(1)/a_(k+1)^2. This sign cancels the d−1 negative signs from the differential equation. The remaining product of G_(k+2)(β) is R_(k+1)/a_(k+1)^(d−2); this cancels all leading coefficients against the reversed resultant factor a_(k+1)^d. Thus

    R_k = R_(k+1) G_(k+1)(0)G_(k+1)(1)/[(m−k)(γ+k)]^(d−1).

Terminate at R_(m−1)=m!a. Divide R_0 by a and insert the usual discriminant sign. The values at one are the finite Chu–Vandermonde sums from the shifted hypergeometric equation. They and the denominators are nonzero: the corresponding rising factors have nonzero numerators less than p in the four residue-class parameter choices.

Finally the transformation B_i=16/z_i−8 multiplies the discriminant by 16^(m(m−1)): the product of the z_i factors cancels exactly with the original leading coefficient because F(0)=1. Frobenius acts on the Vandermonde by its permutation sign, so the discriminant is nonsquare precisely when the number of its two-cycles is odd. This gives the parity assertion. It complements the [named dihedral splitting test](https://github.com/eliottcassidy2000/abstract-structures/blob/8c7c517a8a0c1f728caaa1946ebe5e4918300058/abstract-concepts/elliptic-lag-dihedral-frobenius-square-tests.md), which asks about the fibers rather than permutation of the quotient roots.
