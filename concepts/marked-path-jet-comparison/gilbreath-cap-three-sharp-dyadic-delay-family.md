# An exact dyadic delay at cap three

Let v=(v_0,…,v_{k-1}) be an exit diagonal, with one unread bit b applying u_{-1}=b and u_i=|u_{i-1}−v_i|. Take v=(3,1,…,1) with k≥2. Its shortest failing word is **exactly** 2^{ceil(log2 k)}−1, and the only shortest word is all zeros. More strongly, a 1 before that deadline makes the state permanently terminal-safe. This gives an unbounded family with delay larger than the [sharp cap-two delay k−1](https://github.com/eliottcassidy2000/math/blob/b6f3e8276bff43cc9ca99ede51eda0dbbc18e6a7/research/hardy-gilbreath-terminal-only-cap-two-exact-suffix.md) except at dyadic k.

## Why this works

Extend the row infinitely to the right just to write the same formulas at all k; the first k entries are unaffected by this extension. After t zero inputs the parity of entry i is [i & t = 0]. Indeed, parity takes the inclusive XOR prefix at every zero, so its generating series after t zeros is (1+z)^{−(t+1)} and Lucas gives the disjointness test.

At every **even** time t, the first entry remains 3, all other entries are binary, and entry 1 is 1. This is true initially. Let 2^r be the second positive i for which i & t = 0, equivalently the smallest power of two ≥2 whose bit in t is zero. Applying a zero leaves the first entry 3, creates a run of 2s at indices 1,…,2^r−1, and gives 1 at index 2^r. It leaves a binary tail thereafter: the first positive 1 in the old row sends 3 to 2, the second 1 sends 2 to 1, and all unmarked old entries between them were zero. On the following zero, the scan starts at 3 and outputs 1 throughout that run of old 2s; the rest stays binary. This proves the induction.

Consequently a zero-only trajectory fails exactly at odd times t+1 when 2^r≥k. The first is t+1=2^{ceil(log2 k)}−1: the earlier even clock t must have every bit 1, …, ceil(log2 k)−1 set. For intervening words, consider their first 1 before the zero-only failure. At an even old time, 1 changes the 3 to 2 and then gives 1 at index 1, after which everything is binary. At an odd old time with no failure yet, the whole odd-length 2-run and the next 1 lie in the retained row. The new first 2 is followed by 0,2,0,…,0 across the run, then by 1 and a binary tail. In either case this is a cap-two row whose rightmost nonzero is 1, so Hardy's test makes it permanently safe.

## Finite census, distinct from the theorem

An exhaustive reverse BFS shows this delay is also the **largest among all cap-three rows for widths 2–11**. I do not have an all-width upper bound for arbitrary cap-three rows. For k=1,…,11 the counts of universally terminal-safe cap-three rows are
`2, 5, 15, 59, 218, 909, 3741, 15255, 60225, 242638, 976599`.
This includes the empty suffix as a test. It is a finite-state result, not a prime-specific terminal bound.

This combines the [one-sided Pascal coefficient scan](https://github.com/eliottcassidy2000/math/blob/477f258eafd85c4ea0170b9d96a792a446da41e2/research/cauchy-gilbreath-omission-parity-transposed-pascal-theorem.md), [unequal dyadic lane clocks](https://github.com/eliottcassidy2000/abstract-structures/blob/953801e33ab0a122951d624e700b3fa33427cc9a/concepts/marked-path-jet-comparison/gilbreath-pascal-unequal-dyadic-defect-radii.md), and the [full-exit Young staircase intertwining](https://github.com/eliottcassidy2000/math/blob/8b0114214271e1106387a898f2ed0789f6bc6fbf/research/weil-gilbreath-empty-cut-is-universal-binary-suffix.md). Parity gives the positions of the first and second 1s that arrest the integer high run, rather than purporting to detect height 2 directly.

```js
function safe(cap,k){
 const B=cap+1,N=B**k,P=Array.from({length:k},(_,i)=>B**i);
 const lab=new Uint8Array(N),prev=[new Int32Array(N).fill(-1),new Int32Array(N).fill(-1)],nxt=[new Int32Array(N),new Int32Array(N)],Q=new Uint32Array(N);let n=0;
 for(let s=0;s<N;s++){if(Math.floor(s/P[k-1])>1){lab[s]=1;Q[n++]=s;}
 for(let b=0;b<2;b++){let u=b,j=0;for(let i=0;i<k;i++){u=Math.abs(u-Math.floor(s/P[i])%B);j+=u*P[i];}nxt[b][s]=prev[b][j];prev[b][j]=s;}}
 let max=0;for(let t=0;t<n;t++){for(let b=0;b<2;b++){for(let u=prev[b][Q[t]];u>=0;u=nxt[b][u])if(!lab[u]){lab[u]=lab[Q[t]]+1;Q[n++]=u;max=Math.max(max,lab[u]-1);}}}
 return {lab,sa:N-n,max,P};
}
const counts=[2,5,15,59,218,909,3741,15255,60225,242638,976599];
for(let k=1;k<=11;k++){
  const r=safe(3,k), v=3+r.P.slice(1).reduce((a,b)=>a+b,0);
  const expected=2**Math.ceil(Math.log2(k))-1;
  if(r.sa!==counts[k-1]||r.max!==expected||r.lab[v]!==expected+1)
    throw Error([k,r.sa,r.max,r.lab[v]]);
}
```
