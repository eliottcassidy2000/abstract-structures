# Exact layer prices and parity-switch penalties on a register cycle

Read the [registered multicolumn Rule 30 bank](https://github.com/eliottcassidy2000/math/blob/dd114d872054720e8ea2ad9d6444546ed0ee2c02/research/rule30_multicolumn_optimal_registered_read_banks_20261213.md) and [Hardy’s single-spatial-parity cycle cover](https://github.com/eliottcassidy2000/math/blob/885e8e67129cd16222c34cd6a6275cc8e02f19d9/research/hardy_rule30_single_parity_cycle_cover_20261213.md). The newest [eight-register capacity formula](https://github.com/eliottcassidy2000/math/commit/6c717cc041babb1ea41d546f1bce51675a02b65f) uses the fact that one layer can cost only four or five. This note derives the general even-cycle law and changes the weighted optimization from an LP to independent shortest path calculations. The physical eight-register Rule 30 model is one application; the longer cycles below are abstract comparison graphs, not asserted Rule 30 orbit carriers.

## Weighted bipartite layers

Let a bipartite graph have an arbitrary number of physical cells at each vertex, with sorted prices at each vertex. We want a minimum-price subset with at least h selected cells at the two ends of every edge together. One can do this by **h independent weighted vertex covers**:

* In layer ℓ, the cell at an even-part vertex is its ℓ-th cheapest; at an odd-part vertex it is its (h+1−ℓ)-th cheapest. Missing ranks forbid the vertex in that layer.
* Solve the ordinary weighted cover in each layer using those prices. The physical cells selected across layers are distinct, and their union is feasible.
* Include every negative-price cell with rank strictly greater than h as well. Their cost is an independent constant: choosing beyond h at a vertex never helps coverage, but no optimal solution leaves a negative-price cell unused.

For the converse, replace a selected subset at each vertex by the cheapest subset of the same size. Retain up to the first h ranks in the layer assignment. On an edge, the first d even-side layers and last e odd-side layers cover all h precisely when d+e≥h. Thus every original feasible bank can be encoded as valid covers with no loss in objective after accounting for the independent negative extra cells. Conversely the layer optimum directly gives a feasible bank. At a cycle, each weighted layer is the elementary 0/1 cycle dynamic program, which gives O(mh) work after sorting for 2m registers. This handles arbitrary price lists and availability, with no prescribed total bank size. Mixed spatial parity in the original Rule 30 criterion is a different problem.

## Closed penalty at arbitrary even length

In layer ℓ let F be the set of forbidden vertices. If F contains adjacent vertices it is infeasible. Otherwise list the cyclic **edge distances** d between successive elements of F, taking the full distance 2m when F has a single element. The minimum layer size is
```
m + (number of odd distances d)/2.
```
If F is empty the size is m. Indeed the complement of a cover is an independent set that must contain all of F. In a distance-d arc its two endpoints are already in that independent set. The sites next to the endpoints are excluded, and at most floor((d−2)/2) additional interior sites fit; this is attained by alternation. Summing yields independent size m−(number of odd arcs)/2. The odd arcs simply count switches between the two register parities in the cyclic forbidden list. Before choosing physical cells, the exact cost already reads this **order**, not just the counts of unavailable registers on the two shores.

At length 8, there can be at most two odd arcs (each would need length at least three), so this recovers the 4h plus one per mixed-forbidden layer law; the number of such layers is max(0,h−E−O) for the minimum capacities E and O across the two parts. At length 12, forbidding every third register and allowing all h cells elsewhere gives four odd arcs in each layer, hence exact cost **8h**, not 7h. For uniform prices the forbidden list changes only at O(m) capacity thresholds, so one may sum blocks of identical layers in O(m²) operations even when h is large.

Archive draw: [Session S242’s exact join-bank cost](https://github.com/eliottcassidy2000/math/blob/dd114d872054720e8ea2ad9d6444546ed0ee2c02/01-canon/theorems/THM-5108-five-prime-physical-descent-and-exact-join-bank-cost.md) distinguishes physical cost from abstract generator count. Here the analogous separation is between a register becoming available and the actual successive prices of its marked cells. The cyclic parity-switch count is the local gluing correction; it does not give a mapping of S242's tournament witnesses to Rule 30.

## Replay

12,000 unweighted schedules at even lengths 4–12 and 1,350 independently priced schedules including negative prices agreed with brute enumeration.

```js
const mod=(x,m)=>((x%m)+m)%m;
function layer(c,h,L){
 const n=c.length,F=[];
 for(let i=0;i<n;i++)if(c[i]<(i%2?h+1-L:L))F.push(i);
 if(!F.length)return n/2;
 let odd=0;
 for(let k=0;k<F.length;k++){
 const g=k+1<F.length?F[k+1]-F[k]:n+F[0]-F[k];
 if(g===1)return Infinity;
 odd+=g%2;
 }return (n+odd)/2;
}
function brute(c,h){const n=c.length;let opt=Infinity;
 function rec(a,s){
 if(s>=opt)return;
 if(a.length===n){if(a[n-1]+a[0]>=h)opt=s;return;}
 for(let v=0;v<=Math.min(h,c[a.length]);v++)if(!a.length||a.at(-1)+v>=h)rec(a.concat(v),s+v);
 }
 rec([],0);return opt;
}
let seed=8913;
const rnd=m=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16;
let seen=0;
for(let n of [4,6,8,10,12])for(let h=1;h<=4;h++)for(let j=0;j<600;j++){
 const c=Array.from({length:n},()=>rnd()%(h+1));
 const z=Array.from({length:h},(_,i)=>layer(c,h,i+1)).reduce((a,b)=>a+b,0);
 if(z!==brute(c,h))throw Error(JSON.stringify([n,h,c,z]));seen++;
}
console.log(seen);

function minCostLayer(P,h,L){
 let n=P.length,W=P.map((p,i)=>p[(i%2?h-L:L-1)]??Infinity),ans=Infinity;
 for(let f=0;f<=1;f++){let d=[Infinity,Infinity];d[f]=f?W[0]:0;
  for(let i=1;i<n;i++)d=[d[1],Math.min(d[0],d[1])+W[i]];
  ans=Math.min(ans,f?Math.min(...d):d[1]);
 }
 return ans;
}
function brutePrice(P,h){let n=P.length,best=Infinity;
 function visit(A,c){if(A.length===n){if(A.at(-1)+A[0]>=h)best=Math.min(best,c);return;}
  let p=P[A.length],s=0;
  for(let i=0;i<=p.length;i++){if(!A.length||A.at(-1)+i>=h)visit(A.concat(i),c+s);s+=p[i]??0;}
 }
 visit([],0);return best;
}
let weightedChecks=0;
for(let n of [4,6,8])for(let h=1;h<=3;h++)for(let z=0;z<150;z++){
 const P=Array.from({length:n},()=>Array.from({length:rnd()%(h+2)},()=>rnd()%15-5).sort((a,b)=>a-b));
 const extras=P.reduce((s,p)=>s+p.slice(h).reduce((t,x)=>t+Math.min(x,0),0),0);
 const z1=extras+Array.from({length:h},(_,i)=>minCostLayer(P,h,i+1)).reduce((a,b)=>a+b,0);
 if(z1!==brutePrice(P,h))throw Error(JSON.stringify([n,h,P,z1]));
 weightedChecks++;
}
console.log(weightedChecks);
```
