# A two-axis parity sieve for the 24-piece Mondrian certificate

## Result and scope

Fix the labeled contact graphs of [Slaughter's integer rectangle](https://github.com/FreemanSlaughter/perfect-mondrian-rectangle/tree/1560b50294a73f1dab4d3aaaf141dafbf181c64a), and the first-bit counts after dividing heights by their common factor 2. There are four odd widths and six odd normalized heights. Both outside side lengths remain even, and the normalized tile area is even. Thus the odd-width and odd-height supports are disjoint. Of the 411,863,760 abstract placements of disjoint supports of these sizes, exactly **195** pass the simultaneous cut-and-cycle tests. To certify the published pair among this reduced model, **3** selected ternary tile reads suffice, **5** tolerate one erasure, and **9** tolerate one wrong report. These are sharp fixed-bank budgets for certifying this particular pair, not for decoding all possible pairs or for recognizing new tiling graphs. No surviving alternative is asserted to lift to integer coordinates.

## Why there are two tests

Put a vertex on each maximal horizontal boundary segment and draw an upward or downward edge through each tile between the segments at its ends, consistently orienting toward increasing coordinate. Define the vertical contact graph dually. A width is a coordinate difference on its vertical-contact edge; it is also a conserved flow at every interior horizontal-contact vertex. A height swaps the two roles. The outside rectangle side is the source and sink flow value, and the across-graph potential difference for the other graph. Over F2 with even boundary sides, the support of an odd width is both an even-degree subgraph of the horizontal contact graph and a cut of its vertical contact graph with equal terminal potential; the odd-height support satisfies the reversed tests. In particular, if primitive tile area is odd then all tiles are odd on both axes. Both contact graphs must then be bipartite and all internal degrees must be even, independent of any nonlinear search. The 24 graph has a horizontal triangle on tiles 2, 3 and 4, so it cannot satisfy this odd-area case.

For comparison the [classical electrical construction](https://carlo-hamalainen.net/stuff/Brooks%2C%20Smith%2C%20Stone%20and%20Tutte%20-%20The%20dissection%20of%20rectangles%20into%20squares%20%281940%29.pdf) uses unit resistances for squares. Equal area instead gives reciprocal voltage and current on each edge. This is a local arithmetic filter complementing [Euler's contact-rigidity calculation](https://github.com/eliottcassidy2000/math/blob/711a8d774814c98ecbbabc47628ee2201857a6ba/research/mondrian-24-affine-forbidden-ratios-and-contact-rigidity.md), not a second proof of the upstream minimum.

## Exact replay

The embedded edges below come from the published CSV. Each contact level in this particular drawing has only one maximal segment. Source coordinate is zero and sink coordinate is maximal. Tile id is 1 plus array index. Enumerate cuts with both terminal potentials 0, then check the flow on the other graph. For a candidate alternative, write D for the disagreement set of the ternary tile labels (odd width / odd height / neither). A fixed bank tolerating e erasures and f wrong reports must intersect every D in at least e+2f+1 sites. The recursive search branches on such a currently deficient D; every feasible completion must add at least one of its still unselected sites.

```js
const H=[[0,11550],[0,6930],[0,630],[630,6930],[630,1330],[1330,6930],[1330,2130],[2130,6930],[2130,3282],[2130,7890],[3282,4818],[3282,7890],[4818,6930],[4818,10450],[6930,11550],[6930,8250],[6930,12210],[7890,10450],[8250,11550],[8250,13200],[8250,12210],[10450,12210],[11550,13200],[12210,13200]];
const V=[[0,768],[768,2048],[2048,16128],[2048,3456],[3456,16128],[3456,5040],[5040,16128],[5040,6888],[6888,14588],[14588,16128],[6888,12663],[12663,14588],[6888,11088],[11088,12663],[768,2688],[2688,9408],[9408,11088],[12663,16128],[2688,5376],[5376,7168],[7168,9408],[11088,16128],[0,5376],[7168,16128]];
const vertices=G=>[...new Set(G.flat())].sort((a,b)=>a-b);
const bit=j=>1<<(j-1);
const mask=A=>A.reduce((m,j)=>m|bit(j),0);
function pop(m){let n=0;for(;m;m&=m-1)n++;return n}
function even(G,S){
 const P=new Set;
 for(const [i,[u,v]] of G.entries())if(S&(1<<i))
   for(const x of [u,v]) P.has(x)?P.delete(x):P.add(x);
 return !P.size;
}
function supports(P,F,size){
 const a=vertices(P), E=P.map(e=>e.map(x=>a.indexOf(x))), out=[];
 for(let p=0;p<1<<(a.length-2);p++){
  const P0=p<<1; let s=0;
  for(const [i,[u,v]] of E.entries())if(((P0>>u)^(P0>>v))&1)s|=1<<i;
  if(pop(s)===size&&even(F,s))out.push(s);
 }
 return out;
}
const W=supports(V,H,4), Y=supports(H,V,6);
const pairs=W.flatMap(w=>Y.filter(y=>!(w&y)).map(y=>[w,y]));
const w0=mask([11,12,14,18]), y0=mask([1,2,3,20,23,24]);
if(W.length!==12||Y.length!==29||pairs.length!==195||
 !pairs.some(([w,y])=>w===w0&&y===y0)) throw Error("paired census");
const D=pairs.map(([w,y])=>(w^w0)|(y^y0)).filter(Boolean).sort((a,b)=>pop(a)-pop(b));
for(const [q,depth,count] of [[1,3,26],[2,5,2],[3,9,138],[4,12,9]]){
 let seen, hit;
 function search(s,d){
  if(seen.has(s))return;seen.add(s);
  let x=D.find(x=>pop(x&s)<q);
  if(x===undefined){hit.add(s);return}
  if(q-pop(x&s)>d)return;
  x&=~s;
  for(;x;x&=x-1)search(s|(x&-x),d-1);
 }
 for(let d=0;d<=depth;d++){
  seen=new Set;hit=new Set;search(0,d);
  if(hit.size!==(d===depth?count:0))throw Error("budget");
 }
 console.log(q,depth,count);
}
```

Example bank for clean reads: {1,2,12}. For one erasure: {1,2,12,15,18}. For one arbitrary wrong report: {1,2,8,11,12,13,15,16,19}. The nearest competing parity placement differs only on {1,15,19,23}, so discrimination at distance 5 is impossible even with all 24 positions.

## Crosswalk in the atlas

- [Discrete shear](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_mod6_20260917_scaffolding_audit.md): the dictionary uses an actual vanishing-curl test, not just the adjective integrable. A width is curl-free in one graph and divergence-free in the other.
- [Pair-of-pants gluing](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638): the two legal projections have 12 and 29 choices, but only 195 joint choices. The even-area seam is disjointness on shared named edges.
- [The 23-cell centroid and 89 syndromes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md#23-centroid-cells-89-syndromes-and-the-prime-quartet): both problems partition a small discrete space by a read, but here the partition is not a group orbit and the minimum fault budget is a distance in the ternary alphabet.
