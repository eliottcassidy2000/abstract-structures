# A marked overlap hypergraph with an exact integral reconstruction law

The March atlas enumerated [3-uniform hypergraphs](https://github.com/eliottcassidy2000/math/commit/d917f1ee3775eb9ab1f74876f2e992a13a10afb3), [connected hypergraphs by inverse Euler transform](https://github.com/eliottcassidy2000/math/commit/b7d648bc10d6f4d5172a15f033797a18747524fc), and [hypergraphs by subset-orbit Burnside](https://github.com/eliottcassidy2000/math/commit/f7d14fbd5fe42754a13f6d1389cd14f8e43d7060). Those identify laws about faces up to relabeling. The later [determinant-patch trade packing](https://github.com/eliottcassidy2000/abstract-structures/commit/759c8c2210444118dbab972c009b9b79f3020b77) and [pressure pentagon](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md) ask what is transported across them. Here is a local model where the gluing object and exactly the information its tournament shadow needs are both computable.

The linked [Zhang preprint](https://github.com/kzoacn/math/blob/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026/README.md) distinguishes a mathematical reconstruction claim from the scope of its formal checks. The [Alpöge deobfuscation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated) similarly distinguishes checked proof entry points from recovering an explanatory mathematical definition. Neither identifies the following construction as Levent’s intended definition. It is a finite local candidate for the *overlap record*, not a claim about either preprint or a construction of [Scholze’s shtuka over Spec Z](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=76).

## Define the object by its relation homology

Let R be a DVR, uniformizer π, A=R/π^N. In a common ambient rank-two free A-module, take n≥2 named primitive lines U_i. Keep actual inclusions and the overlap complex

    direct sum of U_i∩U_j  --signed difference-->  direct sum of U_i  --sum-->  A².

The quotient K_N of the middle kernel by the pairwise image is the module of dependencies that require more than pairwise cancellation. A choice of tournament orients the overlap edges, but reversing an edge only changes the sign of the corresponding column. An unweighted nerve records neither source modules nor valuations. A useful candidate definition is the compatible family of these marked complexes, not their common rank or the invariant factors alone.

For primitive vector generators v_i set d_ij=min(N,v_π(det(v_i,v_j))), taking v_π(0)=∞. Form a maximum-weight spanning tree on the complete chart graph, with weights d_ij. Remove **one edge of least weight** from this tree. Then

    K_N ≅ direct sum of R/π^(N−d_e) over the remaining tree edges.

Zero-length factors are omitted. The formula is independent of tied tree choices. Equivalently, if c_s is the number of clusters of directions after reduction mod π^s, the number of cyclic factors of exponent at least t is

    max(c_(N−t+1)−2, 0),  1≤t≤N.

A Boolean merge tree cannot measure this unless its contact depths are retained.

## Proof

Use a common affine chart v_i=(1,t_i). Such a chart exists after a finite unramified faithfully flat extension if a direction was not already available in the residue field (for R=Z_p this is the usual unramified extension). Invariant factors of the finite module are unaffected, since the parameter is unchanged and flat base change commutes with kernels, intersections, images and quotients. More generally the formula applies as written whenever the common chart is present.

The first coordinate of the sum gives W={x∈A^n:Σx_i=0}. A pair overlap produces precisely the multiples of π^(N−d_ij)(e_i−e_j). Along the path joining i and j in a maximum spanning tree, every edge has depth at least d_ij (otherwise replacing a smaller edge would increase the weight). Thus the signed telescoping sum with this common factor expresses every pair relation in terms of tree relations. The tree differences form a basis of W. Quotienting W by the pair relations therefore produces one independent factor R/π^(N−d_e) per tree edge.

The remaining slope sum on a tree factor is multiplication by t_i−t_j, and maps the factor isomorphically onto π^(d_e)A. One least-depth edge therefore maps isomorphically onto the entire image. Eliminate it, lifting the other factors by subtracting their images on that reference edge. The kernel is exactly the displayed direct sum. The threshold graph at s has the same components as the tree edges of weight at least s by the path property, yielding the cluster count. This also proves invariance of the unordered factor list.

For a fixed family over R, take a single tree with the untruncated contact weights at all precisions (including ∞ for repeated lines). On the reference edge with nonzero slope difference choose the ratios (t_i−t_j)/(t_ref−t'_ref) in R. Those ratios are integral by the choice of least depth. The lift of every other tree coordinate is then independent of N and the formula respects reduction. If all slopes are identical, the quotient is zero. Thus the local replacement retains the exact depths at which channels appear, not just one reduced spectrum. The displayed arithmetic splitting still depends on the actual slopes for its maps.

## Two falsification tests

1. Take p≥5 and N≥3. The four slopes p·(0,1,2,3) and the four slopes (0,p,p²,p+p²) have the same complete *Boolean* overlap nerve, including the full four-fold overlap. The first has K_N=(R/p^(N−1))²; the second has K_N=(R/p^(N−2))². Pair intersection flags and face incidences alone miss an entire digit on both surviving channels.
2. In rank three, the three generators (1,0,0),(1,1,0),(1,2,0) over Z/p^N, p odd, have zero pairwise intersections but a rank-one three-chart dependency. Replace the last with (1,2,1) and the kernel vanishes, with identical pairwise data. Thus even exact pairwise depths are *not* a general definition. The model must keep actual higher relation maps (here the triple determinant), not conjecture that the tournament suffices in every rank.

This gives an exact finite test for a proposed local geometry: recover the maps and the compatible higher relation module. Still absent are an across-prime comparison, Frobenius transport of these modules, and a global positivity or section estimate. The [mixed logarithmic-grade result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6a7f6b1effeb359fe8a372c4062cdf411ba80484/research/project03-generic-mixed-grade-quotient-complete-torsion.md) is a separate chart where the analogous overlap torsion is nontrivial. The [multi-interval winding result](https://github.com/eliottcassidy2000/math/blob/cda6dcc590d460ed8ecff21836e318464fa5432f/research/gauss-lonely-runner-multi-interval-wired-cokernel.md) gives another exact example of preserving incidence maps rather than just their Boolean shadow.

## Replay

Explicitly generate the pair-relation submodule and count p^t-torsion in the kernel quotient for 720 small cases over Z/p^N, including repeated directions. No Smith factor calculation from the tree is used on the enumeration side.

```js
function profile(p,N,s){
 const q=p**N,n=s.length,dp=(z)=>{if(!z)return N;let d=0;for(;z%p===0;d++)z/=p;return d};
 const norm=(x)=>(x%q+q)%q,e=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j,dp(s[i]-s[j])]);
 const parent=Array.from({length:n},(_,i)=>i),find=i=>i===parent[i]?i:find(parent[i]),T=[];
 for(const [i,j,d] of [...e].sort((a,b)=>b[2]-a[2])){let u=find(i),v=find(j);if(u!==v){parent[u]=v;T.push(N-d)}}
 T.pop();
 const key=x=>x.reduce((a,b)=>q*a+b,0),P=new Map([[0,Array(n).fill(0)]]);
 for(const [i,j,d] of e){let f=p**(N-d);if(f===q)continue;
  for(const x of [...P.values()])for(let a=f;a<q;a+=f){let y=x.slice();y[i]=norm(y[i]+a);y[j]=norm(y[j]-a);P.set(key(y),y);}
 }
 let counts=Array(N).fill(0),good=0;
 function visit(x,sum,val){
  if(x.length===n-1){
   let last=norm(-sum);if(norm(val+last*s.at(-1)))return;
   let y=[...x,last];good++;
   for(let t=1;t<=N;t++)if(P.has(key(y.map(i=>norm(i*p**t)))))counts[t-1]++;
   return;
  }
  for(let i=0;i<q;i++)visit([...x,i],sum+i,val+i*s[x.length]);
 }
 visit([],0,0);
 for(let t=1;t<=N;t++)if(counts[t-1]!==P.size*p**T.reduce((a,b)=>a+Math.min(b,t),0))throw [p,N,s,T,P.size,counts];
 if(good!==P.size*p**T.reduce((a,b)=>a+b,0))throw [p,N,s,T];
 return good;
}
function replay(){
 let checks=0, seed=188;
 const pick=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%m};
 for(const [p,N] of [[2,1],[2,2],[2,3],[3,1],[3,2],[5,1]])for(let n=2;n<=5;n++)for(let r=0;r<30;r++){
  const q=p**N,s=Array.from({length:n},()=>pick(q));profile(p,N,s);checks++;
 }
 return checks;
}
console.log(replay());
```
