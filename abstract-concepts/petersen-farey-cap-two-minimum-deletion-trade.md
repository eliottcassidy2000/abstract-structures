# The saturated Petersen fifteen needs three sacrificed edges, not one

**Read first:** the [determinant host proof](https://github.com/eliottcassidy2000/math/blob/c0ba62490742b48a665217b8a39834ff1373f73e/research/ramanujan_petersen_determinant_covers_and_book_saturated_fibers_20261213.md) exhibits 45 triangle-supported edges with book cap one and no legal addition at cap two, and asks for the cheapest profitable trade. The [full-panel obstruction](erdos600-paid-graft-sealed-regular-full-panels.md) also warns that a blocked move need not lock a graph.

**Exact answer for this labeled host.** Any profitable trade must delete at least three of the old 45 edges. In fact there is no admissible **net result** deleting exactly one or two old edges, regardless of how many new ones are added. With three deletions, the only admissible deletion supports are entire old triangles, and at most six new edges can be inserted. This gives 48 at the minimum deletion cost. The search does not bound the global cap-two optimum at order 15.

## Literal representation and certificate

Use the 15 two-subsets of {0,…,5}, with adjacency given by disjointness (the established cap-one Kneser benchmark). The determinant host is the *same* graph, not just another graph with the same book counts. Order the subsets lexicographically and the nonzero F₄² vectors lexicographically using binary field representatives 0,1,2,3 and modulus x²+x+1. The map sending subset i to vector `p[i]`, with
```
p=[0,9,14,10,13,12,11,2,6,1,5,8,4,3,7],
```
preserves all 105 comparisons: determinant zero (same fiber) or one if and only if the subsets are disjoint.

Delete the three edges of the old triangle on subsets 01,23,45. Insert these six:
```
01–02, 01–03, 45–04, 45–14, 23–24, 23–25.
```
Every edge in the resulting 48-edge graph has one or two common neighbors. Here deletion means absent from the final graph: readding a deleted edge is the same net result as not deleting it.

## Exact obstruction

Every original nonedge starts with three common neighbors. For a fixed deletion set, an addable nonedge must first drop to at most two common neighbors; this condition only gets harder when adding edges. Enumerate subsets of just those candidates. Prune any partial step that makes an edge have more than two common neighbors, but do **not** prune unsupported edges until the leaf, since later additions may restore support. The 720 permutations of the six ground labels give 1, 1, 6, and 40 distinct deletion-orbit representatives for deletion sizes 0, 1, 2, 3. The maximum numbers of new edges are 0, infeasible, infeasible, and 6. At size three only one deletion orbit is feasible (the old triangle). There are 16 six-edge insertions for that named old triangle. These are exhaustive finite statements, not inferred from the candidate count.

## Replay of the deletion bound

The orbit representatives are generated one size at a time: the orbit of any k-deletion set contains an extension of a representative of one of its (k−1)-subsets. This is why the symmetry pruning is complete. The code reports the best insertion count per deletion orbit and stops at the first profitable deletion size. It visits 160,644 insertion search nodes at size three.

```js
const result = (()=>{const n=15,V=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)V.push((1<<i)|(1<<j));
const E=[],M=[],A=new Uint32Array(n);
const set=(K,u,v)=>{K[u]|=1<<v;K[v]|=1<<u;};
const del=(K,u,v)=>{K[u]&=~(1<<v);K[v]&=~(1<<u);};
for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){if(V[u]&V[v])M.push([u,v]);else{E.push([u,v]);set(A,u,v);}}
const pc=x=>{let j=0;for(;x;x&=x-1)j++;return j;};const c=(K,u,v)=>pc(K[u]&K[v]);
const perms=[];function gen(p,L){if(!L.length){perms.push(p);return;}for(const i of L)gen([...p,i],L.filter(j=>j!==i));}gen([],[0,1,2,3,4,5]);
const idx=new Map(E.map(([u,v],i)=>[u*n+v,i]));const images=perms.map(p=>{
 const f=V.map(x=>V.indexOf(p.reduce((s,j,i)=>s+((x>>i&1)<<j),0)));
 return E.map(([u,v])=>idx.get(n*Math.min(f[u],f[v])+Math.max(f[u],f[v])));
});
let reps=[[]],results=[];
for(let k=0;k<=6;k++){
let cases=0,biggest=-1,wit=null,valid=0,visits=0,hist={},sup=[];
if(k){const U=new Set(),Q=[];for(const r of reps)for(let i=0;i<E.length;i++)if(!r.includes(i)){
 const d=[...r,i].sort((a,b)=>a-b),h=d.join();if(U.has(h))continue;
 Q.push(d);for(const P of images)U.add(d.map(i=>P[i]).sort((a,b)=>a-b).join());
}reps=Q;}
function check(K,D){
 cases++;
 const F=M.filter(([u,v])=>c(K,u,v)<=2),still=E.filter((_,i)=>!D.includes(i)),U=[];
 const potential=K.slice();for(const [u,v] of F)set(potential,u,v);
 if(still.some(([u,v])=>c(potential,u,v)===0))return;
 function add(i){visits++;if(U.length+F.length-i<=biggest)return;
 if(i===F.length){if(still.some(([u,v])=>c(K,u,v)===0)||U.some(([u,v])=>c(K,u,v)===0))return;
 biggest=U.length;wit={d:D.map(i=>E[i]),a:U.map(x=>x.slice())};valid++;return;}
 const [u,v]=F[i];let good=c(K,u,v)<=2,I=K[u]&K[v];for(let p=0;p<n&&good;p++)if((I>>p&1)&&(c(K,p,u)>=2||c(K,p,v)>=2))good=false;
 if(good){set(K,u,v);U.push([u,v]);add(i+1);U.pop();del(K,u,v);}
 add(i+1);
 }add(0);
}
for(const D of reps){biggest=-1;wit=null;const K=A.slice();for(const e of D)del(K,...E[e]);check(K,D);hist[biggest]=(hist[biggest]??0)+1;if(biggest>k)sup.push(wit);} biggest=Math.max(...Object.keys(hist).map(Number));
results.push({k,cases,biggest,hist,sup,visits});if(biggest>k)break;}
return {V,results};
})();
console.log(result.results);
```

This settles the specific local question posed by the Petersen host, not Erdős #600. The full triangle costs one vertex-free support block and makes room for multiple new comparisons; preserving each old edge independently would never find it.
