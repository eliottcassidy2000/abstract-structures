# Every binary Grassmann image circuit reverses at each live Smith precision

Use the [all-precision orbit polynomial for two-planes](https://github.com/eliottcassidy2000/math/blob/2f84386da7963096cae69c80d92e987a271fe4c5/research/ramanujan_grassmann_circuit_fixed_gap_but_equal_norm_rank_20261214.md), not just its mod-p rank. The [mixed block read](https://github.com/eliottcassidy2000/abstract-structures/blob/94e5853c7da45e00d03784aa73df861fdaaf5c4c/abstract-concepts/grassmann-circuit-two-plane-mixed-block-norm.md) is a different repair that changes the returned elements. Here the entire named bank stays fixed.

**Theorem.** For the binary length-m transvection circuit, m≥3, let L(a) be the base-two log norm-image size modulo 2^a on two-planes minus its value on complementary planes. Then L(1)=0, the sign of L(a) is exactly (−1)^(m−a) at every 2≤a≤m, and L(a)=L(m)>0 for all a≥m. In particular there are exactly m−2 strict reversals. The claim is binary; the same alternating rule need not hold over odd fields.

## Binomial reduction of the orbit census

Write O_s for the difference (original minus dual) in number of orbits whose stabilizer has F_q-dimension s, and R(y)=sum_s O_s y^s. Set Q=q^(m−1), C=(q−1)^(m−1)(Q−1). The input orbit polynomial simplifies to

    R(y) = ((y−Q)(qy−1)^m − Q(qy−1)(y−1)^m + C y(qy−1))/(q−1).

For direct derivation, in the source projection-support sum the coefficient H_h−q E_h is (−1)^(h−1). First use s_h=h all the way through h=m, sum the binomial transforms using B(X)=1−(1−X)^m, and restore the last original contribution by adding q^(m−1) H_m G_(m−1) X^(m−2)(1−X) to the original-minus-dual element-count polynomial D(X). The rank-zero contribution is −q^(m−1)G_m by the Gaussian recursion. Substitute R(y)=y^m D(1/(qy)), converting element counts to orbit counts and orbit exponent to stabilizer dimension. This yields the formula. In particular R(0)=R(1)=0 and the y^(m+1) terms cancel. For q=p^f each orbit gives exactly one nonzero elementary divisor p^(fs). For q=2 the generating series of the differences L(a) is therefore y R(y)/(1−y)^2.

## Strict coefficient sign in characteristic two

For q=2 we have C=Q−1. The coefficient of y^j in

    (−1)^(m−1) R(−y)/(1+y)^2
      = y A(y)
        + Q ( A(y) − (1+2y)(1+y)^(m−2) )
        + (−1)^(m−1) (Q−1) y(1+2y)/(1+y)^2,

where A(y)=(1+2y)^m/(1+y)^2, is exactly (−1)^(m−1+j)L(j+1). We show it positive for 1≤j≤m−1. Expand

    A(y)=sum_(r=0)^m binom(m,r) y^r (1+y)^(m−r−2).

Through degree j≤m−1 there is no negative coefficient from this expansion: if r=m−1 contributes at all, it contributes only its constant after y^r. Thus [y^j]A is at least binom(m,j), from r=j alone, and the coefficients of y A are nonnegative in the same range. The coefficient of A−(1+2y)(1+y)^(m−2) is m−2 for j=1 and at least binom(m−2,j−2)≥j−1 at 2≤j≤m−1. Indeed subtract binom(m−2,j)+2 binom(m−2,j−1) from the lower bound binom(m,j). The last rational term has coefficient of absolute size (Q−1)|j−2|, strictly below the previous Q-weighted bound, including j=1. This proves the strict alternating sign. The free-orbit equality is R(0)=0. Since deg R≤m and R(1)=0, L is constant at and after a=m. For example m=6 the nonzero differences are +98,−810,+1862,−1546,+278.

For contrast the same formula at q=3,m=4 gives −36,−252,+720 at a=2,3,4 (here f=1); the first two signs coincide. The proof is an exact binomial-coefficient domination, not a rule for arbitrary odd fields, the different triangular Artin carrier, or arithmetic Frobenius.
