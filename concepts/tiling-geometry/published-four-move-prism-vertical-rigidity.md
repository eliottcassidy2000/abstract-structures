# The published four-motion bank has no nonhorizontal prism lift

[Littlewood's tetrahedron test](https://github.com/eliottcassidy2000/math/blob/b794f90c0a550077920e09e7a4375efc884b0110/research/littlewood-mondrian-prism-four-shifts-noncoplanar-test.md) leaves open noncoplanar lifts of a planar displacement bank. For the actual base placements and four horizontal translations in the [square–hexagon manuscript](https://github.com/kanicoro0/regular-polygon-four-translations/blob/main/paper/main.tex#L1), there is a stronger obstruction: **every vertical component is forced to equal the common height offset**, for every common positive height. This rules out a tetrahedral lift of these four horizontal moves, even after re-cutting the pieces arbitrarily. It also gives a neighborhood obstruction in the space of the four projected vectors at fixed bases.

## Forced fibers

Let P and Q be the source and target bases, let I and J be their consecutive height intervals of equal length H, and take any allowed list of shifts (v_i,z_i). If there is an open positive-area set U in P for which only v_i sends U into Q, then every point of U×I except a null set must use move i. This forces I+z_i ⊆ J modulo null sets, hence equality by the equal lengths. The reverse condition (an open set in Q for which only reverse shift −v_i enters P) forces the same equality. The argument works for measurable pieces; no polyhedral regularity is needed.

## Certificate for the published placements

Write s=√3, w=√(2s−3), τ=3−13w/(3+w). For membership use the interior margins
```
M_P(x,y) = min(3−|2(sx+wy)−τ|, 1−|(2/3)(sy−wx)|)
M_Q(x,y) = min(6−|4sy|,12−|4sy+12x|,12−|4sy−12x|).
```
A positive margin means interior, negative means exterior. The motion vectors are
```
12 v_A = (−9,s(10w−6))     12 v_B = (0,s(7w−6))
12 v_C = ( 0,s(13w−12))    12 v_D = (9,s(16w−6)).
```
Each row below shows the base margin and the four shifted margins (forward from P, backward from Q). All displayed decimals are within .002 of the exact margins; thus none of the signs relies on numerical equality.
```
base       point             base       A         B        C        D
 P        (.91,−.06)         .517      5.603     −.567   −2.479  −12.404
 Q        (.92,−.13)         .059     −1.854      .342    −.034    −.044
 P        (.61, .89)         .249      −.979     −.255    1.658   −15.386
 P       (−.32,−.74)         .289     −5.154     −.358   −2.271     5.773
```
One rational interval replay is to use 1.73205080<s<1.73205081 and .68125002<w<.68125005 (square the endpoints), then substitute those intervals into the formulas for τ, the vectors, and the margins. Continuity extends every sign pattern to a neighborhood of its point. The four witnesses force I+z_i=J for all i.

At the fixed base placements these signs persist if each projected shift vector is perturbed by Euclidean norm at most .001. Indeed the base margin functions have Lipschitz constants less than 14, and the smallest absolute shifted margin in the table is greater than .032. Thus even nearby banks cannot be lifted nonhorizontally. Whether some other base placement or a distant projected bank admits a genuinely three-dimensional solution remains open here.

## Archive links: why a unique preimage is stronger than a marginal

- [Collatz spatial source inversion](https://github.com/eliottcassidy2000/math/blob/deeed8cb69eab7a8b165a855a79a6faa9117fe68/05-knowledge/results/collatz_spatial_fourier_inverse_20261005.md): recovering exact local weights requires separating the sources from a smoothed output field. Here a point with only one legal source gives a direct inverse on an entire fiber.
- [Gilbreath carry barycentric projections](https://github.com/eliottcassidy2000/math/blob/deeed8cb69eab7a8b165a855a79a6faa9117fe68/research/euler-gilbreath-carry-barycentric-projection.md): equal projected laws need not identify the underlying data. The rigidity proof does not use matching area marginals; it needs a fiber with exactly one candidate.
- [Stern tower padding quotient](https://github.com/eliottcassidy2000/math/blob/deeed8cb69eab7a8b165a855a79a6faa9117fe68/research/heraclitus-marked-tower-stern-padding-quotient.md): hyperbinary remainders preserve the label lost on bundling; in the prism the mark is the unique allowable motion on an open set. Neither analogy implies a result about actual prime adjacency.
