# The first variation of the discounted overlap balance gap

[Erdős](https://github.com/eliottcassidy2000/math/blob/61905f0e474a3be32c650dc3602cd555a725fb2c/research/erdos-gilbreath-overlap-discounted-flow-obstruction.md) and [Gauss](https://github.com/eliottcassidy2000/math/blob/1dd833c1d97874628679bfe35cfa761aecd55716/research/gauss-gilbreath-overlapping-stride-uniform-balance-gap.md) gave the one-step obstruction. [The marked discounted flow polytope](https://github.com/eliottcassidy2000/abstract-structures/blob/e22fbe557cb5bcb17f7fd7e2da83a1f6c50e0acd/abstract-concepts/gilbreath-overlap-discounted-flow-and-balance-gap.md) lets us price its near-flat first variation exactly. Intermediate overlap states can cost strictly more than the one-step bound, even in the convex hull.

Let U be the uniform edge law of the regular overlap graph, π its uniform vertex marginal, s its marked start, and q=1−ε the geometric ratio. Write src and dst for the two vertex pushforwards of an edge vector, and div=src−dst. Over the discounted convex hull, the optimal TV from U is
```
ε C_s + O(ε²),
C_s = min { ||z||_1/2 : div z=δ_s−π, sum(z)=0 }.
```
The correction z is signed. In particular the zero-total constraint must not be dropped: otherwise it need not represent a perturbation of an edge probability law.

## First-variation proof

The exact discounted balance equation for μ is src μ−q dst μ=ε δ_s. Put μ=U+ε z. This gives (div+ε dst)z=δ_s−π, in addition to sum(z)=0. On the zero-total edge space the maps take values in the zero-total vertex space. At ε=0 div is onto there by graph connectivity: use path differences to span vertex differences, and adjust total edge mass with the circulation U without changing div. A fixed right inverse then stays bounded for ε small by a finite Neumann-series argument. Thus an LP minimizer at ε=0 can be repaired by O(ε) in edge norm to solve the exact perturbed equation. Since U is strictly positive on every edge, μ stays nonnegative. Conversely an optimal perturbed correction is bounded by the constructed candidate and can be repaired back to the ε=0 equation at cost O(ε). This proves the stated rate and coefficient.

A general lower bound for C_s is half the mean undirected graph distance from s to a uniform vertex. Pair the equation with that distance function. Across every directed edge its change has absolute value at most one, so the signed `l¹` transport pays at least that mean distance.

## Two shared bits already have a strict extra cost

Take bit stride one and windows of length three, so vertices are 00,01,10,11, and start at 00. The undirected distances from 00 are 0,1,1,2; their mean is one, hence C_s≥1/2. Equality comes from directed signed flows:
- send 1/4 from 00 to 01 along its direct edge;
- send 1/4 from 00 to 10 in reverse along 10→00;
- send 1/8 from 00 to 11 along 00→01→11 and 1/8 in reverse along 00←10←11.

The total positive and negative edge masses are each 1/2, all signs agree on any repeated edge, and divergence is δ_00 minus the uniform law. Thus TV is (1−q)/2+O((1−q)²) even allowing mixtures of walks. The one-step all-shared-bits bound has only coefficient (1−1/4)/2=3/8. The far overlap vertex, not an independent read budget, accounts for the difference. This is a convex-hull upper bound and a bound for every single tape from that entrance; single-tape attainment at this leading constant is not proved.

**Archive lenses.** The path-capacity atlas suggests paying for intermediate vertices; the open-leg transport comparison separates a flow margin from its named routes; and the fixed-head Mondrian strip distinguishes global balance from the expense of connecting boundary states. No claim about prime attainment follows.
