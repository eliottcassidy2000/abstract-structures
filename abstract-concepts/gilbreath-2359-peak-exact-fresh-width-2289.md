# The 2,359-state Gilbreath cut rebuilds to exactly 2,289

The [complete peak-cut mask census](https://github.com/eliottcassidy2000/math/blob/6a3391cef27d844a76f79693b617077834ffeab1/research/riemann-gilbreath-peak-exact-merge-2351-fresh-2281-2294.md) proves that merging existing states costs exactly 2,351 and brackets a fresh rebuild between 2,281 and 2,294. The [large fooling sets](https://github.com/eliottcassidy2000/math/blob/6c3d6946a0bcac88bf451420e9ff0547253fe04c/research/weil-gilbreath-wheel2909-peak-cut-2270-fooling-set.md) certify unavoidable memory. Here the **exact fresh-state width is 2,289**, saving 70 relative to the existing cut and 62 relative to optimal plain merging. This is the same one cut, not a claim that rebuilding lowers the global replay peak or the wheel cutoff.

For each connected component of the support board, write N_i for the set of suffixes compatible with prefix i. Every maximal covering rectangle has a nonempty suffix side Q equal to an intersection of some N_i. Conversely every such Q gives a legal rectangle with prefix side all i satisfying Q⊆N_i. So intersecting neighborhoods and closing them on the other shore produces a complete candidate list. Replacing any covering rectangle by its closure never adds a forbidden cell.

A cell with only one covering rectangle forces that rectangle. Remove all cells covered by forced rectangles. For remaining cells c,d, discard d if every rectangle that covers c also covers d; covering c then automatically covers d. Keep one representative for mutual containment. Now split the remaining cell/rectangle incidence graph into connected components: no one rectangle can pay for cells in two different components. In a component of uncovered cells U, pick any c∈U and compute
```
F(U) = 1 + min(F(U minus R) over rectangles R containing c).
F(empty) = 0.
```
If one resulting uncovered set contains another, discard the larger one for this minimum, since adding demands cannot reduce the optimum. This gives both the upper and lower bounds, without assuming that maximum fooling-set size equals Boolean rank.

## Exact replay

Construct the 2,909 peak mask board using the linked mask census, ending just after the loop that builds `parts` and `Rleft`. Replace the rest of that replay body with the block below. Inputs are the connected-component lists [left,right,cell count] and the list of suffix neighbors of each prefix.

```js

function exactPart(L,R,A){
 const rn=new Map(R.map((v,i)=>[v,i])),N=L.map(x=>A[x].map(y=>rn.get(y)));
 const idx=N.map(()=>new Map()),cells=[];for(let i=0;i<N.length;i++)for(const j of N[i]){idx[i].set(j,cells.length);cells.push([i,j]);}
 const mask=N.map(js=>js.reduce((u,j)=>u|(1n<<BigInt(j)),0n));
 const inter=new Set();
 for(const m of mask){for(const q of [...inter])if(m&q)inter.add(m&q);inter.add(m);}
 const cand=[...inter].map(q=>{let a=[];for(let i=0;i<N.length;i++)if((mask[i]&q)===q)for(const j of N[i])if(q&(1n<<BigInt(j)))a.push(idx[i].get(j));return a;});
 let inc=cells.map(()=>[]);for(let i=0;i<cand.length;i++)for(const c of cand[i])inc[c].push(i);
 const forced=new Set(inc.filter(x=>x.length===1).map(x=>x[0]));
 const covered=new Set([...forced].flatMap(i=>cand[i]));
 const remain=inc.map((_,i)=>i).filter(i=>!covered.has(i));
 const order=remain.sort((a,b)=>inc[a].length-inc[b].length||a-b);
 const reduced=[];for(const c of order)if(!reduced.some(j=>inc[j].every(i=>inc[c].includes(i))))reduced.push(c);
 const where=new Map(reduced.map((x,i)=>[x,i])),z=cand.map(a=>a.reduce((m,c)=>where.has(c)?m|(1n<<BigInt(where.get(c))):m,0n));
 const seen=new Set();let ans=forced.size,blocks=[],calls=0;
 for(let i=0;i<reduced.length;i++)if(!seen.has(i)){
  const q=[i];seen.add(i);
  for(let j=0;j<q.length;j++)for(const r of inc[reduced[q[j]]])for(const c of cand[r]){const k=where.get(c);if(k!==undefined&&!seen.has(k)){seen.add(k);q.push(k);}}
  const full=q.reduce((m,x)=>m|(1n<<BigInt(x)),0n),memo=new Map([[0n,0]]);
  function go(U){if(memo.has(U))return memo.get(U);calls++;
   let b=-1,n=Infinity;
   for(const j of q)if((U>>BigInt(j))&1n&&inc[reduced[j]].length<n){n=inc[reduced[j]].length;b=j;}
   const opts=[...new Set(inc[reduced[b]].map(r=>U&~z[r]))];let v=Infinity;
   for(const V of opts)if(!opts.some(W=>V!==W&&(V&W)===W))v=Math.min(v,1+go(V));
   memo.set(U,v);return v;
  }
  let v=go(full);ans+=v;blocks.push([q.length,v]);
 }
 return {ans,cells:cells.length,maxRects:cand.length,forced:forced.size,reduced:reduced.length,blocks:blocks.sort((a,b)=>b[0]-a[0]).slice(0,20),calls};
}
const vals=parts.map(([L,R])=>exactPart(L,R,Rleft));
const sum=vals.reduce((u,v)=>u+v.ans,0);
if(sum!==2289)throw Error("width");
const big=vals.reduce((u,v)=>u.cells>v.cells?u:v);
if(big.ans!==458||big.maxRects!==1232||big.forced!==389||
   big.reduced!==120||big.blocks[0][0]!==14||big.calls!==95)
 throw Error("largest component");
return {sum,big};
};
console.log(replay(2909));
```

The largest 2,345-cell component costs 458, not its matching upper bound of 460. Its 1,232 maximal rectangles leave 389 forced choices, then 120 nonredundant cell demands. The largest surviving search block has only 14 cells, and all its blocks together use 95 nonbase memo states. The board outside that component contributes exactly 1,831.

## Archive transfers

- [Six-cell obstruction](https://github.com/eliottcassidy2000/math/blob/1273fe9428269625a94e16f2b55c759174f3c32a/research/hardy-gilbreath-six-cell-obstruction-to-four-fresh-ports.md): passing to minimal remaining requirements removes redundancy without replacing an exact condition by a sample.
- [Dynamic split](https://github.com/eliottcassidy2000/math/blob/f4274594106a7bd766eb93ea14a3286310af884a/research/gilbreath-single-vertex-language-cut-exact-dynamic-factorization.md): use the same split principle *inside the set-cover optimization*. The 2,345-cell component itself is connected, but the residual obligation board splits after mandatory choices.
- [Mondrian pinwheel](https://github.com/eliottcassidy2000/math/blob/76f84be29abb46cdf6038f41b1686037aceb4bd2/research/hardy-gilbreath-language-rectangle-gram-cut-and-mondrian-pinwheel.md): support rectangles are geometric on the incidence board rather than on Euclidean coordinates. They may overlap; a disjoint partition or a star cover is an extra constraint, not the objective.
