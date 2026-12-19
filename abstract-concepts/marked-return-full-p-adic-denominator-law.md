# The full p-adic denominator law of a marked integral return

Extend [Hadamard's graph chart](https://github.com/eliottcassidy2000/math/blob/09068a62164a31267d352396ad6372f59371ce60/research/absolute-shtuka-proper-chart-integral-return-smith-defect.md) and [Euler's exact zero-defect probability](https://github.com/eliottcassidy2000/math/blob/9255fbbd6c0cc890631f93296e3bdf8dadaebebf/research/absolute-shtuka-marked-return-exact-local-density.md). This classifies every precision level rather than only whether the return is integral.

Fix a prime p, the Smith chart A=diag(p^{a_1},…,p^{a_r}) with 0≤a_1≤…≤a_r=e and e≥1, and n independent Haar-uniform local returns B_i in GL_r(Z_p). Their marked rational return is unique. Let D be the minimum nonnegative h for which multiplying it by p^h makes it integral. Write, for 0≤h≤e,
```
s_j = max(0,a_j-h)
S = sum_(i,j) max(0,s_j-a_i)
r_j = #{i:a_i>=s_j}
z = #{j:s_j=0}
U(t) = product_(u=1)^t (1-p^(-u)), with U(0)=1.
```
Then the exact cumulative law is
```
Pr(D<=h) =
 [ p^(-S) * product_(j=1)^r(1-p^(r-j-r_j)) / U(r) ]
 * [ p^(-r sum_j s_j) * U(z)/U(r) ]^(n-1).
```
Subtract at successive h for the exact mass. All defects disappear by h=e. This is local counting after the Smith frame has been named, not an independence claim for a global family of arithmetic Frobenius operators.

## Proof

The two marked equations are X_i A=B_n−B_i and Y A=AB_n. After multiplication by p^h these impose the independent-in-order restrictions
```
entry (i,j) of B_n is divisible by p^max(0,s_j-a_i),
column j of B_i agrees with B_n modulo p^{s_j}.
```
For the first restriction, its measure in all integral matrices is p^{−S}. Reduction mod p makes column j uniform in the coordinate space of dimension r_j. These spaces are nested in decreasing order of j. Expose columns from r down to 1: the span of the already exposed independent columns has dimension r−j and lies in the allowed space. The chance of keeping independence is exactly 1−p^{r−j−r_j}. Normalize by U(r), the full Haar invertibility probability. This handles nonparabolic support patterns at intermediate precision without counting flags or assuming all exponents coincide.

For each earlier return, left multiply by B_n^{-1}. It is then required to have column j congruent to the identity column modulo p^{s_j}. That event among all integral matrices has measure p^{−r sum s_j}. The pinned columns are coordinate columns mod p; invertibility reduces to invertibility on the z remaining coordinates of the quotient, with probability U(z). Divide by U(r) again to condition on membership in GL_r. This factor is independent of the allowed value of B_n, so it can be raised to n−1.

## Exact small check

For n=3, p=2 and A=diag(1,8), the cumulative probabilities for h=0,1,2,3 are respectively
`1/27648, 1/864, 1/27, 1`.
The group GL_2(Z/8) has 1536 elements; the last-return allowed counts are 128,256,512,1536, while conditional earlier-return counts are 32,128,512,1536. These follow either from the products or by enumerating 2×2 matrices mod 8 with odd determinant. An independent enumeration also checks all rank-two exponents e≤3 at p=2 and e≤2 at p=3.

## Fixed determinant one

If all n returns instead have independent Haar law in SL_r(Z_p), multiply the displayed GL cumulative probability by
`phi(p^{max(0,a_1-h)})^(n-1)`, where phi(1)=1. No other factor changes.

For the last return the allowed entry ideals are invariant under scaling any one column by a unit, so the determinant is uniform on units even under the entry test. For any earlier return, reduce by multiplication by the inverse of the last one. The constrained set has determinant congruent to one modulo p^v with v=min_j s_j. Its remaining determinant digits are uniform: scale a column with s_j=v by any unit congruent to one modulo p^v. This is a bijection on the constrained set and is transitive on the possible determinant values, including v=0 (no determinant restriction). In modulus p^e, restricting to determinant one amplifies the constrained-set probability by the index of this determinant subgroup, phi(p^v). Factors for different earlier returns multiply. For r=1 this formula gives probability one at every h, as SL_1 is trivial; for the checked diag(1,8) example it leaves the GL distribution unchanged.
