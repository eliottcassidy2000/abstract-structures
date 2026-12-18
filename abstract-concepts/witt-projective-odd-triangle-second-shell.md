# The second shell after projective deduplication of odd triangle probes

The [ordered second shell](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5518bb3ef46701e328bd5447c0cda0b10e9778c8/sources/split-witt-odd-prime-triangle-second-shell.md) and [the merged first shell](./witt-odd-prime-triangle-projective-bank-distance.md) use different report weights. Here is the exact second nonzero merged weight on N=p^r phase points, in the stated ranges:

| Characteristic | Range | Second weight |
|---|---:|---:|
| p≥5 | N≥37 | 3N−8 |
| p=3 | N≥81 | 3N−12 |

The equality phases are exactly two equal nonzero changes at a,b with neither point twice the other, modulo linear functions. The number of classes is (p−1)[binom(N−1,2)−(N−1)/(1+[p=3])]. The one-point first weights remain (3N−3)/2 and (3N−7)/2 respectively. The bank keeps diagonals and antipodes and merges nonzero proportional rows.

## Two-point support audit

Let D be the first weight. Two point changes produce merged weight 2D−c−z, where c is the number of shared projective rows and z is how many of those cancel. Normalize the amplitude at a to one and the amplitude at b to t≠0.

- With neither endpoint double the other, the shared rows have signed coefficient types (+,+), (+,−), (−,+), up to overall row scaling. They are distinct projective rows, also for a,b antipodal when p≥5 (the positive-positive row is then the two-position antipodal read). Thus c=3; two cancellations occur iff t=1. At t=−1 one cancels instead.
- With b=2a and p≥5, shared types are (+,+), (−,+) and (2,−1), using the order a,b. The three cancellation ratios −1,1,2 are distinct, so c+z≤4. Interchange a and b for the other doubling direction.
- For p=3 the doubling case means antipodes, and the shared rows are just one merged antipodal class, giving c+z≤2.

Hence precisely the indicated two-point changes attain 2D−5. A gauge representative of size at most two is unique in these ranges since any nonzero linear functional has support N(1−1/p)>4.

## Excluding denser changes

Let U be the ordered weight and W the merged weight. As in [Euler's majority lemma](https://github.com/eliottcassidy2000/absolute-shtuka/blob/664ef588335336f77906d8a9f65f56b287761ea8/sources/split-witt-odd-prime-triangle-distance-sharp.md), when U/N²<1/6 there is a linear gauge with support h≤(U/N)/(1−2U/N²). A support of size h forces U≥3hN−6h² by exactly-one-role counting.

For p≥5 and W≤3N−8, U≤2W≤6N−16. At N≥37 this makes U/N²<1/6 and h<8. On 3≤h≤7 the exactly-once bound is strictly bigger than 6N−16 (test endpoints using concavity). Thus h≤2. In characteristic three, U=2W+2K, K being the number of failed antipodal classes. Initially K≤(N−1)/2, so W≤3N−12 gives U≤7N−25. At N≥81 this makes U/N²<1/6 and h<9. Now K≤h in that gauge because a failed antipodal class must meet the support. Bootstrap U≤6N−24+2h≤6N−8, and compare the endpoints h=3 and h=8 to the exactly-once bound. Again h≤2. The smaller fields in the replay check the two-point sector only, not the absence of denser phases at the putative second weight.

This distinguishes ordered reports, unordered reports, and physically merged reports as different metrics on one phase space. It is a finite recovery result, not a cross-prime gluing statement.

## Replay

```js
function field(p,r){
 const N=p**r, V=Array.from({length:N},(_,i)=>i),add=(a,b)=>{
 let c=0;for(let k=1;k<N;k*=p,a=Math.floor(a/p),b=Math.floor(b/p))c+=k*((a+b)%p);return c;
 };
 const M=new Map();
 for(let a=1;a<N;a++)for(let b=a;b<N;b++){
  const u={};for(const [v,z] of [[a,1],[b,1],[add(a,b),p-1]])if(v)u[v]=((u[v]??0)+z)%p;
  const R=Object.entries(u).filter(([,z])=>z).map(([v,z])=>[+v,z]);if(!R.length)continue;
  let t=1;while((t*R[0][1])%p!==1)t++;
  const W=R.map(([v,z])=>[v,z*t%p]);M.set(JSON.stringify(W),W);
 }
 const col=V.map(()=>new Map());
 let j=0;for(const W of M.values()){for(const [v,z] of W)col[v].set(j,z);j++}
 const D=(3*N-(p===3?7:3))/2;
 const best=3*N-(p===3?12:8);
 let low=Infinity,count=0;
 for(let a=1;a<N;a++){
  if(col[a].size!==D)throw Error('single');
  for(let b=a+1;b<N;b++){
   let c=0;const z=Array(p).fill(0);
   for(const [i,w] of col[a])if(col[b].has(i)){
    c++;const h=col[b].get(i);
    for(let t=1;t<p;t++)z[t]+=Number((w+t*h)%p===0);
   }
   for(let t=1;t<p;t++){
    const d=2*D-c-z[t],want=t===1&&add(a,a)!==b&&add(b,b)!==a;
    if((d===best)!==want||d<best)throw Error('two point');
    if(want)count+=p-1;
    low=Math.min(low,d);
   }
  }
 }
 return {p,N,low,count};
}
console.log([[3,2],[3,3],[3,4],[5,1],[5,2],[7,1],[11,1],[37,1]].map(P=>field(...P)));
```
