# The 30-wrap Collatz chart can read the branch, not just its pentagon

**Result for a named physical bank.** On both signed merger progressions, the first 30-wrap Petersen placement has 17 distinct shared product cells that decide **smaller order versus larger order** at an unknown one of its ten scales, with one wrong parity and no cell reread. The exact costs *in this bank* are **14 fixed or 7 adaptive**. Both orders at all ten scales are admitted, rather than choosing one possible order per vertex or reporting which pentagon contains the scale. The square radii are 106866 and 106634, and all products are below 31 times the corresponding minimum order.

The [distance-12 progression](https://github.com/eliottcassidy2000/math/blob/c626a369e121c56af686a3da011e423a52a1c80d/research/collatz-actual-mergers-sharp-square-crop-parity-gap.md) is an actual seven-shortcut merger. The [pure-edge exclusion](https://github.com/eliottcassidy2000/math/blob/a9ba8957ee08017ea4ec5b79aad9880b48dec6c1/research/collatz-petersen-third-strip-exclusion-through-32.md) addresses a different question: which scales change parity at a cell. The [shared-triple orientation proposal](https://github.com/eliottcassidy2000/math/blob/db23b5a4b783073ff5a85863a3a7bb05a31d55b8/research/petersen-three-triple-checks-preserve-distance-and-orient.md) is for arbitrary ten-coordinate parity syndromes, not the one-hidden-table promise. [Low-wrap pentagon classification](https://github.com/eliottcassidy2000/math/blob/d1e75c53f91a1755fb723a2befc8b0856f6b33c6/research/fermat-collatz-six-raw-parity-reads-and-petersen-third-endpoint.md) forgets which order was chosen; a [three-cell direct vote](https://github.com/eliottcassidy2000/math/blob/a26fde7f661110a1498582a0378d8893b482972f/research/collatz-all-scale-three-five-literal-votes-linear-wrap.md) chooses a different family of orders. Neither is a lower bound for this bank.

For product P, put B_i=floor(P/m_i) mod 2 and F_i=floor(P/m_i)−floor(P/(m_i+12)) mod 2. Subtracting the **known** bit P mod 2 from the raw parity yields B_i or B_i xor F_i. The actual code row is (B,B xor F). In particular, no hidden-scale-dependent calibration is used. Both rails give the same normalized rows. Fixed classification with one bad report is equivalent to projected cross-class Hamming distance at least three. Feedback tracks possible words with zero or exactly one mismatch; both reply branches must terminate with the same-class promise within the allotted depth. The replay below checks optimality only among these seventeen atoms.

## Explicit cells and exact replay

```js
const m = {"297":[371935017,710057769,879119145,456465705,387304233,479519529,663950121,1032811305,540996393,1217241897],"1227":[371860683,709915851,878943435,456374475,387226827,479423691,663817419,1032604875,540888267,1216998603]};
const cells = {"297":[[88190,88566],[98111,98565],[79491,80393],[65123,65420],[70700,74607],[100242,100456],[82247,88799],[92002,93817],[49431,62682],[96151,96674],[77072,77213],[82727,85014],[106310,106866],[59314,61566],[91579,93042],[84840,86085],[69737,69819]],"1227":[[88293,88445],[98195,98461],[79485,80383],[62817,67808],[72559,72681],[100208,100470],[83479,87471],[92188,93609],[53999,57368],[95868,96940],[76942,77328],[83187,84527],[106520,106634],[60364,60483],[91430,93175],[84550,86363],[68022,71565]]};
const F = [3,5,10,18,36,48,72,96,144,208,257,260,386,520,530,584,768];
const num = x=>{let n=0;for(;x;x&=x-1)n++;return n};
const U=(1<<20)-1,L=1023,n=F.length;
function raw(r) {
 const mm=m[r].map(BigInt), s=r===297?1n:-1n, M=mm[0];
 const step=x=>x%2n===0n?x/2n:(3n*x+s)/2n;
 for(const v of mm) {
  if(v%1536n!==BigInt(r))throw Error("progression");
  const x=(v+(s===1n?9n:3n))/6n,y=x-2n*s;
  const t=[4n*step(x)+s,4n*step(y)+s];
  if(!t.includes(v)||!t.includes(v+12n))throw Error("named checkpoint");
  let A=x,B=y;for(let j=0;j<7;j++){A=step(A);B=step(B);}
  if(A!==B)throw Error("is not a merger");
 }
 const seen=new Set();
 return cells[r].map(([i,j],k)=>{
  const P=BigInt(i)*BigInt(j);
  if(BigInt(i)>=M||BigInt(j)>=M||P>=31n*M||seen.has(P))throw Error("crop");
  seen.add(P);let b=0,f=0;
  for(let h=0;h<10;h++) {
   const q0=(P%mm[h])%2n,q1=(P%(mm[h]+12n))%2n;
   b|=Number(q0^(P%2n))<<h; f|=Number(q0^q1)<<h;
  }
  if(f!==F[k])throw Error("wrong strip");
  return b|((b^f)<<10);
 });
}
const Q=raw(297);
if(Q.join()!==raw(1227).join())throw Error("different normalized codes");
const D=[];
for(let i=0;i<10;i++)for(let j=10;j<20;j++)
 D.push(Q.reduce((z,q,k)=>z|((((q>>i)^(q>>j))&1)<<k),0));
let best=n+1;
for(let b=0;b<1<<n;b++){const d=num(b);if(d<best&&D.every(t=>num(t&b)>=3))best=d;}
function adaptive(depth){
 const cache=new Map();
 function go(B,A,C,d){
  const V=A|C;
  if(!(V&L)||!(V&(U^L)))return true;
  if(!d)return false;
  const key=[B,A,C,d].join();if(cache.has(key))return cache.get(key);
  for(let i=0;i<n;i++)if(B>>i&1){
   const q=Q[i],r=U^q,R=B^(1<<i);
   if(go(R,A&q,(C&q)|(A&r),d-1)&&go(R,A&r,(C&r)|(A&q),d-1)){
    cache.set(key,true);return true;
   }
  }
  cache.set(key,false);return false;
 }
 return go((1<<n)-1,U,0,depth);
}
if(best!==14||adaptive(6)||!adaptive(7))throw Error("budget");
```

## The six-cycle alternating triple pattern is absent through 32 wraps

I extended the linked rooted strip-endpoint replay. In each of its 2, 22, and 78 placements at wraps 30, 31, and 32, respectively, test *every* six-cycle, both alternating triples of edges in that cycle, and every choice of a common vertex outside it. On **neither rail** does any placement supply all three exact triple supports, **even if none of the other twelve pair checks is required**. The test allows real product values and does not require factorization; hence it is a necessary-condition exclusion. It uses only the complete family of rooted pair-overlap templates, which is necessary for the full Petersen pattern because each of the fifteen requested rows contains its corresponding pair. It does not forbid arbitrary triple or singleton hybrids.

To reproduce, add this function to the linked strip-endpoint replay, replace the call to `physical` at each completed placement by `report` (for each rail), and check that no returned object's `has3` is true.

```js
function report(z,W) {
 const den=z.reduce((L,[a,b])=>L/BigInt(gcd(Number(L%BigInt(b)),b))*BigInt(b),1n);
 const bks=new Map(),edges=E.map(([u,v])=>(1<<u)|(1<<v));
 for(let i=0;i<10;i++){const [a,b,d]=z[i],q=den/BigInt(b);for(let j=1;j<=W;j++){
 const s=BigInt(j*a)*q, l=BigInt(j*d)*q;
 if(s>BigInt(W+1)*den)continue;
 if(!bks.has(s))bks.set(s,[]);
 bks.get(s).push([l,l+12n*BigInt(j)*den,1<<i]);}}
 const supports=new Set();
 for(const a of bks.values()) if(a.length>=2) for(const [l] of a){let hit=0;for(const [p,q,u] of a)if(p<=l&&l<q)hit|=u;supports.add(hit);}
 const miss=edges.filter(x=>!supports.has(x));
 const count=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 const G=Array.from({length:10},()=>[]);for(let i=0;i<E.length;i++){const [u,v]=E[i];G[u].push([v,i]);G[v].push([u,i]);}
 let maxCover=0,near=null,allTargets=0,has3=false;
 const alt=new Set();
 for(let root=0;root<10;root++){
   function dfs(u,V,ee){if(ee.length===5){for(const [v,e] of G[u])if(v===root){const c=ee.concat(e);for(let i=0;i<2;i++)alt.add(c.filter((_,j)=>j%2===i).sort((a,b)=>a-b).join());}return;}
   for(const [v,e] of G[u])if(!(V>>v&1))dfs(v,V|1<<v,[...ee,e]);}
   dfs(root,1<<root,[]);
 }
 for(const mask of alt){const am=mask.split(',').map(Number).map(i=>edges[i]),used=am.reduce((a,b)=>a|b,0);
  for(let u=0;u<10;u++)if(!(used>>u&1)){
   const triples=am.map(e=>e|1<<u), n=triples.filter(e=>supports.has(e)).length;
   const other=miss.filter(e=>!am.includes(e));
   if(!other.length)maxCover=Math.max(maxCover,n);
   if(n===3){has3=true;if(!other.length){allTargets++;near=[am,u];}}
  }}
 return {missing:miss.length,has3,maxCover,allTargets,near,counts:[...supports].reduce((r,x)=>(r[count(x)]=(r[count(x)]??0)+1,r),{})};
}
```
