# Minimal generators of a truncated symmetric jet

This upgrades the [square-zero Lucas register](https://github.com/eliottcassidy2000/abstract-structures/blob/d956f0a6fd1d261c382cff66e02a8c040400345f/abstract-concepts/witt-colliding-slopes-square-zero-lucas-jet-register.md) to independent shifts of any nilpotence cutoff m>=2. Over a field K of characteristic p take B=K[x_1,...,x_s]/(x_i^m). The coefficient reads for an unordered cluster are the elementary symmetric functions e_j. A minimal algebra generating set is precisely

    e_j, 1<=j<=s,  j / p^v_p(j) < m.

The count is the number of integers through s whose prime-to-p part is below m. Example: for p=2, m=4, s=8 the generator orders are 1,2,3,4,6,8. For m=2 this recovers the power-of-two register. No claim is made that the algebra decomposes as a product of independent digit algebras, or that the arithmetic witness supplies these reads.

**Proof.** The permutation-invariant quotient is spanned by orbit sums of monomials with exponents less than m, which all lift to symmetric polynomials. Thus it is a quotient of K[e_1,...,e_s] by the linear span of all monomial symmetric functions m_lambda whose maximal part is at least m (and length at most s). To calculate minimal generators, project this ideal to the augmentation ideal modulo its square. In degree j<=s there is just the one basis element e_j before imposing the relations.

If lambda is a partition of j, with length ell and multiplicities c_i of its parts i, then the coefficient of e_j modulo products of positive-degree symmetric polynomials is, up to sign,

    j (ell-1)! / product_i c_i! = (j/ell) multinomial(ell; c_1,c_2,...).

For a derivation, assign the ell parts to distinct variable names and apply set-partition inclusion-exclusion to enforce distinctness. After modding out products only the one-block term survives, with factor (-1)^(ell-1)(ell-1)! times the power sum of degree j. Divide by the multiplicities of repeated parts over Q, then use Newton's identity for the power sum modulo decomposables. The elementary-symmetric expansion is integral before reduction, so the resulting integer coefficient can be reduced mod p.

Write b=v_p(j) and h=min_(c_i>0)v_p(c_i), so h<=b. The valuation of the multinomial is at least v_p(ell)-h, since multiplying it by c_i/ell yields an integer for a c_i of valuation h. Thus a relation can have nonzero e_j coefficient only if h=b. Then all c_i are divisible by p^b and the weighted size after dividing those multiplicities by p^b is j/p^b. Every part is at most that size. For j/p^b<m no killed monomial symmetric function can remove e_j. In the other direction take lambda to consist of p^b copies of the single part j/p^b. Its length is at most s and its coefficient up to sign is the prime-to-p part j/p^b, a unit. This is a killed orbit sum, so it expresses e_j in products of lower reads.

This proves the exact indecomposable degrees. By induction on degree the surviving e_j generate the whole algebra; any generating bank must span the indecomposable quotient. Distinct coprime clusters can be treated separately by the coefficient factorization argument in the square-zero note.
