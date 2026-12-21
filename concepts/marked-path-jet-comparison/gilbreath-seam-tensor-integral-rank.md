# Gilbreath seam tensors: integer rank and the cost of hiding physical time

**Finite wheel model.** Take cap-five half-gaps, exact fourth-row observations, fixed initial and terminal residues and four-driver states, and fixed total half-span. Work first with wheel 1155. The rows of a seam matrix are distinct accepted prefixes at a fixed gap index; columns are distinct accepted suffixes; the entry is one exactly for an accepted concatenation. Ordering rows by prefix span and columns by complementary suffix span makes the matrix block diagonal. A *pinned* seam is one of those blocks.

## A field-independent gluing theorem

If every primitive fiber of a given span cutoff has at most five tapes, then every seam matrix of every fiber at that cutoff is totally unimodular, including those with physical span unreported. Indeed, for a primitive fiber there are at most five ones. In the determinant of any square submatrix, two distinct terms of the same sign would differ by a nonidentity even permutation. Their edge sets must differ in at least three rows, and their union therefore needs at least six ones. There can consequently be at most one term of either sign. The first abstract obstruction is the six-edge crown, the 3-by-3 all-ones matrix minus the identity, with determinant 2. This is a lower bound on the size of any real obstruction, not a claim that the crown occurs for these differences.

A nonprimitive fiber factors *exactly* at any state, index and physical span shared by every tape: every concatenation is legal because the two sides share the full deterministic state. Iterate this factorization. At a cut inside a factor, the earlier factors only replicate rows, and the later factors only replicate columns; at a factor boundary the incidence matrix is all ones. Replicating rows or columns preserves total unimodularity. The same argument applies to a pinned physical span since the earlier and later factors have fixed spans. Thus all nonzero Smith factors are 1; rank is unchanged modulo any prime. Moreover, the maximum rank at each cutoff can be computed just on primitive factors. This is a finite arithmetic tensor statement, not a claim for the prime tape.

## Exact rank census through local half-span 39

The all-residue replay gives 614 primitive fibers. Counting all interior gap-index cuts, 1,148 unpinned matrices have rank 1, 1,673 have rank 2, and 21 have rank 3. Counting each occupied physical-offset block separately gives 3,615 rank 1 and 471 rank 2, with no rank 3. These maxima apply also to nonprimitive fibers by the factorization above.

The first pinned rank 2 occurs at half-span **22**, start `(347,5,2,1,1)`, endpoint `(391,4,1,1,1)`, fourth row `0122021`. The two tapes are `1513534` and `3313354`. Cutting after two letters at half-offset 6 yields the identity matrix: the two equal-distance prefixes force different continuations.

The first unpinned rank 3 occurs at half-span **30**, start `(1082,3,2,1,1)`, endpoint `(1142,2,1,0,0)`, fourth row `00000122101`. The three tapes are `12313353432`, `34351513212`, `34353313212`. After five gaps the prefix spans are 10, 16, 18, and each has only one matching suffix. The rank-three matrix is three scalar blocks, not evidence of a three-state carry at one spatial position.

