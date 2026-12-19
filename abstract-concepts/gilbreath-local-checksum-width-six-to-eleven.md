# The single local Gilbreath checksum survives widths six to eleven

Extend [Hardy's width-seven checksum](https://github.com/eliottcassidy2000/math/blob/55bef30349ba0aeb5043f2db8bf113bebe2ca0d5/research/hardy-gilbreath-one-local-checksum-replaces-span.md) with the [atlas's trusted-tie variation](https://github.com/eliottcassidy2000/abstract-structures/blob/cd6678d751aec8cb62c352b07adc45e71418f2c6/abstract-concepts/gilbreath-strict-sign-noisy-span-width-six-three-label-bottleneck.md). This audit has **no span or endpoint pins**: initial parity is known (so the whole parity triangle is known); one comparison sign can be wrong and independently one subsequent second-bit read can be wrong. Ordinary cap 14, at most two gaps above 8, first positive depth with left half-gap value above one, and prime starts above 11 throughout.

Let x=|g1−g0|. Trust the local checksum bit 1 if 2≤x≤5, zero otherwise. At every tested width 6,…,11 it is the **unique XOR of at most two coordinates in the upper two triangular bit planes** that makes correction possible using the second-bit plane. This uniqueness is on the full wheel model, not asserted for prime tapes alone.

| Width | Wheel words | Compatible unlike-hit pairs before the tag | Pairs with second-bit distance at most two | Distinct upper-plane masks of those pairs | Worst-case selected reads, arbitrary sign / strict-only sign |
|---:|---:|---:|---:|---:|---:|
| 6 | 4384 | 862 | 172 | 13 | 5 / 5 |
| 7 | 10146 | 983 | 333 | 12 | 5 / 3 |
| 8 | 21178 | 1310 | 548 | 11 | 3 / 3 |
| 9 | 41011 | 1847 | 891 | 11 | 3 / 3 |
| 10 | 73430 | 2711 | 1571 | 11 | not optimized |
| 11 | 122685 | 3830 | 2450 | 10 | not optimized |

Independent error balls intersect iff sign logs are at distance at most two while parity matches. In the strict comparison version ties must also match and cannot be changed. A compatible unlike-hit pair with second-bit distance ≤2 imposes an odd dot product on the checksum's mask: otherwise it cannot be decoded even by feedback. Conversely any checksum meeting all those constraints permits a decoder using the entire second-bit plane. Compare the columns of the distinct obstruction masks with the all-one vector to test every one- and two-site XOR. For the fresh-read budget, intersect the surviving unlike-label disagreements within each reported sign/parity/checksum bucket. Three common cells suffice; otherwise a bank must meet each disagreement in at least three places. At width six, five cells suffice in both exceptional reports, using row-major mask 17452. At width seven only the arbitrary-sign version has exceptions (two, already known). All width-eight and nine ambiguous buckets have at least three common separating cells.

**Actual sharpness.** At width six, starts 227147, 1604081, 71837 give half-gap words 334561, 334563, 336361, with labels 5, none, 2. All have checksum zero and parity 110101; the report 120202112012022 is within one *strict* flip of each. After one binary answer still fitting at least two innocent candidates, four total reads leave too few answer paths to distinguish three labels with one lie: in a 2/1 split the two innocent candidates require four final transcripts each and the spent candidate needs another, more than the eight remaining paths. A 3/0 split needs twelve. Hence five even under feedback. The [width-seven arbitrary-sign triple](https://github.com/eliottcassidy2000/math/blob/55bef30349ba0aeb5043f2db8bf113bebe2ca0d5/research/hardy-gilbreath-one-local-checksum-replaces-span.md) cannot share its report if ties are trusted. At width eight starts 10499273 and 18530251 give 76234321 and 54234321 (labels 2 and none), share the checksum and admit a common strict sign report. Their length-seven prefixes also witness the width-seven strict budget. Any two compatible labels can share two fresh replies when one can be wrong, even under feedback. Width-nine sharpness is only on the admissible wheel. The width ten and eleven result verifies full-plane correction, not a three-read budget.

## Replay

The wheel tests all primes at most n+1; parity handles 2. Prime starts above 11 do not hit a zero residue via one of those primes. A larger prime cannot be blocked by n+1 marks.

```js
function mixed(n,strict,makeG=false){
const P=[3,5,7],M=105,W=new Map();
function read(w){let a=w.slice(),s="",z=0n,y=0n,d=0,b=0,h=-1;
 while(a.length){
  if(d&&h<0&&a[0]>1)h=d;
  for(const x of a){y|=BigInt((x>>2)&1)<<BigInt(b);z|=BigInt((x>>1)&1)<<BigInt(b++); }
  const v=a.slice(1).map((x,i)=>x-a[i]);s+=v.map(x=>1+Math.sign(x)).join("");a=v.map(Math.abs);d++;
 }
 let u=w.reduce((s,x)=>s+x,0);
 return {w,s,z,y,h,r:""+(u%3)+(u%5),u};
}
function go(p,w,k){if(w.length===n){const q=w.join("");if(W.has(q))return; if(n>=10){const t=[0];for(const i of w)t.push((t.at(-1)+2*i)%11);if(new Set(t).size===11)return;}W.set(q,read(w));return;}
 for(let i=1;i<=7;i++)if(k+(i>4)<=2&&P.every(q=>(p+2*i)%q))go((p+2*i)%M,[...w,i],k+(i>4));
}
for(let p=0;p<M;p++)if(P.every(q=>p%q))go(p,[],0);
const groups=new Map;
for(const w of W.values()){
 const t=w.w.map(x=>x%2).join("");
 if(!groups.has(t))groups.set(t,[]);groups.get(t).push(w);
}
function common(a,b,alph){
 const ix=[];for(let j=0;j<a.length;j++)if(a[j]!==b[j]){ix.push(j);if(ix.length>2)return [];}
 const at=(x,j,c)=>x.slice(0,j)+c+x.slice(j+1);
 if(ix.length===2)return ix.map(j=>at(a,j,b[j]));
 if(ix.length===1){const j=ix[0];return [...alph[j]].map(c=>at(a,j,c));}
 const v=[a];for(let j=0;j<a.length;j++)for(const c of alph[j])if(c!==a[j])v.push(at(a,j,c));return v;
}
const G=new Map, pairs=[];
for(const [t,V] of groups)for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
 const a=V[i],b=V[j];if(a.h===b.h)continue;
 if(strict&&[...a.s].some((c,i)=>(c==="1")!==(b.s[i]==="1")))continue; const S=common(a.s,b.s,[...a.s].map(c=>strict?(c==="1"?"1":"02"):"012"));if(!S.length)continue;
 
 const K=a.z^b.z;pairs.push([a,b,K]);
 if(makeG)for(const s of S){const key=t+"/"+s;if(!G.has(key))G.set(key,[]);G.get(key).push([a,b,K]);}
}
return {G,pairs,N:W.size};
}
const p=x=>x.toString(2).replaceAll("0","").length;
const pin=a=>{const x=Math.abs(a.w[1]-a.w[0]);return ((x>>1)^(x>>2))&1;};
for(let n=6;n<=11;n++){
 const {pairs,N,G}=mixed(n,false,n<=9);
 const K=n*(n+1)/2,D0=pairs.filter(v=>p(v[2])<=2);
 const D=[...new Set(D0.map(([a,b,k])=>k|((a.y^b.y)<<BigInt(K))))];
 const T=(1n<<BigInt(D.length))-1n,C=Array.from({length:2*K},(_,i)=>D.reduce((s,u,j)=>s|((u>>BigInt(i)&1n)<<BigInt(j)),0n));
 let sol=[];
 for(let i=0;i<2*K;i++){if(C[i]===T)sol.push([i]);for(let j=i+1;j<2*K;j++)if((C[i]^C[j])===T)sol.push([i,j]);}
 if(JSON.stringify(sol)!==JSON.stringify([[n,K+n]]))throw Error("checksum");
 console.log(n,N,pairs.length,D0.length,D.length);
 for(const strict of [false,true])if(n<=9){
  const g=strict?mixed(n,true,true).G:G;let c3=0,c5=0;
  for(const V of g.values())for(const k of [0,1]){
   const m=V.filter(([a,b])=>pin(a)===k&&pin(b)===k).map(v=>v[2]);
   if(!m.length)continue;
   if(p(m.reduce((s,x)=>s&x,-1n))>=3){c3++;continue;}
   const b=n===6?17452n:n===7?67113027n:0n;
   if(!m.every(x=>p(x&b)>=3))throw Error("budget");
   c5++;
  }
  console.log("buckets",n,strict,c3,c5);
 }
}
const isPrime=n=>{if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true;};
function verify(start,w){
 let end=start;const S=new Set([start]);
 for(const c of w)S.add(end+=2*Number(c));
 for(let q=start;q<=end;q++)if(isPrime(q)!==S.has(q))throw Error("prime tape");
}
for(const [s,w] of [[227147,"334561"],[1604081,"334563"],[71837,"336361"],[10499273,"76234321"],[18530251,"54234321"]])verify(s,w);
```

## Three archive draws

- [May gate frontier and Hall deficit](https://github.com/eliottcassidy2000/math/blob/6516c21b32b66258f4aa154f3b236b5f97c0f5aa/05-knowledge/hypotheses/HYP-1894-lrc-gate-frontier-hall-deficit.md): each ambiguous pair requires three separating sites, not just one. Test whether a few disjoint or weakly overlapping moved constraints certify the fixed-bank price as in a cover dual; this is different from finding a checksum.
- [Dedekind checksum-depth replay](https://github.com/eliottcassidy2000/math/blob/6516c21b32b66258f4aa154f3b236b5f97c0f5aa/04-computation/lrc_dedekind_checksum_unbounded_depth_thm3706.py): finite success of a read has no general depth guarantee. The next exact negative test is whether a long append can hide a hot-label change from the first child rather than presuming the finite uniqueness continues.
- [Clifford tournament codec](https://github.com/eliottcassidy2000/math/blob/6516c21b32b66258f4aa154f3b236b5f97c0f5aa/05-knowledge/results/clifford_tournament_codec_height_obstruction_20261204/README.md): the seven-plus-twenty-one packet basis is lossless only before taking the magnitude quotient. Likewise the low-distance masks fix the two-site XOR, not reconstruction of the words. The cheaper test retains the named first child rather than an aggregate plane weight.

Finite cap and widths only. This neither proves Gilbreath nor rules out wider aliases.
