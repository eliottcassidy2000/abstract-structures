# Exact one-error pricing for joint path parity reads

[Four-flag path packing](gilbreath-four-flag-path-mask-packing.md) optimizes noiseless reads. Here a **fixed** bank must correct one arbitrary wrong bit (equivalently, withstand any two erased bits), and one may not read the same slot twice. The result holds for arbitrary joint mask vectors and arbitrary nonnegative read prices, on a path of supplied prime-label bits and adjacent half-gap differences. These are arbitrary binary input parameters for the lower bound, not an independence model of actual primes.

Let v_i be the joint target mask of label i. Call i *used* when v_i is nonzero. Buy a unary read at i or a difference read on an edge (i,i+1). For an interval I the weight of its flip is the number of bought labels in I plus the number of bought edges crossing its boundary. Such a flip changes the output iff XOR_(i in I) v_i is nonzero. Any perturbation decomposes into separated intervals; measurement weights add and if the output changes, at least one interval changes it. Thus the exact target distance is the minimum of those interval weights, and one error is correctable iff this is ≥3.

## Distance three: mandatory buys, then guarding the ends

At any used site its singleton flip has weight at most 3, so its unary read and **both** adjacent difference reads are mandatory. A used endpoint is impossible without an extra guard site; on an infinite tape one unused site at each outer end suffices.

After buying the mandatory reads, partition the bought edges into connected components (ignore those with no used site). In the final bank each component with used sites needs a bought unary anchor *strictly before its first used site* within that component, and another *strictly after its last*. Necessity: flip the interval from the component's left boundary through its first used site. This changes the target and has only one possible purchased boundary edge. Without an outer anchor its weight is at most 2. The right side is the same. Sufficiency: for a target-changing interval inside a component, if both its boundary edges are bought, any used vertex supplies the required third read. If one or both sides reach the component boundary, the respective outer anchors supply the missing reads. For a general interval intersecting several components it suffices to use one intersection whose XOR is nonzero; no selected edge connects it to the other components.

The cheapest completion is now independent across the gaps separating mandatory components:
- **Connect:** buy all unbought gap edges and require no anchor inside that gap.
- **Separate:** choose two distinct guard sites in the unused gap, in ascending order. Price the purchase of each anchor and the edge path connecting it back to its own component. The two paths must not meet. Minimize by a prefix minimum scan over possible left guards and then their possible right guards. At the two outer tails minimize a single guard-plus-path.
The conditions involve only the nearest used endpoints. One option per gap is enough, and constructing the resulting bank is linear in path length. This is an optimization for the one-error threshold, not an arbitrary-error weighted optimizer.

With unit prices the formula is
`#used labels + #mandatory edges + 2 + sum_g min(g,2)`
if at least one site is used and both outer guards are available. The sum is over gaps between consecutive mandatory components, with g the number of still-unbought edges separating them. In particular join across one missing edge, and either option ties across two. For the [four penultimate flags](https://github.com/eliottcassidy2000/math/blob/e6d20881352d472156589ffe0f08999fd42e9d82/research/gilbreath_first_penultimate_joint_four_flag_read_cost.md), the exact one-error counts at k=11,13,27,127 are **26,35,50,16**, compared with noiseless 9,12,17,5. No integer gcds, borrow marks, or wall values are recovered by this parity code.

The interval-distance rule is the path analogue of the [Petersen contact weakest-cut test](https://github.com/eliottcassidy2000/math/blob/49f29cb07d5f149072c9b72b319537240d5356bf/research/heraclitus_petersen_contact_exact_fault_budgets_cyclic_banks.md). It does not identify those two hosts. Exhaustive subsets checked all 126 used-site masks with guarded path lengths 3 through 8 and deterministic nonzero vector labels on used sites.

```js
function predicted(mask){const N=mask.length,V=[],edge=new Set();for(let i=0;i<N;i++)if(mask[i]){if(i===0||i===N-1)return Infinity;V.push(i);edge.add(i-1);edge.add(i);}if(!V.length)return 0;
 let C=1,save=0;for(let j=1;j<V.length;j++){let g=V[j]-V[j-1]-2;if(g>0){C++;save+=Math.max(0,2-g);}}return V.length+edge.size+2*C-save;}
function brute(mask){const N=mask.length,M=2*N-1,V=[];for(let i=0;i<N;i++)for(let j=i,x=0;j<N;j++){x^=mask[j];if(x){let v=((1<<(j-i+1))-1)<<i;if(i)v|=1<<(N+i-1);if(j<N-1)v|=1<<(N+j);V.push(v)}}let best=Infinity;
const cnt=x=>{let t=0;for(;x;x&=x-1)t++;return t;}; for(let q=0;q<1<<M;q++){const c=cnt(q);if(c<best&&V.every(v=>cnt(v&q)>=3))best=c;}return best;
}
for(let N=3;N<=8;N++)for(let s=0;s<2**(N-2);s++){
 let mask=Array.from({length:N},(_,i)=>i&&i<N-1&&(s>>(i-1)&1)?1+(i%3):0);
 if(predicted(mask)!==brute(mask))throw Error(JSON.stringify(mask));
}
for(const k of [11,13,27,127]){
 const n=k+1, mask=Array(n+4).fill(0);
 for(const [i,t] of [0,1,k,k+1].entries())
   for(let j=0;j<=t+1;j++)if((j&(t+1))===j)mask[j+1]^=1<<i;
 console.log(k,predicted(mask));
}
```
