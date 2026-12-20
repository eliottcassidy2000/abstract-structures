# Only finitely many offsets can disturb the generic half-density on a rational ray

The [rectangular half-density proof](https://github.com/eliottcassidy2000/abstract-structures/blob/09e9f269aa636b2190c82a963d90070f27699e88/abstract-concepts/erdos-rectangular-page-spread-generic-half-density.md) and [Hardy's rational phase surface](https://github.com/eliottcassidy2000/math/blob/d50fa758652105cff323351a8ef7513071535f3c/research/hardy-erdos-omission-rational-aspect-resonance-density.md) give a finite candidate list for **all** non-generic detunings, not only for growing detuning.

Let p,q be distinct coprime positive integers. Take b,c→∞ along qb−pc=d for fixed signed integer d, so b/c→p/q. The limiting proportion needing spread three is exactly 1/2 unless

    d ∈ {0, p−q, q−p, p+q, −p−q, q, −p}.

This is a candidate list, not a claim that every listed value is exceptional. The p=q=1 case is instead covered by the exact near-square table. E.g. at ratio 2:1, fixed d=2 already gives the generic half, while exact ratio d=0 gives 5/12. In particular only finitely many fixed offsets can matter for any one nonsquare rational ray.

**Four tetrahedra.** In coordinates (t,x,y) the first feasible band is the polytope E={0<t<min(x,y), x+y>1, 0<x,y<1}. The second band is its reflection (t,x,y)↦(1−t,1−x,1−y). For the x>=y half of E take the vertices
    A=(0,1,0), B=(0,1,1), C=(0,1/2,1/2), B'=(1,1,1), C'=(1/2,1/2,1/2).
It is a pyramid from A over the quadrilateral B,C,C',B' in the plane x=y. Triangulate with diagonal B C': the tetrahedra are ABC C' and ABB'C'. The other two use A*=(0,0,1) instead of A, by swapping x and y. Their total volume is 1/4.

**Cancellation.** On the limiting phase subtorus L=d t+p x−q y=0 mod 1, the limiting band measure is the periodized linear projection density at zero. This follows either by disintegrating Haar measure or by inserting a Fejér kernel in L; all bounding facets of E intersect the fiber in measure zero for p,q>0, so the value at zero is continuous. For a tetrahedron of volume V with distinct vertex values α_0,…,α_3 under L, the integral of exp(2πikL) over it at nonzero integer k is

    6V/(2π i k)^3 · Σ_j exp(2π i k α_j) / ∏_(m≠j)(α_j−α_m).

This is the barycentric exponential integral, obtained by integrating the exponential on the standard simplex (equivalently the order-three divided difference of the exponential). Each α is an integer or half-integer, so each exponential in the sum is real. Thus the coefficient is purely imaginary. Reflection replaces it by its conjugate because d+p−q is integral, so the coefficients of E plus its reflection cancel exactly. The constant coefficient is 1/2, and no nonzero mode contributes to the fiber density.

Only repeated vertex values can prevent this argument. The six relevant values are p, −q, p−q, (p−q)/2, d+p−q, (d+p−q)/2. Compare only those appearing together in one of the four listed tetrahedra. For p≠q the repeated-value conditions give precisely the candidate list above. The remaining half of the phase volume needs spread three by the exact rectangular band test. This is a statement about the shared omission host only.

Concurrent refinement: [Shannon's Bernoulli formula](https://github.com/eliottcassidy2000/math/blob/ba173053dfbb2c5dee36f8a84e7635d84c72284c/research/shannon-erdos-page-spread-all-rational-resonances.md) evaluates the repeated-knot contributions themselves. In the sign convention here its sharper candidate list drops d=p−q unless that is also another listed offset. The seven-element list above is just the sufficient distinct-knots screen from the chosen diagonal.
