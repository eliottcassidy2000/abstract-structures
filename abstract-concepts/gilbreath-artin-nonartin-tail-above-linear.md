# The growing likelihood wheel above the linear scale vanishes on average

Use the [two-tail geometry](https://github.com/eliottcassidy2000/math/commit/e49e0edd6fa2bc70a44824a95a5cb80e9ae5b5fc), the [uniform cutoff above the quadratic scale](https://github.com/eliottcassidy2000/abstract-structures/commit/019b9a41f2a93d92c206ad9ab75fc1bc162fe652), and the [fixed-wheel covariance law](https://github.com/eliottcassidy2000/abstract-structures/blob/847cc276ecd4b29691c32475f2e5edfcfda6c9db/abstract-concepts/gilbreath-reused-edit-wheel-covariance.md). Passing the Artin veto and the jump in local likelihood at a non-Artin prime are separate observations.

**Theorem.** Sample uniformly from all two-tail shapes at cap 2^k, before applying the wheel. For non-Artin odd primes p, let R_p be the relative local likelihood used in the uniform-tail card. Then
```
E sum_(p>k, non-Artin) |log R_p| ≪ log log k / log k.
```
It follows that the entire band above k can be removed in conditional mean on any subbank of fraction ≫(log k)^(-c) for fixed c<1. In particular this applies with the Artin-admissible subbank under the [Hooley hypothesis and peer two-tail counting asymptotic](https://github.com/eliottcassidy2000/math/commit/570e1c10b8e2c866aa09acb7e0e1a9623540221d): its exponent is 2δ<1. This does not remove the middle band below k or establish a prime-occurrence estimate.

## Two offsets, two different reasons

Write U=8u−4, V=U+2z, where 0≤u≤k−3 and z runs over the first L(u)=k+u(u+1) positive odd integers. There are ≍k³ shapes and at most O(k²) choices per u. Let S_p be the residue set of the k−1 unchanged negative powers of two; |S_p|≤k−1 and |S_p|≤(p−1)/2. Applying the log expansion from the uniform-tail card, now for p>k, gives
```
|log R_p| ≪ k/p² + (1[U∈S_p] + 1[V∈S_p∪{U}])/p.
```
The deterministic first term sums to O(1/log k) using the elementary upper bound π(x)≪x/log x and summing geometric prime ranges. Primes above k² contribute O(1/log k) uniformly by the earlier product-of-differences argument. It remains to consider k<p≤k².

For **V**, at fixed u its step is 4 and hence invertible modulo p. Every residue is represented at most L(u)/p+1 times. Summing over u bounds the mean hit probability by O(k/p+1/k), which contributes O(1/log k) to the weighted sum.

For **U**, treating the linear interval as uniform modulo p would be invalid here. Instead divide U by 4. Except for u=0, its values are positive **odd** integers at most 2k. A collision is a visit by the consecutive negative doubling orbit to one of those odd representatives. If it visits an odd a≤2k, then the next s iterates equal the integers 2a,4a,…,2^s a as long as 2^s·2k < p. These are even and cannot be another hit. Thus for p>4k, hit times on the unchanged prefix are separated by at least a constant times 1+log(p/k). The number of distinct hit values is at most the number of visits, and each matches just one u. After weighting each u by its O(k²) shape count, the hit probability is
```
O(1/(1+log(p/k)) + 1/k).
```
The extra 1/k also covers u=0. Sum in the bins e^j k<p≤e^(j+1)k: the reciprocal prime mass in a bin is O(1/(log k+j)). Up to j≈log k the weighted total is O(log log k/log k). The bounded number of bins near p=k are harmless by the same prime upper bound. This uses the odd phase of the first offset, not an equidistribution conjecture for short pieces of a doubling orbit.

Finally, the conditional expectation of a nonnegative random variable is bounded by its unconditional expectation divided by the conditioning event's probability. With c<1, (log k)^(c−1)log log k tends to zero. The use of GRH is only to supply the stated density of the full passing subbank for that application, not to prove the unconditioned estimate.

## Diagnostics

An interval-counting replay computes the unconditioned absolute one-edit log contributions on k<p≤k² without scanning every shape. It is a finite diagnostic, not a proof of the asymptotic.

```js
function diagnostic(k){
 const max=k*k,is=new Uint8Array(max+1), ns=Array.from({length:k-2},(_,u)=>k+u*(u+1));
 const N=ns.reduce((a,b)=>a+b,0);let first=0,terminal=0,conditionalU=0;
 for(let p=2;p<=max;p++){
  if(is[p])continue;
  if(p*p<=max)for(let x=p*p;x<=max;x+=p)is[x]=1;
  if(p<=k||p===2)continue;
  let a=2,h=1;while(a!==1){a=a*2%p;h++;}
  if(h===p-1)continue;
  const S=new Set();let x=8%p;for(let j=0;j<k-1;j++){S.add(p-x);x=x*2%p;}if(S.size!==Math.min(h,k-1))throw Error('prefix');
  const m=p-S.size,inv4=p%4===1?(3*p+1)/4:(p+1)/4;
  const old=[...S].map(a=>a*inv4%p);
  const c0=-Math.log1p(-1/p),c1hit=c0;
  for(let u=0;u<ns.length;u++){
   let L=ns[u],U=(8*u-4+p)%p;
   const oldU=S.has(U),m2=m-(+!oldU),shift=((2*u-1)%p+p)%p;
   let bonus=0;
   for(const a of old){const v=(a-shift+p)%p;if(v<L)bonus+=Math.floor((L-1-v)/p)+1;}
   if(!oldU){const v=(U*inv4%p-shift+p)%p;if(v<L)bonus+=Math.floor((L-1-v)/p)+1;}
   const miss=Math.abs(Math.log1p(-1/m2)+c0);
   terminal+=(bonus*c1hit+(L-bonus)*miss)/N;
   first+=L*Math.abs((oldU?0:Math.log1p(-1/m))+c0)/N;
  }
 }
 return {k,N,first,terminal};
}
for(const k of [16,32,64,128]) console.log(diagnostic(k));
```
