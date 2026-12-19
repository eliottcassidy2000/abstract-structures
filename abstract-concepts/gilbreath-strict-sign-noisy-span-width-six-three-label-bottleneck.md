# Strict comparison faults: a three-label bottleneck at six half-gaps

The [width-seven mixed-fault atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/29a4599852b308b9f5ea67add4e1a263c754bede/abstract-concepts/gilbreath-width-seven-joint-wrong-sign-wrong-residue-left-pin.md) permits ties to be misreported. Here all tie positions are trusted; only one strict sign may reverse. Independently, one report among half-span modulo 3 and modulo 5 may be false. Top parity and the first half-gap are trusted. As before, cap ordinary gaps at 14, with at most two above 8, and decode the first positive depth with left entry greater than one. Restrict prime starts to above 7.

| Width | Admissible words | Unlike-hit compatible pairs, left pinned | Ambiguous transcripts | Minimum pair distance in fresh second bits | Smallest common separating set size across ambiguous transcripts | Worst-case truthful selected reads | Minimum truthful fixed bank (wheel) |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5 | 1663 | 166 | 1219 | 3 | 0 | 2 | 4 |
| 6 | 4384 | 201 | 1746 | 3 | 0 | 2 | 5 |
| 7 | 10146 | 194 | 1926 | 3 | 3 | 1 | 4 |
| 8 | 21178 | 184 | 2022 | 3 | 3 | 1 | 5 |
| 9 | 41011 | 189 | 2058 | 3 | 3 | 1 | 4 |

“Common separating set” here is the intersection of the disagreement masks of all unlike-label pairs in one transcript. It is not a general set cover; its cells each separate every unlike-label pair individually. Widths 5 and 6 instead need a two-cell set hitting every pair, though all individual pair distances are at least three. At widths 7–9, selecting three common cells corrects one additional wrong second bit without rereading. With widths 7 and 8, four needed separation units are impossible even with feedback (actual prime pairs at full second-bit distance three). At width 9 that lower bound is on the wheel only.

## Actual primes showing the width-six bottleneck

| Start | Half-gaps | First hit | True strict/tie word | Half-span residues (3,5) |
|---:|---|---:|---|---|
| 2656847 | 343533 | none | 202011210202122 | 01 |
| 6037 | 323733 | 3 | 022011210202122 | 01 |
| 4453913 | 363733 | 1 | 202011210202122 | 10 |

