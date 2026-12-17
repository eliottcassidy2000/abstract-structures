# Nested 24-panel repairs: perfect squares with 73, 74, 97, 98, 99, and 195 tiles

Input: the [published 24-piece coordinate certificate](https://github.com/FreemanSlaughter/perfect-mondrian-rectangle/blob/1560b50294a73f1dab4d3aaaf141dafbf181c64a/construction/rectangular24_coordinates.csv), normalized to a unit square as a coordinate chart (this normalization alone is not asserted to preserve every shape test). Continue the [49-piece strip repair](https://github.com/eliottcassidy2000/math/blob/2ed8ba1af416883384c00f5a7983ae5ae952598a/research/mondrian-24-two-copy-obstruction-and-single-strip-square-repair.md). A quarter-turn of an m-piece normalized module sends every width u to 1/(m u). A full-width stack leaves each module's normalized widths unchanged and scales its height by its share of the total tile count. Consequently a square with n output pieces passes the shape test iff its width bank has no repeats and no product 1/n, including self-products.

Let A be the input coordinate chart, R the quarter-turn, U a single square chart to be stretched into a strip, and parentheses a vertical stack. In each case the listed side is the least clearing denominator of the coordinates of this particular layout, not a global side minimum.

| Pieces | Stack recipe | Exact integer side |
|---:|---|---:|
| 49 | (A,R A,U) | 217,324,800 |
| 73 | (A,R P49) | 15,864,710,400 |
| 74 | (A,R P49,U) | 16,082,035,200 |
| 97 | (A,R A,R P49) | 21,080,505,600 |
| 98 | (A,R P74) | 788,019,724,800 |
| 99 | (A,R P74,U) | 1,592,121,484,800 |
| 195 | (P97,R P97,U) | 4,110,698,592,000 |

The 98 comparison isolates physical placement: symmetric (P49,R P49) already has 98 distinct *widths* but exactly two rotated coincidences, (19,72) and (47,92) in the replay labels. The nested 98 uses exactly the same counts of constituent panels and single-tile charts (four and two) but neither coincidence survives. Its strips enter at different scales rather than as symmetric mates. Thus the previous full-cut obstruction for leaves consisting only of 24-piece panels does not extend to these repaired trees.

## Full integer replay

Parse the pinned CSV as five strings per row, dropping the header. The replay clears the rational denominators and checks all bounds, all equal areas, all rectangle pairs for nonoverlap, all square tiles, and all pairs for congruence allowing rotation. Equal total area then proves coverage. Output `I` is the exact integer coordinate certificate of each layout.

```js
// const rows = csv.trim().split(/\r?\n/).slice(1).map(s=>s.split(","));

const G=(a,b)=>b?G(b,a%b):a<0n?-a:a,Q=(a,b=1n)=>{const g=G(a,b);return [a/g,b/g]}, add=([a,b],[c,d])=>Q(a*d+b*c,b*d),sub=([a,b],[c,d])=>Q(a*d-b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),one=Q(1n),zero=Q(0n);
const A=rows.map(([i,x,y,w,h])=>[Q(BigInt(x),16128n),Q(BigInt(y),13200n),Q(BigInt(w),16128n),Q(BigInt(h),13200n)]),U=[[zero,zero,one,one]];
const R=A=>A.map(([x,y,w,h])=>[sub(sub(one,y),h),x,h,w]);
function stack(...As){let n=As.map(a=>a.length).reduce((x,y)=>x+y,0),s=0,out=[];for(const a of As){const shift=Q(BigInt(s),BigInt(n)),scale=Q(BigInt(a.length),BigInt(n));s+=a.length;for(const [x,y,w,h] of a)out.push([x,add(shift,mul(y,scale)),w,mul(h,scale)]);}return out;}
let P49=stack(A,R(A),U),P73=stack(A,R(P49)),P74=stack(A,R(P49),U),P97=stack(A,R(A),R(P49)),P98=stack(A,R(P74)),P99=stack(A,R(P74),U),P195=stack(P97,R(P97),U);
const lcm=(a,b)=>a/G(a,b)*b;
function verify(P,allowBad=false){const n=BigInt(P.length),L=P.flatMap(a=>a.map(b=>b[1])).reduce(lcm,1n);const I=P.map(a=>a.map(([x,y])=>x*(L/y)));let bad=[], shapes=new Map;for(let i=0;i<I.length;i++){const [x,y,w,h]=I[i];if(w<=0n||h<=0n||x<0n||y<0n||x+w>L||y+h>L||w*h*n!==L*L)throw Error("bounds/area");const key=(w<h?[w,h]:[h,w]).join(",");if(w===h||shapes.has(key))bad.push([shapes.get(key)??i+1,i+1]);shapes.set(key,i+1);for(let j=0;j<i;j++){const [a,b,c,d]=I[j];if(x<a+c&&a<x+w&&y<b+d&&b<y+h)throw Error("overlap");}}
if(bad.length&&!allowBad)throw Error("shapes collision");return [P.length,L.toString(),bad,I];}
const tables=[P49,P73,P74,P97,P98,P99,P195].map(p=>verify(p));const bad=verify(stack(P49,R(P49)),true);
console.log(tables.map(x=>x.slice(0,3)),bad.slice(0,3));
```

## Three archival comparisons

- [Plücker/frieze tetrahedra](https://github.com/eliottcassidy2000/abstract-structures/blob/544651da5f1b876280c41a357c575905136fe0a9/abstract-concepts/tournament-tetrahedral-plucker-frieze-mc3-returns.md): a four-face sign product distinguishes layouts that look identical at the entry level. The Mondrian test instead retains reciprocal products through stack and turn, and shows why equal width counts prove too little.
- [Unpaired wall graph reconstruction](https://github.com/eliottcassidy2000/math/blob/0f5412a84b59a8db4ac757891e2dfbd267c5af68/research/mondrian-unpaired-wall-graphs-rigid-reconstruction.md): rigid output graphs need not imply rigid choices of modular recipe; our two 98-piece recipes fail or succeed before any axis matching is forgotten.
- [The structural 24 atlas](https://github.com/eliottcassidy2000/math/blob/8def182262dfd0515973aa4fe5cedc256c126879/research/twenty-four-structural-atlas-mondrian-affine-spectrum.md): projective S₄ and binary tetrahedral order 24 arise by different operations on GL₂(F₃). The only symmetry operation used here is the quarter-turn on physical charts, inducing a reciprocal involution on dimensions; no group order is responsible for any claimed tile-count minimum.

These existence certificates do not establish a minimum piece count for perfect squares or a new minimum for rectangles.
