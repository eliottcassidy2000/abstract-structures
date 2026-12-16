# Fault-resilient multiveto windows by a union of representative matroids

The [Vandermonde representative basis](https://github.com/eliottcassidy2000/abstract-structures/blob/5bc5a8495f9843b84e9979b656da311fc87f623e/translations/absolute-shtuka/heterogeneous-jet-window-representative-basis.md) preserves the cheapest passing candidate with R=∏(k_j+1) retained IDs. When up to h **named candidates are erased after the summary is built**, the exact worst-case retained-ID budget is **(h+1)R**. One associative merge rule returns the first h+1 passing IDs in priority order. This concerns candidate availability, not corrupted costs or wrong jet reports.

## Construction and proof

Let ℓ=h+1. Represent each named candidate by the original tensor Vandermonde vector, and give the vector ground set the original total cost–ID order. Parallel vectors can belong to distinct candidates. Form the ℓ-fold union of the vector matroid. In this union, a subset is independent exactly when it partitions into ℓ linearly independent sets. Scan in order, accepting a candidate whenever union independence is preserved. The size is at most ℓR.

[Edmonds' matroid partition criterion](https://nvlpubs.nist.gov/nistpubs/jres/69B/jresv69Bn1-2p67_A1b.pdf) states that independence in the union is equivalent to |X|≤ℓ·rank(X) for every subset X. If candidate v is skipped, a violated set consists of v and an earlier retained set X with |X|=ℓ·rank(X), and v lies in span(X). Indeed adding one element cannot increase cardinality by more than one, and increasing the rank would add ℓ to the budget. Partition X into ℓ independent sets. Since |X| saturates their rank budget, **each part spans X**. For a query whose linear functional is nonzero on v, each part contains an earlier passing candidate. These ℓ candidates are distinct. Thus no skipped candidate can belong to the first ℓ passing IDs, and at least one of those IDs remains after any h erasures. This works for every linear query, not only products encoding independent register vetoes.

For canonical merge, use the greedy basis in the union matroid, not a fixed partition of that basis. A local summary spans every local cost-prefix in the union matroid. Accordingly, at every global cost-prefix the union of summaries spans the union of the original prefixes. The rank-increase positions in the global order are unchanged after local discards, yielding the exact same greedy summary under any binary merge order. This gives the two-stack window implementation with a bounded-size summary and standard matroid-partition independence checks.

For sharpness, take the grid of k_j+1 colors in each register, with ℓ distinct copies per tuple. Every tuple can be isolated by a valid query. Any summary omitting one of its ℓ IDs fails on that query if the other ℓ−1 IDs are erased. Thus all ℓR candidates are necessary.

## Replay

For small two-register windows with one veto per register, test independence directly by the subset rank criterion rather than an optimized matroid-union oracle. Compare first ℓ passing IDs, canonical split-and-recombine summaries, and the sharp grid instance.

```js
const mod=x=>(x%101+101)%101;
const vec=([a,b])=>[1,a,b,a*b];
function rank(V){
 let A=V.map(v=>v.slice()),r=0;
 for(let k=0;k<4;k++){
  let t=A.findIndex((u,i)=>i>=r&&u[k]!==0);if(t<0)continue;
  [A[r],A[t]]=[A[t],A[r]];
  for(let i=r+1;i<A.length;i++){
   let a=A[r][k],b=A[i][k];
   A[i]=A[i].map((x,j)=>mod(a*x-b*A[r][j]));
  }r++;
 }return r;
}
function independent(A,l){
 for(let m=1;m<(1<<A.length);m++){
  let V=A.filter((_,i)=>m>>i&1).map(x=>vec(x.c));
  if(V.length>l*rank(V))return false;
 }return true;
}
const order=(a,b)=>a.w-b.w||a.i-b.i,ids=A=>A.map(x=>x.i).join();
function greed(A,l){
 let S=[];
 for(const a of [...A].sort(order))if(independent([...S,a],l))S.push(a);
 return S;
}
let seed=3127;
const r=m=>((seed=(1664525*seed+1013904223)>>>0)>>>16)%m;
for(let j=0;j<2400;j++){
 const A=Array.from({length:1+r(9)},(_,i)=>({i,w:r(4),c:[r(4),r(4)]}));
 const l=1+r(3),m=r(A.length+1),S=greed(A,l);
 if(ids(S)!==ids(greed([...greed(A.slice(0,m),l),...greed(A.slice(m),l)],l)))throw Error("merge");
 for(let u=-1;u<4;u++)for(let v=-1;v<4;v++){
  const pass=({c:[a,b]})=>a!==u&&b!==v;
  if(ids(S.filter(pass).slice(0,l))!==ids(A.filter(pass).sort(order).slice(0,l)))throw Error("prefix");
 }
}
const grid=[];
for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let i=0;i<3;i++)grid.push({i:grid.length,w:i,c:[a,b]});
if(greed(grid,3).length!==12)throw Error("sharp example");
```
