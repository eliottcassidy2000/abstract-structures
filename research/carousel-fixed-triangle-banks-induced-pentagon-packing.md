# Induced pentagon packings save fixed circular-order reads

The [exact seven-name bank](https://github.com/eliottcassidy2000/abstract-structures/blob/ebb6f482aa9c127072ddf08d4f9df8c76c757fe7/research/carousel-seven-names-exact-unrestricted-fixed-triangle-bank.md) uses 14 reads instead of the 15 required when all triangles share an anchor. This construction gives a nonadaptive saving that grows quadratically and explicit banks of **26 on nine names** and **33 on ten** (upper bounds, not optimality claims). Triangles here report the cyclic orientation of their named triple, as in the [unbased carousel square](https://github.com/eliottcassidy2000/math/blob/80324472452f92b69f87c2df7d20b650b1d8c931/research/littlewood-pentagon-square-unbased-circular-order.md).

## Why one induced pentagon buys one read

Fix name 0 as an anchor, and let m=n−1. Its remaining names form a linearly ordered list after 0. The difference between two such lists is the graph on the m names with an edge when their pair comparison differs. Orient each such edge according to the first list. That is a transitive orientation: a two-step increasing chain in the first list is a decreasing chain in the second, so the edge closing the chain also belongs and has the consistent orientation. In particular a nonzero difference graph cannot contain an induced odd cycle of length at least five, since consecutive cycle edges would have to alternate source and sink to avoid a chord. For a triangle not through 0, its two observed circular orientations differ exactly by the XOR of the three pair-comparison changes.

Pack edge-disjoint pentagons on the m names so each is **induced in their union**. Read the anchored triangles on all pair edges outside the union. Within each pentagon, read four nonanchored triangles using consecutive edge pairs (omit one of the five turns). Each third side is a chord lying outside the union, so on a collision the two edge-change bits must agree. Four such equalities force the five change bits to be constant. A nonzero collision would therefore contain an entire pentagon as an induced subgraph, impossible by the previous paragraph. The costs are exact for this construction: replacing five anchored comparisons with four different physical triangles saves one read per packed pentagon. These are readout marks, not fillings imposed to be flat.

Nine names use the pentagons (1,3,2,4,5) and (1,6,2,7,8); ten use (1,3,2,4,9), (1,5,2,6,7), (3,5,4,6,8). The same argument directly explains why six names admit nine reads, rather than ten (and seven need no extra construction beyond padding the pentagon).

## A recursive packing with a ten-percent savings on an infinite ladder

Divide any 5t names into five cyclic parts of size t, labeling each part by Z/tZ. For every (a,b), use the pentagon with part coordinates (a,b,a,b,a+b). In each adjacent pair of parts the map from (a,b) to the two coordinates is invertible, even for even or composite t: its determinant is ±1. Thus the t² pentagons partition the edges between consecutive parts. Their chords are across nonconsecutive parts and remain unread by the hidden union. A pentagon packed recursively within a single part cannot introduce a chord in an outer pentagon, which has only one name per part. So recursion retains the induced condition. Unused names when m is not divisible by five can simply be handled by anchored reads.

For m=5^k the number of hidden pentagons solves q(5t)=t²+5q(t), q(1)=0, giving q(m)=m(m−1)/20. Therefore exactly **(9/10)·binom(m,2)** fixed physical triangle reads suffice on this ladder. It saves 30 of 300 reads on 26 names, and 775 of 7,750 on 126. This is a constructive upper bound, not a claim that all optimal banks come from induced pentagon packings. It connects the carousel's named order read to an actual use of odd holes: the packing hides only differences that valid orders cannot realize.

## Exact replay
```js
function makeBank(n,holes){
 const E=new Set(),edges=v=>v.map((x,i)=>[x,v[(i+1)%5]].sort((a,b)=>a-b).join(","));
 for(const v of holes)for(const k of edges(v)){if(E.has(k))throw Error("shared edge");E.add(k);}
 for(const v of holes){const F=new Set(edges(v));for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const k=[v[i],v[j]].sort((a,b)=>a-b).join(",");if(E.has(k)&&!F.has(k))throw Error("chord");}}
 const T=[];
 for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)if(!E.has([i,j].join(",")))T.push([0,i,j]);
 for(const v of holes)for(let i=0;i<4;i++)T.push([v[i],v[(i+1)%5],v[(i+2)%5]]);
 return T;
}
function packing(V){
 const t=Math.floor(V.length/5);if(!t)return [];
 const A=Array.from({length:5},(_,i)=>V.slice(i*t,(i+1)*t)),out=A.flatMap(packing);
 for(let a=0;a<t;a++)for(let b=0;b<t;b++)out.push([A[0][a],A[1][b],A[2][a],A[3][b],A[4][(a+b)%t]]);
 return out;
}
function test(n,T){
 const S=new Set(),p=Array.from({length:n},(_,i)=>i);
 function visit(i){if(i===n){const code=T.map(([a,b,c])=>+(p[a]<p[b])^+(p[a]<p[c])^+(p[b]<p[c])).join("");if(S.has(code))throw Error("collision");S.add(code);return;}
  for(let j=i;j<n;j++){[p[i],p[j]]=[p[j],p[i]];visit(i+1);[p[i],p[j]]=[p[j],p[i]];}}
 visit(1);return [n,T.length,S.size];
}
const H9=[[1,3,2,4,5],[1,6,2,7,8]];
const H10=[[1,3,2,4,9],[1,5,2,6,7],[3,5,4,6,8]];
console.log(test(9,makeBank(9,H9)),test(10,makeBank(10,H10)),
 [5,25,125].map(m=>[m+1,makeBank(m+1,packing(Array.from({length:m},(_,i)=>i+1))).length]));
```
The cases on nine and ten names enumerate all 40,320 and 362,880 circular orders, respectively. The larger cases verify the bank construction and chord condition rather than enumerate circular orders.
