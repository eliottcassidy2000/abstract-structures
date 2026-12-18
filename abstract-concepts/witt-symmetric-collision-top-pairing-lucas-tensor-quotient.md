# Lucas tensor factorization of the top-faithful collision quotient

Let A=(K[z_1,…,z_h]/(z_i^m))^S_h in characteristic p, with h≥1, m≥2; a symmetric Witt collision ring. Write h=Σ_s h_s p^s in base p. Keep only the requirement that the top monomial Z=(∏_i z_i)^(m−1) survive in an algebra quotient. The exact minimum dimension, even allowing nonhomogeneous quotients, is

    ∏_s binom(m+h_s−1,h_s).

The canonical graded optimum is the tensor product of the symmetric truncated rings on h_s variables with the same cutoff m, giving the s-th factor weight p^s in the grading. The governing symmetry is the carry pattern of the multiplicities of exponents, not the total degree of the coefficient.

For example, in characteristic two at cutoff m=4 a cluster of 13 has full register dimension 560, but a top-faithful quotient of dimension 64. A cluster of eight has full dimension 165 and a top-faithful quotient of dimension four. The discarded part may still be necessary for other coefficient reads. This complements the [minimal full-register generator theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b02326f9b0d076621e50507314b57fa2dc1bf01d/sources/witt-collision-symmetric-jets-exact-generators.md) and the [two-variable corner computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b42f9e348f7e1c1a29cb77c823c567723aa294af/sources/witt-corner-exact-first-prime-step-complete-intersection.md).

## Top pairing

Index monomial orbit sums M_n by exponent counts n=(n_0,…,n_(m−1)) summing to h. Pair by the coefficient of Z in a product. The partner of M_n is uniquely M_n with its exponent counts reversed, and the pairing value is the multinomial h!/∏_i n_i!. This is nonzero mod p exactly when the digit sums of the n_i are h_s, with no carries, by multinomial Lucas. Thus the radical I is precisely the span of the carry orbit sums and is an ideal. The rank counts independent weak compositions of h_s into m slots, giving the formula.

This quotient retains Z. For any other ideal J for which Z survives, choose a linear functional on A/J nonzero on Z. Its product pairing, pulled back to A, has rank ≤dim(A/J). Restrict to the no-carry orbit sums and order rows by degree and columns by complementary degree. Pairings above the maximum total degree are zero; on the complementary degree blocks the original permutation pairings are scaled by the nonzero value on Z. Hence the restricted matrix is nonsingular by block triangularity, even if the functional is nonzero below top degree. This gives the claimed lower bound for arbitrary J.

## Multiplication factorizes

For an output count vector r, the coefficient of M_r in M_n M_q is a sum over nonnegative integer contingency tables t_(a,b). Its row and column sums are n_a,q_b, and for every c<m, the sum over a+b=c is r_c; cells with a+b≥m are excluded. Each table contributes

    ∏_c multinomial(r_c; t_(a,b) for a+b=c),

because one fixes an output exponent word and chooses the positions assigned each input pair.

For a no-carry r, a nonzero contribution must itself split without carries across the cells of each diagonal a+b=c. Its digit-s total over all cells is therefore h_s<p. This forces all row and column digit sums to be carry-free and the table to be exactly a tuple of independent digit tables with prescribed digit marginals. Conversely all such digit tables combine to give a table in the original formula, and Lucas makes its coefficient the product of the digit coefficients. Thus mapping each no-carry orbit to the tensor of its count-digit orbits and each carry orbit to zero is an algebra map. The no-carry orbit basis maps bijectively to the tensor basis, proving the stated algebra identification.

This is the same distinction as an exact terminal read versus a full future record in the [Gilbreath boundary observer](https://github.com/eliottcassidy2000/abstract-structures/blob/4711ecc2e86b7aea72175cb79994c236810ce8a4/abstract-concepts/gilbreath-arbitrary-strip-exact-two-boundary-observability.md): the marked read permits an exact quotient, but the equivalence depends on which future tests are required. This is a finite local collision result, not a shtuka comparison.
