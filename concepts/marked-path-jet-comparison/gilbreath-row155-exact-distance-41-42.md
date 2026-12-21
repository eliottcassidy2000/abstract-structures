# Exact optima 80 and 81 at row-155 distances 41 and 42

On the actual 20-word row-155 language, replace XOR 30466 in the [distinct uniform 76-bank](./gilbreath-row155-uniform-76-distinct-read-switching.md) by five XORs:
```
26146 4074 32006 23657 14104
```
Across the 190 pairs the five replacement functions distinguish every pair at least once, and distinguish every pair cut by the old XOR at least twice. Thus **80 distinct reads attain distance 41**. [Hardy's two-four-space lower bound](https://github.com/eliottcassidy2000/math/blob/5f2c2a5e9fa2537fb083d9eb58cbedb17b201938/research/hardy-gilbreath-row155-two-four-spaces-new-residue-obstruction.md) gives 80 at distance 41 and adds 76 per 40 additional distance, so this also establishes the exact optimum 80+76j at every distance 41+40j when repeats are allowed. Appending XOR 2237, the XOR of the entire bank, gives the even extension with 81 reads at distance 42; deleting one arbitrary read from any distance-42 bank gives the matching lower bound. The same implication holds at all 42+40j.

All five new masks and XOR 2237 avoid the seven other blocks in the [eight-block packing](./gilbreath-row155-eight-disjoint-uniform-blocks.md), so the same bounds are attained **without repeating a logical XOR through distance 321/322**. The finite construction helps classify the row-155 fault budget; it does not establish prime renewal.

```js
const C=[0,1,2,4,8,14,16,32,64,96,128,256,512,1024,1216,2048,4096,8192,16384,16400], M=[847,2639,2993,3877,3883,4281,4790,5501,5723,6008,6553,7062,7287,7626,7652,7794,8626,9107,9591,9963,10076,10428,10909,11347,11604,11748,11864,12399,12446,12910,13989,14248,14791,15304,15527,16267,17454,17823,17868,18334,18417,19237,19243,19615,19650,20126,20209,20947,21221,21318,21673,22182,22601,22900,22906,23260,25031,25173,25211,25580,25906,26851,27114,27368,27708,28989,29905,29961,30416,30466,31034,31282,31509,31757,32262,32513], P=[[0,16,3,4,2,5,6,9,8,7,14,1,11,13,10,15,17,12,19,18],[0,15,3,4,5,2,6,7,8,9,14,11,12,10,13,16,1,17,18,19],[0,16,2,4,5,3,18,7,8,9,14,17,11,10,13,1,15,12,6,19],[0,17,2,4,3,5,19,9,8,7,10,16,1,14,13,15,11,12,18,6],[0,11,2,5,3,4,19,9,8,7,13,15,16,14,10,12,17,1,18,6],[0,16,5,3,2,4,19,7,8,9,13,11,12,10,14,1,17,15,18,6],[0,11,5,4,2,3,18,7,8,9,10,1,17,14,13,12,16,15,6,19]];
const removed=30466,add=[26146,4074,32006,23657,14104];
const p=x=>{let r=0;while(x){r^=1;x&=x-1;}return r;};
const V=Array.from({length:32768},(_,m)=>C.reduce((a,x,i)=>a+(p(x&m)<<i),0));
const inv=new Map(V.map((x,i)=>[x,i])),full=(1<<20)-1;
const T=M.filter(m=>m!==removed).concat(add);
function verify(A,d){
 if(A.length!==new Set(A).size)throw Error("logical repeat");
 for(let i=0;i<20;i++)for(let j=0;j<i;j++)
  if(A.reduce((s,m)=>s+p((C[i]^C[j])&m),0)<d)throw Error("distance");
}
for(let j=0;j<=7;j++){
 if(T.length!==80+76*j || T.reduce((a,m)=>a^m,0)!==2237)throw Error("size or parity");
 verify(T,41+40*j);verify(T.concat(2237),42+40*j);
 if(P[j])for(const m of M){
  let v=P[j].reduce((a,i,k)=>a+((V[m]>>i&1)<<k),0);
  if(v&1)v^=full;
  const w=inv.get(v);if(w===undefined)throw Error("physical");
  T.push(w);
 }
}
```

Mechanism crosswalk: the [even-extension parity lemma](https://github.com/eliottcassidy2000/math/blob/82829d56eef6c81b706f5bf8c5269b7eb3706080/research/erdos-gilbreath-row155-parity-extension-exact-window.md) adds a dependent global bit to tighten every worst odd pair; [Hadamard's moving-mark fork](https://github.com/eliottcassidy2000/math/blob/be72ccc86eced99f7e8487301e924188198f728a/research/hadamard-chan-pak-moving-mark-moment-fork.md) similarly exposes missing data by changing one read interface; the [three-way Frobenius patch comparison](https://github.com/eliottcassidy2000/math/blob/6c65cd2f7f2f206379b5c85726693973cf0b3220/research/heraclitus-gilbreath-three-wall-patches-frobenius-smith.md) separates physical lift constraints from a rank or pairwise calculation.
