# Seven-vertex triangle palettes with four or five omissions

A palette is a family of allowed triples, and a selector is a red/blue coloring of pairs with no monochromatic allowed triple. This is the two-color selector sufficient condition, not the unrestricted Erdős #151 claim.

On seven vertices a coloring has at least four monochromatic triples: its number of mixed corners is Σ d_i(6−d_i)≤63, is even, and counts each nonmonochromatic triple twice. With exactly four omitted triples, a selector exists precisely when the omissions are a relabeling of one of
```
012 234 356 456     (630 labeled sets)
012 124 356 456     (630)
035 124 236 456     (1260)
```
In particular, merely having enough omissions fails, unlike the six-vertex case.

With exactly five omissions, the criterion is to contain a relabeling of one of those three four-sets, or to equal an exact five-set arising as the monochromatic triples of a coloring. There are 15 isomorphism types of exact five-sets and 30,905 distinct labeled exact five-sets. After adding the fifth-omission supersets of the valid four-sets and deduplicating, the total is 71,855 of 324,632.

## Exact replay (Node or browser JavaScript)

```js
const choose=(a,k)=>!k?[[]]:a.flatMap((x,i)=>
  choose(a.slice(i+1),k-1).map(s=>[x,...s]));
const v=[0,1,2,3,4,5,6], E=choose(v,2), T=choose(v,3);
const index=new Map(E.map((e,i)=>[e.join(""),i]));
const legs=T.map(t=>choose(t,2).map(e=>index.get(e.join(""))));
const X=[new Set(),new Set()];
for(let m=0;m<1<<20;m++){  // The last pair is blue by global color exchange.
  const hits=[];
  for(let i=0;i<T.length;i++){
    const [a,b,c]=legs[i],s=m>>a&1;
    if((m>>b&1)===s&&(m>>c&1)===s) hits.push(i);
    if(hits.length===6) break;
  }
  if(hits.length===4||hits.length===5) X[hits.length-4].add(hits.join(","));
}
const P=a=>!a.length?[[]]:a.flatMap(x=>
  P(a.filter(y=>y!==x)).map(p=>[x,...p]));
const lookup=new Map(T.map((t,i)=>[t.join(""),i]));
const perms=P(v).map(p=>T.map(t=>lookup.get(t.map(i=>p[i]).sort().join(""))));
const orbit=key=>{
  const x=key.split(",").map(Number);
  return new Set(perms.map(p=>x.map(i=>p[i]).sort((a,b)=>a-b).join(",")));
};
const fingerprints=[
 ["012","234","356","456"],
 ["012","124","356","456"],
 ["035","124","236","456"]
].map(L=>orbit(L.map(t=>lookup.get(t)).join(",")));
const named4=new Set(fingerprints.flatMap(S=>[...S]));
const all5=new Set(X[1]), seen=new Set(); let types5=0;
for(const k of X[1]) if(!seen.has(k)){
  types5++;
  for(const x of orbit(k)) seen.add(x);
}
for(const key of X[0]){
  const s=key.split(",").map(Number);
  for(let i=0;i<T.length;i++) if(!s.includes(i))
    all5.add([...s,i].sort((a,b)=>a-b).join(","));
}
if(named4.size!==2520||X[0].size!==2520||
   [...named4].some(k=>!X[0].has(k))||X[1].size!==30905||
   types5!==15||all5.size!==71855) throw Error("census mismatch");
```

This separates a mixed-corner budget from named omissions, in the spirit of the 64-tiling Sudoku shadow, the marked Petersen pair-space, and Pfaffian diamond support reconstruction. The count does not handle seven-vertex collars with pinned exterior colors or prove the full incidence-nine statement.
