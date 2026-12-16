# First split between exact-order and unrestricted antipodal erasure menus

Keep the primitive trace and rank for complex rank-two factors, of order dividing m=2n. The [antipodal classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/68653e27255034ab8b592e055bc9ac987bddc765/sources/artin-complex-rank-two-retained-primitive-antipodal-fibers.md) gets the size of a fiber for a fixed erasure menu. There is a separate optimization problem when we only know the maximum permitted number b of erased reads. For the largest fiber over all such menus, take
```
filtered divisors:    d | n with τ(d) ≥ τ(n) − b
order-dividing:      n / min(filtered d)
exact order:         φ(n) / min(filtered φ(d)).
```
Here “order-dividing” means order dividing m. The two minima need not be supplied by the same divisor.

The **first split**, in order m, is at m=77,616 (n=38,808). For budgets 45, 46 and 47, the least divisor is 1,764, while the least totient is 480 at divisor 1,848. At budget 45, the first menu gives a 22-pair fiber but only 20 exact-order pairs; the second gives 21 pairs, all of exact order in each of its 480 populated fibers. The first-divisor menu uses 45 erasures. The totient-optimal menu needs only 40. Thus maximizing candidates before imposing exact order can pick the wrong observer even when there is extra erasure budget to spare.

## Why the two optimizations are exact

All nontrivial fibers consist of antipodal pairs since the trusted primitive trace uniquely determines a non-antipodal pair. If the surviving even reads are 2e and g is the gcd of their e labels (including e=n), then d=n/g indexes the fiber by its residue modulo d. Each populated fiber has n/d labels, or φ(n)/φ(d) unit labels if we require exact order. Necessarily every e not divisible by g was erased, so at least τ(n)−τ(d) erasures were used. Conversely erasing just those even reads and keeping all odd reads attains that gcd, because the even read at e=g remains. This proves both expressions without making any assumption on how an adversary chooses the erasures. The sieve below verifies the first strict disagreement of minimizing choices across all earlier n and all budgets.

There are infinitely many splits: multiply 38,808 by any prime ℓ>1,848 and set the budget to τ(ℓ·38,808)−27. A candidate containing ℓ is larger than 1,848 and has totient at least ℓ−1>480, so the old two optimizers remain preferred. This is a finite cyclic trace calculation, not a global Artin realization.

```js

const N=38808, phi=Int32Array.from({length:N+1},(_,i)=>i);
const D=Array.from({length:N+1},()=>[]);
for(let d=1;d<=N;d++){
 if(d>1&&phi[d]===d)for(let a=d;a<=N;a+=d)phi[a]-=phi[a]/d;
 for(let a=d;a<=N;a+=d)D[a].push(d);
}
const hits=[];
for(let n=2;n<=N;n++){
 const A=[], B=[];
 for(const d of D[n]){
  const t=D[d].length;
  A[t]??=d;
  if(B[t]===undefined||phi[d]<phi[B[t]])B[t]=d;
 }
 let d=n,e=n;
 for(let t=D[n].length;t>=1;t--){
  if(A[t]!==undefined&&A[t]<d)d=A[t];
  if(B[t]!==undefined&&phi[B[t]]<phi[e])e=B[t];
  if(phi[e]<phi[d])hits.push([n,D[n].length-t,d,e]);
 }
}
if(JSON.stringify(hits)!==JSON.stringify([[38808,45,1764,1848],[38808,46,1764,1848],[38808,47,1764,1848]]))throw Error("census");
if(phi[N]!==10080||phi[1764]!==504||phi[1848]!==480)throw Error("example");

```
