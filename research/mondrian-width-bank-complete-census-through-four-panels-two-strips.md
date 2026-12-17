# Exact Mondrian side minima in the four-panel, two-strip slicing grammar

This extends the [49-piece slicing census](https://github.com/eliottcassidy2000/math/blob/88244e0d841ca2117f15cf6728bad825554bb05c/research/mondrian-49-two-panel-one-strip-complete-slicing-census.md), using the same [24-piece input chart](https://github.com/FreemanSlaughter/perfect-mondrian-rectangle/blob/1560b50294a73f1dab4d3aaaf141dafbf181c64a/construction/rectangular24_coordinates.csv). Count unlabelled normalized width banks, not marked cutting trees. With 4 panels and 2 single-tile leaves there are **258** eligible banks before the final rotated-shape check, **240** perfect banks after it. The minimum integer side in this grammar is **70,630,560,000**, substantially below the [first 98-piece example](https://github.com/eliottcassidy2000/abstract-structures/blob/544b6447508af076786194025aec787fc5f46444/research/mondrian-24-panel-nested-strip-repairs-98-and-195.md). A small bonus is the 26-piece square of side **2,402,400**.

| Panels | Single tiles | Distinct-width banks | Perfect banks | Smallest integer side |
|---:|---:|---:|---:|---:|
| 1 | 0 | 2 | 2 | 4435200 |
| 1 | 1 | 4 | 2 | 110880000 |
| 1 | 2 | 4 | 4 | 2402400 |
| 2 | 0 | 2 | 0 | none |
| 2 | 1 | 6 | 6 | 217324800 |
| 2 | 2 | 16 | 10 | 1441440000 |
| 3 | 0 | 0 | 0 | none |
| 3 | 1 | 12 | 12 | 15864710400 |
| 3 | 2 | 70 | 70 | 2133331200 |
| 4 | 0 | 0 | 0 | none |
| 4 | 1 | 36 | 36 | 21080505600 |
| 4 | 2 | 258 | 240 | 70630560000 |

Representative minimizers for two single tiles (A is the source chart, B its quarter-turn, U a unit single tile, parentheses are vertical stacks, and R rotates its argument):

- 26: `(U,R(U,B))`.
- 50: `(A,R(U,R(U,B)))`.
- 74: `(A,(B,R(U,R(U,B))))`.
- 98: `(A,(B,R(A,R(U,R(U,B)))))`.

All four of these recipes were separately cleared to integer coordinates and checked for positive equal areas, containment, disjoint interiors, and distinct nonsquare shapes.

## Why the quotient is exact

For a present module with m tiles, its normalized height list is 1/(m w) over widths w. So a stack is bank union, and a quarter-turn is elementwise w→1/(m w). Any horizontal cut can be expressed by rotating both children, stacking, then rotating the result. If a width repeats in a subtree, the corresponding heights repeat too and no further common affine transform can distinguish them. This makes early rejection safe; do **not** reject mere swapped congruence at an intermediate subtree, since a later aspect change can repair it.

The final bank also recovers the least integer side, independently of coordinates: every vertical coordinate of a side segment (its x-location) is a sum of widths, found by taking a horizontal line through the adjacent tile's interior, avoiding all horizontal tile boundaries. Likewise every horizontal side has y-coordinate a sum of heights. Clearing the width and height denominators therefore clears coordinates; conversely integer coordinates force integer dimensions. Thus a sorted width bank preserves both acceptance and the objective even when two different trees produce it.

Archive parallels: [rigid wall graphs](https://github.com/eliottcassidy2000/math/blob/0f5412a84b59a8db4ac757891e2dfbd267c5af68/research/mondrian-unpaired-wall-graphs-rigid-reconstruction.md) retain enough incidence to recover placement, more than this optimization needs; [frieze products](https://github.com/eliottcassidy2000/abstract-structures/blob/544651da5f1b876280c41a357c575905136fe0a9/abstract-concepts/tournament-tetrahedral-plucker-frieze-mc3-returns.md) retain a different marked product; [the structural 24 atlas](https://github.com/eliottcassidy2000/math/blob/8def182262dfd0515973aa4fe5cedc256c126879/research/twenty-four-structural-atlas-mondrian-affine-spectrum.md) distinguishes group order from tile count. None implies the finite census.

## Replay

Use base.A and base.B as strings in numerator/denominator format, taken from reducing the CSV widths divided by 16128 and heights divided by 13200 respectively.

```js
const base={"A":["1/21","5/63","55/63","11/126","11/14","11/112","11/16","11/96","275/576","55/576","275/768","275/2304","25/96","25/256","5/42","5/12","5/48","55/256","1/6","1/9","5/36","5/16","1/3","5/9"],"B":["7/8","21/40","21/440","21/44","7/132","14/33","2/33","4/11","24/275","24/55","32/275","96/275","4/25","32/75","7/20","1/10","2/5","32/165","1/4","3/8","3/10","2/15","1/8","3/40"]};
function census(base){

const gcd=(a,b)=>b?gcd(b,a%b):a;
const rat=(a,b)=>{let d=gcd(a,b);return [a/d,b/d]};
const key=bank=>bank.map(x=>x.join("/")).sort().join(",");
const rot=(bank,m)=>bank.map(([a,b])=>rat(b,BigInt(m)*a));
const lcm=(a,b)=>a/gcd(a,b)*b;
const DP=new Map, node=(x,y)=>[x,y].join(",");
function push(out,z,rec,m){
 let id=key(z);
 if(new Set(id.split(",")).size!==m)return;
 if(!out.has(id))out.set(id,{z,rec}); 
}
for(let p=0;p<=4;p++)for(let s=0;s<=2;s++){
 const out=new Map(),m=24*p+s; if(!m)continue;
 if(p===1&&s===0){for(const v of ["A","B"])push(out,base[v].map(x=>x.split("/").map(BigInt)),v,m);}
 if(p===0&&s===1)push(out,[[1n,1n]],"U",m);
 for(let i=0;i<=p;i++)for(let j=0;j<=s;j++){
  const x=DP.get(node(i,j)),y=DP.get(node(p-i,s-j));if(!x||!y)continue;
  for(const a of x.values())for(const b of y.values()){
   const z=a.z.concat(b.z),rec="("+a.rec+","+b.rec+")";
   push(out,z,rec,m);push(out,rot(z,m),"R"+rec,m);
  }
 }
 DP.set(node(p,s),out);
}
function end(o,m){
 let valid=0,least=null,best=[],hist={};
 for(const {z,rec} of o.values()){
  const R=rot(z,m),rt=new Set(R.map(x=>x.join("/")));
  if(z.some(x=>rt.has(x.join("/"))))continue;
  valid++;
  const q=z.concat(R).reduce((n,[a,b])=>lcm(n,b),1n);hist[q]=(hist[q]??0)+1;
  if(least===null||q<least){least=q;best=[];}
  if(q===least)best.push(rec);
 }
 return {banks:o.size,valid,least:least?.toString(),best,hist};
}
const out=[];for(let p=0;p<=4;p++)for(let s=0;s<=2;s++){const o=DP.get(node(p,s));if(o)out.push([p,s,end(o,24*p+s)]);}
return out;
}
console.log(census(base));
```

Only full-cut trees on the named modules are covered. No global minima are asserted.
