# An actual-prime Pascal tail profile

For every right edge at or beyond the prime **151,420,231**, the following are lower bounds on the number of odd half-gap drivers at depths at least T. The prefix contains exactly 8,519,679 half-gaps from 3, and the lower bounds apply even after arbitrary positive integer half-gaps are appended.

| T | Odd drivers at or beyond T | Minimizing reduced phase (s,q) |
|---:|---:|:---|
| 8517200 | 747 | (120,11) |
| 8517456 | 662 | (61,13) |
| 8517600 | 604 | (11,5) |
| 8517750 | 562 | (206,5) |

The first row strengthens the [one-block 737 cut](https://github.com/eliottcassidy2000/math/blob/2b1c90191df149dcf4e0fc7d21461b2e31daa854/research/gilbreath-prime2-sparse-shifts-tail-cutoff-8516016.md) both in depth and mass. All four rows work with P=256, h=9, D=8517120. The numbers are exact minima for the reduced parity equations, not claims of attainment by integers or primes. Separately, the actual prefix through **628,057** (51,199 half-gaps) already forces one odd driver in every residue class mod 2048 on every later right edge, and hence at least 2048−T odd drivers at depth at least T for 0≤T≤2048. Neither estimate adds to another on overlapping depths.

## Proof and replay

Let b be the parity sequence of half-gaps and Δ be adjacent XOR. On an edge after the D-th difference, write d_i for the parity driver at depth i from the top: at rightmost row address K, d_i=(Δ^i Δ^D b)_{K-i}. Pascal inversion evaluates the word at address K−u as the XOR of d_i over binary submasks i of u. Over the known window of (h+1)P−1 entries of Δ^D b, reverse these known entries, numbering from zero. If K is at or beyond this window’s rightmost address, write its displacement as qP+s, 0≤s<P. Take the h known blocks starting at reversed indices s+i+(h−1−j)P, where 0≤i<P, 0≤j<h. Their offsets from K have low part i and high part q+j. Invert the low Pascal matrix separately for each j; in lane i the result is the XOR of the patterns of every odd driver at shifted depth i+Pv, whose pattern has bit j exactly when v is a binary submask of q+j. The original driver depth is D+i+Pv.

Use the [finite high-phase reduction](https://github.com/eliottcassidy2000/math/blob/f99ad96caf38081f63f8b14036f90e7718ae42f3/research/gilbreath-deep-three-block-pascal-and-finite-phase-lemma.md) with H=next power of two >=h. An interval of length h has at most one carry across the high-block H boundary. Each nonzero pattern has a reduced-phase representative v<4H no more expensive than the least representative in the true phase; q in 0,…,2H−1 suffices. Use each pattern at most once (duplicates cancel), pricing it zero if D+i+Pv<T and one otherwise. The two-entry XOR update is the exact subset minimum for those equations. Sum the lane minima at the same phase before minimizing the total over phases. For the early bound, a nonzero lane syndrome needs an odd driver regardless of the high address. The replay checks all 4,194,304 low-phase/lane syndromes.

In the [reverse-fold gap criterion](https://github.com/eliottcassidy2000/math/blob/eedfb1f5a9f3944d1b895cb2cea24b24f0346d8a/research/gilbreath-leading-one-exact-gap-hole-criterion.md), a driver of height a_i can cause a hole only if a_i>1+sum_{j>i}a_j. The first row therefore excludes every driver strictly earlier than 8517200 of height ≤748, and the last excludes every driver strictly earlier than 8517750 of height ≤563. This does not bound the heights of all prefix drivers or the next actual gap. It is a finite-prefix uniform-in-extension statement, not a proof of [Gilbreath’s conjecture](https://doi.org/10.1090/S0025-5718-1993-1182247-7).

## Archive transfers

* [Lonely Runner modulus sieve](https://github.com/eliottcassidy2000/math/blob/bce9b1a751a14cc635d2e6bc27faea36bb783a25/07-reflections/lonely-runner-n14-frontier-representations-s363.md): divisibility at a single modulus can refute a proposed counterexample. Here a missing residue lane is refuted by a nonzero syndrome; 2048 such tests work simultaneously, but only because they share the same alignment.
* [Hamiltonian deletion incidence](https://github.com/eliottcassidy2000/math/blob/4f0219084ca94d5a93cc7b916aa81a01b4f4ce64/01-canon/theorems/THM-4094-hamiltonian-matching-deficit-and-two-prime-lane-completeness.md): retaining one selected matching loses the excess-incidence statistic. Likewise one best-looking representative per *lane* could lose the coupling across the full phase; only equal column *patterns* may be collapsed before costing.
* [Hamiltonian-cycle rotations](https://github.com/eliottcassidy2000/math/blob/448c0d367e6f68329d1a5986501b5a824730fcec/01-canon/theorems/THM-4655-strong-tournament-balance-lemmas.md): mean concordance over cuts bounds a global average but does not control each cut. Here uniformity requires the minimum, not the mean, over all finite reduced phases.

Run in Node.js (uses only integer arithmetic; wrapping as an IIFE permits the final return):

```js
const result=(()=>{
function primeBits(L,N){
 const sieve=new Uint8Array((L>>>4)+1),b=new Uint8Array(N);
 const seen=x=>sieve[x>>>4]&(1<<((x>>>1)&7));
 for(let p=3;p*p<=L;p+=2)if(!seen(p))for(let v=p*p;v<=L;v+=2*p)sieve[v>>>4]|=1<<((v>>>1)&7);
 let i=0,prev=3;
 for(let p=5;p<=L;p+=2)if(!seen(p)){if(i>=N)throw Error("extra prime");b[i++]=((p-prev)>>1)&1;prev=p;}
 if(i!==N||prev!==L)throw Error([i,prev]);return b;
}
function shifted(b,P,h){
 const D=b.length-(h+1)*P+1;if(D<0)throw Error('shift');
 const g=new Uint8Array((h+1)*P-1);
 for(let d=D;;d=(d-1)&D){for(let j=0;j<g.length;j++)g[g.length-1-j]^=b[d+j];if(!d)break;}
 return [D,g];
}
function table(g,P,h){
 const tab=[];for(let s=0;s<P;s++){
  let a=new Uint32Array(P);
  for(let i=0;i<P;i++)for(let j=0;j<h;j++)a[i]|=g[s+i+(h-1-j)*P]<<j;
  for(let k=1;k<P;k*=2)for(let i=0;i<P;i++)if(i&k)a[i]^=a[i^k];
  tab.push(a);
 }
 return tab;
}
function weights(h,q,c){
 const W=new Uint8Array(1<<h);W.fill(255);W[0]=0;const seen=new Set();
 let P=1;while(P<h)P*=2;
 for(let v=0;v<4*P;v++){
  let pat=0;for(let j=0;j<h;j++)if((v&(q+j))===v)pat|=1<<j;
  if(!pat||seen.has(pat))continue;
  seen.add(pat);
  let cost=v<c?0:1;
  for(let x=0;x<W.length;x++)if(x<(x^pat)){
   const y=x^pat,a=W[x],b=W[y];W[x]=Math.min(a,b+cost);W[y]=Math.min(b,a+cost);
  }
 }
 return W;
}
function scan(b,P,h,T){
 const [D,g]=shifted(b,P,h),S=table(g,P,h);let P0=1;while(P0<h)P0*=2;const z=[];
 for(const t of T){
  let best=[Infinity,0,0];
  for(let q=0;q<2*P0;q++){
   const cut=Math.floor((t-D)/P),j0=t-D-cut*P,low=weights(h,q,cut+1),high=weights(h,q,cut);
   for(let s=0;s<P;s++){
    let m=0;const a=S[s];for(let j=0;j<P;j++)m+=(j<j0?low:high)[a[j]];
    if(m<best[0])best=[m,s,q];
   }
  }
  z.push([t,...best]);
 }
 return {P,h,D,z};
}
const early=primeBits(628057,51199),[D,g]=shifted(early,2048,24);
const a=table(g,2048,24);if(a.some(x=>x.includes(0)))throw Error("empty lane");
const b=primeBits(151420231,8519679);
const out=[];for(const [P,hs] of [[128,[6,7,8,9,10,11,12]],[256,[6,7,8,9,10,11,12]],[512,[4,5,6,7,8]]])
 for(const h of hs)out.push(scan(b,P,h,[8517200,8517456,8517600,8517750]));
return {early:a.length*a[0].length,out};
})();
console.log(JSON.stringify(result));
```
