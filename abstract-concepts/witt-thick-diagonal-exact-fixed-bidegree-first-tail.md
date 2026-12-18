# Fixed-slot Witt shear: exact thick-diagonal counts in the first two digits

This extends the [first-positive-cut count with separate original slot bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b08b426678d39107ab5db8aa029d169dd1f4216/sources/hardy-witt-three-sector-small-positive-cut-with-slot-bounds.md). Unlike [total-degree carry straightening](https://github.com/eliottcassidy2000/math/blob/07800501275df3ed32fdff6c67d5ba05122c71b3/research/witt-three-sector-global-shear-straightening-low-orders.md), this calculation does not shift the named source tail variables or mix bidegrees. At thickness bigger than one, the actual carry changes the rank.

## Statement

Use depth three, odd characteristic p, and the same list of raw cutoffs T_e in the identity, swap and Witt-addition sectors of [the original certificate](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L25-L37). Impose one or more positive cutoffs, all at 2<=e<p, with T_e<=(e-1)p. Set r=max_e ceil(T_e/e), so 1<=r<p. Ignore any nonpositive cutoffs. Restrict to the first two Witt digits X,X1; Y,Y1 of weights 1,p in the original named slots. This is the full fixed-bidegree space at any (a,b) with both a,b<p², since the second-tail variables then do not fit.

If a<r or b<r the intersection is zero. Otherwise put A=floor(a/p), B=floor(b/p). The exact dimension at fixed original bidegree (a,b) is
`max(0,A-r+1) max(0,B-r+1)`.
An explicit basis is
`(X1 Y^p-Y1 X^p)^r X1^i Y1^j X^(a-p(r+i)) Y^(b-p(r+j))`
for 0<=i<=A-r and 0<=j<=B-r.

## Proof

On an adapted collapsing slot the first two digits have raw orders e and (e-1)p; monomials in these and the other slot's first two digits are uncancellable, by the generic leading coefficients in the [local-order proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md). Therefore the simultaneous exponent test in any one sector is exactly the ideal (collapsing head^r, collapsing first tail) in those four variables. In the opposed sectors the entire bidegree (a,b) passes when a,b>=r: a monomial either uses the admissible tail or has the entire slot degree in the head. If a<r<p then it cannot use the tail and the slot test fails; likewise for b.

Write the fixed-bidegree polynomial uniquely as X^a Y^b P(Z,W), with Z=X1/X^p, W=Y1/Y^p and separate polynomial degrees A,B. This is a polynomial notation after multiplying by the displayed head powers. In the shear chart, write U=X+Y, with U1 its Witt tail, and set U1=0, U^r=0. Invert V=Y in this quotient; this does not lose any kernel since the quotient before inversion is the polynomial ring in V,Y1 over K[U]/(U^r). Put u=U/V. The other head X=(u-1)V is also a unit. The first Witt carry gives

`X1=-Y1+V^p C(u),  C(u)=(u^p-(u-1)^p-1)/p`,

where the polynomial quotient is formed over the integers before reduction modulo p. In particular C(0)=0 and C'(0)=-1 in characteristic p. Since u^r=0 and r<p, (u-1)^p=-1. Thus on the shear quotient Z maps to W-C(u); the diagonal displacement Z-W maps to -C(u). Substitution by -C(u) on K[u]/(u^r) is an automorphism: its matrix on 1,u,...,u^(r-1) is triangular with nonzero diagonal. Hence the kernel in P is precisely divisibility by (Z-W)^r. Polynomial degree in each variable increases by exactly r when multiplied by this factor (taking leading coefficients in that variable). This gives the dimension and the basis.

## Carry-sensitive checks and scope

At p=5 and bidegree (10,10), a common raw cutoff 1 or 2 for e=2 leaves four dimensions; cutoff 3 or 4 leaves the single line spanned by (X1 Y^5-Y1 X^5)^2; cutoff 5 leaves zero. The linearized shear, replacing C by zero, would leave four at all three thicknesses. At (5,5) the exact dimension drops from one to zero between cutoffs 2 and 3. Thus a nonzero linear term of the carry can be invisible to the first-positive cut yet decisive at the very next cut.

This counts a **fixed** bidegree in the first-tail variables. Do **not** sum over allowed bidegrees under slot ceilings: shear images of distinct bidegrees can cancel, as already observed at the first-positive cut. Joint upper slot caps at thicker cuts, the second-tail variables in larger fixed bidegrees, and the full source certificate are not counted here. No original Lean build is claimed.
