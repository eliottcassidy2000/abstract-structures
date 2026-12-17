# Seven-name circular triangle code: full fixed error-and-erasure frontier

One read per named triple, no repeats or compound queries. The exact minimum fixed banks for distances 1 through 5 are **14, 16, 21, 28, 35**. Distance 6 is impossible. One wrong reply requires 21 triangles, one wrong plus one flagged erasure requires 28, and two wrong replies require 35. This is finite exact computation together with the following reductions.

Distance 1 is [the exact clean budget](https://github.com/eliottcassidy2000/abstract-structures/blob/ebb6f482aa9c127072ddf08d4f9df8c76c757fe7/research/carousel-seven-names-exact-unrestricted-fixed-triangle-bank.md). Distance 2 must survive losing one column, so at least 15 columns are necessary. Swapping a neighboring pair in a circular order changes precisely the five triples through that pair. Hence a distance-d bank includes each pair at least d times, so needs at least 7d triples. If there are 15 triples and distance 2, the excess above multiplicity two has exactly three edges, counted with multiplicity. Each vertex has even excess degree, because each selected triple contributes twice at that vertex. The only loopless three-edge even-degree multigraph is a triangle. Relabel it as 012. Exactly 96 banks have these specified pair multiplicities; none has distance two. The replay is below.

- 16 bank: 012 013 016 024 034 045 056 123 125 145 146 235 246 256 346 356.
- 21 bank: 014 015 016 023 025 026 034 035 046 123 124 126 135 136 145 234 245 256 346 356 456.
- 28 bank: omit the Fano plane 013 124 235 346 045 156 026.
- 35 bank: all triples.

The Fano plane supplies the optimal distance-four deletion, whereas the cyclic [Paley(7) surface](https://github.com/eliottcassidy2000/numerology/blob/main/atlas/first-42-exact-arithmetic-geometric-cross-index.md) reappears in the same seven-name triangle space. As in the [Neményi register](https://github.com/eliottcassidy2000/math/blob/be5f2ebda05ed5f8b13187a7442b423452b07cb7/research/nemenyi-marked-period-tensor-two-independent-prime-power-delays.md), physical comparisons do not behave like arbitrary pooled bits. For contrast, see the [cyclotomic paired sign bank](https://github.com/eliottcassidy2000/abstract-structures/blob/b7e7d93cbb88d53d2e5d9bfa09b4e5d2a0b1c348/concepts/coherence-vs-cost/cyclotomic-neighbor-sign-products-sharp-fault-budget.md).

```js
const T=[],E=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
 E.push([i,j]);for(let k=j+1;k<7;k++)T.push([i,j,k]);
}
const mask=f=>T.reduce((v,t,j)=>v|(f(t)?1n<<BigInt(j):0n),0n);
const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(q=>[x,...q])):[[]];
const P=perm([1,2,3,4,5,6]).map(a=>{const p=[0,...a];return mask(([i,j,k])=>{
 const x=p.indexOf(i),y=p.indexOf(j),z=p.indexOf(k);return (x<y)+(y<z)-(x<z);
});});
const D=new Set();for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)D.add(P[i]^P[j]);
const pop=x=>{let n=0;while(x){n++;x&=x-1n;}return n;};
const dist=w=>Math.min(...[...D].map(d=>pop(w&d)));
const B=[["012","013","016","024","034","045","056","123","125","145","146","235","246","256","346","356"],["014","015","016","023","025","026","034","035","046","123","124","126","135","136","145","234","245","256","346","356","456"]];
const F="013 124 235 346 045 156 026".split(" ");
const W=B.map(b=>mask(t=>b.includes(t.join(""))));
W.push(mask(t=>!F.includes(t.join(""))),(1n<<35n)-1n);
if(W.map(pop).join()!=="16,21,28,35"||W.map(dist).join()!=="2,3,4,5")throw Error("witness");
const adj=E.map(([a,b])=>T.flatMap((t,i)=>t.includes(a)&&t.includes(b)?[i]:[]));
const te=T.map(t=>E.flatMap(([a,b],i)=>t.includes(a)&&t.includes(b)?[i]:[]));
const deg=E.map(([i,j])=>j<=2?3:2);
let total=0;
function rec(sel,ex){
 let best=-1,A,S=99;
 for(let j=0;j<21;j++)if(deg[j]){
  const a=adj[j].filter(i=>!(ex>>BigInt(i)&1n));
  if(a.length<deg[j])return;
  if(a.length-deg[j]<S){best=j;A=a;S=a.length-deg[j];}
 }
 if(best<0){total++;if(dist(sel)>=2)throw Error("15-bank");return;}
 const ban=A.reduce((b,i)=>b|1n<<BigInt(i),ex);
 function gen(a,k,x,ids){
  if(!k){
   const es=ids.flatMap(i=>te[i]);es.forEach(i=>deg[i]--);
   if(es.every(i=>deg[i]>=0))rec(x,ban);
   es.forEach(i=>deg[i]++);return;
  }
  for(let j=a;j<=A.length-k;j++)gen(j+1,k-1,x|1n<<BigInt(A[j]),[...ids,A[j]]);
 }
 gen(0,deg[best],sel,[]);
}
rec(0n,0n);
if(total!==96)throw Error("census");
```
