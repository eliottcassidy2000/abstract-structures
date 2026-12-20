# Paley(7) face code: punctured vertices and the four-cycle read test

Keep the labelled unordered cyclic triples of the Paley(7) tournament as a binary face word. [Riemann's full code](https://github.com/eliottcassidy2000/math/blob/b6eb1827c8af26ad2c891c7b7813c5429e5de2d1/research/riemann-paley7-unsigned-torus-face-code.md) has 120 words of weight 14 and distance 12. Erasing a vertex erases all its incident face coordinates. This is a different operation from deleting faces out of an actual manifold or losing strong connectivity.

- **One vertex erased:** The 120 punctured words on 20 faces remain distinct, with distance 4. Thus one additional wrong face or three additional announced erasures are correctable. Analytically, each surviving pair appears in two full faces, so its missing face bit is forced by its remaining face count. Each surviving vertex has degree four in the remaining face system, so interchanging just one triangle for another cannot preserve the degrees. The replay attains distance 4.
- **Two vertices erased:** The 10 face coordinates among five surviving labels yield 60 reports, each identifying exactly two full words. These differ by interchanging the erased vertices. One adaptive correct face reading resolves the pair. A clean fixed bank needs three; with one announced erasure it needs four; with one wrong report it needs six. A trusted original arrow remains necessary to choose global converse if orientation is wanted.

## Why the two-vertex model is a four-cycle test

Only triples with exactly one erased vertex can distinguish the pair. Use the ten edges of K5 as coordinate types: an edge st means the triple consisting of s,t and a specified erased vertex. Reading the corresponding triple with the other erased vertex has the same distinction pattern. The replay checks that the agreeing edge types are the 15 four-cycles on the five surviving labels, each occurring for four of the 60 ambiguous pairs. Equivalently, by the sharp 2-transitivity of the unsigned Paley affine symmetries all two-label deletions reduce to one fixed pair and relabelings of the other five.

Any two edge types extend to a four-cycle, so at least three clean readings are necessary. Three edges at a common vertex work. A four-edge star meets each agreeing four-cycle in at most two positions, giving two distinguishing reports, and no three-report bank guarantees two. For one wrong report, three distinguishing reports are necessary. With five total, any repeated edge plus another edge supplies three reports lying on some four-cycle. With five distinct edges, the edge graph contains a three-edge path: a graph with no such path has only stars and triangles as components and at most four edges on five vertices. Those three path edges extend to a four-cycle. Hence five readings cannot guarantee three distinctions. A star together with a pairing of its four leaves uses six readings and contains no four-cycle, so at most three are agreements. This construction uses each physical face at most once. The claims assume the unpunctured surviving face coordinates were read correctly in the two-erased-vertices case.

## Secondary arithmetic check

The [missing-Pascal-monomial schedule](https://github.com/eliottcassidy2000/abstract-structures/blob/71bc500828c9bb927708c08c14ef35d5d567c1e0/abstract-concepts/gilbreath-265-gap-boolean-derivative-wall-certificate.md) at the fixed Gilbreath ancestry also certifies all 265 free terminal half-gaps when the cap rises to 8212: invoke run(266,8212) in its replay, giving last successful depth 4,690,880, still before the old apex. This raises the cap at width 265, not the width-266 result from the [exact-lane schedule](https://github.com/eliottcassidy2000/math/blob/60262018c9204991cc5aa5668f6379ae91b75c4d/research/littlewood-gilbreath-exact-pascal-lanes-266-free-gaps.md). No sharp-cap or infinite claim.

## Other archival observers

- [Totient-weighted Farey resonance](https://github.com/eliottcassidy2000/math/blob/5cd94ef8262ecbda4d290f0b59e9ab7856f46065/07-reflections/the-resonance-killing-is-multiplicative-totient-mobius-zeta2.md): grouped observations share an obstruction and must not count as independent reports.
- [Moser spindle root-locus](https://github.com/eliottcassidy2000/math/blob/0d4702c46b6f80cdf30f4360305d99b078a0c566/07-reflections/hn-moser-spindle-field-tower-fta-s687.md): a coarse invariant avoids confusing a structural threshold with an actual choice of geometric realization. Here an unsigned face certificate recovers neither arrow sign nor the original choice of marked geometry.
- [McKay tournament bridge](https://github.com/eliottcassidy2000/math/blob/eaad1ba816c75d9b7e173a196e0fb7edc8f614e8/04-computation/mckay_tournament_bridge.py): carrying labelled incidence rather than just a spectral coincidence suggests computing exactly which coordinate supports separate lifts.

## Replay

```js
const puncture=function(){
const N=7,tri=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++)tri.push([i,j,k]);
const a=(i,j)=>[1,2,4].includes((7+j-i)%7);
const pack=p=>tri.reduce((s,[i,j,k],m)=>a(p[i],p[j])===a(p[j],p[k])&&a(p[j],p[k])===a(p[k],p[i])?s|(1n<<BigInt(m)):s,0n);
const b=new Set;function go(p,q){if(!q.length)b.add(pack(p));else for(const x of q)go([...p,x],q.filter(y=>y!==x));}go([],[0,1,2,3,4,5,6]);
const w=[...b], pc=(x)=>{let d=0;while(x){d++;x&=x-1n;}return d;};
const R=[];
for(let z=0;z<=7;z++){
 const mask=tri.reduce((s,[i,j,k],m)=>k<7-z?s|(1n<<BigInt(m)):s,0n);
 const pairs={},observed=new Map;let sample=null;
 for(let i=0;i<w.length;i++){
  const x=w[i]&mask;observed.set(x,(observed.get(x)??0)+1); 
  for(let j=i+1;j<w.length;j++){const d=pc((w[i]^w[j])&mask);pairs[d]=(pairs[d]??0)+1;if(d===0&&!sample)sample=[i,j,pc(w[i]^w[j])];}
 }
 let fibers={};for(const n of observed.values())fibers[n]=(fibers[n]??0)+1;
 R.push({z,n:observed.size,pairs,fibers,sample});
}return R;
};
const banks=function(){
const N=7,tri=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++)tri.push([i,j,k]);
const a=(i,j)=>[1,2,4].includes((7+j-i)%7);
const pack=p=>tri.reduce((s,[i,j,k],m)=>a(p[i],p[j])===a(p[j],p[k])&&a(p[j],p[k])===a(p[k],p[i])?s|(1n<<BigInt(m)):s,0n);
const b=new Set;function go(p,q){if(!q.length)b.add(pack(p));else for(const x of q)go([...p,x],q.filter(y=>y!==x));}go([],[0,1,2,3,4,5,6]);
const w=[...b], pc=(x)=>{let d=0;while(x){d++;x&=x-1n;}return d;};

const mask=tri.reduce((s,[i,j,k],m)=>k<5?s|(1n<<BigInt(m)):s,0n);
const pairs=new Map;w.forEach(B=>{const key=B&mask;const a=pairs.get(key)??[];a.push(B);pairs.set(key,a);});
const swap=x=>x===5?6:x===6?5:x;
const lookup=new Map(tri.map((a,i)=>[a.join(),i]));
const masks=[];let correct=true;
const cols=tri.map((T,i)=>T[2]===5?i:-1).filter(i=>i>=0);
for(const [U,V]of pairs.values()){
 const W=tri.reduce((s,T,i)=>U>>BigInt(i)&1n?s|(1n<<BigInt(lookup.get(T.map(swap).sort().join()))):s,0n);
 if(W!==V)correct=false;
 masks.push(cols.reduce((s,c,j)=>s|((((U^V)>>BigInt(c))&1n)?1<<j:0),0));
}
const f={};for(const m of masks)f[m]=(f[m]??0)+1;

const vanish=[...new Set(masks)].map(u=>cols.filter((c,j)=>!(u>>j&1)).map(c=>tri[c].slice(0,2)));
const best=Array.from({length:7},()=>({len:21,n:0,ex:null}));
for(let z=0;z<59049;z++){let q=z,A=[],len=0;for(let j=0;j<10;j++){const c=q%3;q=(q-c)/3;A.push(c);len+=c;}let d=20;
for(const x of new Set(masks)){let e=0;for(let j=0;j<10;j++)if(x>>j&1)e+=A[j];d=Math.min(d,e);}
for(let k=1;k<=Math.min(6,d);k++){const b=best[k];if(len<b.len){b.len=len;b.n=0;b.ex=A;}if(len===b.len)b.n++;}
}
return {vanish,best};
};
const r=puncture(), q=banks();
if(r[1].n!==120||Math.min(...Object.keys(r[1].pairs).map(Number))!==4||r[2].n!==60||r[2].fibers[2]!==60)throw Error("puncture");
if(q.vanish.length!==15||q.vanish.some(b=>{const d=new Uint8Array(5);b.forEach(([i,j])=>{d[i]++;d[j]++});return [...d].sort().join()!=="0,2,2,2,2";}))throw Error("agreement cycles");
if(q.best.slice(1,4).map(q=>q.len).join()!=="3,4,6")throw Error("fixed budgets");
```
