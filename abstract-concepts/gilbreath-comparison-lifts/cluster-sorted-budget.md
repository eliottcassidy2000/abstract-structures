# A sharper span budget for a consecutive overlap cluster

The [nested CRT anchors](https://github.com/eliottcassidy2000/math/commit/66b7df0e65f5b55dc5f847458549620769791b5b) used one maximum increase per row. Keep the whole sorted row of increases instead, as in the [boustrophedon height argument](https://github.com/eliottcassidy2000/math/commit/fb39733366b102d119dfb46fb1bd388e6683a6b1). This improves the universal bound for the same constructive lift without changing any sign or invoking a prime assumption.

For n raw sites and a cluster of k+1 marked sites, define vectors v_k to be all ones of length n−k, and recursively
```
v_r[j] = 1 + sum of j largest entries of v_(r+1),   0≤j<n−r,
for r=k−1,...,1.
```
If H is the baseline span, and G the lcm of pairwise gcds of the site moduli, the cost is at most H+(G−1)Σv_1. This is an exact finite recursively evaluable bound, not an assertion of sharpness. For example k=2 costs at most (G−1)·binom(n,2). For k=3 it costs at most (G−1)[binom(n,2)+(n−1)(n−2)(n−3)/3], removing a factor of three from the leading cubic term compared with bounding each row by its maximum.

**Proof.** At depth k all perturbations equal the same shift between zero and G−1. At each higher row its perturbation profile is a signed walk in the lower-row increments, translated to minimum zero and then shifted by at most G−1 to hit its anchor. A walk height at sorted index j lies at most the sum of its j largest step lengths above the minimum: select a subinterval of j steps that contains a minimizing vertex, and apply the triangle inequality to its j+1 vertices. Thus at every depth the sorted increases are coordinatewise bounded by (G−1)v_r. The raw span increases by no more than the sum of all first-row perturbation lengths. This keeps the earlier CRT translation and positive-realization argument intact.

For k=3, the sorted depth-two envelope is 1,2,…,n−2. At depth one the jth entry is 1+j(n−2)−j(j−1)/2. Summing j from 0 to n−2 gives the quoted coefficient. Counts alone only gave the maximum-row product; the marked arrangement of the step budget supplies the sharper bound.
