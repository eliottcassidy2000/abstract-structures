# Graceful completion can need a genuinely interior square-sum port

**Atlas intake.** The [residue-port obstruction card](square-sum-graceful-residue-port-obstruction.md) gives an exact test for an individually trapped missing length in the canonical two-square forest. The [overlap-transfer card](overlap-transfer-and-square-palette-deficit.md) says the actual joint test is the graphic rank of *sets* of colors. The [pivot-charging card](../concepts/adaptive-pivot-charging/README.md) suggests counting independent quotient directions rather than the number of candidate contacts. Combining them gives an infinite obstruction to a natural four-port compression, even when no individual length is trapped.

## The four-port compression fails infinitely often

Use labels 1,…,n, with (n+1=a²+h), (1≤h≤2a). Keep the canonical rainbow forest containing the edges with sums (a²,(a+1)²). Contract its components using the atlas card: with (g=2a+1), identify residues modulo g by the reflection (x↦a²−x). Write a missing difference as (d=n−k), so its literal edges are ({x,x+n−k}) for (x=1,…,k). A natural boundary compression retains only (x=1,2,k−1,k) that lie in the interval. These new contacts need not themselves be square sums; the aim is a graceful tree *preserving* the old square-sum forest.

For any integer j≥1 set (a=12j+1), (h=16j+2). Then (g=24j+3), the reflection constant is (s=a² mod  g=6j+1), and (n≡−2j−1 mod  g). After contraction the four restricted contacts are
```
[1]   — [8j+1+k]
[2]   — [8j+k]
[k]   — [8j+2]
[k−1] — [8j+3]
```
where brackets denote a reflection orbit of a residue and the second and fourth rows are omitted at k=1. The missed k values are the odd numbers through 16j+1 and the even numbers through 8j: the sum window for color d is (n+1±(k−1)) in steps two, and the matching-parity bounding square enters that window at distance h or g−h.

Every missing color has a legal **boundary** contact. Indeed (d≢0 mod  g) since (n mod  g=22j+2) is bigger than every missing k. For k>1 the two extreme candidates cannot both be loops: the required equalities (2x+d≡s mod  g) at x=1 and x=k would give (g∣2(k−1)), impossible. For k=1 the longest edge also crosses, since (d≢0) and (n+1≢s mod  g).

Nevertheless, take the **9j** colors indexed by
```
k=1,…,6j, together with k=8j+3,8j+5,…,14j+1.
```
For the first block, the short endpoints ([k],[k−1]) lie in the 3j reflection classes represented in ([1,6j]); the class of 0 is absent. All other endpoints lie in ([8j+2,14j+1]), a range of 6j residues. For the second block, ([k]) and ([k−1]) are already in that second range. The remaining residues lie in ([16j+3,22j+2]), reflected back into ([8j+2,14j+1]) by (x↦s+g−x). Thus **all 9j colors touch at most 9j contracted vertices**. Their union has graphic rank at most 9j−1, so no rainbow completion can use only these boundary contacts. The obstruction is joint and survives every singleton test. It does not say the full contact family fails.

## Exact first family instance and a finite check of the full contact model

The first family member has n=186. This time the *uncompressed* graph does complete: append the following thirteen edges to the forest from square sums 169 and 196.
```
1–186, 1–185, 1–184, 1–183, 1–182, 1–181, 1–180, 1–179, 2–179, 3–178, 7–180, 8–179, 2–171
```
Their differences are exactly the missing colors, and they form a tree after contraction. Some contacts, such as 7–180 for k=13, are genuinely interior. The proof above shows that the need for an interior contact cannot be removed by choosing a different tree while keeping the same starting forest.

In a finite check of all 4,964 choices (3≤a≤70) with (n+1) strictly between the two consecutive squares, 2,431 have a singleton obstruction. The other 2,533 all have a verified completion **when all contacts are allowed**. This supports but does not prove the still-open all-order sufficiency of the singleton test for the uncompressed model. These are claims about the fixed two-square forest, not the graceful-tree conjecture.

### Exact finite replay

The search adds one missing color at a time. If a candidate would close a cycle, each selected color on that cycle becomes a possible exchange and the search continues from that color. Every positive result is checked by union-find; singleton failures need no search.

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
 const {K,E,V}=o,F=K.map(()=>null);
 for(let t=0;t<K.length;t++){
  const A=Array.from({length:V},()=>[]);F.forEach((e,c)=>{if(!e)return;const[u,v]=e;A[u].push([v,c]);A[v].push([u,c]);});
  const S=[t],P=new Map([[t,null]]);let terminal=null;
  for(let q=0;q<S.length&&!terminal;q++)for(const edge of E[S[q]]){
    const [u,v]=edge, L=[[u,-1]],seen=new Map([[u,[-1,-1]]]);
    for(let i=0;i<L.length&&!seen.has(v);i++)for(const [w,j] of A[L[i][0]])if(!seen.has(w)){seen.set(w,[L[i][0],j]);L.push([w,j]);}
    if(!seen.has(v)){terminal=[S[q],edge];break;}
    for(let x=v;x!==u;){let [y,k]=seen.get(x);x=y;if(!P.has(k)){P.set(k,[S[q],edge]);S.push(k);}}
  }
  if(!terminal)return {bad:S.map(c=>K[c]),F};
  for(let p=terminal;p;p=P.get(p[0]))F[p[0]]=p[1];
  const c=Array.from({length:V},(_,i)=>i);
  const find=i=>c[i]===i?i:find(c[i]);
  for(const e of F)if(e){const a=find(e[0]),b=find(e[1]);if(a===b)throw Error("cycle");c[a]=b;}
 }
 return {F};
}
function scan(L){let total=0,empty=0,good=0;const bad=[];
 for(let a=3;a<=L;a++)for(let h=1;h<=2*a;h++){const o=problem(a,h);total++;if(o.E.some(e=>!e.length)){empty++;continue;}const r=extend(o);if(r.bad)bad.push([a,h,o.n,r.bad]);else good++;}
 return {total,empty,good,bad};}

const R=scan(70);
if(JSON.stringify(R)!=='{"total":4964,"empty":2431,"good":2533,"bad":[]}')throw Error(R);
const q0=problem(13,18),r0=extend(q0);
if(r0.bad||r0.F.length!==13)throw Error("n=186");
```
