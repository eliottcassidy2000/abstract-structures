# Golay overlap observations with one, two or three possible cosets

Use the [23-phase overlap model](https://github.com/eliottcassidy2000/math/blob/aff5aa9b244f40c7801589e3603ec1895d9a6ff3/research/rule90-golay-overlap-parity-sharp-fixed-adaptive-phase-banks.md). The eleven unpooled bits represent a field element in F_2048. Off the axes, multiplication by the clock generator moves within one of 89 cosets of H of order 23.

**If a shortlist of two cosets is known, six adaptive raw overlap reads recover the entire autocorrelation state. With three cosets known, seven suffice.** This holds for *every* shortlist and is information-theoretically sharp (46>32; 69>64). It identifies the coset as well as the state within it, which is stronger than merely separating same-coset phases with an unknown coset. It does not recover the underlying tape.

For two-coset shortlists the fixed **raw** bank instead needs seven on 187 pairs, eight on 2,915, nine on 726, and eleven on 88. The last 88 pairs are exactly the ones containing H itself: on H every raw coordinate is indispensable, by the known same-orbit witness. The full raw word on one coset has minimum distance one on 67 cosets and two on 22. Thus no known coset permits correction of even one arbitrarily wrong raw bit without rereads or new pooled measurements. One erasure on the full raw bank is possible exactly on the 22 distance-two cosets.

## Five fixed *pooled* reads for any known coset

On H choose XOR masks [109,152,302,535,1037], with bit zero corresponding to lag one. Their five-bit reports are distinct on all 23 states, checked below. If the known coset is rH, first transport the coordinate space by multiplication by r⁻¹. This is a binary linear automorphism; precompose each of the five probe functionals by it to obtain five fixed XOR pools on the original lags. Five is also a lower bound. The pooling law does not contradict the raw-lag lower bound: a pooled read is one report of a linear functional, not one physical lag.

## Why the decision-tree replay suffices

A candidate set S can finish in zero reads only for a singleton (or an empty branch). At remaining depth h reject |S|>2ʰ. Otherwise test each raw lag which splits S, and accept iff both branches can finish in h−1. A lag already read is constant on S and cannot split; this makes caching by candidate set and remaining depth sound, independent of path. The replay exhausts all 3,916 pairs and all 113,564 triples and tests the fixed-bank census by projections. Memoization stores the largest failing depth and the smallest succeeding depth; limiting its size changes only time.

Three sampled archive connections: [affine carry guardrails](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1099-route-b-threshold-affine-lift-guardrails.md) motivate distinguishing a transported measurement from its original coordinate; [Smith rank-scan reconstruction](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/affine_smith_gaussian_rank_scan_hermite_decoder_20261210.md) distinguishes finite observation from auxiliary state; [binary critical-run parity](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amm12592_binary_clock_parity_thm2976.py) supplies a separate example of a forced parity statistic not identifying the underlying integer object.

```js

const g=2787;
function mul(a,b){let z=0;for(;b;b>>=1){if(b&1)z^=a;a<<=1;if(a&2048)a^=g;}return z;}
const P=[1];for(let i=1;i<23;i++)P.push(mul(P[i-1],2));
if(mul(P[22],2)!==1||new Set(P).size!==23)throw Error("clock");
const v=P.slice(1,12).map((a,i)=>a^P[22-i]),inv=new Int32Array(2048).fill(-1);
for(let m=0;m<2048;m++){let w=0;for(let i=0;i<11;i++)if(m>>i&1)w^=v[i];
 if(inv[w]!==-1)throw Error("basis");inv[w]=m;}

const seen=new Set(), O=[], reps=[];
for(let i=1;i<2048;i++)if(!seen.has(i)){
 let w=i,S=[];
 do{S.push(inv[w]);seen.add(w);w=mul(w,2);}while(w!==i);
 O.push(S);reps.push(i);
}
const pc=new Uint8Array(2048);for(let i=1;i<2048;i++)pc[i]=pc[i>>1]+(i&1);
const pools=[109,152,302,535,1037];
if(new Set(O[0].map(x=>pools.map(m=>pc[x&m]%2).join(""))).size!==23)throw Error("pooled witness");
const hd={},witness={},ex=[];
for(let i=0;i<O.length;i++){const S=O[i];let d=11;for(let j=0;j<S.length;j++)for(let k=0;k<j;k++)d=Math.min(d,pc[S[j]^S[k]]);
hd[d]=(hd[d]||0)+1;if(d>=3)ex.push(i);}
const two={}, zMemo=new Map(), N=2047;
function rec(S,h,used){
 if(S.length<=1)return true;if(h===0||S.length>1<<h)return false;
 const key=S.join(",");const seen=zMemo.get(key);
 if(seen){const [lo,hi]=seen;if(h<=lo)return false;if(h>=hi)return true;}
 let opts=[];
 for(let j=0;j<11;j++)if(!(used>>j&1)){
  const A=[],B=[];for(let s of S)(s>>j&1?B:A).push(s);
  let m=Math.max(A.length,B.length);if(m<S.length&&m<=(1<<(h-1)))opts.push([m,j,A,B]);
 }
 opts.sort((a,b)=>a[0]-b[0]);
 for(let [,j,A,B] of opts)if(rec(A,h-1,used|1<<j)&&rec(B,h-1,used|1<<j)){if(zMemo.size<250000)zMemo.set(key,[seen?.[0]||0,h]);return true;}
 if(zMemo.size<250000)zMemo.set(key,[h,seen?.[1]||99]);return false;
}
for(let i=0;i<89;i++)for(let j=0;j<i;j++){
 const S=O[i].concat(O[j]).sort((a,b)=>a-b);let h=6;while(!rec(S,h,0))h++;
 two[h]=(two[h]||0)+1;if(!witness[h])witness[h]=[reps[j],reps[i]];
}

const masks=Array.from({length:2048},(_,i)=>i).filter(x=>pc[x]>=6).sort((a,b)=>pc[a]-pc[b]);
const fixed2={},fixedWitness={}, seenP=new Uint16Array(2048);let stamp=0;for(let i=0;i<89;i++)for(let j=0;j<i;j++){
 const S=O[i].concat(O[j]);let mask=0;
 for(let m of masks){++stamp;if(stamp===65536){seenP.fill(0);stamp=1;}let z=true;for(let x of S){if(seenP[x&m]===stamp){z=false;break;}seenP[x&m]=stamp;}if(z){mask=m;break;}}
 const w=pc[mask];fixed2[w]=(fixed2[w]||0)+1;if(!fixedWitness[w])fixedWitness[w]=[reps[j],reps[i],mask];}
const tri={},triw={};
for(let i=0;i<89;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){
 const S=O[i].concat(O[j],O[k]).sort((a,b)=>a-b);let h=7;while(!rec(S,h,0))h++;
 tri[h]=(tri[h]||0)+1;if(!triw[h])triw[h]=[reps[k],reps[j],reps[i]];
}
const expected='[{"1":67,"2":22},{"6":3916},{"7":187,"8":2915,"9":726,"11":88},{"7":113564}]';
if(JSON.stringify([hd,two,fixed2,tri])!==expected)throw Error("shortlist census");
console.log([hd,two,fixed2,tri]);
```
