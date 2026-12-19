# Cheapest five-block fences can also have the biggest rough-hole cube

Compare the [nearest mixed five](https://github.com/eliottcassidy2000/abstract-structures/blob/73a48a2f5acf9d6b34e658ca8915286addd5aca4/concepts/local-update-global-read/gilbreath-nearest-five-two-roughness-cubes.md) and the [four cap-163 placements](https://github.com/eliottcassidy2000/math/blob/95565637387310c429eb04b062455163d3b21d4f/research/nemenyi-gilbreath-five-fence-phase-cross-at-cap-163.md). For each, remove every hole forced to have a small prime factor by the marks alone (a prime with just one safe residue hits that hole). On the remaining named hole set U, call J compatible when adjoining it to the marks gives an admissible prime tuple. The inclusion-maximal compatible sets, not just their sizes, follow below.

| Start spread | Size of U | Sizes of maximal compatible sets | Prime creating the remaining constraint |
|---:|---:|---|---:|
| 4,960,857,143,368 | 19 | 17, 17 | 59 |
| 5,793,662,827,078 | 22 | 21, 20 | 71 |
| 5,793,662,827,080 | 22 | 21, 20 | 71 |
| 7,281,081,998,190 (both) | 17 | 17 | none |

**Exact named structure.** In the shorter forward cap-163 placement, a compatible set must omit either the hole (block 3, local 288) or both holes (3,58) and (5,228). Thus there are exactly two minimal forbidden pairs: the first hole paired with either of the other two. The other 19 holes are freely includable. Under reflection the omitted singleton becomes (3,4) and the two-hole omission becomes (1,66) and (3,234). In the nearest placement the two disjoint omitted pairs are (1,142)/(2,94) and (4,234)/(5,200), so its minimal forbidden pairs form K2,2. The longer cap-163 placements have no residual forbidden pairs or higher obstructions.

**Proof and replay.** For a prime p the safe residues are the residues not occupied by a mark; a phase is the negative of the translation. Each phase kills one subset of holes. Retain only inclusion-minimal kill masks at each prime, then repeatedly form unions and retain inclusion-minimal unions. A set J survives all primes iff it lies in the complement of at least one final mask. The pruning is exact: replacing a mask by a subset cannot create an extra killed hole, and every retained mask is witnessed. Only primes through |A|+|U| need be checked once the singleton-guarded sites are removed; for bigger primes the marks and U cannot occupy every residue. The singleton guards themselves are all detected by |A|+1. In these five cases at most one prime remains after primes admitting the empty kill mask are discarded. The replay computes literal locations, not just total counts.

**Prime meaning is conditional.** In either short cap-163 orientation, the 21 sites in the largest compatible set can independently be declared prime or composite within one common phase up to any chosen finite bound. First avoid the marks and the 21 sites, and arrange witnesses for the other holes: the singleton guards kill the already-forced holes, and at 71 the only possible minimal mask avoiding the 21 kills the named omitted singleton. Then for the subset declared composite add distinct fresh primes above the full footprint and cutoff. The [same Dickson–Hardy–Littlewood argument](https://github.com/eliottcassidy2000/abstract-structures/blob/73a48a2f5acf9d6b34e658ca8915286addd5aca4/concepts/local-update-global-read/gilbreath-nearest-five-two-roughness-cubes.md) realizes every choice infinitely often if the conjecture holds. There is no unconditional prime occurrence.

**Late CRT tail.** Combined with the [all-order fence law](https://github.com/eliottcassidy2000/math/blob/857906d0062211fbc3700d771aad66e221113fb6/research/euler-gilbreath-fence-all-order-mertens-polynomial.md), the top nonzero orders are 17, 21, and 17 respectively. At maximum roughness the survivor sets are disjoint events, so the leading coefficient is simply the sum of the singular-series ratios over the maximum-sized sets (two terms for the nearest placement, one for each cap-163 placement). This is independent of the least full guard cap or the number of phases at that cap. In particular at least 18 holes surviving is impossible in the nearest and both longer cap-163 placements once B ≥ 79, but has positive CRT mass at every finite bound in each shorter cap-163 orientation.

Three separate archive mechanisms:
- [Fixed-spine versus full tournament](https://github.com/eliottcassidy2000/math/blob/b5dd1469f3db5144db3bf7aa4ac22636a4ad6f8e/07-reflections/two-models-staircase-recursion.md): an admissible augmented pattern is a marked restriction of the space, not a count of actual prime occurrences; its maximum free-site dimension does not determine weight.
- [Full odd-cycle conflict graph](https://github.com/eliottcassidy2000/math/blob/b5dd1469f3db5144db3bf7aa4ac22636a4ad6f8e/04-computation/monodromy_full_omega_s90b.py): record actual named minimal obstructions rather than just their count; here the complete conflict system happens to reduce to a graph, unlike a general residue cover.
- [Arborescences versus Hamilton paths](https://github.com/eliottcassidy2000/math/blob/b5dd1469f3db5144db3bf7aa4ac22636a4ad6f8e/04-computation/arborescences_vs_hampaths_klein_S314.py): the guard census and roughness count are two distinct readouts on one object, just as an arborescence determinant does not count Hamilton paths.

## Replay

```js
const X=[[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,82,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,8,18,24,30,38,44,50,60,68,72,78,84,92,102,108,110,114,122,128,134,138,140,144,152,162,170,180,182,192,194,198,204,212,222,224,234,242,248,254,260,270,278,282,284,290,294],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,214,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,210,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,4,10,12,16,24,34,40,46,52,60,70,72,82,90,96,100,102,112,114,124,132,142,150,154,156,160,166,172,180,184,186,192,202,210,216,222,226,234,244,250,256,264,270,276,286,294]];
const rows=[[[0,5,0,2,2],[0,2346030053736,2626695451380,4018959046228,5793662827078]],[[0,3,2,2,1],[0,116157811266,2787932589568,5536659840838,7281081998190]],[[4,5,5,0,3],[0,1744422157350,4493149408620,7164924186924,7281081998190]],[[5,5,3,2,3],[0,1774703780850,3166967375700,3447632773342,5793662827080]]];

rows.unshift([[1,5,2,3,2],[0,248064704256,3912766840108,4668144730746,4960857143368]]);
const primes=n=>Array.from({length:n-1},(_,i)=>i+2).filter(p=>{for(let k=2;k*k<=p;k++)if(p%k===0)return false;return true});
const size=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
const prune=L=>{const K=[];for(const v of [...new Set(L)].sort((x,y)=>size(x)-size(y)))if(!K.some(w=>(w&v)===w))K.push(v);return K;};
const out=rows.map(([types,h])=>{
 const A=types.flatMap((t,i)=>X[t].map(x=>x+h[i]));
 const H=types.flatMap((t,i)=>Array.from({length:X[t].at(-1)-1},(_,j)=>j+1).filter(x=>!X[t].includes(x)).map(x=>[i+1,x,h[i]+x]));
 const P=primes(A.length+H.length),R=P.map(p=>{const bad=new Set(A.map(x=>x%p));return Array.from({length:p},(_,r)=>r).filter(r=>!bad.has(r));});
 if(R.some(r=>!r.length))throw Error("admissibility");
 const U=H.filter(([, ,x])=>!P.some((p,i)=>R[i].length===1&&x%p===R[i][0]));
 if(P.some((p,i)=>p>A.length+U.length&&R[i].length===1))throw Error("unexpected late forcing");
 let V=[0n], fp=[], prof=[];
 for(let i=0;P[i]<=A.length+U.length;i++){
  const g=prune(R[i].map(r=>U.reduce((m,[, ,x],j)=>x%P[i]===r?m|(1n<<BigInt(j)):m,0n)));
  if(g[0]!==0n){V=prune(V.flatMap(v=>g.map(w=>v|w)));fp.push(P[i]);prof.push(V.length);}
 }
 const b=Math.min(...V.map(size)), opt=V.filter(m=>size(m)===b);
 return {span:h.at(-1),forced:H.length-U.length,U:U.length,b,max:U.length-b,n:opt.length,alive:opt.map(m=>U.filter((_,i)=>!((m>>BigInt(i))&1n)).map(q=>q.slice(0,2))),facets:V.map(m=>({guarded:U.filter((_,i)=>((m>>BigInt(i))&1n)).map(q=>q.slice(0,2)),r:U.length-size(m)})),fp,prof};
});

const key=out.map(v=>[v.span,v.U,v.fp,v.facets.map(x=>x.r)]);
if(String(key)!=="4960857143368,19,59,17,17,5793662827078,22,71,21,20,7281081998190,17,,17,7281081998190,17,,17,5793662827080,22,71,21,20")throw Error("profile");
console.log(JSON.stringify(out));
```
