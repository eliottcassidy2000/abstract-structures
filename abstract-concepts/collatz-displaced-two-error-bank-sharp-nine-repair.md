# Nine displaced reads are exactly enough for the full twenty-table two-error bank

On the T=1373 minus board, retain the fourteen original physical reads. The minimum number of fresh products in the same square required to correct any two wrong bits is **nine**, i.e. **23 total**. Unlike the [sharp 10-read centered repair](https://github.com/eliottcassidy2000/math/blob/1fa43cdd748d2f5a295408cc233eef000e8a9161/research/weil-collatz-two-lie-nine-centered-physical-reads.md), the nine reads here may sit away from nominal centers. This does not impose the additional constraint of retaining a particular XOR reserve.

The [full quotient-sweep lower bound](https://github.com/eliottcassidy2000/abstract-structures/blob/a09fd29d15ba249437ddf1cb0f8580ee65ab2ac4/abstract-concepts/collatz-reserve-triangle-exact-product-floor-and-nine-read-repair-bound.md) charges each of the first nine twins twice, for 18 required distinctions, and any fresh read can pay at most two. The witness below pays all 18 with no waste. Project onto those nine twins and its query pairs form two cycles, of lengths **6 and 3**: `2–7–8–4–6–5–2` and `0–3–1–0` in zero-based order. The full words, not the cycles alone, repair the non-twin pairs. A distinction on the tenth twin is free in this projection.

To find the witness, enumerate constant quotient intervals, retain words making exactly two of the first-nine twin distinctions, and search for a degree-two cover of those nine marked vertices with all distances at least five. Only then search within the chosen intervals for physical products. An interval need not start with a factorable product; the largest displacement from the left endpoint of the selected intervals is 26. Every checked factor is at most the unchanged side 17917453517. The replay below requires no factoring or search.

```js
const a=[164n,184n,84n,124n,94n,144n,104n,129n,59n,64n];
const v=6144n*1373n+1n,R=2124n*v-895n,N=v*R;
const M=a.map(c=>(c*N-(c*1229n-4n*1227n+6144n)%6144n)/4n);
M.push(...M.map(x=>x+12n));
const base=[[3612,0],[4032,0],[5704,0],[6016,-376],[6136,0],[6192,-387],[7176,0],[7224,0],[7316,0],[7316,-165],[7488,0],[7544,0],[7708,0],[7708,25]].map(([y,d])=>BigInt(y)*N/4n+BigInt(d));
const pairs=[
 [17394824655n,16533308046n],[10424440310n,13092816634n],
 [12705512990n,16493990936n],[11572287599n,15960631465n],
 [15844304676n,12124684534n],[16516891523n,17258834099n],
 [15665436797n,13758627063n],[17875977587n,15828294610n],
 [9791031852n,15560736583n]
];
const add=pairs.map(([x,y])=>{if(x<1n||y<1n||x>R||y>R)throw Error('square');return x*y;});
const all=base.concat(add);
if(new Set(all).size!==23)throw Error('freshness');
const G=Array.from({length:9},()=>[]);
for(const p of add){
 const I=Array.from({length:9},(_,i)=>i).filter(i=>(p/M[i]^p/M[i+10])&1n);
 if(I.length!==2)throw Error('two ports');
 const [i,j]=I;G[i].push(j);G[j].push(i);
}
if(G.some(x=>x.length!==2))throw Error('degree');
const trace=[], seen=new Set();
for(let i=0;i<9;i++)if(!seen.has(i)){
 let u=i,p=-1, L=[];
 while(!seen.has(u)){L.push(u);seen.add(u);const t=G[u].find(j=>j!==p);p=u;u=t;}
 trace.push(L);
}
let d=23,hist={};
for(let i=0;i<20;i++)for(let j=0;j<i;j++){
 const w=all.filter(p=>(p/M[i]^p/M[j])&1n).length;
 d=Math.min(d,w);hist[w]=(hist[w]??0)+1;
}
if(d!==5)throw Error('distance');
if(trace.map(x=>x.join(',')).join(';')!=='0,3,1;2,7,8,4,6,5'||hist[5]!==11)throw Error('witness fingerprint');
```

This is an optimal finite labeled-board error-correction theorem, not a claim about arbitrary T, adaptive query complexity, or Collatz convergence.
