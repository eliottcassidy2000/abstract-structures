# A sharp early wheel test for touching Gilbreath windows

For the width-15 high-modulus five-gram alias, let M be a positive multiple of Q=31# and write the moved half-gap as x=2+kM, k≥1. Two windows with consistent required sites cannot overlap across a positive-length interval and pass the wheel. They *can* share one endpoint. The shortest such pair has hull **4M+2100**; after the entire first window, precisely **seven fixed second-window sites** suffice to reject every shorter endpoint-contact candidate, and fewer never suffice, even when the end of the second window is available.

This is an offset-wheel test, not primality testing on surviving integer starts, and it does not decide Gilbreath's conjecture.

## Why contact has only two shapes

Use the two tapes and the pre-long-gap argument in the [high-modulus hull result](https://github.com/eliottcassidy2000/math/blob/8689208f20ee9f145b8b144326f138a0c204e422/research/littlewood-gilbreath-fivegram-sharp-hull-high-modulus.md). A start inside the earlier window must be a required site and cannot precede the end of its long gap. If it is not the final site, the second window's first gap 2 has to agree with the next gap of the first. Every post-long-gap gap is at least 4, except the last gap if z=1. So only two overlaps remain: a common 2-gap (z=1) or a common endpoint. The former already fails mod 5 in the first window: offsets 0,2,6,14 and 2kM+188 cover all five residues.

For endpoint contact the shift is 2kM+186+2z and the hull is 4kM+372+4z. Both orientations fold mod Q to the same prefix list S in the replay. The wheels 3,5,7 force z=0,2,5 respectively, or z=12 mod 105. The wheel 11 permits only z=3,6,9 mod 11, excluding 12,117,222,327. At z=432 the entire union passes the wheel, with 1,120 legal common phases. Larger primes cannot obstruct a 31-site union.

## Early test and large guards

For every z from 1 through 431, read all 16 first-window sites, then query a fixed set of second-window indices (start has index 0). The unique minimum bank restricted to the first 12 sites is **1,3,5,7,9,10,11**. With no horizon restriction there are five minimum banks, all of size seven, and indices 9,10,11 are in all five. The sharp obstruction to stopping after index 10 is z=42: the first window and second sites 0 through 10 still pass every wheel; site 11 at second-window offset 134 completes the mod-7 cover. For either orientation it is therefore possible to stop before the second window's terminal gap, but not before this site, in this wheel model. The replay exhausts all 32768 nonredundant banks by requiring each missing residue at the selected prime to be filled by a bank site. This complements rather than replaces the [six-site actual-start audit](https://github.com/eliottcassidy2000/math/blob/084c4788ee5a08e6607962127bf19f3c8623c5d3/research/gilbreath-six-early-required-offsets-sharp-survivor-bank.md) and the [wanted-site guard veto](https://github.com/eliottcassidy2000/math/blob/9d98df2f2a4d4e8c78e26ac4646a1b20a5045de3/research/hardy-gilbreath-split-guard-three-wanted-offsets.md).

Under the [prior singleton-guard model](https://github.com/eliottcassidy2000/abstract-structures/blob/90078eca8ce4fea51d364dbfc26a3054ccae2bd9/research/gilbreath-high-modulus-disjoint-hull-guard-frontier.md), the exact minimum for contact is **kF+286**, where F=4(M/Q)φ(Q). At z=432 just one of the 1,120 phases attains 286 residual holes. The next possible z after 432 is at least 537; for every z≥537, each folded arm already has at least 168 unwanted survivors through offset 186+2·537−2 (strictly before its terminal point), regardless of legal prefix phase. The two arms only share a required point, giving at least 336 residual holes. The replay calls B(537) for this cutoff. Full Q periods contribute the same bulk F as in the disjoint case; the shared endpoint is required and does not change the hole count. Thus allowing overlap or contact does not improve any entry of the existing disjoint frontier at budgets F+22 to F+29. This has no bearing on the number of [reusable smaller guards](https://github.com/eliottcassidy2000/math/blob/d3bfa57ec377f09421fe23c7ea96b5e413d43cf2/research/gilbreath-protected-tuple-guard-transfer-from-long-covers.md).

Archive inputs: the [Golay/Mersenne separation](https://github.com/eliottcassidy2000/math/blob/b87b6d3064b51c6da32fc72f9993c0b5709adc6e/05-knowledge/results/euler_binary_radius_three_volume_exact_golay_vs_mersenne_alias_20261212.md) suggests separating the real endpoint from its modular shadow; the [period comparison manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex) motivates carrying one common witness through both measurements, here an actual shared CRT phase; the [Gram determinant gap calculation](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/SecondLevel.tex#L526-L600) suggests classifying discrete contact types before optimizing the numerical deficit. No result about periods or determinants is assumed here.

## Replay

```js
const P=[2,3,5,7,11,13,17,19,23,29,31], S=[0,2,6,14,30,62,66,74,90,122,126,134,150,182,186];
const pop=x=>{let k=0;for(;x;x&=x-1n)k++;return k};
function count(T,U){let lo=Infinity,nlo=0,n=0,hist={};const opts=P.map(p=>Array.from({length:p},(_,a)=>a).filter(a=>T.every(t=>(a+t)%p)).map(a=>U.reduce((m,t,i)=>(a+t)%p?m|(1n<<BigInt(i)):m,0n)));function go(i,m){if(i===P.length){let c=pop(m);hist[c]=(hist[c]||0)+1;++n;if(c<lo){lo=c;nlo=1}else if(c===lo)nlo++;return;}for(let x of opts[i])go(i+1,x&m)}go(0,(1n<<BigInt(U.length))-1n);return {lo,nlo,n,hist}}
const even=(a,b)=>Array.from({length:Math.floor((b-a)/2)+1},(_,i)=>a+2*i);
const C=(z)=>{const L=186+2*z,T=[...new Set([...S,L,...S.map(t=>L+t),2*L])];return count(T,even(0,2*L).filter(t=>!T.includes(t)))};
const B=(z)=>count(S,even(0,184+2*z).filter(t=>!S.includes(t)));
const groups=[];
for(let z=1;z<432;z++){const L=186+2*z,A=[...S,L],B=A.map(x=>x+L);
 const masks=P.map(p=>{const Aset=new Set(A.map(v=>v%p));return Array.from({length:p},(_,r)=>r).filter(r=>!Aset.has(r)).map(r=>B.reduce((m,v,i)=>v%p===r?m|(1<<i):m,0));}).filter(ms=>ms.every(Boolean));
 if(masks.some(ms=>ms.length===0))continue;
 groups.push({z,masks});}
const works=(v,g)=>g.masks.some(ms=>ms.every(m=>m&v));
function best(n){let k=17,all=[];for(let v=0;v<(1<<n);v+=2){let b=pop(BigInt(v));if(b>k||!groups.every(g=>works(v,g)))continue;if(b<k){k=b;all=[]}all.push(v);}return {k,all:all.map(v=>Array.from({length:n},(_,i)=>i).filter(i=>v&(1<<i))),mandatory:all.reduce((a,b)=>a&b,(1<<n)-1),full:groups.length}}

const val=(z,j)=>{const L=186+2*z,A=[...S,L], T=A.concat(A.slice(0,j+1).map(t=>t+L));return P.filter(p=>new Set(T.map(t=>t%p)).size===p)};
if(!Array.from({length:431},(_,i)=>i+1).every(z=>val(z,11).length) || val(42,10).length || String(val(42,11))!=="7")throw Error("horizon");
const early=best(12), any=best(16);
if(early.k!==7 || String(early.all)!=="1,3,5,7,9,10,11" || any.k!==7 || any.all.length!==5 || any.mandatory!==3584)throw Error("banks");
const at=C(432);
if(at.n!==1120 || at.lo!==286 || at.nlo!==1 || B(537).lo!==168)throw Error("guard bound");
```
