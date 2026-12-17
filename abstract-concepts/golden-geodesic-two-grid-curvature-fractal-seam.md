# Two geodesic grids, one exact seam, and the bit neither grid reads

Gurwell's [Golden Geodesic, §2.1](https://zenodo.org/records/25079272) puts frequency-12 and frequency-20 parent charts on the same frequency-120 projective mesh. Their greatest common coarsening is frequency 4 and their least common refinement is frequency 60. Keep **named** face sums rather than only aggregate area or ranks. The exact overlap loss can then be computed at every further common refinement.

Let Q_k be the ordinary class-I icosahedral subdivision modulo antipodes. Assign charges from any abelian group A to its 10k² fine faces. For f,g dividing k, read the sums on Q_f and on Q_g. Use consistent local orientations inside each Q_gcd(f,g) face if the charges come from oriented cochains. Set h=gcd(f,g).

**Exact reconstruction data:** the two named coarse tables arise from fine charges iff, within each Q_h face, the sum of the f-table entries equals the sum of the g-table entries. Every feasible fiber is a translate of

    A^[10(k²−f²−g²+h²)].

No additional divisibility condition occurs. In the two actual grids, the free charge dimensions are **30,720 at k=60** and **138,720 at k=120**. The latter splits into 108,000 new within-Q_60 directions and the original 30,720 cross-grid directions; this splitting uses a chosen face in each refined old face. Per common Q_4 face at k=60 the numbers are 225 fine cells, 9+25 named rows, one equality, and 192 free directions.

## The geometry gives precisely the required graph

Make a bipartite multigraph on the two sets of parent faces. Each fine face is one edge from its f-owner to its g-owner. The two sum tables, with one sign reversed, are the incidence of this graph.

In affine barycentric coordinates on each seed face, the subdivision boundaries lie at coordinate values with denominators dividing the frequency. A fine edge can block passage between graph components only if it lies on *both* parent grids; otherwise its two faces share one owner. Common boundaries occur precisely at values with denominator dividing h. This includes the seed edges, so no graph component crosses them. Inside each Q_h face the fine-face dual is connected by paths staying away from its outer boundary. Every passage in such a path crosses an edge on at most one parent boundary, and hence keeps the same graph component. It follows that the components are exactly the Q_h faces, even after antipodal identification.

On a graph component, a spanning tree routes any vertex incidence with total zero, over any A, by leaf elimination. The other edges are independent cycle coordinates. Counting the edges minus the vertices plus components gives the formula, but it is the *named* forest that reconstructs a set of fine charges.

## The projective bit is a different layer

Now regard the face charges as curvatures δα of an A-valued edge cochain on the projective mesh. With arbitrary chosen face orientations, the obstruction for a prescribed full fine curvature is the sum of its face charges modulo 2A. One proof is to contract a signed dual spanning tree: all face relations reduce to a single generator, and nonorientability supplies precisely the remaining doubled relation. This recovers H²(RP²;A)=A/2A. The two-grid compatibility condition above is separate; when it holds, the parity condition is read from either coarse table, since orientation signs do not matter modulo 2A.

Even if *every* fine curvature is known, the underlying edge cochain modulo vertex gauge still has ambiguity H¹(RP²;A)=A[2]. A single named one-sided cycle reads that missing element; all contractible boundaries only read curvatures. This follows, for instance, from the projective cell structure with one edge and one face attached twice. The value is preserved by refinement of the same marked generator. For A=Z/p^N and odd p there is no such order-two lock; for A=Z/2^N it has exactly two possibilities. This is the cochain version of keeping a separate projective register; it does not purport to reprove the preprint's minimum read or write lengths.

## What recurses

Refine any further by the same factor inside each fine face. The two-grid seam graph gains parallel copies of old edges. A spanning forest still routes parent demands; differences within each group of parallel edges are precisely the new fine freedoms. The one-sided cycle is a separate persistent register, rather than a freedom created at each step. This makes it possible to use the same two-grid read architecture recursively without treating newly created face freedoms as copies of the global bit.

Archive crosswalk: [recursive Petersen marked writes](https://github.com/eliottcassidy2000/math/blob/c94ee0d9e106e6f3da72c87dd993953536fcdcca/research/golden-geodesic-recursive-petersen-register-minimum-lifts.md) preserve a specified bridge word rather than magnitude; [Gauss's wired multi-interval cokernel](https://github.com/eliottcassidy2000/math/blob/cda6dcc590d460ed8ecff21836e318464fa5432f/research/gauss-lonely-runner-multi-interval-wired-cokernel.md) likewise keeps component charges and the extra winding read; and [the November–December golden lattice overlaps](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ce575dd92588a1f9838f28d677d2cc871844b231/research/project03-ragged-overlap-persistence-barcode.md) distinguish integral overlap maps from their rational rank. The graph split here has no new torsion; the global projective gauge ambiguity is genuinely order two.

## Exact replay

The grid verifier uses integer centroid coordinates, not floating-point geometry. It checks 144 frequency pairs on a seed face including the 12/20 case; the ten projective seed faces give the advertised total.

```js
function compare(f,g,K){
 const gcd=(x,y)=>y?gcd(y,x%y):x,l=f*g/gcd(f,g);
 if(!K)K=l;if(K%l)throw Error('divisibility');
 const P=new Map,Q=new Map,R=new Map;
 function get(M,k){if(!M.has(k))M.set(k,P.size+Q.size+R.size);return M.get(k)}
 function bin(i,j,u,s){
  let a=(3*i+u)*s,b=(3*j+u)*s,D=3*K;
  return [Math.floor(a/D),Math.floor(b/D),a%D+b%D>=D].join(',');
 }
 const L=[];
 for(let u=1;u<=2;u++)for(let i=0;i<K;i++)for(let j=0;i+j<=K-u;j++)
   L.push([get(P,bin(i,j,u,f)),get(Q,bin(i,j,u,g)),get(R,bin(i,j,u,gcd(f,g)))]);
 const par=Array.from({length:P.size+Q.size+R.size},(_,i)=>i),root=i=>i===par[i]?i:(par[i]=root(par[i]));
 for(let [a,b] of L)par[root(a)]=root(b);
 const Z=new Map,back=new Map;
 for(let [a,b,c] of L){let h=root(a);if((Z.has(h)&&Z.get(h)!==c)||(back.has(c)&&back.get(c)!==h))throw Error('components');Z.set(h,c);back.set(c,h)}
 const V=P.size+Q.size, comps=Z.size, edges=L.length;
 if(edges!==K*K||V!==f*f+g*g||comps!==gcd(f,g)**2)throw [f,g,K,V,edges,comps];
 return {edges,V,comps,nullity:edges-V+comps};
}
function replay(){
 let count=0;for(let f=1;f<=12;f++)for(let g=1;g<=12;g++){compare(f,g);count++}
 return {count,case60:compare(12,20),case120:compare(12,20,120)};
}
console.log(replay());
```
