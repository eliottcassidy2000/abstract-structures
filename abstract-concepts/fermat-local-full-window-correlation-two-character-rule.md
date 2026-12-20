# Adjacent character signs determine every full-window Brownian correlation

In the [shared-start square-test Brownian model](https://github.com/eliottcassidy2000/abstract-structures/blob/2dcdd808849d1a85490589aeedbe730e5c8ad62f/abstract-concepts/fermat-local-four-windows-tetrahedral-eight-not-simplex.md), take the full split q=p−1, with p=8k+1 prime. For each nonzero lag 1≤d≤p−2, the **exact** sign of its limiting correlation is determined by just χ(d), χ(d+1), and position:

| (χ(d), χ(d+1)) | when the limiting correlation is positive |
|---|---|
| (−,−) | always |
| (+,+) | never |
| (−,+) | d≤2k−2 |
| (+,−) | d≥6k+2 |

There are no zero correlations in these off-diagonal slots. Thus the full covariance sign can be read from two rooted Paley neighborhoods, with one additional integer position mark. Here p≡1 mod4 so the Paley object is an undirected graph, not the p≡3 mod4 tournament used in the elliptic comparisons.

## Derivation

Write q=p−1, α=1/[4(p+1)^2]+1/(8p), C(d)=2Σ_(1≤j<d)(d−j)χ(j). For the full split, the variance rate from the general formula is
```
A(d)=α(p²−1)(d/q)(1−d/q) − H(d)/[4(p+1)],
H(d)=C(d)+(d/q)(C(d+1)−C(d)).
```
This includes d=0 and d=q: the resulting A is zero at both ends. Since C(d+1)−C(d)=2Σ_(1≤j≤d)χ(j), direct subtraction gives
```
H(d+1)−2H(d)+H(d−1)
 = (2/q)[(p−d)χ(d)+(d+1)χ(d+1)].
```
Consequently the exact lag correlation is
```
−[(p−d)χ(d)+(d+1)χ(d+1)+1+(p+1)^2/(2p)] / [4q(p+1)A(1)].
```
The threshold 1+(p+1)^2/(2p)=(p²+4p+1)/(2p) is non-integer. Substitute the four sign patterns and p=8k+1 to get the displayed windows. The (++), (−−) cases compare ±(p+1) with the threshold. This uses the actual lag and not only the two signs, a distinction masked by the four-window tetrahedral law.

At p=17 there are precisely four positive lags: 5,6,10,11. At p=257 the rule gives 94 positive lags. The exact integer replay is:
```js
function positiveLags(p){
 const chi=Array(p).fill(-1); chi[0]=0;
 for(let x=1;x<p;x++)chi[x*x%p]=1;
 return Array.from({length:p-2},(_,i)=>i+1).filter(d=>
  2*p*((p-d)*chi[d]+(d+1)*chi[d+1])+p*p+4*p+1<0);
}
if(String(positiveLags(17))!=="5,6,10,11"||positiveLags(257).length!==94)
 throw Error("lag test");
```
This is an exact covariance formula in the local Haar limit, not a claim about actual Fermat-prime counts.
