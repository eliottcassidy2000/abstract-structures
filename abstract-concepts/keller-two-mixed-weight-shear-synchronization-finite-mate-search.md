# Two mixed weight strips can be glued into an exact finite Keller-mate search

This extends [Weil's signed-weight packet invoices](https://github.com/eliottcassidy2000/math/blob/627edbb26b10f4a6774f3c370d01733054b21114/research/weil-planar-keller-signed-weight-collective-edge-power-packet-and-finite-search.md). A single mixed-weight bound leaves infinitely many monomials. Two transverse bounds can be made to hold on one representative, even when the two shear reductions initially give different representatives. The noncancellation needed for that glue is another application of the same bounded coefficient-gap device.

## Hypotheses and conclusion

Let P be a fixed nonconstant polynomial over a field of characteristic zero, and use integer weights w_1=(a,-b), w_2=(-c,d), with a,b,c,d>0 and ad>bc. Assume both weighted degrees D_i=deg_(w_i)P are positive. Suppose for each weight separately an effective number B_i is known such that any polynomial mate Q, {P,Q}=1, admits a shear Q_i=Q-S_i(P) with deg_(w_i)Q_i<=B_i. For example Weil's packet invoices give these B_i when each selected cohort has gcd one and the finite list is nonempty; an empty list already excludes the mate.

Then a polynomial mate exists iff one exists in an explicit finite monomial bank. No positivity of the individual weight coordinates, or common choice of the first two reductions, is assumed.

## Common positive support and terminal cancellation

Choose positive multipliers of the two weights so their sum has strictly positive coordinates; ad>bc is exactly what permits this. Thus on the nonzero first quadrant the two weights cannot both be nonpositive. Take points of Newton(P) with w_1>0 and w_2>0 respectively (possibly the same point). If neither by itself lies in the common positive cone, move along their connecting segment: at the first zero of the second weight the first weight is strictly positive, so just beyond it both are positive. The segment avoids the origin. Extend the ray through such a point until it reaches the outward boundary of the Newton polygon. Some active support functional there has positive maximum on P: otherwise the ray could extend without violating any active inequality. If Newton(P) is lower-dimensional and the ray leaves its affine hull immediately, use a functional constant positive on that affine hull; in the collinear ray case use an endpoint. In all cases there is either a vertex positive for both weights, exposed by a functional with positive maximum, or an exposed edge with positive maximum meeting the open common cone.

For a vertex v, the monomial at k v in S(P) cannot cancel, for any polynomial S of degree k>=1: the supporting maximum of P is positive, so lower powers are strictly below the k-th face. For an edge, write its supporting polynomial using the primitive lattice direction as a monomial times f(Z), where f has nonzero constant and leading coefficient and degree E equal to the lattice edge length. At the k-th outer edge of S(P) the coefficients are a nonzero scalar times those of f^k, for the same reason. These coefficients have no gap of E consecutive zeros between their endpoints. Indeed f (f^k)' = k f' f^k expresses each positive index coefficient in terms of the previous E; E consecutive zeros would propagate all the way to the nonzero last coefficient.

Choose any rational closed subsegment [u,v] of positive lattice length Delta on the edge with w_i>=eta_i>0 for i=1,2. At k large enough that k Delta>=E+1, the dilated segment contains E consecutive integer slots, hence at least one nonzero coefficient of S(P). Its two weights are >=k eta_i. Thus if
    k > K := ceil(max((E+1)/Delta, B_1/eta_1, B_2/eta_2,0)),
S(P) contains a monomial exceeding **both** B_i. For a vertex, omit the first ratio and take eta_i=w_i(v). Every constant appearing in the difference of reductions is already bounded by degree 0.

## Gluing and the finite bank

For any mate, Q_1-Q_2=S(P). A difference of these two reduced representatives has no monomial exceeding both B_i, so deg S<=K. It follows that Q_1 simultaneously satisfies
    deg_(w_1)Q_1 <= B_1,   deg_(w_2)Q_1 <= B'_2 := max(B_2,K D_2).
For monomial x^i y^j in Q_1, multiply the first weight inequality by c and the second by a to get
    (ad-bc)j <= c B_1+a B'_2.
Then i <= (B_1+b j)/a. This explicitly bounds both nonnegative exponents. Use the whole resulting finite bank, including the two weight inequalities, to solve {P,Q}=1 exactly by a linear coefficient comparison. A solution in the bank is of course a polynomial mate; conversely the two reductions prove that a mate, if any, has a representative inside the bank.

For example the mixed forms (2,-1),(-1,2) give the finite j bound (B_1+2 B'_2)/3. The edge argument is genuinely needed: a Newton segment from (6,0) to (0,6) has neither endpoint in the common cone, but its central segment is inside. For f=1-Z^6 the coefficient gap of f^k is exactly five, showing why using the edge's actual lattice length rather than assuming dense support is necessary. This geometry example is not asserted to satisfy the packet hypotheses.

## Three archive connections
- [Owner currents and tropical wall angles](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/lrc14-owner-current-tropical-wall-angles-codex-20260628.md): retain both inequalities and locate an actual Newton wall rather than pool two unrelated scalar bounds.
- [Level-three Keller norm and old-factor cancellation](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/jc-level-three-norm-recursion-and-old-factor-cancellation-codex-20260815.md): isolate the supporting face where lower powers cannot cancel, rather than assuming global absence of cancellation.
- [Flat reciprocal Keller firewall](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/caratheodory-flat-reciprocal-index-and-polynomial-keller-firewall-codex-20260821.md): a local transfer earns a finite search only after both exponent directions are bounded. Here the common representative is the missing step.

This is an effective subclass criterion, not a proof of the planar Jacobian conjecture or a claim that every polynomial admits the two required packet bounds.
