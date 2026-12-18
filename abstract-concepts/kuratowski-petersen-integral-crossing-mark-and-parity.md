# Integral crossing marks: K₅, K₃,₃ and Petersen

[Shiva Kintali, Every Planar Graph has an Integral Drawing, v1](https://hexagonmath.org/pdf/2612.03660v1#page=1) claims a crossing-free integer-coordinate drawing with integer edge lengths for each planar graph. The argument works with rational positions and rational edge lengths, dilating only at the end. It reduces to marked disk extension inside a triangulation: paid cyclic receivers, relative placements with angular slack, and control of prescribed boundary contacts, especially near the pentagonal disk. “Crossing” between paths in the recursive disk argument may mean a cross edge, not crossing straight edges. The preprint is not independently verified here. The tests below are independent of its general theorem.

The [archived Petersen two-exit calculation](https://github.com/eliottcassidy2000/math/blob/e2d995a66342d88d6bd15a1e2916586cd614891a/05-knowledge/results/petersen_kuratowski_flow_triangles_20261128/README.md) is the useful starting point. Contract the perfect matching to get K₅, retaining cycle rank six. Delete any vertex and suppress its three former neighbors to get K₃,₃, of cycle rank four; three branch paths have length two. Neither is a way to draw unsplit Petersen without crossings. The former is a graph minor but not a subdivision. The latter retains the omitted branch paths, and forgetting their segment lengths or parities changes the metric question.

## 1. Keep the crossing board and pay every piece

Given any finite generic rational straight-line drawing in the plane, subdivide every edge once at an interior rational point away from its crossings. The bend may be perturbed arbitrarily little so both new pieces have rational lengths. Indeed choose rational *unit directions* from the two endpoints, independently close to directions towards a point slightly off the original line. Rational unit directions are dense by the rational parametrization of the circle. Choose the directions nonparallel and solve the two ray equations for their intersection. The point and ray parameters are rational; both parameters are positive for sufficiently close choices. The perturbation can simultaneously preserve every independent-edge crossing, its transverse order along each edge, and the rotations at original vertices, because the initial drawing has a finite set of distinct transverse crossings and no vertex on a nonincident edge. The two pieces near each original edge progress monotonically in projection along that edge. Dilate once for integer coordinates and integer lengths of both pieces. This is a bend/subdivision statement, *not* integer endpoint-to-endpoint lengths, nor a proof of Kintali's theorem with zero bends.

In particular the exact minimum crossing budgets for such paid bent drawings of K₅, K₃,₃ and Petersen are 1, 1 and 2. The coordinate certificates below attain the same budgets before subdivision. K₅ and K₃,₃ are nonplanar; for Petersen any one edge deletion leaves a subdivision of K₃,₃ (delete one endpoint of the omitted edge as well). Thus a hypothetical one-crossing Petersen drawing would become planar by deleting one of the two crossed edges, a contradiction. Here Petersen's two exits give different lower bounds, not just the three graph names.

## 2. The crossing register is not a single parity on Petersen

Take one binary coordinate per unordered independent-edge pair of a graph. Moving vertex v across edge e toggles the coordinates {e,f} where f is incident to v and independent of e. The span of these local changes is an exact finite linear model; this does not assert that every vector in an affine class is realizable by straight-line drawings. On K₅ the coordinates are the *edges of Petersen*: K₅ edges are the 2-subsets, with disjointness defining adjacency. Each of the three pairs among the neighbors of a Petersen vertex arises as a single two-coordinate toggle. The line graph of Petersen is connected, so the toggle span is the full even subspace (dimension 14). For K₃,₃, the independent-edge graph is the complement of the 3×3 rook graph; at each vertex the incident moves join the four neighbors by row or column, a connected 2×2 grid. Again the full even subspace is generated (dimension 17). The displayed one-crossing drawings place both graphs in the odd affine class.

For Petersen as the graph being drawn, there are 75 coordinates, and exact row reduction gives change rank 69. For each vertex deletion, take the parity of independent *branch-path* crossings in its compressed K₃,₃. When reading that bit on Petersen, a pair of independent branch paths contributes all constituent independent-edge pairs. These ten tests each have support 33 and each reads 1 in the exhibited drawing, but their combined rank is only five. The missing sixth test is the parity of crossings between the two disjoint pentagons in the standard drawing (25 coordinates): it reads 0, as two closed planar curves intersect an even number of times. It is independent of the deletion tests, and together they exhaust the dual of the move space. Thus the branch-path marks are necessary to transfer the parity argument, and even all ten vertex deletions do not recover the full register.

## Archive comparisons

- [Finite unit-circle graphs, October](https://github.com/eliottcassidy2000/math/blob/b9a2cbf69815f0252ebb19bd2aa5111b2bd55d67/05-knowledge/results/unit_path_ring_kuratowski_pythagorean_yang_mills_20261018.md) distinguish which ambient distance alphabet can host a graph. Our rational payment statement uses the whole rational circle of directions and one short open wedge, not a fixed finite unit-distance carrier.
- [Farey-perfect carrier, June](https://github.com/eliottcassidy2000/math/blob/19d1cfec6e2c9a6e6d14615018e869da8426230d/07-reflections/lrc14-farey-perfect-kuratowski-carrier-codex-s144.md) distinguishes the first K₃,₃ obstruction from a scalar product cutoff. Here even ten marked K₃,₃ deletions leave one independent Petersen crossing check.
- [Collatz fold and Tait defects, September](https://github.com/eliottcassidy2000/math/blob/f5f9f8e410bf6a4b8ff7b56c9957c926847d27dc/05-knowledge/results/procgen_kuratowski_20260925_tait_kempe_triples.md) distinguishes an honest planar sheet from its nonplanar fold. Here planarizing a crossing changes the object too: without the cyclic order and its opposite pairing one cannot recover the two strands.

## Replay (integer orientation and binary elimination)

```js
const cases=[{"nm":"K5","e":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]],"x":[[38,18],[40,9],[35,34],[46,37],[33,34]],"crs":[[[0,3],[1,2]]]},{"nm":"K33","e":[[0,3],[0,4],[0,5],[1,3],[1,4],[1,5],[2,3],[2,4],[2,5]],"x":[[6,33],[23,20],[45,3],[47,24],[23,1],[34,9]],"crs":[[[0,5],[1,4]]]},{"nm":"Petersen","e":[[0,1],[5,7],[0,5],[1,2],[6,8],[1,6],[2,3],[7,9],[2,7],[3,4],[8,5],[3,8],[4,0],[9,6],[4,9]],"x":[[12,46],[30,44],[49,46],[6,1],[32,35],[0,47],[30,38],[32,48],[25,26],[31,44]],"crs":[[[1,2],[7,9]],[[6,8],[4,0]]]}];
const key=(i,j)=>i<j?i+","+j:j+","+i;
const det=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function rank(rows){const p=[];for(let w of rows)for(let k=0;w;k++)if((w>>BigInt(k))&1n){if(p[k])w^=p[k];else{p[k]=w;break;}}return p.filter(Boolean).length;}
function parity(w){let s=0;while(w){w&=w-1n;s^=1;}return s;}
function verify({nm,e,x,crs},ix){
 const m=new Map(),actual=[];let board=0n;
 for(let a=0;a<x.length;a++)for(let b=a+1;b<x.length;b++)for(let c=b+1;c<x.length;c++)if(!det(x[a],x[b],x[c]))throw Error("collinear triple");
 for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++)if(new Set([...e[i],...e[j]]).size===4){
  m.set(key(i,j),m.size);
  const [a,b]=e[i].map(v=>x[v]),[c,d]=e[j].map(v=>x[v]);
  if(det(a,b,c)*det(a,b,d)<0&&det(c,d,a)*det(c,d,b)<0){actual.push([e[i],e[j]]);board|=1n<<BigInt(m.get(key(i,j)));}
 }
 if(JSON.stringify(actual)!==JSON.stringify(crs))throw Error("crossings");
 const moves=[];
 for(let i=0;i<e.length;i++)for(let v=0;v<x.length;v++)if(!e[i].includes(v)){
  let w=0n;
  for(let j=0;j<e.length;j++)if(e[j].includes(v)&&m.has(key(i,j)))w^=1n<<BigInt(m.get(key(i,j)));
  moves.push(w);
 }
 if(m.size!==[15,18,75][ix]||rank(moves)!==[14,17,69][ix])throw Error("moves");
 if(ix<2){if(moves.some(parity)||parity(board)!==1)throw Error("odd invariant");return;}
 const tests=[];
 for(let v=0;v<x.length;v++){
  const A=x.map(()=>[]);
  for(const [i,[a,b]] of e.entries())if(a!==v&&b!==v){A[a].push([b,i]);A[b].push([a,i]);}
  const P=[];
  for(let a=0;a<x.length;a++)if(A[a].length===3)for(const [b,i] of A[a]){
   if(A[b].length===3){if(a<b)P.push([a,b,[i]]);}
   else{const [c,j]=A[b].find(([q])=>q!==a);if(a<c)P.push([a,c,[i,j]]);}
  }
  let w=0n;
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(new Set([...P[i].slice(0,2),...P[j].slice(0,2)]).size===4)
   for(const a of P[i][2])for(const b of P[j][2])w^=1n<<BigInt(m.get(key(a,b)));
  tests.push(w);
 }
 if(rank(tests)!==5||tests.some(w=>parity(board&w)!==1))throw Error("deletion masks");
 let z=0n;
 for(let i=0;i<15;i+=3)for(let j=1;j<15;j+=3)z|=1n<<BigInt(m.get(key(i,j)));
 tests.push(z);
 if(rank(tests)!==6||parity(board&z)!==0||tests.some(w=>moves.some(t=>parity(w&t))))throw Error("completeness");
}
cases.forEach(verify);
```
