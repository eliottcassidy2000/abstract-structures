# The cheapest Klein lines retain one duality; exact costs orient it

Use the [seven-word Klein dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/a51809a010cb91f2c137ef0618627416fe73ff5d/abstract-concepts/gilbreath-seven-word-klein-quadric-and-steiner-35.md). There are 35 seven-letter words with three passes, giving 35 projective lines in PG(3,2). Let the color be the optimal normalized half-guard cost minus four. The ten zero-color lines admit exactly two projective incidence symmetries: the identity and chronology reversal, which is a point-plane **duality**. There is no nonidentity collineation preserving the cheapest set. Keeping the precise costs, instead of just the cheapest flag, eliminates even the duality. Reversal changes exactly four pairs of line colors.

## From the two missed generators to an affine graph

The unique empty point-star P and unique empty plane H are nonincident. Make H the plane at infinity and take P as the affine origin. Lines neither through P nor contained in H correspond to edges of the complete graph on the seven nonzero affine points. The ten cheapest lines are the following edges, under the labels recovered below:
```
56  12  46  25  34  15  04  06  35  24
```
In particular they consist of the disjoint triangles 046 and 125; between the triangles are the edges 56 and 24 and the two-edge path 4–3–5. Contracting the two triangles leaves two direct edges and a two-edge route between them. This is not the edge geometry of K₅ despite the shared count ten. The residual vertex 3 must be fixed. In each triangle the three degrees are distinct (2,3,4), so an automorphism either fixes both triangles pointwise or exchanges them by (01)(26)(45). The exchange fails to preserve affine direction: edge 56 is parallel to the origin spoke in direction 1; its image 24 is in direction 6, not 0. Therefore no nonidentity collineation survives.

Chronology reversal on the first seven slots consists of three transpositions and fixes the eighth mark. In the eight-point model an odd permutation exchanges the generator families, so reversal represents a duality. It preserves all ten zero colors. Any other type-reversing incidence symmetry preserving the zero colors would compose with reversal to give a nonidentity collineation, which was just ruled out. One exact color can orient the remaining ambiguity: pass masks 14 and 56 are reversed and have costs 2 and 3, respectively (above the baseline four). The other mismatched pairs are (22,52), (37,82), and (49,70).

The old [tournament-profile atlas](https://github.com/eliottcassidy2000/math/blob/a0d56c5607ce0fe302f6ffdbf00736310b995c67/05-knowledge/results/a000568_hidden_symmetry_20261115/README.md) also separates a statistic's arithmetic symmetry from actual graph symmetry. Here the distinction is exact: forgetting nonminimum colors introduces a duality, not a new affine relabeling. This is a statement about synthetic orderings only.

## Exact reconstruction and replay

Use pass masks on bits 0–6; the added eighth mark is bit 7. Two resulting projective lines meet iff their masks intersect in an odd number of positions (the extra common mark contributes one to the polarization). Number the seven affine stars by their unique line through the origin, using spoke masks [11,98,69,88,22,49,44]. A plane-direction is identified by the three lines of H incident with its point at infinity. Thus two lines incident to exactly the same three lines of H are parallel (or equal). The replay generates all 30 stars/planes, verifies the affine graph and direction check, and independently counts the cheapest/full stabilizers among all 40,320 address permutations.

```js
const P=[1,1,0,4,1],F=[2,3,0,0,4],C=[2,3,0,-1,1];
const A=[1,2,4,3,6,7,5],bits=m=>Array.from({length:8},(_,i)=>i).filter(i=>m>>i&1);
const h={},base=[];
for(let m=0;m<128;m++)if(bits(m).length===3){
  let x=0,s=0,c=0;
  for(let i=0;i<7;i++)if(m>>i&1){x^=A[i];s=P[s];}else{c+=C[s];s=F[s];}
  h[m]=c-4;if(!x)base.push(m);
}
const words=Object.keys(h).map(Number),G=new Map;
function perm(v,r,f){
  if(!r.length){f(v);return;}
  for(const j of r)perm([...v,j],r.filter(i=>i!==j),f);
}
const push=(m,p)=>bits(m).reduce((v,i)=>v|(1<<p[i]),0);
perm([],bits(127),p=>{
  const L=base.map(m=>push(m,p)).sort((a,b)=>a-b);
  let type=0;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)type^=+(p[i]>p[j]);
  G.set(L.join(),{L,type});
});
const g=[...G.values()],empty=g.filter(v=>v.L.every(m=>h[m]!==0));
if(empty.length!==2||empty[0].type===empty[1].type)throw Error('empty');
const [O,H]=empty;
const S=[11,98,69,88,22,49,44];
const V=S.map(m=>g.find(v=>v!==O&&v.type===O.type&&v.L.includes(m)
  &&v.L.every(x=>!H.L.includes(x))));
const dir=m=>H.L.filter(x=>bits(x&m).length%2).join();
const d=S.map(dir);
const un=words.filter(m=>h[m]===0).map(m=>V.flatMap((v,i)=>v.L.includes(m)?[i]:[]).join('')).sort();
if(un.join()!==['56','12','46','25','34','15','04','06','35','24'].sort().join())throw Error(un);
if(dir(7)!==d[1]||dir(112)!==d[6])throw Error('direction');
const sym=[[],[]];
perm([],bits(255),p=>{
  let full=true;
  for(const m of words){
    let q=push(m|128,p);if(!(q&128))q^=255;q&=127;
    if((h[m]===0)!==(h[q]===0))return;
    if(h[m]!==h[q])full=false;
  }
  sym[0].push(p.join(''));if(full)sym[1].push(p.join(''));
});
if(sym[0].sort().join()!=='01234567,65432107'||sym[1].join()!=='01234567')
  throw Error(sym);
```
