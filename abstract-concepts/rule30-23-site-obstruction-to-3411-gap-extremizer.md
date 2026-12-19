# Rule 30: 23 right sites force a linear loss from the 3411 extremizer

The [21-site graph](https://github.com/eliottcassidy2000/math/blob/3ed67e7061588ca614ea38d7667d3a83b530a129/research/rule30-width21-unique-gap-three-extremizer-and-stability.md) has the same unique critical cycle for both three-gap rates: `3411`. Its signed counting laws describe that graph, not necessarily strips with a narrower boundary freedom. Following the [masked-neighbor card](https://github.com/eliottcassidy2000/abstract-structures/blob/550701d6703171fe11dd10df1cb0f21375eafa2f/abstract-concepts/rule30-masked-neighbor-and-stationary-run-deadlines.md), keep the actual marks and let the next right site still be independently free at every tick.

**Enforcing right sites 1 through 23 forbids infinite repetition of 3411, even if there is no time-periodicity condition on the right exterior.** At width 22 the repetition remains possible indefinitely. At width 23 the exact finite bounds, from an arbitrary initial strip state at the first retained mark, are:

| Repeating phase | First impossible tick | Maximum complete gaps before it | Duration of those gaps |
|---|---:|---:|---:|
| 3411 | 74 | 10 | 70 |
| 4113 | 92 | 13 | 88 |
| 1134 | 82 | 12 | 78 |
| 1341 | 78 | 11 | 74 |

Ticks are relative to the first retained mark. Each gap g contains g zero samples and lasts 2(g+1) ticks. The earliest failures in each row occur on a scheduled mark. This differs from the [no-periodic-lift test](https://github.com/eliottcassidy2000/math/blob/663a300bb2abb89d863416b7d6bad22cffb30ea3/research/rule30-alternating-center-logarithmic-deficit-and-critical-lift.md): the finite test here admits arbitrary external input, and neither invokes whole-line temporal periodicity nor needs an occupied left edge.

## Conditional consequence for the actual singleton

Suppose the center eventually alternates. In any block of m complete gaps in that tail, write K for the number of 3-gaps and L for the elapsed number of sample intervals (2L real ticks). Project the actual history onto the 21-site deterministic gap graph and let O count off-critical edges. Each run of critical edges has at most 13 gaps and takes at most 88 ticks. There are at most O+1 such runs, and an off-critical gap takes at most 10 ticks. Thus m ≤ 14O+13 and L ≤ 49O+44. The [21-site excursion prices](https://github.com/eliottcassidy2000/math/blob/989f19f73520fc9f2b771c42437d66678943439e/research/rule30-width21-optimal-excursion-cost-and-aperiodic-extremizer.md) give m−4K ≥ 2O/11−O(1) and L−13K ≥ 7O/11−O(1), absorbing bounded potential endpoints. Consequently

    limsup K/m  ≤ 19/77  < 1/4,
    limsup 4K/L ≤ 304/1001  < 4/13.

These improve the earlier logarithmic deficit to a linear one. They are upper bounds, not asserted sharp rates at width 23. They do not exclude eventual alternation or solve a Rule 30 prize.

## Complete finite replay

Encode sites 1,...,d low bit first. At tick t the center is t mod 2, and right site d+1 is free. The least d−1 output bits are fixed by the state; the highest bit can take either value. At each even tick filter the first bit by the scheduled mark. Enumerating states gives the table, without a period assumption on states.

~~~js
const direct=(d,gaps)=>{
const phase=[0];for(const g of gaps)phase.push(phase.at(-1)+2*(g+1));
const p=phase.pop(), N=2**d, H=N>>1;
let A=new Uint8Array(N),B=new Uint8Array(N);for(let u=1;u<N;u+=2)A[u]=1;
let results=[],k=N/2;
for(let t=0;t<220&&k;t++){
 B.fill(0);
 const f=t%2?(phase.includes((t+1)%p)?1:0):-1;
 k=0;
 for(let u=0;u<N;u++)if(A[u]){
  const v=((((u<<1)|(t&1))^(u|(u>>>1)))&(H-1));
  if(f>=0&&f!==(v&1))continue;
  if(!B[v]){B[v]=B[v+H]=1;k+=2;}
 }
 [A,B]=[B,A];
 if((t&1)&&phase.includes((t+1)%p)||!k)results.push([t+1,k]);
}
return results;
};
const g=[3,4,1,1];
const table=g.map((_,i)=>direct(23,g.slice(i).concat(g.slice(0,i))));
const got=table.map(a=>[a.at(-1)[0],a.length-1,a.at(-2)[0]]);
if(JSON.stringify(got)!=="[[74,10,70],[92,13,88],[82,12,78],[78,11,74]]") throw Error(JSON.stringify(got));

// Faster survival replay for phase 3411. At 26-tick boundaries
// the reachable sets are nested; equal successive sizes imply equality.
// Extra high bits are free at the starting phase.
const survival=(d,seed=null,d0=0)=>{
const m=2**d-1,edge=2**(d-1),wanted=t=>+(t%26===0||t%26===8||t%26===18||t%26===22);
let A=new Set();for(let y=0;y<2**(d-d0);y++)for(let x of seed??[0]){let u=x+2**d0*y;if(u&1)A.add(u);}
let hist=[A.size];
for(let t=0;t<26*100;t++){
 const B=new Set();for(const u of A){
  let v=((((u<<1)|(t&1))^(u|(u>>>1)))&m)>>>0;
  if((t&1)&&((v&1)!==wanted(t+1)))continue;
  B.add(v);B.add((v^edge)>>>0);
 }
 A=B;
 if(!A.size)return {d,empty:t+1,hist};
 if(t%26===25){hist.push(A.size);if(hist.at(-2)===A.size)return {d,hist,A:[...A]};}
}
return {d,hist};
};
const p=survival(21), q=survival(22,p.A,21), r=survival(23,q.A,22);
if(JSON.stringify([p.hist,q.hist,r.hist,r.empty])!==
    "[[1048576,1984,900,358,358],[716,582,582],[1164,692],48]")
  throw Error("survival");
// q has a nonempty fixed 26-step image. For each state in that set
// choose a predecessor indefinitely; finite-state recurrence yields
// a directed cycle of block transitions and hence an infinite lift.
~~~
