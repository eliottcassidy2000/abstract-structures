# Exact multiplicity of the centered-zero elliptic lag classes

The [lag-covariance dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/c533b6a3a79030c3fa29d1ae9923be20680b9207/abstract-concepts/elliptic-tournament-covariance-cross-ratio.md) reads the trace of the Legendre curve at λ=1−h⁻² for a smooth lag h≠0,±1. The complementary mod-16 checks [leave q≡7 mod 8](https://github.com/eliottcassidy2000/math/blob/cd428a6a745e8b0366f6f27e263080e972ac6f05/research/hardy-elliptic-tournament-split-lag-mod-sixteen.md) for zero centered covariance. In that class, let J be the number of distinct j-values of rational Legendre parameters with trace zero. Then the number of smooth zero lags is exactly **8J−4**. One class gives four named lags, and every other class gives eight. This counts the full zero set, including cases not forced by the signed dihedral symmetry, without claiming that J is independent of the field.

## The multiplicity is a square-sign calculation

For a rational Legendre parameter λ≠0,1, put a=χ(λ), b=χ(1−λ). Among the six permutations of the branch cross-ratio,
     
    λ, 1−λ, 1/λ, 1/(1−λ), (λ−1)/λ, λ/(λ−1),

the signs of 1 minus the parameter are b,a,−ab,−ab,a,b, since χ(−1)=−1. Each of these substitutions is induced by a permutation of the three named branch roots and changes the curve by at most a quadratic twist, so zero trace is preserved. Each parameter with positive sign lifts to exactly two smooth lags; a negative sign has no lift.

The sign pair (a,b)=(−1,−1) is impossible at trace zero. Otherwise the group would have order q+1 divisible by eight with full rational two-torsion, so it has a rational point of order four. But for the respective marked two-torsion roots 0,1,λ the products of the two root differences have signs a,b,−ab, all negative. For any of these roots shifted to zero, the doubling abscissa is (x²−BC)²/(4x(x+B)(x+C)). A rational half of the mark requires BC square, contradiction. It follows that exactly four of the six signs are positive.

For generic j the six parameters are distinct and exhaust the fiber of the usual degree-six Legendre j-map. At j=1728 the three parameters −1,2,1/2 have trace zero: the model at −1 is odd so the character sum cancels, and the others are related by the same branch permutations. Since χ(2)=+1, exactly two of the three lift, giving four smooth lags. At j=0 the parameters solve λ²−λ+1=0; if rational, they have order six (the characteristic is not three). The field has q−1 ≡2 mod 4, so these parameters and their inverses 1−λ are nonsquares. The excluded sign pair rules out trace zero there. Thus the generic classes contribute eight each, and the unique exceptional class contributes four.

Over F₇, F₂₃, F₃₁, F₄₇ and F₇₁ direct point counts give (J, zero lags) = (1,4), (2,12), (2,12), (3,20), (4,28). This is the [atlas distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) between an unmarked output value and its named fiber. It neither recovers the Mordell–Weil rank nor verifies BSD.
