# Logarithmic resolution of a fixed-mass prime Cantor family

In [Lagrange's continuum-fiber construction](https://github.com/eliottcassidy2000/math/blob/455aab9706c76abb620e21de1e42dce411ea6db8/research/lagrange-gilbreath-crt-single-read-continuum-fibers.md), at each remaining mass t choose either the second or the third eligible shifted prime instead of the first two. For sufficiently small initial mass this still gives a compact, strictly ordered family of ratio readouts. Let N(ε) be the number of intervals of length ε needed to cover its values of −log R. Then
```
c log(1/ε) ≤ N(ε) ≤ C [log(1/ε)]^(log 2 / log(4/3)).
```
In particular its upper box dimension, and hence its Hausdorff dimension, are zero despite its continuum cardinality.

Three successive cube intervals bound the second and third admissible reciprocal errors by C₀ t^(4/3), just as two intervals bounded the first two. Conversely each selected mark is below the first eligible one by at least one step of the even-denominator lattice. All these weights are t−O(t^(4/3)), so the remainder t′ is bounded below by c₀t². Put s_n=−log t_n. Uniformly along all branches, for small enough initial t,
```
(4/3)s_n−log C₀ ≤ s_(n+1) ≤ 2s_n−log c₀.
```
Iterating gives c₁(4/3)^n≤s_n≤C₁2^n. On each depth-n cylinder the remaining contribution to −log R is O(t_n) and thus has diameter at most C₂ exp(−c₁(4/3)^n). This gives the upper covering estimate by using the 2^n cylinders.

Conversely at a first differing choice the fixed-mass collapsed-tail comparison from Lagrange's proof gives separation ≥c₂t_n³: the two distinct weights differ by Ω(t_n²), the collapsed comparison has slope Ω(t_n), and the remainder error O(t_n^(28/9)) is smaller. This proof applies unchanged to the second and third choices. Representatives of distinct depth-n cylinders are therefore at distance at least c₃ exp(−C₃2^n). This gives the lower covering estimate, choosing the largest n for which that separation exceeds ε. The constants may depend on the initial mass. Neither estimate uses or implies the zero-score condition of an optimizer.
