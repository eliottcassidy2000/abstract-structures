# Price the suffix-fold diagnostic rather than the full shape

The [noisy shape-recovery bounds](https://github.com/eliottcassidy2000/math/blob/99b7f71cbce27f9cdc609ef428f40f0131ea387c/research/gilbreath_cap14_reflected_degree_and_noisy_tap_distance_20261214.md) suggest deleting collision edges that do not change the arithmetic output. Here is an exact first instance, on the deepest seven-slot block (depth 44, offset 3) of the fixed cap-14, mode-2, 58-label shape bank.

Use the first 56 half-gaps to form the integer right edge, omit its terminal binary tail, and write d for the retained prefix. Fold the last half-gap g and any earlier trial a through d by x↦|x−d_j|. Compute R by r↦max(d_j,r−d_j) from zero. Read the bit R>0 and F(g)≥R, plus the set of earlier trial addresses a<g satisfying F(a)≥R when R>0 and F(g)<R. This is a **suffix-only** version of the [one-short diagnostic](https://github.com/eliottcassidy2000/math/blob/de5bf637a2915844032184574e163e302fba4820/research/gilbreath_sparse_lucas_binary_tail_actual_hot_census_100million_20261214.md). It is not automatically equal to the full-history diagnostic on an actual prime launch.

Of the 20 same-block shape pairs, six differ in that diagnostic. All six differ on the successor bit; no collided pair differs in the earlier trial set. This means the seven trusted bits already determine the predicted earlier trial set on this bank. The successor decision, allowing repeated observations of second half-gap bits to achieve same-block Hamming distance h, costs exactly **ceil(3h/2)** instead of 3h for reconstructing the whole shape.

Proof: mark only those six conflicting pairs. Any coordinate separates at most four, so h separations per pair cost at least ceil(6h/4). The three coordinates (32,45,54) separate each pair exactly twice. For odd h add two coordinates (45,54), separating each at least once. Thus one wrong raw answer costs five reads, not nine. No repeated-coordinate premise is needed for distance one or two. This is another case where a smaller target changes the graph rather than just improving the solver.

Prepend shapes() from the [published mask replay](https://github.com/eliottcassidy2000/math/blob/5a5ea087af130f921968ca65b379fc2b540bea63/research/replay_gilbreath_cap14_rule90_endpoint_marks_20261214.js). All indices zero based. Exact check:

```js
function haz(S,n,k,d,j){
 const G=S[n].map(w=>w.slice(1).map((x,i)=>(x-w[i])/2));
 let T=G.map(g=>g.map(x=>x&1));for(let l=0;l<d;l++)T=T.map(r=>r.slice(1).map((x,i)=>x^r[i]));
 const R=G.map(g=>{let H=g.slice(0,-1),edge=[],D=H.slice();while(D.length){edge.push(D.at(-1));D=D.slice(1).map((x,i)=>Math.abs(x-D[i]));}while(edge.length&&edge.at(-1)<2)edge.pop();let r=edge.reduce((r,x)=>Math.max(x,r-x),0),f=x=>edge.reduce((r,b)=>Math.abs(r-b),x),p=f(g.at(-1)),M=0;for(let a=1;a<g.at(-1);a++)if(r&&p<r&&f(a)>=r)M|=1<<a;return [+(r>0&&p>=r),M,p,r];});
 const F=new Map;T.forEach((r,i)=>{let z=r.slice(j,j+k).join('');if(!F.has(z))F.set(z,[]);F.get(z).push(i);});
 const pairs=[...F.values()].flatMap(f=>f.flatMap((a,i)=>f.slice(i+1).map(b=>[a,b])));
 return {G,T,R,pairs};
}
const {G,R,pairs}=haz(shapes(),58,7,44,3);
const D=pairs.filter(([a,b])=>R[a][0]!==R[b][0]);
const sets=D.map(([a,b])=>G[a].flatMap((x,i)=>((x^G[b][i])>>1&1)?[i]:[]));
if(pairs.length!==20||D.length!==6||pairs.some(([a,b])=>R[a][1]!==R[b][1]))throw Error('hazard fibers');
if(G[0].some((_,i)=>sets.filter(a=>a.includes(i)).length>4))throw Error('lower bound');
if(!sets.every(a=>[32,45,54].filter(i=>a.includes(i)).length===2&&[45,54].some(i=>a.includes(i))))throw Error('upper bound');
console.log({pairs:pairs.length,diagnosticPairs:D.length});
```
