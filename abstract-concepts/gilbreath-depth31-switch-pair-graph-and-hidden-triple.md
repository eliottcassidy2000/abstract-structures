# The depth-31 switch graph has 60 bad pairs and misses a real triple

Use the [named repair square and single-switch replay](https://github.com/eliottcassidy2000/abstract-structures/blob/5ffb175ae9736296e9da552c76d00101705ead5e/abstract-concepts/gilbreath-depth31-repair-square-single-switch-stabilizer.md). It gives 167 usable alternatives individually. Two alternatives at the same physical address are not independent binary switches. Among all pairs of alternatives at distinct addresses, the exact counts are:

- **13,750** compose as switches preserving both the core labels and all noncore common phases.
- **60** lose a common phase; none changes a core label. The veto incidences, allowing repeated primes across pairs, are `743:2, 929:6, 991:5, 1013:5, 1063:25, 1097:9, 1123:2, 1151:2, 1423:6`.
- Another 51 pairs share one address and are excluded before testing.

In the graph of pairwise compatibility there are 109 mutually compatible alternatives at most, with 17,592,186,044,416 maximum sets. This is an upper bound on the size of any actual independent binary product, **not** a claim that a 109-switch product works.

**A pair-invisible obstruction.** Take switches (return, block, old digit, new digit)
```
(5,2,0,1), (6,2,0,1), (19,3,0,1).
```
All their proper subfamilies keep the full tests. All 32 core corner labels remain correct when the three are combined. But the original square misses just residues {159,324,391,440} in its offset union mod 727. These three switches add respectively {440}, {159}, and {324,391} to that missed set. Only their combination covers all residues, so no common phase mod 727 remains. This is a concrete higher-order obstruction for physical switches, not just a menu-level shape.

**Replay outline.** Use the linked standalone code through the construction of `good`. Because the choice blocks have disjoint interiors, the offset count changes for switched blocks add on each named corner. The union over extra corners contains the original offsets and the new option offsets. For noncore phases only the originally missed residues matter, so use union of added residues; for core labels add the signed differences. The recurrence on the complement graph either omits or keeps a given vertex, and factors over connected components (sizes 1×53, 2×33, 3,7,11,27).

```js
function classify(){

const varB=blocks.filter(A=>A.length>1), coreBase=U0.map((a,h)=>core.map(p=>{
 const ds=new Int16Array(p);for(const x of a)ds[x%p]++;return {ds,zero:ds.reduce((s,v)=>s+!v,0)};
})), iAllowed=allowed.map(x=>x[2]), delta=[];
for(const g of good){
 const [j,d,o,n]=g, old=B=>B.map(x=>x+60060*(j-1)), OA=old(varB[d-1][o]), NA=old(varB[d-1][n]), change=new Map();
 const OS=new Set(OA),NS=new Set(NA);
 for(const a of OS)if(!NS.has(a))change.set(a,-1);for(const a of NS)if(!OS.has(a))change.set(a,1);
 const cm=core.map(p=>{const S=new Map();for(const [x,z] of change){const y=x%p;S.set(y,(S.get(y)??0)+z);}return S});
 const am=allowed.map(([p,A],i)=>new Set([...change].filter(([x,z])=>z>0&&!Uset.has(x)&&A[x%p]).map(([x])=>x%p)));
 delta.push({cm,am});
}
let outcomes={},primefreq={},examples={},adj=Array.from({length:good.length},()=>0n);
for(let i=0;i<good.length;i++)for(let j=i+1;j<good.length;j++){
 const a=good[i],b=good[j];if(a[0]===b[0]&&a[1]===b[1]){outcomes.same=(outcomes.same??0)+1;continue;}
 let fails=[];
 for(let k=0;k<core.length;k++){
   const M=new Map(delta[i].cm[k]);for(const [r,d] of delta[j].cm[k])M.set(r,(M.get(r)??0)+d);
   for(let h=0;h<4;h++){
    const {ds,zero}=coreBase[h][k];let z=zero;
    for(const [r,d] of M)z+=Number(ds[r]+d===0)-Number(ds[r]===0);
    if((z===0)!==target[h][k])fails.push([h,core[k]]);
   }
 }
 let veto=[];
 for(let k=0;k<guards.length;k++){
  const A=delta[i].am[k],B=delta[j].am[k];if(A.size+B.size<iAllowed[k])continue;
  let n=A.size;for(const x of B)if(!A.has(x))n++;
  if(n===iAllowed[k]){veto.push(guards[k]);primefreq[guards[k]]=(primefreq[guards[k]]??0)+1;}
 }
 const key=(fails.length?"C":"")+(veto.length?"P":"")||"ok";outcomes[key]=(outcomes[key]??0)+1;
 if(!examples[key])examples[key]=[a,b,fails,veto];
 if(key==="ok"){adj[i]|=1n<<BigInt(j);adj[j]|=1n<<BigInt(i);}
}
return {outcomes,primefreq,examples,good,adj:adj.map(String)};

}
const Z=classify();
if(JSON.stringify(Z.outcomes)!=="{\"same\":51,\"ok\":13750,\"P\":60}")throw Error("pairs");
const I=[[5,2,0,1],[6,2,0,1],[19,3,0,1]];
const zi=I.map(a=>good.findIndex(b=>a.join()===b.join()));
if(zi.some(i=>i<0)||zi.some(i=>zi.some(j=>i!==j&&!(BigInt(Z.adj[i])>>BigInt(j)&1n))))throw Error("pair invisible");
const pile=[];
for(let h=0;h<8;h++){
 const X=WW.slice();I.forEach(([j,d,o,v],i)=>{if(h>>i&1)X[j-1]+=(v-o)*S[d-1]});
 const U1=rows(X).map(off);pile.push(...U1);
 if(JSON.stringify(U1.map(a=>core.map(p=>new Set(a.map(x=>x%p)).size===p)))!==JSON.stringify(target))throw Error("core");
}
if(new Set(union(pile).map(x=>x%727)).size!==727)throw Error("triple");
const N=good.length,R=(1n<<BigInt(N))-1n,L=Z.adj.map((a,i)=>R^BigInt(a)^(1n<<BigInt(i)));
const ids=m=>Array.from({length:N},(_,j)=>j).filter(i=>m>>BigInt(i)&1n);
const C=[],seen=new Set();
for(let i=0;i<N;i++)if(!seen.has(i)){const a=[i];seen.add(i);
 for(const x of a)for(const j of ids(L[x]))if(!seen.has(j)){a.push(j);seen.add(j);}
 C.push(a);}
function ind(C){
 const memo=new Map();
 function f(B){if(!B)return [0,1n];if(memo.has(B))return memo.get(B);
  const v=ids(B).reduce((a,b)=>ids(L[a]&B).length>=ids(L[b]&B).length?a:b);
  const D=B^(1n<<BigInt(v)), x=f(D), y=f(D&~L[v]);
  const z=x[0]===y[0]+1?[x[0],x[1]+y[1]]:x[0]>y[0]+1?x:[y[0]+1,y[1]];
  memo.set(B,z);return z;}
 return f(C.reduce((m,i)=>m|(1n<<BigInt(i)),0n));}
const m=C.map(ind);
if(m.reduce((s,a)=>s+a[0],0)!==109||m.reduce((s,a)=>s*a[1],1n)!==17592186044416n)throw Error("clique");
```

The named chart and all tests here are from the wheel model; there is no consecutive-prime realization in this result.
