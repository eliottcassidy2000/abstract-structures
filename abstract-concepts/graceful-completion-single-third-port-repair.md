# One named port repairs the four-boundary-port graceful obstruction

**Start in the atlas.** The [four-boundary-port card](graceful-completion-four-boundary-ports-rado-obstruction.md) supplies a family in which every missing difference has an individually legal boundary edge, but the 9j-color set S violates the joint graphic-rank condition. The [residue-port card](square-sum-graceful-residue-port-obstruction.md) describes the reflection quotient. The combination locates a much smaller repair than search over all interior positions.

**All j (necessary).** In that family, even after adding the third placement from *both* ends for every difference, a completion must take one of the two third ports of the **one** color indexed by `k=8j+3`. **Finite-exact (sufficient):** for every `1≤j≤40`, the port x=3 of that color plus the original four boundary contacts for all colors already gives a completion. Thus in this range just one extra contact and the minimum extra boundary depth suffice. All-j sufficiency remains open here.

## Which edges can pay the rank debt?

Keep the notation of the starting card: `g=24j+3`, `s=6j+1`, `n≡22j+2 mod g`, color `d=n−k`, and edge at position x given by `(x,x+n−k)`. Residues are identified by `r↔s−r mod g`. The old obstruction uses the set
```
S = {1,...,6j} ∪ {8j+3,8j+5,...,14j+1}.
```
Its four boundary contacts meet only the 9j contracted vertices in V: the 3j classes of `[1,6j]` and the 6j classes of `[8j+2,14j+1]`. A completion has to choose an edge of S escaping V: otherwise 9j edges lie on only 9j vertices.

A third port is x=3 or x=k−2, when that position was not already a boundary port (k≥5). For x=3 the other end has residue `22j+5−k`. For `5≤k≤6j` its reflection is `8j−1+k`, in the high range of V, and [3] lies in the low range. For k in the second block this other end is in `[8j+4,14j+2]); only `k=8j+3` gives the outside class `[14j+2]`. For x=k−2 the other end is invariably residue `22j`, reflected to `8j+4` in V. Its first end lies in V except at `k=8j+3`, where it is `[8j+1]`, again outside. None of these two outside high representatives reflects back into V. This proves that the color, not just a vague request for more ports, is forced. The ports of other colors outside S cannot pay that debt.

For the first example n=186 the forced color is d=175, and the x=3 option is 3–178. The older uncompressed completion used several interior contacts; the new replay needs only this one. It does not say every forest extends without edits, and does not use sparsely relabeled integers: the labels are exactly 1 through n.

## Finite replay

The augmenting-path routine is the one in the source card. Here we keep all four boundary placements before contracting duplicate endpoints (so that an interior alias cannot silently displace a legal boundary edge). Add one specified placement, then use the graphic-rank exchange routine and validate the selected tree. The replay checks all 40 family members, up to 232,002 labels and 481 missing colors at j=40.

```js


function problem(a,h){
 const g=2*a+1,n=a*a+h-1,s=a*a%g;
 const mr=x=>(x%g+g)%g, c=new Map;
 for(let j=0;j<g;j++){const t=Math.min(j,mr(s-j));if(!c.has(t))c.set(t,c.size);}
 const cv=x=>{const j=mr(x);return c.get(Math.min(j,mr(s-j)));},K=[];
 for(let k=h-1;k>0;k-=2)K.push(k);for(let k=g-h-1;k>0;k-=2)K.push(k);
 K.sort((x,y)=>x-y);
 const E=K.map(k=>{const X=new Map;for(let x=1;x<=k;x++){
 const u=cv(x),v=cv(x+n-k);if(u===v)continue;X.set(Math.min(u,v)+","+Math.max(u,v),[u,v,x]);
 }return [...X.values()];});return {a,h,g,n,K,E,V:c.size};}
function extend(o){
 const {K,E,V}=o,F=K.map(()=>null),bad=[];
 for(let t=0;t<K.length;t++){
  const A=Array.from({length:V},()=>[]);F.forEach((e,c)=>{if(!e)return;const[u,v]=e;A[u].push([v,c]);A[v].push([u,c]);});
  const S=[t],P=new Map([[t,null]]);let terminal=null;
  for(let q=0;q<S.length&&!terminal;q++)for(const edge of E[S[q]]){
    const [u,v]=edge, L=[[u,-1]],seen=new Map([[u,[-1,-1]]]);
    for(let i=0;i<L.length&&!seen.has(v);i++)for(const [w,j] of A[L[i][0]])if(!seen.has(w)){seen.set(w,[L[i][0],j]);L.push([w,j]);}
    if(!seen.has(v)){terminal=[S[q],edge];break;}
    for(let x=v;x!==u;){let [y,k]=seen.get(x);x=y;if(!P.has(k)){P.set(k,[S[q],edge]);S.push(k);}}
  }
  if(!terminal){bad.push(S.map(c=>K[c]));continue;}
  for(let p=terminal;p;p=P.get(p[0]))F[p[0]]=p[1];
  const c=Array.from({length:V},(_,i)=>i);
  const find=i=>c[i]===i?i:find(c[i]);
  for(const e of F)if(e){const a=find(e[0]),b=find(e[1]);if(a===b)throw Error("cycle");c[a]=b;}
 }
 return {F,bad};
}
function restrict(o,w){const E=o.K.map(k=>{const X=new Map;for(let x=1;x<=k;x++){
 if(x>w&&k+1-x>w)continue;
 const u=cv(o,x),v=cv(o,x+o.n-k);if(u!==v)X.set(Math.min(u,v)+','+Math.max(u,v),[u,v,x]);
 }return [...X.values()];});return {...o,V:o.g,E};}
function cv(o,x){const g=o.g,s=o.a*o.a%g;let y=(x%g+g)%g;return Math.min(y,(s-y+g)%g);}
function row(j,w){const o=problem(12*j+1,16*j+2),z=extend(restrict(o,w));return [z.bad.length,...z.bad.slice(-1).map(a=>a.length)];}
function go(j){
const o=problem(12*j+1,16*j+2),P=restrict(o,2),k=8*j+3,i=P.K.indexOf(k),x=3;
P.E[i].push([cv(o,x),cv(o,x+o.n-k),x]);const z=extend(P);
return [j,P.K.map((k,i)=>[k,...z.F[i].slice(0,3)])];
}

for(let j=1;j<=40;j++){
 const [_,T]=go(j), i=T.filter(([k,u,v,x])=>x>2&&x<k-1);
 if(T.length!==12*j+1||i.length!==1||i[0][0]!==8*j+3||i[0][3]!==3)
  throw Error("repair failed at "+j);
}
```
