# Witt corner compression may not descend to the prime field

The [two-variable corner syzygy bound](https://github.com/eliottcassidy2000/math/blob/779cd0f1f50f55588a6a4d7b43c513cf5b22ee0d/research/witt-two-coordinate-corner-sharp-syzygy-bound.md) gives the optimal dimension over the algebraic closure for a cutoff N=p^a. Here is an infinite family in which **no compression at all** from the monomial box is possible over F_p, even though compression exists geometrically. This is a field-of-definition obstruction for the ambient quotient, not a statement about Lean or a global comparison.

Let p be odd, a≥2, e=2p−2 and Λ=lcm(1,…,e). If a≡1 mod Λ, then the smallest F_p-algebra quotient of F_p[x,y]/(x^N,y^N) retaining x^(N−p)y^(N−p) has dimension (N−p+1)². Over the closure the smaller dimension is (N−p+1)²−(p−2)². For example a=13 at p=3 gives a gap of one, and a=841 at p=5 gives a gap of nine. The congruence is sufficient, not asserted necessary.

## Move a low-degree relation to the first Frobenius

Use the usual top-coefficient pairing: a corner read is multiplication against a g whose x^(p−1)y^(p−1) coefficient is nonzero. By initial-degree filtration it suffices to consider the least homogeneous part. Degree lower than e gives rank at least N(N−2p+3)>(N−p+1)², by counting the surviving multiples of its leading monomial. At degree e, suppose for contradiction that a homogeneous g with nonzero middle coefficient divides Ax^N+By^N for a nonzero pair of homogeneous forms A,B of degree s≤p−2.

Remove the greatest common divisor D of the pair and write U=A/D, V=B/D. Put h=g/gcd(g,D), so h divides Ux^N+Vy^N. If the primitive pair is constant, the last expression is a pure Nth power over the closure. Thus g contains a power of one linear form of degree at least e−s≥p. It is then zero modulo (x^p,y^p); its middle coefficient is zero, a contradiction.

Otherwise U,V are coprime homogeneous forms of positive degree u≤s<p. At any projective root z of h, in an affine coordinate chart the local expansion of the primitive expression below order p is that of U(t)z^N+V(t) (or U(t)+V(t)z^N in the other chart). This is a nonzero polynomial of degree at most u: an identity would make the two positive-degree homogeneous forms proportional. Every multiplicity of h is therefore ≤u<p. The residue degree of z over F_p is at most e, so z^N=z^p by the assumed congruence. In each affine chart the primitive expressions at cutoffs N and p thus have identical jets through order p−1 at z. Hence h also divides Ux^p+Vy^p, and g divides Ax^p+By^p. The latter is nonzero, since s≤p−2 makes the two supports disjoint. Its degree is ≤e, and its middle coefficient is zero, since each monomial has at least one exponent ≥p. It cannot be divisible by g, giving the contradiction.

## Rank and comparison

In input degrees t≤N−p, any killed homogeneous product would give exactly such a relation with s=t+e−N≤p−2 (there is no possible relation for s<0). Thus on this half of the degree range, the multiplication rank is t+1. The perfect top pairing reflects these ranks about t=N−p, giving (N−p+1)² in total. The named box attains the bound. This is a descent failure for the existence of a quotient at the geometric optimum, stronger than a failure of one particular witness to descend.

Three archival tests of scope:

- [Farey-ladder covering-min](https://github.com/eliottcassidy2000/math/blob/23ebc1432efbd07ca315efcd8d195f43ce72254f/07-reflections/the-covering-min-lives-on-the-farey-ladder.md): a geometric interval does not decide whether the required arithmetic rung is occupied. Here the geometric dimension is known, and a residue in the cutoff exponent forbids that rung over the prime field.
- [MRB microtime covariance](https://github.com/eliottcassidy2000/math/blob/27afd5eb57f858acb864ab3bfd25bc16053a88ea/05-knowledge/results/mrb_microtime_vertical_covariance_cusp_20261210.md): retaining phase information at the appropriate scale changes what can be measured. Here it is the Frobenius action on the residue fields of the projected roots that must be retained; the same dimension of the geometric box alone does not see it.
- [Tilted Rule 30 strips](https://github.com/eliottcassidy2000/math/blob/ad2ac8fc72f2a4074df9b8fac8a0c3b1c30b3014/05-knowledge/results/rule30_rational_slopes_periodic_strips_nim_obstruction_20261211.md): an obstruction on a whole strip need not identify the violating site. Here the argument instead compares all low jets on each point of the proposed relation and propagates divisibility back to the original polynomial.
