# The deadline capacity kernel is strictly concave in log mass

This records the shared log-grid result and extends finite-bank selection to O(km) via a full totally monotone matrix. See also [Littlewood's independent proof](https://github.com/eliottcassidy2000/math/blob/930dd3cede44c40da6051419696f621c20e67fa5/research/littlewood-gilbreath-deadline-log-grid-sharp-capacity.md). It starts from the [sparse-menu theorem](https://github.com/eliottcassidy2000/math/blob/e73337bf26ef264e99e4cd217b6c895ae9abd841/research/gilbreath-deadline-capacity-sparse-menu.md). Atlas comparison: the [first-nonzero wall certificate](gilbreath-ternary-first-nonzero-wall-certificate.md) compresses an exact deterministic verdict; the deadline seam instead compresses a model's optimized information, not its verdicts or full prior.

For positive consecutive masses a<b, put d=log(b/a), x=d/2. The exact edge contribution to exp(capacity) is g(d)/e, where
```
g(d) = 2 sinh(x) exp(1 − x coth(x)),  g(0)=0.
```
Indeed the secant of q log q is log(a)+d e^d/(e^d−1), and the edge weighs (b−a) times its negative exponential. The first edge, from zero to the first retained positive mass, contributes 1 independently of that mass.

## Exact optimizer with freely placed interior deadlines

The function g is strictly increasing and strictly concave on positive arguments. Differentiating with respect to x, (log g)'=x csch²(x), and
```
g''/g = csch²(x) [(x coth(x)−1)² − x²] < 0.
```
Here 0<x coth(x)−1<x; the upper inequality is 2x<e^(2x)−1 and the lower follows from tanh(x)<x. Therefore for k≥2, at fixed positive endpoints with log span T, the unique continuous optimum is **geometric spacing**, yielding
```
C_k = log(1 + (k−1) g(T/(k−1))/e).
```
On a discrete menu this formula is an upper bound, with equality exactly if all those geometric points exist. Both extreme masses can be taken whenever at least two are retained: replacing either endpoint outward increases the adjacent weight and leaves all other weights unchanged. More deadlines strictly improve capacity (strict concavity plus g(0)=0).

## Sharp universal loss for short log gaps

All refinements of a positive edge of log length d have weight at most d/e, by g(d)≤d. Equivalently this is the integral of 1/(e q) on [a,b]. Finer meshes approach equality, since g(d)/d→1. The exact supremum edge log loss is consequently
```
L(d)=log(d/g(d))=log(x/sinh(x)) + x coth(x) − 1 ≤ d²/24.
```
In x coordinates its derivative is 1/x − x/sinh²(x), nonnegative. For x≥√3 it is immediately ≤x/3. For 0<x<√3 use sinh²(x)≤x²/(1−x²/3): the coefficient of x^(2n) in sinh²(x) is 2^(2n−1)/(2n)!, beginning at 1; successive ratios are at most 1/3. Integrating gives x²/6=d²/24. Expansion gives L(d)=d²/24−d⁴/960+O(d⁶).

If coarse edges that omit points have log length ≤δ, the log loss of the *whole* channel is ≤L(δ), in place of δ²/8: bound each edge ratio by exp L(δ) before adding, keeping the zero edge identical. The exact universal bound L(δ) is a supremum even for whole menus. Take many consecutive equal log gaps of width δ and refine each arbitrarily finely; the first edge's fixed contribution 1 becomes negligible. This sharpness lets the span grow; it does not assert a best constant at each fixed span. At fixed T, the free k-deadline gap to the infinitely fine limit is asymptotic to T³/[24(e+T)(k−1)²].

## Faster exact choice from available masses

In the path recurrence of the sparse-menu note the positive-edge weights are g(x_b−x_a)/e for x_i=log q_i. For a_1<a_2<b_1<b_2, strict concavity makes the advantage of predecessor a_2 over a_1 increase as b grows. Adding the previous layer's score to each predecessor preserves this single crossing. Optimal predecessor indices therefore never move left as b increases. The standard divide-and-conquer row-max search drops the O(k m²) recurrence to O(k m log m). Alternatively pad the infeasible suffix a≥b in each row with the strictly decreasing negative entries −a, taking only the columns reachable in the preceding layer. Feasible scores are positive, so this is a totally monotone full matrix: if a later column weakly beats an earlier one then both were feasible and the ordering persists downwards. [SMAWK](https://research.ibm.com/publications/geometric-applications-of-a-matrix-searching-algorithm) gives O(km) comparisons and evaluations of real weights; this is not a claim about the bit complexity of exact transcendental comparisons. An exhaustive transition check on 400 deterministic irregular menus (85,400 feasible layer/end-point pairs) agreed with the claimed monotonicity.

The bridge is a logarithmic grid, a strictly concave gap cost and a Monge path problem. It does not assume the actual prime gaps obey the model, and gives no bound on the probability of a real wall failure.
