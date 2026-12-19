# Seven is the exact zero-charge run at depth five and cap fourteen

The [1/4 spacing argument](https://github.com/eliottcassidy2000/abstract-structures/blob/007fbc82ecb0e1e82a97f1711bb8473b60e3f441/abstract-concepts/gilbreath-admissible-spatial-density-below-two-sevenths.md) uses first hits at positive depth five, ordinary prime gaps <=14, and no limit on the number of gaps above 8. Successive first-hit start indices are at least three apart, and a spacing of 3 has to be followed by at least 5. Group each spacing 3 with its successor. At baseline 4 per spacing, the only blocks of zero excess are **(4)** and **(3,5)**.

Among fully prime-admissible finite words, a string of zero-excess blocks contains at most **seven successive spacings** (counting a two-spacing block twice). The 3·5·7 wheel allows 12, but the 11-wheel cuts this to 7. The tighter cap is attained on an admissible word, independently of any prime-tuple conjecture:

```
3 4 6 2 3 4 3 2 6 7 5 1 6 5 3 7 6 5 4 3 6 5 7 3 2 3 1 5 6 7 6 5 6 1
```

The named first-hit columns are 0, 3, 8, 12, 15, 20, 24, 28; their heights at depth five are 2, 3, 2, 2, 2, 2, 2, 4. The ordinary span is 296. The word starts at residue 332 modulo 1155 and its prime offsets miss a class at every prime through 31 (above 31 no prime can be exhausted by 35 sites). It is therefore admissible at every prime. No actual consecutive-prime occurrence is asserted.

The zero-excess run bound alone yields upper density 9/37, with a bounded fringe: each positive-excess block has at most two spacings and excess at least one; the runs between them have at most seven spacings. A clipped terminal 3 costs only a bounded fringe. This explains a local mechanism behind a strict improvement over 1/4; it does not supersede the [stronger global cycle-density bounds](https://github.com/eliottcassidy2000/math/blob/a1a3e88fd541ddf83bd349265a8f6d05891e6cc8/research/cauchy-gilbreath-first-hit-wheel-potentials-and-exact-cycle-densities.md).

## Finite certificate

A state keeps the six half-gaps at the current marked column and the residue of its first prime. Each transition glues the next marked column as an exact overlap, including the intermediate one in a (3,5) move. Every site of the union must be a unit modulo the same wheel. Weights 1,2 count marked spacings. On the 105 wheel the incident state graph has 173 vertices and 286 edges; on 1155 it has 693 and 874. Both graphs are acyclic, and longest paths have respective weights 12 and 7.

```js
const H=[];
function gen(w,e){
  const i=w.length;
  if(i===6){H.push(w);return;}
  for(let h=1;h<=7;h++){
    const f=[h];
    for(let j=1;j<=i;j++)f[j]=Math.abs(e[j-1]-f[j-1]);
    if(i>0&&(i===5?f[i]<2:f[i]>1))continue;
    gen([...w,h],f);
  }
}
gen([],[]);
const J={3:new Map(),4:new Map(),5:new Map()};
for(let s=0;s<H.length;s++)for(let t=0;t<H.length;t++)
 for(const k of [3,4,5])if(H[s].slice(k).every((x,i)=>x===H[t][i])){
   if(!J[k].has(s))J[k].set(s,[]);
   J[k].get(s).push([t,H[t].slice(6-k)]);
 }
const offsets=w=>w.reduce((a,h)=>(a.push(a.at(-1)+2*h),a),[0]);
function replay(P){
 const W=P.reduce((a,p)=>a*p,1),U=Array.from({length:W},(_,x)=>P.every(p=>x%p));
 const A=new Map(),deg=new Map(),dist=new Map();let edges=0;
 function add(s,t,l,w){
   const O=offsets(w);
   for(let x=0;x<W;x++)if(O.every(h=>U[(x+h)%W])){
     const u=s*W+x,v=t*W+(x+O[l])%W;
     if(!A.has(u))A.set(u,[]);
     A.get(u).push([v,l/4]);edges++;
     if(!deg.has(u))deg.set(u,0);
     deg.set(v,(deg.get(v)??0)+1);
   }
 }
 for(let s=0;s<H.length;s++){
   for(const [t,b] of J[4].get(s)??[])add(s,t,4,[...H[s],...b]);
   for(const [t,b] of J[3].get(s)??[])for(const [u,c] of J[5].get(t)??[])
     add(s,u,8,[...H[s],...b,...c]);
 }
 const Q=[...deg].filter(([v,k])=>!k).map(([v])=>v);let best=0;
 for(let i=0;i<Q.length;i++){
   const u=Q[i];
   for(const [v,k] of A.get(u)??[]){
     const d=Math.max(dist.get(v)??0,(dist.get(u)??0)+k);
     dist.set(v,d);best=Math.max(best,d);
     deg.set(v,deg.get(v)-1);if(!deg.get(v))Q.push(v);
   }
 }
 if(Q.length!==deg.size)throw Error("cycle");
 return [deg.size,edges,best];
}
console.log(replay([3,5,7]),replay([3,5,7,11]));
```
