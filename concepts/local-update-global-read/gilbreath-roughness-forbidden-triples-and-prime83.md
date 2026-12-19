# Gilbreath roughness conflicts need triples, and prime 83 makes two kinds of repair

This is the minimal-forbidden-set dual of the [82-placement roughness census](https://github.com/eliottcassidy2000/math/blob/5b545d156b90929ec3eb9ab381cdf29ca9ce899e/research/gilbreath-five-fence-roughness-dimension-census.md). Preserve all 235 marks. Discard forced holes (sites already hit by a prime with just one mark-safe residue). On the remaining named holes, a subset is compatible if adding it to the marks never fills a prime wheel.

| Sizes of minimal forbidden sets in one placement | Number of placements |
|---|---:|
| no forbidden sets | 46 |
| one pair | 20 |
| two pairs | 4 |
| four pairs | 4 |
| two pairs and two triples | 8 |

All 16 minimal triples come from **prime 79**, not 83. For the forward AAAAC placement at starts 0, 909549630990, 1203362940780, 1782958217040, 5261140146388, the triples are {(2,58),(2,142),(5,42)} and {(2,58),(2,142),(5,200)} in (block, local offset). The two separate pairs are {(2,190),(5,200)} and {(3,162),(5,200)}, both from prime 53. In particular all three two-hole subtests of the first triple pass the entire wheel. Each of the four forward switch variants and its reflection has this size profile. Exactly 66 of the 82 residual compatibility complexes are matroids: 46 free matroids and 20 with one parallel pair. For the other 16 the replay exhibits failed circuit elimination. In the displayed triple case, eliminate (5,200) from the two forbidden pairs: the remaining sites form a compatible pair, not a circuit.

## What 83 actually adds

The [eight 79-to-83 failures](https://github.com/eliottcassidy2000/math/blob/e404113ef634d18237dc8657d83cb6e8c94c00d8/research/nemenyi-gilbreath-five-block-maximal-roughness-cubes.md) are different from the eight higher-order cases. There are **four forced singletons and four genuine pairs** before the newly forced holes are stripped:

- At spread 6,838,970,936,672, the 83-safe hole residue is 13 at (5,190) and 65 at (4,288). Both holes survived the earlier mandatory choices; one must now be hit, but either can be the one. Its reflected variants give the other pair cases.
- At spread 7,243,200,649,928, the forward orientations have just one safe residue, 20, meeting only (3,162) among the previously unforced holes. Reflected variants have just residue 23 and hole (3,130). Here 83 forces the named hole out of every all-prime extension.

## Proof mechanism

A prime p forbids exactly those subsets meeting every mark-safe residue class. If even one class contains no residual hole, p forbids nothing. Otherwise take one hole per safe class to list every inclusion-minimal local obstruction. Pool these transversals across the primes and remove any set containing a smaller one. This produces the full global clutter, not just upper bounds or sampled witnesses. Bound the primes by the total cardinality of marks and residual holes (at most 300); forced singleton guards can only be at primes ≤236. For the 83 test, use only the singleton guards through 79 before listing the missing safe classes at 83. No prime realizations are claimed.

Three archive transfers:
- [Fibonacci tilings and Fano circuits](https://github.com/eliottcassidy2000/math/blob/b5dd1469f3db5144db3bf7aa4ac22636a4ad6f8e/04-computation/matroid_fibonacci_88.py) give the circuit-elimination test, not an assumption that residue compatibility is linear.
- [Berggren odd-profile moments](https://github.com/eliottcassidy2000/math/blob/b5dd1469f3db5144db3bf7aa4ac22636a4ad6f8e/01-canon/theorems/THM-3362-odd-berggren-determinant-ray-factorial-closure.md) provide another exact distinction between two tests and a first genuine three-way obstruction; here the three addresses, not a scalar moment, constitute the witness.
- [Kneser higher-order tournament decks](https://github.com/eliottcassidy2000/math/blob/b5dd1469f3db5144db3bf7aa4ac22636a4ad6f8e/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md) distinguish a pairwise view from the next face level. A compatibility graph loses all 16 of these triples.

## Replay

Run after the literal `X` and `rows` declarations in the pinned 82-placement census above. No primality tests on the translated marks are used.

```js

const P=Array.from({length:299},(_,k)=>k+2).filter(p=>{for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true;});
const pc=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
const out=rows.map(({types,starts,cap})=>{
 const A=types.flatMap((t,i)=>X[t].map(x=>x+starts[i]));
 const H=types.flatMap((t,i)=>Array.from({length:X[t].at(-1)-1},(_,j)=>j+1).filter(x=>!X[t].includes(x)).map(x=>[i+1,x,x+starts[i]]));
 const R=P.map(p=>{const a=new Set(A.map(x=>x%p));return Array.from({length:p},(_,r)=>r).filter(r=>!a.has(r));});
 if(R.some(r=>!r.length)||A.length!==235)throw Error("marks");
 const U=H.filter(([, ,x])=>!P.some((p,i)=>R[i].length===1&&x%p===R[i][0]));
 if(A.length+U.length>300)throw Error("bound");
 const M=new Map(), live=[];
 for(let i=0;i<P.length;i++){
  const p=P[i], G=R[i].map(r=>U.flatMap(([, ,x],j)=>x%p===r?[1n<<BigInt(j)]:[]));
  if(G.some(a=>!a.length))continue;
  let prod=[0n];for(const g of G)prod=prod.flatMap(m=>g.map(b=>m|b));
  live.push([p,G.map(a=>a.length)]);
  for(const m of prod){if(!M.has(m))M.set(m,[]);M.get(m).push(p);}
 }
 const keep=[];
 for(const m of [...M.keys()].sort((a,b)=>pc(a)-pc(b)))if(!keep.some(k=>(k&m)===k))keep.push(m);
 const nz=keep.map(m=>({d:pc(m),p:M.get(m),s:U.filter((_,i)=>(m>>BigInt(i))&1n).map(a=>a.slice(0,2))}));
 return {types,starts,cap,u:U.length,live,nz};
});

const shape={},mat={},traps=[];
for(const v of out){
 const C=v.nz.map(a=>new Set(a.s.map(t=>t.join(":"))));
 let bad=false;
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)for(const e of C[i])if(C[j].has(e)){
  const w=new Set([...C[i],...C[j]].filter(x=>x!==e));
  if(!C.some(s=>[...s].every(x=>w.has(x))))bad=true;
 }
 const k=v.nz.map(x=>x.d).sort().join("")||"none";
 shape[k]=(shape[k]||0)+1;
 mat[String(!bad)]=(mat[String(!bad)]||0)+1;
}
for(const {types,starts} of rows){
 const A=types.flatMap((t,i)=>X[t].map(x=>x+starts[i]));
 const H=types.flatMap((t,i)=>Array.from({length:X[t].at(-1)-1},(_,j)=>j+1).filter(x=>!X[t].includes(x)).map(x=>[i+1,x,x+starts[i]]));
 const R=P.filter(p=>p<=83).map(p=>[p,Array.from({length:p},(_,k)=>k).filter(k=>!A.some(x=>x%p===k))]);
 const U=H.filter(([, ,x])=>!R.some(([p,r])=>p<=79&&r.length===1&&x%p===r[0]));
 const [p,r]=R.at(-1),G=r.map(k=>U.filter(a=>a[2]%p===k).map(a=>a.slice(0,2)));
 if(G.every(a=>a.length))traps.push([starts.at(-1),r,G]);
}
if(shape.none!==46||shape["2"]!==20||shape["22"]!==4||shape["2222"]!==4||shape["2233"]!==8||mat.true!==66||mat.false!==16)throw Error("census");
if(traps.length!==8||traps.filter(([,r])=>r.length===1).length!==4||traps.some(([,r,G])=>r.length>2||G.some(x=>x.length!==1)))throw Error("83 split");
console.log({shape,mat,traps});

```
