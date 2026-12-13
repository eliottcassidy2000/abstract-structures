# The nine-site prism ceiling survives every internal deletion

Start from [the cap-only insertion census](https://github.com/eliottcassidy2000/abstract-structures/commit/4ce0d5253e6949238cd1d00a242a1ed429cdc52c) and [the insertion-only counting proof](https://github.com/eliottcassidy2000/math/commit/49a54e5eb7d72c3f6b41a9380b0fb39716581b5b). Deleting old edges invalidates those insertion arguments, because an old page can disappear. The exact deletion census below treats all graphs on the nine sites, not just supergraphs of the patch.

**Finite result.** The maximum edge count of a simple nine-vertex graph with at most two pages per edge is **21**, even if zero-page edges are allowed. It is also 21 when every edge must have a page. Relative to the marked 15-edge private-tip prism, the maximum is attained with every exact old-deletion budget from zero through fourteen, in both modes. When deleting all fifteen old edges, the maximum in either mode drops to 20. So no internal deletion/reinsertion, even with exterior pages, improves the net gain of six. In the threshold notation of [Erdős #600](https://www.erdosproblems.com/600), this gives $e(9,3)=22$; it says nothing about the limit at large order.

**Exact reduction.** Split the 36 pairs into 15 old edges $P$ and 21 optional edges. Every labeled graph has a unique old-deletion mask; rung permutations and rail exchange preserve $P$ and take a deletion mask to a mask with the same maxima for both modes. There are 3,100 deletion-mask orbits. For each representative, branch on the 21 option bits from a fixed remaining old graph. When inserting $uv$, its triangles are exactly the common neighbors $w$ in the partial graph; only $uv$, $uw$, and $vw$ gain pages. Reject immediately if $uv$ has more than two such neighbors or one of those old sides already has two pages. Further insertion cannot remove a page, so this is safe. Prune a branch if its present number plus remaining optional edges cannot beat the incumbent; check the lower page bound only at a leaf, since insertion may repair it. For the ambient upper bound it is enough to use the cap-only column: a third internal page cannot be erased by exterior edits that leave the final internal graph fixed.

| No. of exact old deletions | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Mask orbits | 1 | 3 | 15 | 51 | 138 | 285 | 467 | 590 | 590 | 467 | 285 | 138 | 51 | 15 | 3 | 1 |
| Final max, either mode | 21 | 21 | 21 | 21 | 21 | 21 | 21 | 21 | 21 | 21 | 21 | 21 | 21 | 21 | 21 | 20 |

### Replay (JavaScript)

```js
const E=[];
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++) E.push([i,j]);
const isOld=([i,j])=> (i<3&&j<3)||(i>=3&&j<6)||
  (j<6&&j-i===3)||(i<6&&j>=6&&i%3===j-6);
const P=E.filter(isOld), Q=E.filter(e=>!isOld(e));
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const maps=perms.flatMap(k=>[0,1].map(s=>{
  const f=i=>3*(i<6?(Math.floor(i/3)^s):2)+k[i%3];
  return P.map(([u,v])=>P.findIndex(([i,j])=>
    i===Math.min(f(u),f(v))&&j===Math.max(f(u),f(v))));
}));
function orbitRep(m){
  for(const h of maps){
    let x=0;
    for(let i=0;i<15;i++)if(m>>i&1) x|=1<<h[i];
    if(x<m)return false;
  }
  return true;
}
function maximum(m,supported){
  const A=new Uint16Array(9), add=(u,v)=>{
    A[u]^=1<<v;A[v]^=1<<u;
  };
  let best=-1;
  P.forEach(([u,v],i)=>{if(!(m>>i&1))add(u,v);});
  function visit(k,e){
    if(e+Q.length-k<=best)return;
    if(k===Q.length){
      if(supported) for(const [u,v] of E)
        if((A[u]>>v&1)&&!(A[u]&A[v]))return;
      best=e;return;
    }
    const [u,v]=Q[k], W=A[u]&A[v];
    let ok=pop(W)<=2;
    for(let x=W;x&&ok;x&=x-1){
      const w=31-Math.clz32(x&-x);
      if(pop(A[u]&A[w])>=2||pop(A[v]&A[w])>=2)ok=false;
    }
    if(ok){add(u,v);visit(k+1,e+1);add(u,v);}
    visit(k+1,e);
  }
  visit(0,15-pop(m));return best;
}
const count=Array(16).fill(0), cap=count.slice(), good=count.slice();
for(let m=0;m<1<<15;m++)if(orbitRep(m)){
  const d=pop(m);count[d]++;
  const v=maximum(m,false);
  cap[d]=Math.max(cap[d],v);
  if(v>good[d])good[d]=Math.max(good[d],maximum(m,true));
}
const want=[...Array(15).fill(21),20];
if(count.reduce((a,b)=>a+b)!==3100||
   cap.join()!==want.join()||good.join()!==want.join())
  throw Error("deletion spectrum");
console.log({count,cap,good});
```

For a one-deletion witness, delete the face edge 01 in the displayed labeling and add 04, 07, 08, 15, 16, 26, 78. The resulting graph has 21 edges with exactly one or two pages each. The complete census does not classify the 21-edge graphs up to isomorphism and does not address patches on more than nine sites.
