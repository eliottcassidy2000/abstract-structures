# Fault-tolerant anchors for the zero-shear sector

The [Rule 30 shear and clean-anchor theorem](https://github.com/eliottcassidy2000/math/commit/7a3990631c4d81d4fdbf56a382e1e8240c4e83a3) separates identical clean zero-shear tapes by four extra raw reads. Suppose the shear sector is known clean, and only the added raw reads may be corrupted. The minimum **fixed** number of anchor reads for zero, one, two, and three arbitrary errors is respectively **4, 7, 12, 15**. These numbers are not error budgets for a corrupted shear tape.

There are nine candidate first columns A=(0,43,149,202,101,178,89,172,86). Zero shear means C_(j+1)=R² C_j, so every raw site equals exactly one registered first-column bit. Conversely any multiplicity vector w=(w_0,...,w_7) is physically realizable using multiple distinct columns and choosing the registered time in each. The relevant distance is min over a≠b in A of sum_{i : bit i of a XOR b is 1} w_i. To correct e bad reads require distance at least 2e+1, by the ordinary disjoint-Hamming-ball criterion. In particular merely replicating a clean four-bit anchor e-dependent times can waste reads.

Exact optima are witnessed by these fixed vectors (bit 0 is least significant):
```
distance 1:  [1,1,1,0,1,0,0,0]
distance 3:  [1,1,1,1,1,1,1,0]
distance 5:  [2,2,2,1,2,1,1,1]
distance 7:  [2,2,2,2,2,2,2,1]
```
For unbounded budgets the optimal rate is four bits per allowed error plus a bounded offset. There are 28 distinct weight-four XOR masks, each coordinate in exactly 14. Summing their inequalities gives total reads ≥2d. Giving every coordinate ceil(d/4) reads gives total at most 2d+6. Equality at d divisible by four is achieved by equal multiplicities.

## Exact finite replay

The following JavaScript uses only the pinned list of first columns. The recursive loop enumerates all weak compositions of the tested total into eight parts. Feasibility is monotone in total, so only the total immediately below each displayed witness needs to be rejected.
```js
const A=[0,43,149,202,101,178,89,172,86];
const M=[...new Set(A.flatMap((a,i)=>A.slice(i+1).map(b=>a^b)))];
const bits=m=>Array.from({length:8},(_,i)=>(m>>i)&1);
const rows=M.map(bits), dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);
const eligible=(w,d)=>rows.every(r=>dot(r,w)>=d);
function exists(n,d,w=[]){
  if(w.length===7) return eligible([...w,n],d);
  for(let j=0;j<=n;j++) if(exists(n-j,d,[...w,j]))return true;
  return false;
}
const W=[[1,1,1,0,1,0,0,0],[1,1,1,1,1,1,1,0],
         [2,2,2,1,2,1,1,1],[2,2,2,2,2,2,2,1]];
W.forEach((w,i)=>{
  const n=w.reduce((a,b)=>a+b),d=2*i+1;
  if(!eligible(w,d)||exists(n-1,d))throw Error([n,d]);
});
const short=rows.filter(r=>r.reduce((a,b)=>a+b)===4);
if(short.length!==28 || short[0].some((_,i)=>short.filter(r=>r[i]).length!==14))
  throw Error("incidence");
```
The underlying move is the recurring four-vertex marked XOR read: keep disagreement masks with their supports rather than only their total weights, then cover the *supports* with the anchor schedule. The weight-four masks alone give the asymptotic price; the full mask bank proves the short protected-anchor optima.
