# Price each aligned Pascal slot in its exact XOR word metric

The [sheared support certificate](gilbreath-sheared-pascal-support-certificate.md) counts nonzero slots and the [motif proof](https://github.com/eliottcassidy2000/math/blob/b0f10fc2b1fc74566962aef05f40f3175698941f/research/gilbreath_borrow_aligned_lucas_pulse_multiplicity_20261214.md) gives a strong inexpensive bound for wide phase words. For few retained phases there is an exact *slotwise* word metric. This is the finite-bank analogue of retaining named mixed supports in [independent fold descent](fold-cube-all-face-product-descent.md): only the marks producible by one pulse are unit-cost. It is not an identification of the two algebras.

As in the sheared certificate, let n≥P(2M+1)+r, with dyadic P,M and 0≤r<P, set s=n mod P, and let W=P-r. Order the retained columns by y_h=(s-1-r-h) mod P for 0≤h<W. A pulse with shift e=d+1, 0≤d≤r, and low submask j has low argument exactly r+h-d in this order, no wrap. After the shear and the high-row Pascal transform, its surviving word at its one high slot is therefore (1[j⊆r+h-d])_h. This explicit bank does not depend on s. It spans the whole word space: at d=r the masks j=0,…,W−1 give a triangular incidence matrix with unit diagonal. Compute the shortest XOR word lengths from zero by BFS on the W-bit cube. This is the four-vertex duad XOR read with the ordered phase locations retained, not a count of changed bits. Two or more pulses may be needed even if a slot is nonzero only once.

For each shear phase and candidate aligned block, sum the exact word lengths of its M slots. A pulse can only pay into one slot. Thus the minimum T of these sums gives H≥T−r−1 odd skipped siblings on every path to the newest r+1 raw gaps. “Exact” concerns the finite bank and word in one slot; we do not claim the minimizing decompositions across slots assemble to a legal route.

| P | M | r | Bank size | T | toll | n at least |
|---:|---:|---:|---:|---:|---:|---:|
|16|1024|3|48|3352|3348|32787|
|16|1024|7|58|1959|1951|32791|
|32|1024|19|147|2465|2445|65587|
|32|1024|23|73|1859|1835|65591|
|64|1024|55|73|1859|1803|131191|

The first row and the [first-failure collar](gilbreath-first-failure-terminal-collar.md) force a prime gap of at least 6,700 among the newest four gaps if the last earlier black depth was at most three, once n≥32,787. This is from 32,784 prime signs and applies to every later depth under that last-black condition.

Replay instructions: take the packed per-column transforms C[y][w] from the [support card](gilbreath-sheared-pascal-support-certificate.md), before its final support minimization. Keep the same sieve and window indexing. Replace its final minimization by the following.
```js
function exactCost(C,P,M,r){
 const W=P-r,bank=new Set();
 for(let d=0;d<=r;d++)for(let j=0;j<P;j++){
   let g=0;for(let h=0;h<W;h++)if((j&(r+h-d))===j)g|=1<<h;
   if(g)bank.add(g);
 }
 const costs=new Int16Array(1<<W).fill(-1),q=[0];
 costs[0]=0;
 for(let i=0;i<q.length;i++)for(const g of bank){
   const x=q[i]^g;if(costs[x]<0){costs[x]=costs[q[i]]+1;q.push(x);}
 }
 let T=Infinity;
 for(let s=0;s<P;s++)for(let w=0;w<=M;w++){
   const words=Array(M).fill(0);
   for(let h=0;h<W;h++){
     const y=(s-1-r-h)&(P-1);
     let x=C[y][w+(y<s-r?1:0)];
     for(let k=0;k<M;k++,x>>=1n)if(x&1n)words[k]|=1<<h;
   }
   T=Math.min(T,words.reduce((a,b)=>a+costs[b],0));
 }
 return {T,toll:T-r-1};
}
```
For large collars the local metric is exponential in W, so retain the motif test or use projections onto short named phase intervals instead.
