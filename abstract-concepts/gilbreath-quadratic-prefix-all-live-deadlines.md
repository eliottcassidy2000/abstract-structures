# Sharp deadlines for every live bit on a quadratic Gilbreath plateau

Gauss's [first-live bound](https://github.com/eliottcassidy2000/math/blob/7d5cf81ea16605c60948a5f205b5eb1a56d4bb20/research/gauss-gilbreath-quadratic-plateau-first-live-rank-budget.md) has an exact prefix-count extension. Lagrange's [joint zero-block bound](https://github.com/eliottcassidy2000/math/blob/59a8240380ddac760494917c686182675d817a80/research/lagrange-gilbreath-joint-zero-block-prefix-budget.md) and Cauchy's [shared parity bound](https://github.com/eliottcassidy2000/math/blob/22a76888c92ff965597a9b247c6e8443c2a2f44c/research/cauchy-gilbreath-uniform-quadratic-prefix-shared-parity.md) instead take additional information about the permitted completions.

For the natural numerical address order on the m-cube, let F(m,r,S,t) be the smallest number of ones in the first t addresses of any quadratic with polar rank 2r and type S. The types L, H, B have weights (2^m−2^(m−r))/2, (2^m+2^(m−r))/2, and 2^(m−1), respectively. B exists only if m>2r. This determines the latest kth live address from rank and type alone: find the first t with F≥k, then return t−1. No deadline is asserted if k exceeds the weight. Minimize across feasible types/ranks if not fixed.

## Exact split and proof

Split the high bit, writing Q(x,y)=q(x)+y(λ(x)+c). Let d=m−1, let 2s be the polar rank of both slices, and put z=d−2s. Write R for their common radical. The restriction of a slice minus its constant to R is linear; zero restriction gives an unbalanced slice, and nonzero restriction gives B. This follows by squaring its character sum and summing first over x; only translations in R survive, giving square 2^(2d−2s) in the zero-restriction case and zero otherwise.

* If λ vanishes on R, it lies in the image of the slice polar matrix and a change of basis decouples the new polar row, so r=s. The feasible ordered pairs for whole types L/H are (L,L)/(H,H), respectively. For B they are (L,H), (H,L), and (B,B) if z≥1.
* Otherwise the new coordinate pairs with one radical vector, so r=s+1 and z≥1. For whole type S=L or H the pairs are (S,B), (B,S); for B the pair is (B,B) iff z≥2. Indeed the restrictions of the two slices to R differ by a nonzero linear form. Full type follows by adding half weights.
* For **any** given slice of a feasible type in a listed pair, a complementary slice exists. In the first case keep its radical restriction and correct its constant to choose the low/high sign. In the second choose the other radical restriction distinct (and nonzero if its type is B), extend the difference to a linear form of the full slice, then correct its constant if needed. Thus minimizing a partial slice never loses a required partner. This statement does not grant independent choices of two prescribed partial slices.

At t=0 the answer is 0, and at t=2^m it is the relevant weight. In between, minimize over the listed pair (S0,S1): for t≤2^d use F(d,s,S0,t); otherwise use W(d,s,S0)+F(d,s,S1,t−2^d). This proves the recurrence and sharpness by induction, including the constant cases. Only one residual prefix size is needed per layer, so memoization costs O(m²) integer operations per query and O(m³) to locate a deadline by binary search (integers of O(m) bits).

Example: m=6 and rank 4, low type: the 1st, 8th, 9th, and 13th live positions are guaranteed by addresses 24, 31, 44, and 52 respectively, all sharp and zero-based. The total weight alone only puts the ninth by 48. If at most b exceptional addresses are flipped, the same proof gives the safe bound max(0,F−b); more tightly, charge only exceptional addresses in the prefix. This gives an immediate bound for the [one higher mark](https://github.com/eliottcassidy2000/math/blob/912687791e78b59a023f9941b97ba414f3fd61e6/research/erdos-gilbreath-one-higher-mark-and-bounded-support-counter.md) on any active slice where it flips one point. It does not imply rank control, quadraticity, or infinite renewal for real prime gaps.

## Three archive draws

* [Trefoil and bracket states](https://github.com/eliottcassidy2000/math/blob/f1dcacb944c82bf82c49dfef5004e3f14adccadb/04-computation/knots_lattices_23.py): the analogy is boundary-state gluing; individual states need not match in full if the exposed boundary profile permits a mate.
* [Tournament ordered path-cover audit](https://github.com/eliottcassidy2000/math/blob/f1dcacb944c82bf82c49dfef5004e3f14adccadb/05-knowledge/results/sierpinski_audit_20261022.md): retain the path-cover size before reducing the whole polynomial. Here the analogous lost data are how rank and signed weights divide between the two halves.
* [Aliquot/divisor-complex audit](https://github.com/eliottcassidy2000/math/blob/f1dcacb944c82bf82c49dfef5004e3f14adccadb/05-knowledge/results/aliquot_power_124_20261026/AUDIT.md): its marked-field distinction between full orbit degree and a basis recalls why one global rank does not specify where any bits lie. The arbitrary-slice extension lemma, not the analogy, supplies exactness here.

## Standalone replay

All 67,734 quadratic Boolean forms through m=5 agree on 525 rank/type/prefix states.
```js
const L=0,H=1,B=2;
const W=(m,r,S)=>(2**m+([-(2**(m-r)),2**(m-r),0][S]))/2;
function trans(m,r,S){const d=m-1,z=d-2*r,u=d-2*(r-1),a=[];if(z>=0){if(S===B){a.push([r,L,H],[r,H,L]);if(z>=1)a.push([r,B,B]);}else a.push([r,S,S]);}
if(r>=1&&u>=1){if(S===B){if(u>=2)a.push([r-1,B,B]);}else a.push([r-1,S,B],[r-1,B,S]);}return a;}
const memo=new Map();
function F(m,r,S,t){if(t===0)return 0;if(t===2**m)return W(m,r,S);let k=[m,r,S,t].join(),v=memo.get(k);if(v!==undefined)return v;const j=2**(m-1);v=Math.min(...trans(m,r,S).map(([s,a,b])=>t<=j?F(m-1,s,a,t):W(m-1,s,a)+F(m-1,s,b,t-j)));memo.set(k,v);return v;}
function D(m,r,S,k){if(k>W(m,r,S))return null;let lo=1,hi=2**m;while(lo<hi){const t=Math.floor((lo+hi)/2);if(F(m,r,S,t)>=k)hi=t;else lo=t+1;}return lo-1;}
function replay(N){let forms=0,cells=0;for(let m=0;m<=N;m++){let pairs=[];for(let j=0;j<m;j++)for(let i=0;i<j;i++)pairs.push([i,j]);let n=2**m,table=new Map();for(let q=0;q<2**pairs.length;q++){let rows=Array(m).fill(0),hom=Array(n).fill(0),rank=0;for(let k=0;k<pairs.length;k++)if((q>>k)&1){const [i,j]=pairs[k];rows[i]^=1<<j;rows[j]^=1<<i;for(let x=0;x<n;x++)hom[x]^=((x>>i)&(x>>j)&1);}
for(let i=0;i<m;i++){let j=rows.findIndex((v,j)=>j>=rank&&((v>>i)&1));if(j<0)continue;[rows[rank],rows[j]]=[rows[j],rows[rank]];for(let k=rank+1;k<m;k++)if((rows[k]>>i)&1)rows[k]^=rows[rank];rank++;}
for(let a=0;a<n;a++)for(let c=0;c<2;c++){let p=[0];for(let x=0;x<n;x++){let v=hom[x]^c;for(let i=0;i<m;i++)v^=((a&x)>>i)&1;p.push(p[x]+v);}let z=2*p[n]-n,S=z<0?L:z>0?H:B,key=[rank/2,S].join();let f=table.get(key)??Array(n+1).fill(Infinity);for(let t=0;t<=n;t++)f[t]=Math.min(f[t],p[t]);table.set(key,f);forms++;}}
for(let [key,v] of table){let[r,S]=key.split(",").map(Number);for(let t=0;t<=n;t++){if(F(m,r,S,t)!==v[t])throw Error([m,r,S,t,v[t],F(m,r,S,t)]);cells++;}}}return {forms,cells};}
console.log(replay(5));
```
