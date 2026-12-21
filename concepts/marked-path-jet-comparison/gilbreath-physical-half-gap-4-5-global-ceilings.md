# Fixed physical half-gaps 4 and 5: global prime ceilings of 41 and 75

The [matching normalized chart caps](https://github.com/eliottcassidy2000/abstract-structures/blob/a225672f3bff755075b8ea703960e9ed2cba6f53/concepts/marked-path-jet-comparison/gilbreath-sharp-integer-drift-gap-cap-for-shadow-menus.md) do not extend indefinitely at unit physical scale. Every consecutive-prime run with raw full gaps at most 8 has at most **41** primes; with gaps at most 10 it has at most **75** primes. These ceilings are attained as finite wheel patterns that are admissible at every prime, and therefore attained on consecutive primes conditional on Dickson. I have not found unconditional prime witnesses of these lengths. The underlying finite reduction is [already in the archive](https://github.com/eliottcassidy2000/math/blob/d5ac2404a39bad95223baffb66ce919d489da525/research/gilbreath-bounded-prime-runs-exact-finite-reduction-to-admissibility.md); the smaller exact physical caps 4 and 6 were [worked out previously](https://github.com/eliottcassidy2000/math/blob/ade61507f05ac29bee0e0ef7330884bc49c3a3f8/research/gilbreath-full-gap-four-six-exact-prime-run-maxima.md).

Sieve by the primes through 23 over one full period W=223092870. Join adjacent units of the period if their full gap is at most the cap. Deletion of units cannot join components. The circular boundary component is just {−1,1}, since the next unit on either side is ±29. For cap 8 the largest component has 41 sites. One such component runs from residue 19384481 to 19384669. Its 41 positions miss a residue modulo every prime from 29 through 41, by direct test. Primes above 41 cannot cover all residue classes. Thus the entire 41-position shape is admissible. CRT may retain the base phase, and the base wheel already blocks every omitted integer in the run for large translates.

For cap 10 the base maximum is 79. Only two 79-site and two 74-site components have at least 74 sites per period. At each extra prime, if the current component misses some residue, retain the whole component: choosing to delete more cannot enlarge any descendant (the prime works independently of all future ones by CRT). If it misses none, try every deletion class and retain the pieces whose gaps stay within 10. Normalize by translation and deduplicate shapes. The successive maxima at 29,31,37,41 are 77,76,75,75. The maximum stays 75 through 73, the last prime ≤75. For example use the base cap-10 component from 41068187 to 41068637, removing 41068301, 41068399, 41068487 and 41068591. The phase for the translate blocks x≡9 mod29, x≡28 mod31, x≡27 mod37 and x≡11 mod41, where x is the original wheel coordinate. Later primes just avoid the retained set. The deleted sites and all base-wheel omissions are composite on the CRT progression for sufficiently large translates. Thus Dickson gives consecutive-prime attainment. All runs beginning at or below the highest sieving prime can be checked in the initial prime list: for both caps the entire qualifying initial component is 2 through 113 (30 primes), followed by a gap of 14.

This limits the length of any unit-physical-scale version of the moment/apex collisions. It does not constrain the normalized model after increasing the dilation. The short-cap component is the one-dimensional analog of the [chorded staircase boundary](https://github.com/eliottcassidy2000/math/blob/ade61507f05ac29bee0e0ef7330884bc49c3a3f8/research/fermat-chorded-young-staircase-gauss-hamilton-decoder-and-circular-collatz-wedge.md); [rare square layers](https://github.com/eliottcassidy2000/math/blob/ade61507f05ac29bee0e0ef7330884bc49c3a3f8/research/weil-erdos935-maximal-square-higher-rare-event-layers.md) motivate keeping successive obstructions instead of just the first wheel, and [overlap-component pruning](https://github.com/eliottcassidy2000/math/blob/ade61507f05ac29bee0e0ef7330884bc49c3a3f8/research/gilbreath-overlap-star-profile-compound-poisson.md) motivates discarding components that can no longer attain the target.

## Exact replay (JavaScript)

```js
const P=[3,5,7,11,13,17,19,23],N=111546435;
const flags=new Uint8Array(N);
for(const p of P) for(let j=(p-1)/2;j<N;j+=p) flags[j]=1;
function components(cap,low){
 const out=[]; let a=[],prev=-99;
 for(let j=0;j<=N;j++){
  if(j<N && flags[j])continue;
  const x=2*j+1;
  if(j===N || x-prev>cap){if(a.length>=low)out.push(a);a=[];}
  a.push(x);prev=x;
 }
 return out;
}
const win=components(8,40);
if(Math.max(...win.map(v=>v.length))!==41)throw Error("cap 8");
const v8=win.find(v=>v[0]===19384481);
for(const p of [29,31,37,41])
 if(new Set(v8.map(x=>x%p)).size===p)throw Error("cap 8 witness");
let list=components(10,74);
if(list.map(v=>v.length).sort().join()!=="74,74,79,79")throw Error("base");
const expected=[77,76,75,75,75,75,75,75,75,75,75,75];
for(const [i,p] of [29,31,37,41,43,47,53,59,61,67,71,73].entries()){
 const next=new Map();
 function add(v){if(v.length>=74)next.set(v.map(x=>x-v[0]).join(","),v);}
 for(const v of list){
  if(new Set(v.map(x=>x%p)).size<p){add(v);continue;}
  for(let r=0;r<p;r++){
   let w=[];
   for(const x of v)if(x%p!==r){
    if(w.length && x-w.at(-1)>10){add(w);w=[];}
    w.push(x);
   }
   add(w);
  }
 }
 list=[...next.values()];
 if(Math.max(...list.map(v=>v.length))!==expected[i])throw Error("prime "+p);
}
```
