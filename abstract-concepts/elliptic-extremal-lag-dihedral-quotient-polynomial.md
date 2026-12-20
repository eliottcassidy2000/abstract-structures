# The extremal lag polynomial descends to the dihedral quotient

[Weil's extremal lag polynomial](https://github.com/eliottcassidy2000/math/blob/8844b0b69bdaa667b03293cabe3bb354012c41ad/research/weil-elliptic-tournament-lag-polynomial-and-even-extremal-extension.md) has p−1 distinct smooth roots, all defined over F_(p²). Its unmarked dihedral quotient has an exact degree and a separated exceptional factorization. Use [Euler's quotient variable](https://github.com/eliottcassidy2000/math/blob/7d637970c82050b0f0844defb836b2200d5ac61c/research/euler-elliptic-tournament-lag-j-pair.md) B=w+16/w, with w=(H−1/H)². For each p>3 there is a unique monic squarefree Q_p(B), with no roots ±8, of degree floor((p−1)/8), such that

    P_p(H²) =
      (H²+1)^e · (H⁴−6H²+1)^f · ∏_{Q_p(v)=0} [(H²−1)^4−v H²(H²−1)^2+16H^4],

where e=[p≡3 mod4] and f=[p≡5 or 7 mod8]. Here P_p is the monic Deuring polynomial from Weil's note. The variable H still names the lag. The quotient loses the choice of which root in each generic eight-point orbit is read.

## From the marked polynomial to a monic coordinate form

With r=(p−1)/2, the coefficient of Y^j in P_p(1−Y) is (−1)^j binom(r,j)binom(2r−j,r) by Vandermonde. Reducing mod p gives binom(2r−j,r)=(−1)^r binom(r+j,j), and r≡−1/2 gives binom(r+j,j)=(−1)^j binom(r,j). Thus P_p(1−Y)=(−1)^r P_p(Y). The polynomial is reciprocal, so the named monic lag polynomial is just P_p(H²), differing from Weil's W_p by (−1)^r.

## Orbit fibers and the degree

The [signed dihedral transformations](https://github.com/eliottcassidy2000/math/blob/733a8572db7a538089d5da1e05b701627822bb33/research/gauss-elliptic-tournament-lag-dihedral-isogeny.md) preserve the supersingular lag set over the algebraic closure: the smooth curves are related by twists, isomorphisms or a marked isogeny. The maps H↦−H and H↦1/H preserve w, and the third generator sends w↦16/w. Solving the quotient equations in that order proves that over the smooth locus every generic quotient fiber has eight distinct points. The only exceptions are w=−4 (B=−8), consisting of H²=−1, two points; and w=4 (B=8), with H⁴−6H²+1=0, four points. The roots excluded as nonsmooth live above w=0 or infinity, not at these two finite values. These claims follow directly from w=(H²−1)²/H² and from the two roots of w²−B w+16=0.

If an exceptional orbit is present it is present in full. Thus counting p−1 roots modulo 8 determines its two indicators uniquely: p−1≡2e+4f mod8. The remaining generic quotient roots define Q_p over F_p because Frobenius commutes with the rational quotient map; squarefreeness and uniqueness are immediate. Clearing the denominator in B(H)=v gives exactly the monic octic displayed. This prices the number of distinct *unmarked* local comparison values, not a Frobenius trace distribution on their named lifts or any BSD claim.
