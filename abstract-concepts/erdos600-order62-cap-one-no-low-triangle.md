# Erdős #600, order 62: every page of the 651 candidate touches a high vertex

**Scope.** An arbitrary simple graph on 62 vertices with 651 edges, each in exactly one triangle. The result is a further necessary condition, not exclusion of the candidate or an asymptotic result.

Start with the [unique surviving degree profile](https://github.com/eliottcassidy2000/math/blob/8f03be27050c40855ecb38be5d3d755cdf995c03/research/erdos600_order62_651_single_degree_profile_centered_gram_20261214.md). Let H have the 36 degree-22 vertices, let N have the five degree-18 vertices, and let w_v count the neighbors of v in N. There are 21 degree-20 vertices. Write J for adjacency on H, d_v for its row sums, s=sum d_v, and M for the symmetric missed-page matrix on H. Its diagonal and J-edge entries vanish; its entries are nonnegative integers. The number of pages missed by v is δ_v=8−d_v+w_v and row sums of M are at most 2δ_v. The Gram identity is A²|_H=11·𝟙𝟙ᵀ+11I−10J−M, where 𝟙 is the all-ones vector. Thus K=J+M/10 has λ₂≤1.1.

**Keep the five-bit count rather than one affine weight.** A negative neighbor z of v can contribute at most one common high neighbor; a negative nonneighbor can contribute at most nine, because two common neighbors from one of its nine pages would create a second triangle on that page's opposing edge. Consequently
```
sum_{u adjacent to v in H} w_u ≤ w_v+(5−w_v)min(d_v,9).
```
For F(w)=(100000,112500,124444,130237,123566,116575), bound the J contribution by an exact six-letter knapsack with this count cap and d_v positions. Bound the M/10 contribution by δ_v max(F)/5. The integer replay below proves KF≤10.420 F. The nonlinear weights retain the incompatible requirements on high neighbors with many versus few low neighbors, even though the identity of each low vertex is still forgotten.

**Moment certificate.** For P(x)=(1.1−x)(x+5.3)², summing over eigenvalues other than the largest gives
```
0 ≤ (1.1−10.6)s + 1.1·5.3²·36 +(10.420−1.1)(10.420+5.3)²
    −0.095 tr(M²) −0.3 tr(J²M).
```
Indeed tr(K)=0, tr(K²)=s+tr(M²)/100 by disjoint supports, and tr(K³)≥0.3 tr(J²M) by entrywise nonnegativity. P decreases on the nonnegative axis. If z is the number of triangles containing no vertex in H, then s=2(396−217+z)=358+2z: count high incidences, using that there are no all-high triangles and every high-high edge has its unique page. At s=360 the first line is already −4.492512. Hence z=0, s=358, and the remaining budget is
```
19 tr(M²)+60 tr(J²M) ≤ 2901.
```
There are exactly 179 two-high and 38 one-high pages, hence exactly 38 edges within the 26 nonhigh vertices. The next test should use the actual five negative-neighbor masks or force missed pages on high wedges; neither is represented by the count alone.

```js
const F=[100000,112500,124444,130237,123566,116575];
const B=Math.max(...F),lambda=10420;
for(let w=0;w<=5;w++){
  let dp=[0];
  for(let d=0;d<=Math.min(11,8+w);d++){
    const cap=Math.min(5*d,w+(5-w)*Math.min(d,9));
    const lhs=5*Math.max(...dp.slice(0,cap+1))+(8+w-d)*B;
    if(1000*lhs>5*lambda*F[w])throw Error("Perron");
    dp=Array.from({length:dp.length+5},(_,j)=>
      Math.max(...F.map((f,a)=>f+(dp[j-a]??-1e9))));
  }
}
const b=s=>1000000n*(1100n-10600n)*s+1100n*5300n**2n*36n+
   (10420n-1100n)*(10420n+5300n)**2n;
if(b(360n)!== -4492512000n||b(358n)!==14507488000n)throw Error("moment");
```

**Reusable move.** An affine weight pays the maximal linear charge even if its maximizing neighbors have weight types prohibited from repeating the pattern. Reweight each attainable charge count, optimize over allowed local mixtures, then test the resulting global eigenvalue against the trace. This is a refinement of the [missed-page Gram card](https://github.com/eliottcassidy2000/abstract-structures/blob/81edc0d/abstract-concepts/erdos600-missed-page-gram-square-order62.md), not a new construction.
