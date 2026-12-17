# A Paley construction attains the integral height floor for every Mersenne prime

The [rational cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/f2a83a2713125c1e0d46922d5601c3be44b3ed57/research/quaternion-rational-height-floor-local-prime-cutoff.md) gives the first possible rung for a coefficient c with c conjugate(c)=2^n−1. For every Mersenne prime q=2^n−1 (n≥2), that first rung already works **integrally**, by a Paley-type signed determinant construction. In particular norm 31 is attained at ζ₆₄, not just over the field.

Put L=q+1 and take the two-dimensional F_q-space F_(q²). Choose α∈F_(q²) of order 2L, possible because 2L divides q²−1. Multiplication by α has determinant Norm(α)=α^L=−1, and α^L=−1 flips the representative sign. The projective points represented by α^j for 0≤j<L are distinct: the intersection of <α> with F_q^× is exactly {±1} because gcd(2L,q−1)=2 for this q. Thus they represent every line.

For a fixed ordered F_q-basis let w_j=χ(det(1,α^j)), with quadratic character χ and χ(0)=0. Extend w by w_(j+L)=−w_j, as χ(−1)=−1. Then the line-pair matrix has entries

    A_ij = χ(det(α^i,α^j)) = (−1)^i w_(j−i).

It has orthogonal rows of squared length q. For two distinct row lines their linear forms are independent. In the projective sum of the character of their product, rescaling representatives does not matter because it changes the product by a square. Write the new coordinates as (1,t) plus (0,1). The sum reduces to Σ_t χ(t)=0. On the diagonal, exactly one projective line contributes zero, the other q contribute 1.

Consequently w and all its nontrivial signed shifts are orthogonal. In Z[X]/(X^L+1), take c=Σ_(j=0)^(L−1) w_j X^j. The coefficient of X^i in c c(X⁻¹) is the corresponding negacyclic correlation, so c c(X⁻¹)=q exactly. Here L=2^n, hence X^L+1 is Φ_(2L)(X); at ζ_(2L) we obtain an algebraic integer whose *every* complex absolute value is √q. The word has one zero and q signed units. Localization is not needed.

This is a Paley determinant **matrix with a zero diagonal**, not an assertion that the projective matrix is a tournament after the row signs are removed. The common mechanism with the marked Paley tournament model is the quadratic character of a determinant; the projective orbit here fixes the carry/sign when it wraps. It also shows why replacing this marked register by ordinary cyclic shifts could lose the norm identity. This proves attainment at the first admissible rung for the Mersenne-prime inputs; no claim of primality of further Mersenne or Fermat numbers follows.
