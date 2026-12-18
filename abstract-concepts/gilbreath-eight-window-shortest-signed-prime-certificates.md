# Minimum signed prime certificates for the eight-return window deck

The [exact window deck](https://github.com/eliottcassidy2000/abstract-structures/blob/007e47c226343137ed3ca4033e1863fe5a3f7aca/abstract-concepts/gilbreath-eight-return-window-deck-interior-survival.md) found that eight-return cap-291 survivors can carry a valid four- or five-window only at the second and third slots. Here are **all shortest certificates** for the other five slots. A positive prime tests the whole eight-word tape; a negative prime tests just the named shorter window. Slot indices start at 1. Distinguish this mixed-certificate question from finding a short-only veto after imposing the entire long bank.

| Window length | Slot | All smallest inconsistent signed banks |
|---:|---:|---|
| 4 | 1 | {383, −151} |
| 4 | 4 | {211, −151} |
| 4 | 5 | {211, −157, −167} |
| 5 | 1 | {211, 311, −137, −199} |
| 5 | 4 | {383, −149}; {251, −137} |

In particular the five-window prefix has **no** mixed certificate of size two or three. Its unique minimum uses two tests of each length. At its suffix either of two tests in each bank supplies an exact two-prime certificate, in the two matched combinations shown.

## Why the certificate is complete

For a prime and one permissible starting phase, the constraint is a product of 108-bit word masks, one per return, transported by 60,060 per return. Intersect two boxes by bitwise AND in the shared slots. Two phase boxes combine iff each component is nonempty; a word can then be chosen separately at each return. Use OR over the choice of phase per tested prime, not a different phase per return. A prime with an all-word box is an identity and cannot occur in a minimum conflict. Larger primes are identity constraints by the endpoint bound. If a prime is individually permissible at both lengths, its short test is implied by its own long test, and it cannot form a bad pair with *any* long test: the whole depth-eight bank is nonempty and passes that short test by phase transport. Purely long or purely short subfamilies are feasible. Thus it suffices to enumerate one-long/one-short pairs and, only at the two remaining empty placements, both mixed splits of triples. At the remaining five-prefix placement enumerate all three mixed splits of quadruples. No searching over actual prime windows, and no extrapolation of a priority-ranked shortlist.

The upper certificates stand on their own even without exact census counts. The all-small-subsets check supplies the lower bounds. Other larger inclusion-minimal certificates are not classified here.

## Replay

Use `O` and `gen(m)` from the [depth-eight source](https://github.com/eliottcassidy2000/abstract-structures/blob/d69f965c4f0ed58cd8f12fd959b2c9145ee725ba/abstract-concepts/gilbreath-hub-decision-diagram-five-seven-eight.md). The cuts are every prime through `180*m+1` except base primes and those individually incapable of the specified number of returns. This is runnable as the body of an ordinary function with those inputs.

```js
const F=(1n<<108n)-1n;
const mk=m=>gen(m).map(({p,H})=>[p,H.map(x=>x.map(S=>S.reduce((r,w)=>r|(1n<<BigInt(w)),0n)))]).filter(([p,H])=>!H.some(v=>v.every(x=>x===F)));
const a=mk(8), out=[];
function meet(A,B,d=0){
 const C=[];
 for(const a of A) for(const b of B){
  const q=a.slice();let ok=true;
  for(let j=0;j<b.length;j++)if(!(q[j+d]&=b[j])){ok=false;break;}
  if(ok)C.push(q);
 }
 return C;
}
function compatible(A,B,d=0){
 return A.some(a=>B.some(b=>b.every((z,j)=>(z&a[j+d])!==0n)));
}

const allSmall=[];
for(const [m,d] of [[4,0],[4,3],[4,4],[5,0],[5,3]]){
 const b=mk(m), pair=[];
 for(const [p,X] of a)for(const [q,Y] of b)if(!compatible(X,Y,d))pair.push([p,q]);
 allSmall.push(pair);
}
if(JSON.stringify(allSmall)!=="[[[383,151]],[[211,151]],[],[],[[383,149],[251,137]]]")throw Error("pairs");
const triples=[];
for(const [m,d] of [[4,4],[5,0]]){
 const b=mk(m), LL=[], SS=[];
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
  const X=meet(a[i][1],a[j][1]);for(const [q,Y] of b)if(!compatible(X,Y,d))LL.push([a[i][0],a[j][0],q]);
 }
 for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){
  const X=meet(b[i][1],b[j][1]);for(const [p,Y] of a)if(!compatible(Y,X,d))SS.push([p,b[i][0],b[j][0]]);
 }
 triples.push([LL,SS]);
}
if(JSON.stringify(triples)!=="[[[],[[211,157,167]]],[[],[]]]")throw Error("triples");
const m=5,d=0,b=mk(m);const pairs=B=>B.flatMap(([p,P],i)=>B.slice(i+1).map(([q,Q],j)=>[p,q,meet(P,Q),i+j+1]));
const L=pairs(a),S=pairs(b),res=[];
for(const [p,q,X] of L)for(const [v,w,Y] of S)if(!compatible(X,Y,d))res.push([[p,q],[v,w]]);
for(const [p,q,X,i] of L)for(const [r,Y] of a.slice(i+1)){const Z=meet(X,Y);for(const [v,W] of b)if(!compatible(Z,W,d))res.push([[p,q,r],[v]]);}
for(const [p,q,X,i] of S)for(const [r,Y] of b.slice(i+1)){const Z=meet(X,Y);for(const [v,W] of a)if(!compatible(W,Z,d))res.push([[v],[p,q,r]]);}
if(JSON.stringify(res)!=="[[[211,311],[199,137]]]")throw Error("quadruples");
```

## Independent archive connections

- [5-adic cooling veto](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/research/ramanujan-collatz-twenty-odd-complete-five-adic-endpoint-screen.md): a local suffix accepts some incoming states and rejects others; its clock cannot substitute for the legality clock. This is the same distinction between the long phase and the independently restarted short phase.
- [Four-bit pairwise-independent Fourier cone](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/01-canon/theorems/THM-3396-four-bit-pairwise-independent-fourier-cone.md): full lower-order shadow data can miss a cell constraint. Here all size-three tests pass at the five-prefix placement, even though a particular four-factor incidence is empty. These are different models, both with an exact finite higher-order obstruction.
- [Profinite Poisson rate mixing](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/05-knowledge/results/weil_erdos25_profinite_poisson_cantor_mixtures_20261211.md): integrating over a shared phase is different from assigning an independent phase to each partial read. The direct discrete counterpart here is the union of intersections, not the intersection of projected phase unions.

No actual prime realization or Gilbreath proof is claimed.