In [Hadamard's primitive five-way example](https://github.com/eliottcassidy2000/math/blob/be889ae7313cd9d565c917dbe1e91771880745a1/research/hadamard-gilbreath-wheel1155-first-primitive-five-global-phase.md), two gaps in, all five tapes meet the same physical offset 8. The two prefixes are `35` and `53`. The incidence rows are `110` and `111`, up to column order: a genuine rank-two carry at one position, despite four of the five tapes later having a scalar product seam. This complements [Shannon's missing corner](https://github.com/eliottcassidy2000/math/blob/55f78be9be6427bf42cee7535af412f87792f1ce/research/shannon-gilbreath-wheel1155-span39-missing-corner-tensor.md) and [Heraclitus's persistent seam bit](https://github.com/eliottcassidy2000/math/blob/ba6618b89fb3b5bba1201b219309d7a1a4d3f597/research/heraclitus-gilbreath-wheel1155-true-seam-cap-and-one-bit-transfer.md). The sharper next target is an equal-distance rank-three seam, or, separately, a characteristic-dependent seam: rank three alone need not carry torsion.

## Three archive transfers

- [Tournament vertex links](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md) suggest retaining a bipartite interface rather than deleting the two shores into one count. No use is made of the archive's conjectural homology statements.
- [Cyclic-tournament Smith/quotient proposal](https://github.com/eliottcassidy2000/math/blob/21b73f9554976f833dbffb7ec3dbfdc5e0be6b78/01-canon/theorems/THM-2532-cyclic-tournament-cayley-algebra-and-chi7-even-quotient.md) is an archive reservation, not a theorem. It suggests checking integral image and quotient rather than benchmarking only over F₂. Here the unit Smith factors are proved from sparse support.
- [Tetrahedral character gluing](https://github.com/eliottcassidy2000/math/blob/1b91742ce55a202b73c80d56561ba56d00b503a6/05-knowledge/results/session34_gauge_representations_20261023/gauge/TETRAHEDRON_CHARACTER_ADDENDUM.md) separates irreducible convolution channels before summing them. Analogously, the seam splits into physical-span blocks; only a block's internal rank is a same-position carry.

## Reproduction

This JavaScript, adapted from the cited wheel compiler, exhausts legal continuations from every reachable marked start. Add an assertion on the returned census or run the function body as an IIFE to print it.

```js
console.log((function(){

function autom(W,r){const ok=x=>x%3&&x%5&&x%7&&x%11,V=Array.from({length:W},(_,i)=>i).filter(ok);let S=[],seen=new Set();function go(p,E,k){if(k===r){let x=[p,...E];if(!seen.has(x.join())){seen.add(x.join());S.push(x)}return}for(let g=1;g<=5;g++){let q=(p+2*g)%W;if(!ok(q))continue;let e=[g],x=g;for(let y of E)e.push(x=Math.abs(x-y));go(q,e,k+1)}}for(let p of V)go(p,[],0);let id=new Map(S.map((x,i)=>[x.join(),i])),T=S.map(([p,...E])=>{let a=Array.from({length:5},()=>[]);for(let g=1;g<=5;g++){let q=(p+2*g)%W;if(!ok(q))continue;let e=[g],x=g;for(let y of E)e.push(x=Math.abs(x-y));a[e.pop()].push(id.get([q,...e].join()))}return a});return {S,T}}
const {S,T}=autom(1155,4),id=new Map(S.map((x,i)=>[x.join(),i])),W=1155;
const span=r=>((r-527+W)%W*578)%W;
function trace(start,w){let [p,...E]=start,s=0,A=[{s,state:start,t:0}];for(let g of [...w].map(Number)){p=(p+2*g)%W;s+=g;let a=[g],x=g;for(let y of E)a.push(x=Math.abs(x-y));a.pop();E=a;A.push({s,state:[p,...E],t:A.length})}return A}
let groups=[],P=[];
for(let i=0;i<S.length;i++){
 let s=span(S[i][0]);let M=new Map();
 function rec(i,u,w,g){if(u){let k=i+":"+w,a=M.get(k);if(a)a.paths.push(g);else M.set(k,{i,u,w,paths:[g]})}
  for(let e=0;e<5;e++)for(let j of T[i][e]){let y=S[j][1];if(u+y<=39)rec(j,u+y,w+e,g+y)}
 }rec(i,0,"","");
 for(let o of M.values())if(o.paths.length>1){
  o.paths.sort();
  let g={from:s,to:s+o.u,start:S[i],end:S[o.i],w:o.w,paths:o.paths};groups.push(g);
  let aa=g.paths.map(w=>trace(g.start,w)),key=x=>[x.t,x.s,...x.state].join(),B=aa.slice(1).map(a=>new Set(a.map(key))),common=aa[0].filter(x=>B.every(s=>s.has(key(x))));
  if(common.length===2)P.push(g);
 }
}


function det(M){if(M.length===0)return 1;return M[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(M.slice(1).map(r=>r.filter((_,k)=>j!==k))),0)}
function subsets(n,k,i=0){if(k===0)return [[]];let A=[];for(let j=i;j<=n-k;j++)for(let a of subsets(n,k-1,j+1))A.push([j,...a]);return A}
let hist={},first={},bad=[],max={};
for(let g of P)for(let t=1;t<g.w.length;t++)for(let z of [false,true]){
 let B=new Map(), sum=s=>[...s].reduce((a,b)=>a+ +b,0);
 for(let w of g.paths){let p=w.slice(0,t),k=z?sum(p):0;if(!B.has(k))B.set(k,[]);B.get(k).push(w)}
 for(let [span,ws] of B){
 const L=[...new Set(ws.map(w=>w.slice(0,t)))],R=[...new Set(ws.map(w=>w.slice(t)))];
 const M=L.map(l=>R.map(r=>+(ws.includes(l+r))));let r=0,unit=0;
 for(let k=1;k<=Math.min(L.length,R.length);k++)for(let a of subsets(L.length,k))for(let b of subsets(R.length,k)){let v=Math.abs(det(a.map(i=>b.map(j=>M[i][j]))));if(v)r=k;if(v===1)unit=k;}
 let key=z+":"+r;hist[key]=(hist[key]||0)+1;
 let q={g,t,span,L,R,M};if(!first[key]||g.to-g.from<first[key].g.to-first[key].g.from)first[key]=q;
 if(r!==unit)bad.push(q);
 }
}
return {hist,first,bad,total:P.length};
})());
```
