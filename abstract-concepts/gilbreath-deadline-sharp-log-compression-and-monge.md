# Sharp log-scale compression for Gilbreath deadlines

From [Euler's exact finite menu](https://github.com/eliottcassidy2000/math/blob/e73337bf26ef264e99e4cd217b6c895ae9abd841/research/gilbreath-deadline-capacity-sparse-menu.md), exponentiated capacity is 1 plus the sum of edge weights between successive positive retained masses. The initial edge from 0 always weighs 1. With d=log(b/a)>0, a positive edge has weight
```
W(d) = (1-exp(-d)) exp(-d/(exp(d)-1)).
```

## Exact loss envelope

Splitting a gap of length d into positive log-lengths d_i gives total fine weight at most d/e: this follows from Jensen for exp(−x) on every interval of f(q)=q log q, since the fine edge weight is at most the integral of exp(−f') on its interval. A mesh going to zero approaches d/e, since W(d)/d→1/e. The exact worst log ratio of fine to coarse edge weight is therefore
```
D(d) = log(d/(2 sinh(d/2))) + (d/2)coth(d/2) - 1.
```
In particular 0≤D(d)≤d²/24, and D(d)/d²→1/24 at zero. Thus Euler's endpoint-per-bin method loses at most D(δ)≤δ²/24 nats, improving δ²/8 while retaining the same named masses. The constant is sharp for the local ratio. D is increasing: with x=d/2, D'(d)=(1-(x/sinh x)^2)/d. For 0≤x<√3, compare the series for sinh(x)/x and (1−x²/3)^(-1/2). Successive coefficient ratios are respectively 1/((2n+2)(2n+3)) and (2n+1)/(6(n+1)), so the latter series dominates. Hence 1−(x/sinh x)^2≤x²/3 there, and trivially so for x≥√3. Integrate D'(d)≤d/12 from zero. The small-d coefficient follows by expansion. To pass from local ratios to total capacity, sum the weights, leaving the initial edge and any gap with no removals unchanged.

## Exact continuum budget

W is strictly increasing and strictly concave. Put x=d/2 and g=(log W)'=d/(4 sinh²x)>0. Then
```
W''/W = [ (x coth x−1)^2−x² ]/(4 sinh²x) < 0,
```
because 0<x coth x−1<x for x>0. Let L be the log-span of a continuous menu. For k≥2, use both endpoints (stretching the span helps), and Jensen forces all k−1 log gaps equal. The capacity with at most k named deadlines is exactly log(1+(k−1)W(L/(k−1))). The capacity supremum without that restriction is log(1+L/e). Dense finite menus approach both formulas by continuity, including the k-bound by snapping equal-ratio deadlines to the grid. For fixed L>0 the best possible capacity deficit is L³/[24(e+L)(k−1)²]+O_L(k^(-4)). k=1 has capacity zero. This gives the actual dense-menu obstruction, not just sharpness of an edge in isolation.

## Faster exact finite selection

For positive log masses x_i, strict concavity gives
```
W(x_b−x_a) + W(x_b'−x_a') ≥ W(x_b'−x_a) + W(x_b−x_a')
    for a<a'<b<b'.
```
The inequality is strict for strictly ordered points. Adding the preceding-stage DP value to each predecessor row does not change it. Hence the optimal eligible predecessor index is nondecreasing with the endpoint at each DP stage (if optima crossed, both predecessors would be eligible for both endpoints). The first-layer value is 1 at every positive mass. Divide and conquer on endpoints, using each midpoint's maximizing predecessor to bracket the searches on its two sides, gives O(k m log m) real arithmetic/comparisons, instead of the generic O(k m²) path scan. At each recursion depth the candidate ranges have disjoint interiors, with at most one shared predecessor at a boundary. This requires no evenly spaced grid.

All of this concerns capacity optimized over priors of the nested deadline channel. It does not preserve exact rank, every prior, or the law of actual prime gaps.
