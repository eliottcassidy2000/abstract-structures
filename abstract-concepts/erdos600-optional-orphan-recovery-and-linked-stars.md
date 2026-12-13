# Erdős #600: a recoverable orphan edge can be a liability

Start from the [arbitrary replacement-star ledger](https://github.com/eliottcassidy2000/math/commit/f4f44ac95113e9fcb6351298d9ad712c87bba03f), the [adjacent donor clone](https://github.com/eliottcassidy2000/math/commit/942b8d63d42527a3a55f36590e44a418df530829), and the [joint-switch atlas](../concepts/joint-switch-legality/README.md). The earlier star ledger imposes the useful menu “keep every orphan edge whose endpoints occur together in a replacement neighborhood.” **Dropping a covered orphan can instead make room for more spokes**, by removing a third page on a spoke. The stronger menu has an exact selection rule for one victim and a linear-time retirement step for any two fixed replacement neighborhoods.

## Scoring optional recovery (and links)

Let R be the victims, H=G−R, A the surviving old edges whose original triangle remains in H, and B the orphan edges of H whose original triangle met R. Keep all A, and choose a subset F of B to recover. Let S_i be the neighborhood in H of replacement i, and P the graph among replacement vertices. No old triangle wholly in H can use a B-edge, because that edge's unique old witness belonged to R.

The exact gain is

    |F| + Σ_i |S_i| + |E(P)| − 3 T_G(R).

For each kept base edge uv, count its original page (one for A, zero for F) plus the number of i with u,v∈S_i. For each spoke iu, count d_((A∪F)[S_i])(u) plus the number of P-neighbors j of i with u∈S_j. For each link ij of P, count |S_i∩S_j| plus the number of common neighbors of i and j in P. The move is legal iff every one of these counts belongs to {1,2}; these count the three possible types of triangle on each edge exactly. No claim is made about further deletions among A.

For one victim, B is a matching. In a fixed neighborhood S, keep exactly those B-edges whose ends are both selected and have A[S]-degree≤1. This is automatically best for that S, provided every selected degree-zero vertex is supplied by one of these edges and no baseline degree exceeds two. For **two victims** B is a union of two matchings, so each component is a path or an even cycle. Fix the two neighborhoods and whether the victims are linked. Every optional-edge variable is binary. Base-edge tests give unary constraints. The spoke page tests at any old vertex constrain at most two incident B-edge variables, with a fixed baseline from the old supported edges and the possible link. Thus maximum recovery in fixed neighborhoods is solved component by component with a two-state weighted path recurrence; on a cycle try both values of the first variable and close the last constraint. With baseline page counts supplied, this is O(|V(H)|+|B|), not an exponential search in the orphan count. Finding the neighborhoods themselves is still unrestricted.

## A linear separation between forcing recovery and choosing it

Take three edge-disjoint triangles (v,u,w), (u,a,b), (w,c,d), and no other edges. Replace v. The orphan uw is recoverable if we choose both u and w. But leaving it retired permits the new star to meet *all six* remaining vertices: its link consists of the two surviving triangles. The gain is six spokes minus three retired edges, or **3**. Under the earlier keep-if-covered convention, the gain is **2**: six spokes overload both u and w; five spokes and the recovered edge overload at least one of them, since one side is still a full triangle. Four spokes plus recovery is legal. In k copies sharing only v, these two optima are exactly 3k and 2k, since each gadget contributes independently to the star's page constraints. This is a separation between repair menus, not an extremal graph family for #600.

## Kneser benchmark: two replacements already gain, but not six

For fixed victims in KG(6,2), exhaustive replay of all remaining orphan subsets and all neighborhoods gives:

| victim duads | independent replacements (no forced recovery) | linked replacements |
|---|---:|---:|
| share a letter | 0 | 0 |
| disjoint | 1 | 0 |

Thus the minimum number of victims for a profitable star replacement is two (the prior one-victim replay has gain zero, and optional recovery also gives zero for one victim here). The best two-victim repair only reaches 46, not the global cap-two optimum 51 or the six-victim full-clone result. Both symmetry classes of victim pairs are covered, since permuting the six letters is enough. Allowing optional recovery increases the maximizing ordered choices from 24 to 44 for a fixed disjoint pair, even though the best score stays one. It need not recover *any* orphan: retire 01 and 23, take neighborhoods {02,04,05,12,14,15,24,25} and {03,04,05,13,14,15,34,35}, and keep no B-edge. The base loses 15 edges, the two independent stars insert 16.

## Replay

The exhaustive small-menu check below verifies the two symmetry classes and the rook control; the two-state recurrence above is the general fixed-neighborhood optimization, not required for this small replay.

```js
function audit(){
function solve2(n,A,R,link=false,forced=false){
 const pc=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
 const corners=Array.from({length:n},(_,i)=>i), reg=corners.filter(x=>!R.includes(x)), B=[],K=[];
 let old=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i]>>j&1){old++; if(reg.includes(i)&&reg.includes(j)){if(reg.some(x=>(A[x]>>i&1)&&(A[x]>>j&1)))K.push([i,j]);else B.push([i,j]);}}
 let best=-Infinity, howmany=0, record=null;
 for(let f=0;f<1<<B.length;f++){
  const H=Array(n).fill(0);
  for(const [u,v] of [...K,...B.filter((_,i)=>f>>i&1)]){H[u]|=1<<v;H[v]|=1<<u;}
  const C=[];
  for(let s=0;s<1<<n;s++){
   if(R.some(i=>s>>i&1))continue;
   let iso=0,full=0,bad=false;for(const i of reg)if(s>>i&1){const d=pc(H[i]&s);if(d>2)bad=true;if(d===0)iso|=1<<i;if(d===2)full|=1<<i;}if(bad||(!link&&iso))continue;
   let use=0n, res=0; K.forEach(([u,v],i)=>{if((s>>u&1)&&(s>>v&1))use|=1n<<BigInt(i)});B.forEach(([u,v],i)=>{if((s>>u&1)&&(s>>v&1))res|=1<<i});if(forced&&(res&f)!==res)continue;C.push([s,use,res&f,pc(s),iso,full]);
  }
  C.sort((x,y)=>y[3]-x[3]); const offset=K.length+pc(f)-old+Number(link);
  for(let i=0;i<C.length;i++){
   const [s,x,u,k,is,fs]=C[i];if(offset+k+C[0][3]<best)break;
   for(let j=i;j<C.length;j++){
    const [t,y,v,l,it,ft]=C[j];const w=k+l+offset;if(w<best)break;
    if((x&y)!==0n || (u|v)!==f)continue;if(link){const q=s&t,r=pc(q);if(r<1||r>2||((is|it)&q)!==(is|it)||((fs|ft)&q))continue;}
    if(w>best){best=w;howmany=0;record={s,t,B,f};}howmany+=i===j?1:2;
   }
  }
 }
 return {best,howmany,record};
}
const du=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)du.push(1<<i|1<<j);
const mask=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&f(i,j)?1<<j:0).reduce((a,b)=>a|b,0));
const K=mask(15,(i,j)=>!(du[i]&du[j])),L=mask(9,(i,j)=>i%3===j%3||Math.floor(i/3)===Math.floor(j/3));
return {same:[solve2(15,K,[0,1]),solve2(15,K,[0,1],true),solve2(15,K,[0,1],false,true)],disjoint:[solve2(15,K,[0,9]),solve2(15,K,[0,9],true),solve2(15,K,[0,9],false,true)],rook:[solve2(9,L,[0,1]),solve2(9,L,[0,1],true)]};
}
const r=audit();
if(r.same.map(d=>d.best).join()!=="0,0,0" ||
   r.disjoint.map(d=>d.best).join()!=="1,0,1" ||
   r.disjoint[0].howmany!==44 || r.disjoint[2].howmany!==24 ||
   r.rook.map(d=>d.best).join()!=="3,2") throw Error("star audit");
```
