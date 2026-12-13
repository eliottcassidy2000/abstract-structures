# Alexander’s wild sphere and the limit of unmarked tournament loops

## What transfers, and what cannot

[Alexander’s 1924 sphere](https://doi.org/10.1073/pnas.10.1.8) is intrinsically a sphere, but the nested interlocking horns make its exterior non-simply connected. Its exterior has H₁=0 by [Alexander duality](https://pi.math.cornell.edu/~hatcher/AT/AT-doublepage.pdf#page=132). Thus the obstruction there is a nontrivial fundamental group invisible after abelianization, not a Betti-number difference.

The historical [all-tournament semisimplicial object](https://github.com/eliottcassidy2000/math/blob/0f700a8e2aefd4bf9444da70d3e55f953a43789c/05-knowledge/results/tournaplex_s178.out) and a single tournament's transitive-simplex complex are different objects. For the latter use D(T), the directed flag complex of a tournament T: a vertex subset is present precisely when its tournament is transitive. [Directionality filtrations of tournaplexes](https://link.springer.com/article/10.1007/s41468-021-00068-0) provide a formal spectrum from transitive toward more intransitive faces. The results below concern the transitive endpoint and inclusions across boards; they do not assert the same bound for intermediate filtrations, tournament metagraphs or arbitrary marked digraphs.

## Exact obstruction: at most one fundamental loop

**Claim.** For every nonempty tournament T, π₁(D(T)) is either trivial or infinite cyclic.

Choose a root r. Split its other vertices into A (incoming to r) and B (outgoing from r). Call b→a, with b in B and a in A, a return edge. As in [Govc, Theorem 3.2](https://arxiv.org/html/2006.05333#S3), contract the cone of triangles through r in the 2-skeleton. All edges except returns disappear. A transitive triple with one return kills that generator, and a transitive triple with two returns identifies those generators with the same orientation. Every two returns sharing an endpoint are in such a transitive triple (their common endpoint is a source or sink). Thus the presentation is free on the connected components of the bipartite return graph that are not killed by any one-return transitive triple.

There cannot be two surviving components. Choose returns b₁→a₁ and b₂→a₂ in distinct components. Both cross arcs a₁→b₂ and a₂→b₁ are forward, since a return between the pairs would put them in one component. If a₁→a₂, then a₁,b₂,a₂ form a transitive triple with exactly the second return. If a₂→a₁ instead, the other triple kills the first return. Hence at most one component survives.

This also gives an inclusion rule: with a common root, a surviving generator is the based triangle r→b→a→r. An induced inclusion sends it to zero or to the surviving return generator with that same orientation. In a nested union, every edge loop and every homotopy is carried by finite stages (equivalently use the cellular presentation or van Kampen on the mapping telescope). The direct-limit group remains trivial or infinite cyclic. **An increasing tower of these unmarked tournament flag complexes cannot reproduce the horned exterior's nontrivial π₁ with H₁=0.** Adding only more vertices and reporting homology is not a repair.

For a finite snapshot check, the order-seven carousel with cyclic steps {1,2,3} and Paley(7) with {1,2,4} are both regular and have fourteen cyclic triangles, but their groups are Z and 1 respectively. This is consistent with Govc's published small regular census. Thus even fixed score data and fixed cyclic-triangle weight do not determine whether one fundamental loop exists.

## Same snapshots, opposite loop histories

Start with T₀=C₃. Define T_(n+1) by blowing up the first vertex of a fresh outer C₃ to a copy of T_n plus one apex dominating that copy. Keep its other two blocks as single vertices. Every T_n is strongly connected. Its directed flag complex is the union of the joins on pairs of outer blocks: a simplex using all three cannot be transitive. Within the first block, move all barycentric mass to its apex; this stays in the cone, and remains valid on each incident join. It retracts D(T_n) onto the **unfilled** outer triangle.

There are two induced embeddings into the same next tournament:

- **Forget:** place all of T_n inside the internal copy of T_n in the new coned block. Every loop now lies in a cone and dies.
- **Persist:** send the old two external vertices to the new two external vertices and its apex to the new apex. Embed the old internal T_(n−1) inside the copied T_n via the preceding forget embedding. For n=0, just send the three vertices to the three outer representatives. This preserves every arc and sends the outer triangle to the outer triangle.

The stage list is **identical**, not just isospectral. Nevertheless the two induced loop systems have maps respectively 0 and identity on Z. Their direct limits have π₁=1 and Z. In particular no sequence of scalar spectra, even a complete stage-by-stage isomorphism invariant, can recover the transport. Moreover the cyclic-triangle density of the stages tends to zero: their sizes are 3(n+1) and the cyclic-triangle counts are 1+n(3n+5)/2, counting the fresh outer triples plus the inherited ones.

This is a small exact analogy for why inclusion maps matter in wild topology, **not** a model of the horned exterior. The next representation to test should keep marked edge paths and attaching words, not just labels of the surviving triangle. For contrast, the archived [norm clique complex](https://github.com/eliottcassidy2000/math/blob/65ebeadfc5f49f975fa7513c8f1c17daf2b3774e/05-knowledge/results/nemenyi_ternary_norm_clique_complex_fundamental_group_and_torus_blocks_20261211.md) already has a much richer group because its marked attaching squares are not just transitive triples.

## Replay

Compute the return components and cross-check with binary first homology over every labeled tournament through six vertices (33,867 boards), then test the two regular order-seven examples. The proofs above are not extrapolations from the replay.

```js
function read(A){
 const n=A.length,I=[],O=[];
 for(let i=1;i<n;i++)(A[i][0]?I:O).push(i);
 const W=[],w=new Map();for(const b of O)for(const a of I)if(A[b][a]){
  w.set(Math.min(a,b)*n+Math.max(a,b),W.length);W.push([b,a]);
 }
 const pa=W.map((_,i)=>i),dead=[];const find=i=>pa[i]===i?i:(pa[i]=find(pa[i]));
 const C=new Map();for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)C.set(i*n+j,C.size);
 const piv=[],m=C.size;
 function eliminate(v){while(v){const l=31-Math.clz32(v);if(piv[l])v^=piv[l];else{piv[l]=v;break;}}}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  if(A[i][j]===A[j][k]&&A[j][k]===A[k][i])continue;
  const edges=[i*n+j,i*n+k,j*n+k],r=edges.map(e=>w.get(e)).filter(e=>e!==undefined);
  if(r.length===1)dead.push(r[0]);else if(r.length===2)pa[find(r[0])]=find(r[1]);else if(r.length>2)throw Error('unexpected');
  eliminate(edges.reduce((v,e)=>C.has(e)?v^(1<<C.get(e)):v,0));
 }
 const lost=new Set(dead.map(find)),hit=new Set(W.map((_,i)=>find(i)).filter(i=>!lost.has(i))).size;
 if(hit!==m-piv.filter(Boolean).length||hit>1)throw Error('rank');
 return hit;
}
const tab=[];
for(let n=1;n<=6;n++){
 let hit=0,N=2**(n*(n-1)/2);
 for(let s=0;s<N;s++){
  const A=Array.from({length:n},()=>Array(n).fill(0));let t=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=s>>t++&1;A[j][i]=1-A[i][j];}
  hit+=read(A);
 }
 tab.push([n,N,hit]);
}
function circulant(D){return Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>+D.includes((j-i+7)%7)));}
console.log(tab,read(circulant([1,2,3])),read(circulant([1,2,4])));
```