They have identical endpoint pins (3,3), identical initial parity, and all fit received direction word 002011210202122 plus residue report 11. Each altered direction is strict. A single binary read cannot distinguish three labels even with feedback. The two-read upper bound above was checked without the right pin; it therefore also holds if both ends are pinned. Unlike the [exact-span three-mask fixed bank](https://github.com/eliottcassidy2000/math/blob/8c114acc1d6a73dd9a6dd61c270fc5eaaf1e71a2/research/cauchy-gilbreath-pinned-wrong-sign-mixed-fault-triangle.md), this is a three-label ambiguity *inside* a single transcript.

At width eight, starts 25909277 and 11396173 give 34353433 and 36353433, labels none and 1, same outer gaps and exactly three contrasting second bits. At width seven use starts 1108697 and 1074883 from the earlier card; their only true sign difference is a strict reversal. The trial checks below cover all intervening integers, not just the listed primes.

## Exact replay

Every consecutive-prime word in scope passes the wheel, and conversely the wheel enumeration below tests exactly local admissibility at every prime at most n+1 (larger primes cannot be covered by n+1 marks). A pair can be in a common transcript iff its strict sign distance is at most two with identical ties, and its residue-report balls intersect. The latter always holds with two moduli: take one coordinate from each word. To verify performance, solve each transcript's hitting constraints, or globally for a fixed bank. For distance lower bounds, the two candidates can share the answers until more than 2t+e separating cells have been queried when t answers may be false and e flagged erased. No probability or prime-run distribution is used.

```js
function mixed(n,pins=true){
const P=[3,5,7],M=105,W=new Map();
function read(w){let a=w.slice(),s="",z=0n,d=0,b=0,h=-1;
 while(a.length){
  if(d&&h<0&&a[0]>1)h=d;
  for(const x of a)z|=BigInt((x>>1)&1)<<BigInt(b++);
  const v=a.slice(1).map((x,i)=>x-a[i]);s+=v.map(x=>1+Math.sign(x)).join("");a=v.map(Math.abs);d++;
 }
 let u=w.reduce((s,x)=>s+x,0);
 return {w,s,z,h,r:""+(u%3)+(u%5),u};
}
function go(p,w,k){if(w.length===n){const q=w.join("");if(W.has(q))return;W.set(q,read(w));return;}
 for(let i=1;i<=7;i++)if(k+(i>4)<=2&&P.every(q=>(p+2*i)%q))go((p+2*i)%M,[...w,i],k+(i>4));
}
for(let p=0;p<M;p++)if(P.every(q=>p%q))go(p,[],0);
const groups=new Map;
for(const w of W.values()){
 const t=(pins===3?w.w[0]+":"+w.w.at(-1)+"/":pins===1?w.w[0]+"/":pins===2?w.w.at(-1)+"/":pins===4?((w.w[0]>>2)&1)+"/":pins===5?((w.w[0]>>1)&1)+"/":"")+w.w.map(x=>x%2).join("");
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
 if([...a.s].some((c,i)=>(c==="1")!==(b.s[i]==="1")))continue; const S=common(a.s,b.s,[...a.s].map(c=>c==="1"?"1":"02"));if(!S.length)continue;
 const R=common(a.r,b.r,["012","01234"]);if(!R.length)continue;
 const K=a.z^b.z;pairs.push([a,b,K]);
 for(const s of S)for(const r of R){const key=t+"/"+s+"/"+r;if(!G.has(key))G.set(key,[]);G.get(key).push([a,b,K]);}
}
return {G,pairs,N:W.size};
}
const pop=x=>{let k=0;while(x){x&=x-1n;k++}return k;};
for(const n of [5,6,7,8,9]){
 const {G,pairs,N}=mixed(n,1),B=Array.from({length:n*(n+1)/2},(_,i)=>1n<<BigInt(i));
 let common=99,worst=0;
 for(const L of G.values()){
  const D=L.map(x=>x[2]);
  const k=pop(D.reduce((u,v)=>u&v,-1n));
  common=Math.min(common,k);
  if(k){worst=Math.max(worst,1);continue;}
  if(!B.some(x=>B.some(y=>D.every(d=>d&(x|y)))))throw Error("more than two");
  worst=2;
 }
 function choose(i,m,r){
  if(!r)return pairs.every(a=>m&a[2])?m:0n;
  for(let j=i;j<=B.length-r;j++){let a=choose(j+1,m|B[j],r-1);if(a)return a;}
  return 0n;
 }
 let k=1;while(!choose(0,0n,k))k++;
 console.log(n,N,pairs.length,G.size,Math.min(...pairs.map(a=>pop(a[2]))),common,worst,k);
}
function verify(start,w){
 const prime=n=>{if(n<2)return false;for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true;};
 const inds=new Set([start]);let end=start;
 for(const c of w)inds.add(end+=2*Number(c));
 for(let q=start;q<=end;q++)if(prime(q)!==inds.has(q))throw Error("not a consecutive-prime tape");
}
for(const [p,w] of [[2656847,"343533"],[6037,"323733"],[4453913,"363733"],
 [1108697,"3435123"],[1074883,"3635123"],[25909277,"34353433"],[11396173,"36353433"]])verify(p,w);
```

## Three archive lenses

- [Lonely Runner Toeplitz-PSD dual](https://github.com/eliottcassidy2000/math/blob/8ac1a8d6a254326e26574b80e6d94f377ddff3a0/07-reflections/lrc14-toeplitz-psd-fourier-dual-codex-s157.md): an aggregate count cannot show where a gap occurs; here joint mask intersection is the location-sensitive certificate. At width six its vanishing does not rule out two reads, just as failure of a low degree certificate need not rule out a witness.
- [65-site chess-clock Nim](https://github.com/eliottcassidy2000/math/blob/8ac1a8d6a254326e26574b80e6d94f377ddff3a0/05-knowledge/results/nim39_fraction_dynamics_20261210/CHESS-CLOCK-NIM.md): 39 static bits can yield no autonomous bits; pairwise distance and a common physical read likewise measure different things. The concrete next test is to carry the *space of unlike-label masks* across one append, rather than carrying its minimum distance as a scalar.
- [March operads and species scout](https://github.com/eliottcassidy2000/math/blob/8ac1a8d6a254326e26574b80e6d94f377ddff3a0/04-computation/operad_species_23.py): a permutohedron records local adjacent swaps. The width-six three-candidate obstruction instead has three edges in a common noisy transcript, so an individual Boolean probe is a cut that cannot hit all three edges. Distinguish the candidate-conflict triangle from an operadic coherence polygon.

These are finite observations on positive-depth half-gap windows; none supplies an invariant on the prime-2 wall.
