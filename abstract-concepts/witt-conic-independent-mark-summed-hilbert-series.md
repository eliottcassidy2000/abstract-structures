# Hilbert series of the actual independently marked conic algebra

The [support-cone count](https://github.com/eliottcassidy2000/abstract-structures/blob/79d766e55b118ac225e144a2ad3841efa4db9e5d/abstract-concepts/witt-conic-cap-normalization-conductor-and-three-arms.md) counts feasible *profiles*. This count instead sums the **dimensions of their witness spaces** in the [independent-cap conic algebra](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bce3adcf26e000e8857a8a853685687f64945f4f/sources/witt-conic-independent-cap-marks-finite-generators.md), using its exact successive conic restrictions and lifts. The two gradings are deliberately not identified.

With n distinct named conic points and total plane degree m, the dimension summed over all independent tags is

    H_n(m) = sum_(j=0)^floor(m/2) sum_(k=0)^n
                 binom(n,k) (2j+1)^(n-k) binom(2(m−2j)+1,k+1).

Indeed in the layer with j conic factors, put d=m−2j. Exactly k of the residual demands r_i=max(0,n_i−2j) are positive. The other n−k tags have 2j+1 choices each. After choosing the k named places, the sum over positive demands is the coefficient of w^(2d) in w^k/(1−w)^(k+2): each positive demand contributes w/(1−w), and (1−w)^(-2) supplies the residual binary-form dimension 2d−sum r_i+1 when nonnegative. This gives the binomial.

The generating series has denominator dividing

    (1-z)^(n+3) (1+z)^(n+1).

To see it, each k-term separates into the generating series of (2j+1)^(n-k) at z² and the series of binom(2d+1,k+1) at z. The two sequences are polynomial in their indices of degrees n−k and k+1. For three marks the exact numerator over (1-z)^6(1+z)^4 is

    1 + 13z + 64z² + 150z³ + 189z⁴ + 133z⁵ + 50z⁶ + 8z⁷.

For example H_3(0),...,H_3(5) = 1,15,97,381,1120,2722. These are dimensions, not minimal-generator counts.

The leading Hilbert coefficient is

    H_n(m) ~ [ n!/(n+2)! * sum_(k=0)^n 2^k/k! ] m^(n+2).

For each k, scale j by 2j/m. Its Riemann sum gives the leading coefficient via the elementary beta integral of x^(n−k)(1−x)^(k+1), with factor 2^k from the binary-form degrees and lattice spacing. Equivalently the leading multiplicity after multiplying by (n+2)! is n! sum 2^k/k!, e.g. 10, 38 and 168 for n=2,3,4. This applies to the independently tagged generated model, not to the full original Lean Witt carrier or to its equal-tag diagonal.
