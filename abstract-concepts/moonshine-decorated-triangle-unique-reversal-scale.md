# Each even pendant gives exactly one covariance reversal

In the [uniform decorated-triangle construction](https://github.com/eliottcassidy2000/abstract-structures/blob/61d12fe7ef3ff450fd3354fb561fb564da67eae2/research/moonshine-uniform-tilt-unbounded-covariance-reversals.md), a triangle has two named port edges at adjacent vertices and a pendant path of length L at the third. The cited proof finds at least one crossing for each even L and separates crossings for different lengths. In fact there is **exactly one** for every positive even L, and **none** for odd L. The crossing reward z_L satisfies

    z_L = (2L/W(2L))² + O(L/(log L)²),

where W(x) is the positive solution of W e^W=x. Thus the chain of m distinct even modules has exactly m positive-reward reversals, not merely at least m. For lengths 2,4,6 the rewards are approximately 16.07677, 30.72876, and 48.20245.

## Solve the message recurrence

At reward z=1+t put u=√z>1, λ_±=(1±u)/2 and r=(u−1)/(u+1). The cited path partition recurrence has Q₀=1, Q₁=1+t/2, Q_j=Q_(j−1)+(t/4)Q_(j−2). Hence Q_j=λ_+^(j+1)+λ_-^(j+1). For L≥2 its ratio R_L=1+(t/6)Q_(L−2)/Q_(L−1) gives the port-covariance sign of 9R_L²−t. Substitution, retaining the sign of λ_-, yields

    3R_L = 2 + u (1−(−r)^L)/(1+(−r)^L).

For even L a crossing is therefore exactly
    
    2/u + (1−r^L)/(1+r^L) = √(1−u⁻²).

The left side strictly decreases from 3 to 0 as u runs from 1 to infinity; the right side strictly increases from 0 to 1. Their derivatives have opposite strict signs. The root is simple and switches the covariance from positive to negative. At fixed u the left side strictly increases with even L, so the roots are strictly ordered by L. For odd L the fraction in 3R_L is greater than 1, so 3R_L>u>√t and no reversal occurs. A single pendant edge L=1 has R₁=1+t/3 directly and the sign is also positive.

For the bridge chain, each separating named bridge is a Bernoulli occupancy. Conditional independence on it gives the series product of covariances divided by its positive variance. The local signs are unaffected by the positive reweighting of a module's ports from neighboring modules, as in the cited construction. The strict ordering of the local roots therefore makes each global crossing simple and accounts for all of them.

## Scale of the crossing

The root equation gives

    r^L = (u+2−√(u²−1))/(u−2+√(u²−1)).

The root u grows unboundedly with even L (at any fixed u the left side of the earlier equation tends to 1+2/u). The right side of this rearranged equation is u⁻¹(1+O(1/u)). Also −log r=2/u+O(1/u³), so L/u=O(log u) and in fact u log u=2L+O(1). The derivative of u log u is 1+log u; inversion gives u=2L/W(2L)+O(1/log L), and squaring gives the displayed reward estimate. In particular the leading scale is 4L²/(log L)².

This identifies the roots of the specific uniform cactus construction. It says neither that all cactus covariance zeros follow this scale nor that a comparable repeated-switch construction is possible in a bipartite chain with the same port restriction.
