# Fault budgets at the lagged 1,784th Gilbreath append

On the genuine first 100,000 primes, the [preceding-height certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/da80947df07d5ffb3159b3c52a4455295a6b7bb9/research/gilbreath-rooted-previous-edge-height-staircase.md) protects 1,784 further positive even gaps at most 114, with only the final certificate audited here. Assuming the prior-stage certificate and its drain cutoffs are trusted, the last step still passes after:
- omitting the last **47** old parity observations, with no other faults;
- any e flagged erasures and b unspecified flipped bits with **2b+e≤14** (in particular, 7 flipped bits, or 14 erasures). This is a sufficient joint fault budget, not a claim of global optimality.

This applies the disjoint-observation-window method of [Heraclitus](https://github.com/eliottcassidy2000/math/blob/258deccae3dfdc241c2a90485aa8831e6a1a40fb/research/heraclitus-gilbreath-height-staircase-pascal-budget.md) to the final step at the next width, with a test for undetected flips as well. Cutoffs are not recomputed from corrupted bits.

## Proof

Use the old binary right edge A, read in zero-based depth order from its right end. At width j=1783 the lagged test needs at least one odd value in the new tail corresponding to observations A[99850:] and at least 56 in the new tail corresponding to A[98067:]. The latter also discharges all shallower demands. The old observation vector has length 99902.

For any contiguous observation subinterval, apply the [exact Pascal suffix minimum](https://github.com/eliottcassidy2000/math/blob/6bf79d0506e8a8086d15c32da1e54e06acf29e72/research/fermat-gilbreath-exact-pascal-suffix-weight-dyadic-recursion.md) to the corresponding current interval of length (number of observations)+j. The constraints are exactly the j-fold adjacent XOR. Any feasible current full row restricts to a candidate for each interval. This proves a lower bound on the full tail, not a sum across intervals. In particular, a nonzero observation forces positive weight.

At the first cutoff there are 23 old ones, the earliest at 99854. Keeping just through that bit suffices since the second cutoff is already certified by [98067,98183). Dropping 48 entries instead leaves only zeros after the first cutoff, so the positive-weight test at that cutoff cannot be certified from the remaining observations alone. This sharpness is for the stated cutoff test, not for the mathematical extension.

At the second cutoff the following 15 disjoint old observation windows each certify weight at least 56:

    [[98067,98183],[98183,98290],[98290,98412],[98412,98528],[98528,98646],[98646,98775],[98775,98906],[98906,99021],[99021,99146],[99146,99268],[99268,99378],[99378,99481],[99481,99597],[99597,99720],[99720,99838]]

A window with an erasure is ignored. Claim the inequality only if more than b of the remaining windows individually pass, which guarantees an unfalsified one. At least 15−e−b windows pass on the stated data, so 2b+e≤14 suffices. At the first cutoff the same argument applies with 23 indivisible single-bit witnesses. Windows may overlap on the *new* row; only their old read coordinates must be disjoint, since the test uses a clean witness rather than adding weights.

These findings are separate from [deep three-block Pascal mass](https://github.com/eliottcassidy2000/math/blob/f99ad96caf38081f63f8b14036f90e7718ae42f3/research/gilbreath-deep-three-block-pascal-and-finite-phase-lemma.md) or [unconditional divergence](https://github.com/eliottcassidy2000/math/blob/7860fadcb3221dc18d14f52fc2439b936651ba24/research/gilbreath-prime2-right-edge-odd-budget-diverges-unconditionally.md). Neither quantitative control of the next true prime gap nor indefinite renewal follows.

## Archive draws

- [Aliquot chain two-address check](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/aliquot_power_124_20261026/chains/check.py): preserving the dyadic address and odd core distinguishes truncation of the high index from arbitrary deletion.
- [Petersen and Möbius-ladder mixed cut audits](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/research/petersen-mobius-ladder-mixed-cut-budgets.md): in a disjoint bank, a bad physical report contaminates one local test, not all tests.
- [Repeated step across runner phase cells](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/01-canon/theorems/THM-2431-repeated-step-rounding-exclusion-of-guard-top-zero-blocker-types.md): keeping a fixed physical label is load-bearing. Here the fixed input-label intervals, not information averaged over them, give fault isolation.

## Replay

```js

function primeEdge(N){
 const flag=new Uint8Array(1500000),p=[];
 for(let i=2;i<flag.length&&p.length<N;i++)if(!flag[i]){
  p.push(i);if(i*i<flag.length)for(let j=i*i;j<flag.length;j+=i)flag[j]=1;
 }
 const a=Int32Array.from(p.slice(2),(x,i)=>(x-p[i+1])/2),K=Math.max(...a),l=a.length;
 let n=l,pre=[],d=0;
 for(;;){
  if(a[0]>1)throw Error('existing left edge');
  let m=0;for(let j=0;j<n;j++)m=Math.max(m,a[j]);
  if(m<=1)break;
  pre.push(a[n-1]);for(let j=0;j<n-1;j++)a[j]=Math.abs(a[j]-a[j+1]);n--;d++;
 }
 const bin=Uint8Array.from({length:n},(_,i)=>a[n-1-i]);
 for(let b=1;b<n;b*=2)for(let i=0;i<n;i++)if(i&b)bin[i]^=bin[i-b];
 return {N,end:p.at(-1),K,bin,depth:d,pre};
}

function pas(a){for(let b=1;b<a.length;b*=2)for(let i=0;i<a.length;i++)if(i&b)a[i]^=a[i-b];}
function cost(c0,c1,j){
 if(j===c0.length)return c0.reduce((a,b,i)=>a+Math.min(b,c1[i]),0);
 if(!j)return c0.reduce((a,b)=>a+b,0);
 let n=c0.length,h=n/2,o=new Int32Array(h),p=new Int32Array(h);
 if(j<=h){for(let i=0;i<h;i++){o[i]=c0[i]+c0[i+h];p[i]=c1[i]+c1[i+h];}}
 else{for(let i=0;i<h;i++){o[i]=Math.min(c0[i]+c0[i+h],c1[i]+c1[i+h]);p[i]=Math.min(c0[i]+c1[i+h],c1[i]+c0[i+h]);}}
 return cost(o,p,j<=h?j:j-h);
}
function exact(A,j){
 const a=A.slice();pas(a);const b=new Uint8Array(a.length+j);b.set(a,j);pas(b);
 let Q=1;while(Q<j)Q*=2;const c0=new Int32Array(Q),c1=new Int32Array(Q);
 for(let i=0;i<b.length;i++)(b[i]?c0:c1)[i%Q]++;
 return cost(c0,c1,j);
}


function robustness(N,j,K1,q1,q2) {
 const {bin}=primeEdge(N);const slots=[];for(let t=q1;t<bin.length;t++)if(bin[t])slots.push(t);let start=q2,windows=[];
 while(start<bin.length&&exact(bin.slice(start),j)>=K1){
 let lo=start,hi=bin.length;while(lo+1<hi){let mid=Math.floor((lo+hi)/2);if(exact(bin.slice(start,mid),j)>=K1)hi=mid;else lo=mid}
 windows.push([start,hi,exact(bin.slice(start,hi),j)]);start=hi;
 }
 return {N,j,K1,q1,q2,slots,windows,n:bin.length,firstSufficientTruncation:Math.max(slots[0]+1,windows[0][1])};
}
const r=robustness(100000,1783,56,99850,98067);
if(r.windows.length!==15||r.slots.length!==23||r.firstSufficientTruncation!==99855||r.n!==99902)throw Error(JSON.stringify(r));
console.log(r);
```
