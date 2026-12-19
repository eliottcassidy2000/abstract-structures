# The private-page frontier has a matching-polynomial probability law

The [two-matching spine formula](https://github.com/eliottcassidy2000/abstract-structures/blob/d4816c96f73338a7a230894b72546bdf2573780c/research/moonshine-wired-private-page-spine-matching.md#the-simultaneous-binary-and-ternary-frontier) gives the possible binary–ternary pairs. Here is how many first-stage placements can reach each pair. In a spine H without isolated vertices, each vertex independently chooses an incident page edge. An edge that both endpoints choose is **mutual**. Let D count mutual edges; then the number of singleton rows in the tensor board is n₁=m−v+D, for m edges and v vertices. Indeed v choices occupy v−D different edges, and every unoccupied page has just its private element.

Let a vertex x choose e with probability p_(x,e), strictly positive on incident edges. For e=xy put w_e=p_(x,e)p_(y,e). The probability generating polynomial is exactly
    
    E[z^D] = Σ_(matchings M of H) (z−1)^|M| ∏_(e∈M) w_e.

Expand the product of 1+(z−1) times the indicator that e is mutual. A collection requiring two incident edges to be mutual is impossible. For a matching, the corresponding events fix independent choices at distinct vertices, with product probability. Uniform choices give w_(xy)=1/(deg(x)deg(y)); multiplying by ∏_x deg(x) gives literal placement counts. This counts element placements, not the number of subsequent filler allocations.

The [Heilmann–Lieb weighted matching theorem](https://collaborate.princeton.edu/en/publications/theory-of-monomer-dimer-systems-2/) implies the polynomial on the right has real roots after the shift by 1. For clarity, the weighted signed matching polynomial is t^v M(−t⁻²), where M(s)=Σ_M s^|M|∏w_e; its real-rootedness is the imaginary-axis monomer-activity theorem with the change t↦it. Thus the roots of M(s) are real negative, and the probability polynomial has only nonpositive real roots (positive roots are impossible for a polynomial with nonnegative coefficients). Factoring and normalizing at z=1 proves D has an exact Poisson–binomial law. If H has t tree components and maximum matching size ν, exactly t of the Bernoulli terms are deterministic ones and ν−t are nondegenerate. The minimum D is t: each tree forces at least one mutual edge and can be directed toward a chosen root edge, whereas a component with a cycle directs its cycle cyclically and all other vertices toward it. The maximum is ν: prescribe a maximum matching to be mutual, then no further mutual pair can be added. Full support of the vertex choices keeps both endpoints unchanged.

For comparison, the repo's [Petersen seam law](https://github.com/eliottcassidy2000/math/blob/d24d891472101e369957885aaf8890267122074d/research/paley-nine-petersen-seam-and-vertex-degree-laws.md) also has an exact sum of independent Bernoulli terms, but for a marked tree distribution. Here the Bernoulli sum is a distributional representation of a count of dependent mutual choices on the spine.

## Exact frontier access

Write s=(2m−v)/3. The previously proved fixed-placement frontier (s+u,s−u) requires max(0,n₁−s)≤u≤min(s,n₁). Consequently, for 0≤u≤s the probability that a uniformly chosen placement admits the frontier point u is the sum of coefficients of E[z^D] for
    
    u−(m−v) ≤ D ≤ u+s−(m−v).

This retains the named allocation convention; different u may be supported by the same placement.

On K₅,₅ the counts, in increasing D from 0 through 5, are
    
    2,764,880; 4,581,225; 2,088,800; 316,200; 14,400; 120.

They follow by inserting the matching counts C(5,j)^2 j! and then expanding (z−1)^j; the sum is 5^10. For three such spines, take the cube of the generating polynomial. Here s=40 and n₁=45+D, so at u=5, the minimum binary endpoint, D must be zero. The number of supporting initial placements is 2,764,880³, about 2.26949% of all 5^30 placements. The opposite endpoint u=40 is supported by every placement. Thus the two ends of the same Pareto frontier have very different witness multiplicities, even though the accessible costs have equal sum.

As a separate check, Petersen's matching counts (1,15,75,145,90,6) give placement counts (4368,21090,24240,8565,780,6), summing to 3^10. This is using Petersen as a private-page spine, distinct from using it as the cubic row graph in the [cubic two-prime example](https://github.com/eliottcassidy2000/math/blob/c0ac06e341718571f1345c858af6da7a36e941fd/research/riemann-wired-cubic-petersen-joint-prime-frontier.md).
