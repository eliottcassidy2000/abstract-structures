# Odd-field descent census from three long cycles to three omissions

The [odd-field dense census](https://github.com/eliottcassidy2000/math/blob/52bbf59ab7510360bf53ae268048e077636e2d18/research/pgl2_odd_field_frobenius_descent_obstruction_sharp_dense_census_20261214.md) has the following sharper uniform range. Put N=(q²−1)/4, s=4m+r, and let q grow through odd prime powers. For 3≤m≤N−3 and r=0,1,2 the number of obstructed classes is asymptotic to

    binom(N,m) · [binom(2,r)/(2(q−1)) + [r=0 or 2]/(2(q+1))].

This does not settle the exceptional sparse layers m=1 or 2. Size 3 mod 4 remains impossible exactly.

## Lower bound, with the forced involution retained

Fix either order-four semilinear lift T, and fix the eigenpoint mask required at the size under study. Use t=T² as the marked involution, as in the [even sparse argument](sparse-quadratic-obstructions.md). An extra g in the linear stabilizer either belongs to the centralizer of t (which has O(q²) elements), or produces a second involution v=gtg⁻¹ in that stabilizer. Since the field F_(q²) contains the two eigenpoints of t, take t=diag(1,−1). Every such v is represented by a nonsingular trace-zero matrix [[a,b],[c,−a]] up to scalar.

Put w=tv, nonidentity because v≠t. If w is semisimple, any point outside its eigenpoints has orbit length equal to its order, which is at most s because the bank contains more than two sites. For unipotent w the projective trace invariant is simply 4. For a semisimple w of eigenvalue ratio ξ that invariant is ξ+2+ξ⁻¹. There are O(s²) possibilities, by counting roots of unity of orders at most s. Here the invariant is 4a²/(a²+bc). If a≠0, normalize a=1; each invariant allows at most 2q² choices because bc is fixed. If a=0, requiring invertibility gives bc≠0 and normalizing b=1 again gives at most q² choices. Thus there are O(s²q²) relevant witnesses in the sparse range.

Each witness other than 1,t can map a site into its own T-cycle at most 2q+6 times. Compare with each of the four powers of T, using at most two ordinary and q+1 semilinear fixed points. In the induced equality graph on four-cycle bits, only O(q) bits can stay isolated. Cycles linked to either marked eigenpoint have forced bits. If the constraints conflict, the count is zero; otherwise at 0<z≤1 the generating polynomial of consistent choices is at most

    exp(O(q)z+Nz²/2).

This upper bound uses one factor (1+z^k) per unforced component of size k, and any forced selection only multiplies by a power of z. As in the even argument, set z=sqrt(m/N) to bound the fraction of bad charts per witness by (m/N)^(m/2) exp(m/2+O(sqrt(m))). With O(m²q²) witnesses this gives uniform o(1) for 3≤m≤7 log q. When 7 log q≤m≤N/2 use all O(q⁶) projectivities with independent Bernoulli bits of mean m/N: every nontrivial component costs a factor no greater than ((m/N)²+(1−m/N)²)^(k/2). Forced components satisfy the same bound even for k=1. Conditioning on m bits costs O(sqrt(1+m)); this gives uniform o(1), by the sparse-log coefficient estimate in the [even-field proof](https://github.com/eliottcassidy2000/math/blob/1e148e517445c0c8a3e35299156b98a119b848c3/research/pgl2_even_field_frobenius_descent_obstruction_uniform_and_asymptotic_20261214.md). Complement handles m>N/2, interchanging r and 2−r.

The surviving charts have linear stabilizer exactly <t> and the only lifts are T,T³, both of order four. As before each obstructed projective class contributes |PGL₂| pairs, so the typical lower contribution has the desired weights.

## Higher-order lifts stay negligible in the sparse layer

For even order d≥4 of the square, off-eigenpoint cycles have length 2d, and their total number of sites is 4N. At s=4m+r with r≤2, the selected eigenpoint count must be r; that choice has at most two possibilities. Then the off-eigenpoint count is the coefficient for m in (1+y^(d/2))^(2N/d). For 0<y≤1 this polynomial is bounded by (1+y²)^(N/2), by monotonicity of the finite power mean in this form. At y²=m/(N−m), division by y^m gives exp(N H(m/N)/2), where H is binary entropy with natural logs. The lower estimate for binom(N,m) is a constant times exp(N H(m/N))/sqrt(1+m) for m≤N/2. Thus the higher types, whose coset weights sum to at most 1, contribute a proportion O(q sqrt(1+m) exp(−N H(m/N)/2)) relative to the main term. This is uniformly o(1) already at m≥3. Pure or odd-square types never obstruct. This closes the upper bound without a density restriction.
