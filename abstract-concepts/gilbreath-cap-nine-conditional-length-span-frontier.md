# Gilbreath cap 5 through 9: the sharp conditional length–span frontier

For consecutive primes greater than 11, restrict the half-gaps to at most K. A positive run of multiples of 3 on the third absolute-difference row has a constant second-row residue R modulo 3. [The original cap-nine wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/c7498d876d22b8edb768f9b46cc3ed1e6b052e29/abstract-concepts/gilbreath-depth-three-positive-cap-nine-wheel-cutoff.md) gave the length ceilings 28,9,6. Here is the joint maximum length and minimum span at that length for every cap through nine. Spans are in the original, unhalved coordinate.

| K | R=0 length/span | R=1 length/span | R=2 length/span |
|---:|---:|---:|---:|
| 1–4 | none | none | none |
| 5 | 8 / 82 | none | none |
| 6 | 10 / 106 | 2 / 40 | none |
| 7 | 14 / 146 | 7 / 68 | none |
| 8 | 27 / 312 | 7 / 68 | 6 / 62 |
| 9 | 28 / 330 | 9 / 90 | 6 / 62 |

All maxima are unconditional upper bounds, all minima are unconditional lower bounds at those lengths, and both are sharp in the all-prime admissibility model. They are simultaneously sharp for consecutive primes conditional on Dickson's prime-tuples conjecture. This is not an assertion that the cap-eight length 27 occurs within the finite range already checked, and not a proof of Gilbreath.

The distinction at cap eight is substantial: lowering the cap by one costs a single cell and 18 span units on the zero lane, but two cells on the one lane. The cap-eight maximizing word below is the cap-nine maximizing word with its final 9 deleted. At maximum length, the zero-lane shortest word is unique up to reversal for each cap from five through nine. Representative shortest maximizing words (each digit is one half-gap):

```
5  51545154515  -  -
6  6515451545156  35615  -
7  37651545154515673  3127332733  -
8  373218487848762678151815187848  3127332733  183318331
9  3732184878487626781518151878489  293127332733  183318331
```

## Proof and scope

Use the 1155 wheel, writing u for the last vertex in the half-coordinate modulo 1155, and retain (u,a,b,c) for the most recent three gaps. All four sites must be units. A legal edge appends d≤K, reaches another unit, and changes the exact second-row magnitude while staying in the same residue class. Charge d for the edge and a+b+c for the initial state. The layer-L reverse minimum is the cheapest suffix of exactly L edges. This proves the lower span at every feasible length, and an empty layer proves exclusion of all longer lengths. Backtracking ties through the layers enumerates every minimizing word with its permitted wheel phase. A separate forward recurrence, propagating least paid span to each state, agrees on all 27 cap/lane maximum-length endpoints.

For every one of the 124 nonempty cap/lane/length combinations the program finds an all-prime-admissible word on the minimum-span layer. A tape has at most 32 sites, so in addition to the wheel it suffices to test non-coverage at 13,17,19,23,29,31; parity is handled by choosing an odd start. For conditional consecutive realization assign a different prime greater than the span to each unused odd position in the tape. This CRT condition forces each omission composite without killing a selected form; it preserves original admissibility at every other prime. Apply Dickson to those selected forms on the progression. This is the only conjectural step.

```js
const W=1155, U=Array.from({length:W},(_,i)=>[3,5,7,11].every(p=>i%p)), D=(a,b,c)=>Math.abs(Math.abs(a-b)-Math.abs(b-c));
function lane(R,L,K=9){
 let S=[], E=new Map(), C=[new Map()];
 for(let s=0;s<W;s++)if(U[s])for(let a=1;a<=K;a++)if(U[(s+a)%W])for(let b=1;b<=K;b++)if(U[(s+a+b)%W])for(let c=1;c<=K;c++)if(U[(s+a+b+c)%W]&&D(a,b,c)%3===R){
  const u=(s+a+b+c)%W,id=1000*u+100*a+10*b+c;S.push([id,a,b,c,s]);C[0].set(id,0);
  let g=[];for(let d=1;d<=K;d++){const v=(u+d)%W,k=D(b,c,d);if(U[v]&&k%3===R&&k!==D(a,b,c))g.push([1000*v+100*b+10*c+d,d]);}
  E.set(id,g);
 }
 let series=[];
 for(let l=1;l<=L+1;l++){let B=new Map();for(const [x,g] of E){let m=Infinity;for(const [y,d] of g)m=Math.min(m,d+(C[l-1].get(y)??Infinity));if(m<Infinity)B.set(x,m);}C.push(B);let best=Infinity;for(const [x,a,b,c] of S)best=Math.min(best,a+b+c+(B.get(x)??Infinity));series.push(2*best);}
 if(!Number.isFinite(series[L-1]))return {series,markedMinimizers:0,words:[],admiss:[]};
 const bound=series[L-1]/2;let all=0,A=new Map(),admiss=new Map();
 function dfs(x,l,b,w,s){if(!l){all++;const k=w.join("");A.set(k,w.slice());let o=[0];for(const d of w)o.push(o.at(-1)+2*d);if([13,17,19,23,29,31].every(p=>new Set(o.map(t=>t%p)).size<p))admiss.set(k,[s,o]);return;}
 for(const [y,d] of E.get(x))if(d+(C[l-1].get(y)??Infinity)===b){w.push(d);dfs(y,l-1,b-d,w,s);w.pop();}}
 for(const [x,a,b,c,s] of S)if(a+b+c+(C[L].get(x)??Infinity)===bound)dfs(x,L,bound-a-b-c,[a,b,c],s);
 return {series,markedMinimizers:all,words:[...A.keys()],admiss:[...admiss]};
}
let tested=0;const table=[];
for(let K=1;K<=9;K++){
 const row=[];
 for(let R=0;R<3;R++){
  const q=lane(R,28,K).series;
  const n=q.findIndex(x=>!Number.isFinite(x));
  if(!n){row.push(null);continue;}
  if(n<0)throw Error("ceiling search too short");
  row.push([n,q[n-1]]);
  for(let l=1;l<=n;l++){if(!lane(R,l,K).admiss.length)throw Error([K,R,l]);tested++;}
 }
 table.push(row);
}
if(tested!==124)throw Error(tested);console.log(table);
```

## Three archive draws

* [Graceful gap-tail leaf insertion](https://github.com/eliottcassidy2000/math/blob/cee3d304787c467f70b1a259fbc9429a6ac245c8/01-canon/theorems/THM-2787-signed-path-sum-weyl-orbit-and-gap-tail-leaf-insertion.md): its marked attachment changes which tail of lengths is legal. The corresponding exact seam here is the last three gaps, not just their aggregate cost.
* [Continued-fraction last-dip residual list](https://github.com/eliottcassidy2000/math/blob/0bc10c71d65234987c66d30988d7b78f00baf506/05-knowledge/results/collatz_last_dip_residual_cf_20261005.out): an admissible length bound is separate from having a location realizing that length. Here an empty min-plus layer is an exclusion, while a finite layer still needs prime admissibility, then consecutiveness.
* [Sierpiński tournament census](https://github.com/eliottcassidy2000/math/blob/09bb9668ec1833f122a2ab02d68c8b686f20f6d1/05-knowledge/results/sierpinski_tournament.out): a small alphabet reused across scales makes large jumps in reachable census possible. In this wheel the large cap-seven-to-eight jump is an actual discrete transition, measured without invoking any fractal exponent.
