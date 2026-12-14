# Partial least-factor coverage has a Gaussian, not stable, fluctuation law

The [many-mark packing law](https://github.com/eliottcassidy2000/math/blob/704ab52e3611c46bdfd2ca5c5a75d9e50e026335/research/hardy_gilbreath_anchor_packing_many_mark_pareto_limit_20261214.md) and [exact rounding](https://github.com/eliottcassidy2000/math/blob/2c69966060e015f26b71337eafedc0d8db1a660e/research/heraclitus_gilbreath_pareto_anchor_exact_rounding_20261214.md) require covering **every** furnished mark. With a fixed number of anchors, one can instead optimize how many supplied marks to certify. The optimum has a different scale and limit law.

## Sharp deterministic loss from splitting the product budget

For any positive item weights, sorted increasingly, write m for the largest prefix whose sum is strictly less than bC. Let M be the largest number packable into b bins of load strictly less than C. Then
```
0 ≤ m−M ≤ b−1.
```
The volume bound gives M≤m because any m chosen items weigh at least the m cheapest. If m<b, the lower bound is trivial. Otherwise remove the b−1 largest items of the prefix. Let y be the largest remaining item. The removed weight is at least (b−1)y, so the retained sum is strictly below bC−(b−1)y. In particular y<C, since the original m items included b items of size at least y. Pack the retained prefix in sequence, opening a bin only when the next item would not fit in the current bin. If bin b+1 opens on an item of size t≤y, each of the b previously opened bins closed when an item of size at most y failed to fit. More precisely, the b forcing items have total at most (b−1)y+t; the closed loads are at least bC minus this sum. Adding the new item t makes the packed total at least bC−(b−1)y, a contradiction. Thus b bins suffice. Equality in the loss bound is possible: at C=4b take 2b−1 items of weight 2b+1. The aggregate fits, but only one item fits in a bin, giving m−M=b−1.

Applied to pairwise coprime composite labels, weights are logarithms of their least prime factors. A target-conditioned anchor can be replaced by the product of the least factors of its assigned labels, reducing its size. Conversely one anchor with cap H^C can cover an assigned set only if it is divisible by one distinct factor per label, and their least-factor product is then below that cap. Thus the weight lemma gives an exact additive error bound for that arithmetic packing model.

## Fixed anchor count b, cap H^(λk), and the partial coverage CLT

In the [fixed-menu prime-sieve limit](https://github.com/eliottcassidy2000/abstract-structures/blob/ded2fcaad761e60de94119ad0a034341b1cbd28c/abstract-concepts/gilbreath-prime-launch-least-factor-pareto-marks.md) the normalized log weights Y_i are independent standard Pareto, with support [1,∞) and tail 1/y. Fix b≥1 and λ>0, then let k grow in this limiting model, with b bins of capacity C=λk each. Put t=exp(bλ), q=1−1/t and
```
σ² = Var[(1−Y/t)1{Y≤t}]
   = 1−t^(−2)−2 log(t)/t − [1−(1+log(t))/t]².
```
Then M/k→q in probability and (M−kq)/sqrt(k) converges to the mean-zero Gaussian of variance σ². This is an **unconditional** partial-coverage statement within the rough-corridor model; it does not condition on all k fitting.

Indeed E[Y 1{Y≤t}]=log t equals the total budget per item. Let N_t and S_t be the sample count and total at or below t. The empirical cutoff for the largest aggregate-feasible prefix m tends to t: the sums below t−ε and t+ε lie on opposite sides of the budget with high probability, by the law of large numbers. The unused aggregate budget is bounded in probability by the next item size. Since every item has weight at least one, |m−N_t|=O_p(sqrt(k)) using the finite variance of S_t. All items in the adjustment have sizes t+o_p(1), so
```
m = N_t + [bλk−S_t]/t + o_p(sqrt(k)).
```
This gives the usual iid bounded-variable central limit theorem with the displayed variance. The deterministic additive gap b−1 transfers it to actual packing. For b=2, λ=1/2 the limiting fraction is about 63.21%, variance 0.05908 on the sqrt(k) scale. The replay tests 1,800 integer packings, sharp examples, and separately simulates the aggregate fluctuation (not an arithmetic test).

These are iterated limits: for each fixed menu the prime limit is first, then k varies. This is target-conditioned partial packing, not an advance bank that must cover every possible launch and not a statement about the full Gilbreath-selected address set.

## Three archive connections

- [Keller numerical grade factorization lengths](https://github.com/eliottcassidy2000/math/blob/48abf9f076bf48c68a41a03f54498b392d65be9c/01-canon/theorems/THM-3541-keller-grade-monoid-factorization-lengths-and-elasticity.md): numerical packing counts and actual compositional witnesses can differ; here the difference is paid by a sharp finite trimming rule rather than ignored.
- [Rational Collatz coverage charts](https://github.com/eliottcassidy2000/math/blob/79e9966a60df4a22b8d8ac619a3d2d3cd6de03f9/05-knowledge/results/anchor_coverage_refinement_20261004.md): compute how much a budget can cover, rather than requiring an entire collection to fit; the word-level certificate and its aggregate coverage remain separate.
- [Ground-state tournament moment compression](https://github.com/eliottcassidy2000/math/blob/149bbef69be7cf227f0cc2f98f9a11ec5ee5a462/05-knowledge/results/session279_interval_tightening_20261112/cross/PROOF.md): remove the common contribution before taking fluctuations. Here trimming at the budget cutoff produces the bounded score (1−Y/t) on the accepted tranche, not the heavy-tail fluctuation of the full sum.

```js
let seed=197;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+0.5)/4294967296;
function volume(x,C,b){
 let s=0,m=0;for(const v of x){if(s+v>=b*C)break;s+=v;m++;}return m;
}
function pack(x,C,b){
 const load=Array(b).fill(0);
 function put(i){
  if(i<0)return true;
  for(let j=0;j<b;j++){if(j&&load.slice(0,j).includes(load[j]))continue;
   if(load[j]+x[i]>=C)continue;
   load[j]+=x[i];if(put(i-1))return true;load[j]-=x[i];
  }return false;
 }
 return put(x.length-1);
}
function next(x,C){let n=0,z=0;for(const w of x){if(w>=C)return Infinity;if(!n||z+w>=C){n++;z=0;}z+=w;}return n;}
let cases=0;
for(let i=0;i<1800;i++){
 const b=1+Math.floor(random()*4),C=2+Math.floor(random()*15),x=Array.from({length:1+Math.floor(random()*10)},()=>1+Math.floor(random()*20)).sort((a,b)=>a-b);
 const v=volume(x,C,b),l=Math.max(0,v-b+1); let h=v;while(!pack(x.slice(0,h),C,b))h--;
 if(h<l||next(x.slice(0,l),C)>b)throw Error("finite gap");cases++;
}
for(let b=1;b<=6;b++){const x=Array(2*b-1).fill(2*b+1),C=4*b;if(volume(x,C,b)!==2*b-1||!pack(x.slice(0,b),C,b)||(b>1&&pack(x.slice(0,b+1),C,b)))throw Error("sharp");}
const b=2,lambda=.5,T=Math.exp(b*lambda),mu=1-1/T;
const vari=1-1/T**2-2*Math.log(T)/T-(mu-Math.log(T)/T)**2;
const ans=[];
for(const k of [256,1024,4096]){
 let s=0,s2=0;
 for(let i=0;i<600;i++){const x=Array.from({length:k},()=>1/random()).sort((a,b)=>a-b),M=volume(x,k*lambda,b),v=(M-mu*k)/Math.sqrt(k);s+=v;s2+=v*v;}
 ans.push([k,s/600,s2/600-(s/600)**2]);
}
console.log({cases,mu,vari,ans});
```
