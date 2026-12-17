# Four taper marks are stable even when erasures force a square

The [triangle-stable construction](https://github.com/eliottcassidy2000/math/blob/abf626abeb4c00a7a4ca1d019f719f24b8bf11a0/research/hardy-littlewood-tournament-triangle-robust-quantitative-stability.md) works with at least five marks. At four marks an adversary can delete opposite edges and leave no triangle. Nonetheless there is no near-resonance cost: at the optimal two-erasure budget the same quantitative bound, in terms only of span and minimum gap, holds. The [distance-three design](https://github.com/eliottcassidy2000/math/blob/bfda31e1988ab110ffb7df8a6270ff8c36150ab0/research/hardy-littlewood-tournament-window-fault-distance-rook-grid.md) already has this property.

Take sorted log marks x_0<x_1<x_2<x_3 with gaps a=x_1−x_0, b=x_2−x_1, c=x_3−x_2. Set g=min(a,b,c), B=a+b+c. Color right the comparisons 01,03,12 and left the other three comparisons. In the homogeneous endpoint equations a right edge identifies y_i−x_i and a left edge identifies y_i+x_i, where y_i is the log amplitude. Thus walking i→j with i<j gives log transport +(x_j−x_i) on a right edge, and its negative on a left edge; reverse traversal negates it.

Both colors have no monochromatic triangle, so any remaining triangle is detecting with absolute log transport at least 2g. If there is no triangle after at most two erasures, they must be an opposite pair, leaving one of the three squares below:
```
square        absolute log transport
0–1–2–3–0     2c
0–1–3–2–0     2a
0–2–1–3–0     2(a+2b+c)
```

For example in the second square the signed sum is a−(b+c)+c+(a+b)=2a, so its absolute transport is 2a. In the third it is −(a+b)−b−(b+c)−(a+b+c)=−2(a+2b+c). The first has a+b−c−(a+b+c)=−2c. Thus every square's true transport is at least 2g, with no difference of two unrelated gaps.

Orient the available cycle to make its multiplicative gain at most exp(−2g). Solving the endpoint equation around it costs a factor no larger than (1−exp(−2g))^(−1), with numerators bounded in terms of B because the cycle uses at most four edges. The surviving graph is connected and missing at most two edges; if a named vertex is off a triangle it is adjacent to one of its vertices. Hence its absolute discrepancy can be recovered by a linear combination of the surviving window residuals with total coefficient O_B((1−exp(−2g))^(−1)).

Integrating over the short one-sided intervals and using monotonicity of the count as in the paired-taper inverse gives O_B(sqrt(ε/(1−exp(−2g)))) at a named mark, for small effective error ε. The same zero-model guarantee holds with one wrong whole channel (discard both candidate error locations) or with two erasures. This extends the gap-only stability bound to the genuinely square case; it is not the open twin-prime cancellation estimate.