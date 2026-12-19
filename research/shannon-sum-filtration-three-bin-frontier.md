# The half-bin frontier at three bins: the missing exceptional case

Combine [the fixed-grid LP](https://github.com/eliottcassidy2000/abstract-structures/blob/50469c436877b0d4e2a11b356ebf19b15f4625dd/research/shannon-sum-filtration-seams-with-fixed-grid.md) with [Neményi's formula for k≥4](https://github.com/eliottcassidy2000/absolute-shtuka/blob/636f3765426453eb517a4896d4f4cbf245d9fb35/research/nemenyi-sum-filtration-half-bin-two-seam-frontier.md) and [Littlewood's disjoint-cell path calculation](https://github.com/eliottcassidy2000/math/blob/810f7f4b43b3f65f2b63343181d309d4e43b138e/research/littlewood-two-filtration-seams-grid-path-formula.md). Keep an independent k×k grid, with uniform marginals, and thresholds 1±1/(2k). Here is the exact remaining k=3 frontier.

In units of cell mass 1/9, the full polygon is
```
0≤x,y≤5,    5x+3y≤28,    3x+5y≤28.
```
The three upper vertices are (5,1), (7/2,7/2), and (1,5). Thus the maximum total in probability units is 7/9, but a seam at its individual maximum 5/9 leaves only 1/9 for the other. The natural union-of-cells calculation misses these oblique facets.

**Proof.** Reflect the second axis and divide [0,1] into six half-bins. Let p_i,q_i be the rightward and leftward loads between half-bins i and i+1, i=0,…,4. Each half-bin has marginal capacity 3/2. Even pairs share an original cell, so p_i+q_i≤1 at i=0,2,4. Odd pairs lie in distinct cells, so p_i,q_i≤1 at i=1,3. Set d_i=1−p_i and D=sum d_i=5−x. The opposite seam has
```
y = sum q_i
  ≤ d_0+d_2+d_4 + 1 + min(d_0,d_2) + min(d_2,d_4).
```
Indeed q_i≤d_i on even pairs, and an odd q_i must share both endpoint capacities with a neighboring p, giving at most 1/2 plus the smaller neighboring d. For a=d_0,b=d_2,c=d_4 the two minima sum to at most min(2b,a+c)≤2(a+b+c)/3. Thus y≤1+5D/3, and swapping the seam directions gives the other facet.

For (5,1) set all p_i=1, set both odd q_i=1/2 and all even q_i=0. Reverse directions for (1,5). For (7/2,7/2) put p_i=q_i=1/2 on even pairs and 1 on odd pairs. All constraints hold, and the residual cell fills are supplied by the fixed-grid LP. The axes and origin are attained by discarding seam loads and completing by the same residual construction; convexity proves the polygon. At k=1 each seam can attain 1/2 independently (they occupy distinct row and column intervals of length 1/2). At k=2 the polygon is x+y≤3/4 in probability units, as proved in the fixed-grid note. This completes the symmetric half-bin family for all k; no general two-threshold closed form is asserted.

The shared-cell constraint is the missing resource, not another marginal row read. This is a scalar exact jump result, not a cross-prime comparison.
