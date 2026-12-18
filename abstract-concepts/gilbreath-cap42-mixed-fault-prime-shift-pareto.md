# Mixed-fault Gilbreath flags: prime names versus shift names

For one wrong individual flag plus e erased whole shifts, [the preceding census](https://github.com/eliottcassidy2000/abstract-structures/blob/0e2e14037b2427586d6e53a4fdeeecab53b318f1/abstract-concepts/gilbreath-cap42-mixed-flag-and-shift-faults.md) optimized only the ceiling and named shifts. Here is the exact Pareto frontier between number of prime names and number of shift names, given each specified ceiling. Every retained prime is queried at every retained shift.

| Ceiling | e | Nondominated pairs (primes, shifts) |
|---:|---:|:---|
| 41 | 1 | (8,12) |
| 43 | 1 | (7,15), (8,12), (9,11), (11,10) |
| 47 | 2 | (9,15), (10,13) |
| 59 | 3 | (11,16), (12,15), (13,14) |

Increasing the ceiling from 41 to 43 thus saves one prime at a cost of three shifts, or saves two shifts at a cost of three primes. If a rectangular bank charges one read per prime–shift bit, (8,12) still wins at both ceilings (96 reads). The bit-count minima under the two other cap/fault settings are 130 and 176. These statements do not optimize adaptive or nonrectangular reads.

Witnesses, each row in the form [prime count, shift count, primes, shifts], grouped by [ceiling, erasures]:
```json
[41,1,[[8,12,[11,13,17,19,23,29,31,41],[0,2,42,54,68,80,120,150,152,200,270,294]]]]
[43,1,[[7,15,[11,13,17,23,29,41,43],[0,2,42,54,68,80,120,150,152,194,200,222,228,270,294]],[8,12,[11,13,17,19,23,29,31,41],[0,2,42,54,68,80,120,150,152,200,270,294]],[9,11,[5,11,13,19,23,29,31,41,43],[0,2,42,54,80,150,152,200,222,270,294]],[11,10,[5,11,13,17,19,23,29,31,37,41,43],[0,2,42,54,120,150,152,200,222,270]]]]
[47,2,[[9,15,[11,13,17,19,23,29,31,41,47],[0,2,42,54,68,80,120,144,150,152,200,222,228,270,294]],[10,13,[5,11,13,19,23,29,31,41,43,47],[0,2,42,54,68,80,150,152,194,200,222,228,270]]]]
[59,3,[[11,16,[5,11,13,19,23,29,31,41,43,47,59],[0,2,42,54,68,80,120,144,150,152,194,200,222,228,270,294]],[12,15,[5,11,13,19,23,29,31,37,41,43,47,59],[0,2,42,54,68,80,120,144,150,152,194,200,222,228,270]],[13,14,[5,11,13,17,19,23,29,31,37,41,47,53,59],[0,2,42,54,68,80,120,144,152,194,200,222,228,294]]]]
```
Check literal prime divisibility on the same 113 candidate pairs. The following exhaustive recurrence, using A and H from the preceding census, independently finds the frontier. A pair must retain at least three differences after deleting its e heaviest selected shifts; on a fixed prime bank deleting additional queries cannot improve this criterion. Hence it is exact to skip an infeasible all-shift bank or any shift set at least as large as an already feasible one with no more primes.
```js
const P=[5,11,13,17,19,23,29,31,37,41,43,47,53,59]; // 2, 3, 7 are blind
const r=A.map(([n,m])=>H.map(h=>P.reduce((s,p,j)=>s|
 ((((n+h)%p===0)!==((m+h)%p===0))?1<<j:0),0)));
const pc=Array.from({length:65536},(_,i)=>i.toString(2).replace(/0/g,"").length);
const cuts=Array.from({length:65536},(_,m)=>H.flatMap((_,i)=>m>>i&1?[i]:[]))
 .sort((a,b)=>a.length-b.length);
const all=cuts.at(-1);
function f(c,e){
 const d=(a,J)=>{let s=0,t0=0,t1=0,t2=0;
   for(const i of J){const x=a[i];s+=x;if(x>t0){t2=t1;t1=t0;t0=x;}
   else if(x>t1){t2=t1;t1=x;}else if(x>t2)t2=x;}
   return s-t0-(e>=2?t1:0)-(e>=3?t2:0);};
 const cap=P.indexOf(c)+1;let best=17,out=[];
 for(let k=1;k<=cap;k++){
  const old=best;
  for(let m=1;m<1<<cap;m++){
   if(pc[m]!==k)continue;
   const X=r.map(a=>a.map(x=>pc[x&m])).sort((a,b)=>d(a,all)-d(b,all));
   if(d(X[0],all)<3)continue;
   for(const J of cuts){if(J.length>=best)break;
    if(X.every(a=>d(a,J)>=3)){best=J.length;break;}}
  }
  if(best<old)out.push([k,best]);
 }
 return JSON.stringify(out);
}
for(const [c,e,s] of [[41,1,"[[8,12]]"],[43,1,"[[7,15],[8,12],[9,11],[11,10]]"],
 [47,2,"[[9,15],[10,13]]"],[59,3,"[[11,16],[12,15],[13,14]]"]])
 if(f(c,e)!==s)throw Error("frontier");
```

The [prime-versus-shift erasure graph](https://github.com/eliottcassidy2000/math/blob/1991ac9d2094f9564476576726b1719ed5ca6738/research/gilbreath-cap42-global-robust-fingerprint-and-dual-erasure.md) gives another useful formulation: our model deletes e vertices on the shift shore, then one arbitrary edge is reported incorrectly. It is different from also deleting a vertex on the prime shore. The [short sextic library](https://github.com/eliottcassidy2000/math/blob/4b0aafec3d7eb0cbf4a99002799da606e0a5e31c/research/prouhet-284-slot-sextic-library-exact-radix-exception.md) likewise has different costs for width and local exceptional radices; it is not a primality transfer.

Three archival comparisons:
- [Translucent tournament census](https://github.com/eliottcassidy2000/math/blob/47f9435010ef44e921bd735bd9066e08deedac49/05-knowledge/results/translucent_extended_s271.out): equal path count has different internal flip graphs. Before minimizing probes on such a fiber, mark which exact moves each probe actually sees; quotient-edge thickness alone does not allocate independent backups.
- [Half-period positivity in the lonely-runner singular series](https://github.com/eliottcassidy2000/math/blob/8d9999211ad109d19f2c0bcb2575021652c84f7b/01-canon/theorems/THM-504-lrc-singular-series-T3-conditional-convergence.md): short three-term relations have one sign, so another short observation cannot cancel them within that band. This uses only the proved sign statement, not the archive's heuristic convergence argument.
- [Equal pointed torsion, different generic fibers](https://github.com/eliottcassidy2000/math/blob/c53b407b72bcbd61c9a854fd9bf2056a3587780f/05-knowledge/results/continuing14_20260908_same_torsion_different_fibres.md): the generic fiber recovers information missed by the torsion package. Here the joint incidence table, not only the two marginal totals, recovers the fault budget.
