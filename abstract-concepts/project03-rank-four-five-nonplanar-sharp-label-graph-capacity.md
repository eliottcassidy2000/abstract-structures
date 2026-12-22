# Label-graph envelope: sharp rank-four and rank-five capacity even for nonplanar cores

**Proved for connected even-path saturated three-clock cores with arbitrary third-label assignments.** Extends the [all-color cotree envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/a351ab2320e0b3720bc324f4f38ffdbcc6e5695f/abstract-concepts/project03-connected-even-path-rank-three-sharp-prime-root-minimum.md), [nonplanar K3,3 signed determinant experiment](https://github.com/eliottcassidy2000/absolute-shtuka/blob/40bbb068cc94ef21b4e94ce7d7e6ec1bd6c64a20/research/nemenyi-project03-k33-nonplanar-signed-forest-determinant-exact-63.md) and [Littlewood's planar rank-four/five optimum](https://github.com/eliottcassidy2000/math/blob/fde711bb64cd6858a87f9edd057127202b7af0d2/research/littlewood-project03-planar-dual-capacity-rank-four-five-exact.md).

At ranks four and five respectively the global continuous determinant envelope in this larger class is
```
rank 4: 3 B^4/256
rank 5: B^5/648
```
where B is the sum of half-lengths of the physical even paths. **Nonplanarity cannot improve either envelope**, although it may change the attainable integer determinants and Smith factors.

## The other half of Cauchy–Binet

Contract bridges and suppress degree-two vertices of the connected core G; concatenation of two even paths preserves the two separate signed mass budgets, with additive half-length. Bridge weight can be dropped because no circulation traverses a bridge. For rank r>=2, the remaining core has at most 2r-2 vertices and 3r-3 edges by minimum degree three, loops counted twice. Total half-length can only decrease.

Let C be the r-by-e integral fundamental cycle matrix and V the e-by-r signed third-label matrix, after selecting any r visible labels. The path row v_e lies in l_e times the convex hull of 0, ±e_i and e_i-e_j. The determinant det(CV) is multi-affine in the path rows: each term in Cauchy-Binet involves a distinct subset of rows. Its absolute maximum over these row polytopes occurs at a vertex of each polytope (successively use the convexity of absolute value of a linear function).

At such a choice V is a weighted reduced edge-vertex incidence matrix of a graph H on the r+1 labels (ground is vertex zero); zero rows are ignored. For each r-subset S, |det C[:,S]|<=1, and det V[S,:] is zero unless S is a spanning tree of H, in which case its magnitude is the product of selected weights. Taking absolute values term by term gives the *other* bound

    |det(CV)| <= tau(H)

where tau is the weighted spanning tree polynomial of H. Parallel edges merge by addition; the total budget of H is <=B and the number of distinct positive edges is <=3r-3. The primal cotree bound still applies as well; the two bounds need not both be attained in a nonplanar core.

This changes the extremum into a finite weighted graph-design problem on r+1 vertices, not necessarily planar. Planar duals that realize the optimizing label graph attain the bound.

## Rank four

At most nine edges on five labels, so H embeds into K5 minus one edge, allowing added edges at weight zero. Log determinant of the grounded positive Laplacian is concave, so averaging over automorphisms cannot reduce the tree polynomial. The optimal edge weights may thus be a on the three base-triangle edges and b on the six spokes of the triangular bipyramid. Eigenvalues other than zero are 3a+2b twice, 3b and 5b. Hence tau=3 b²(3a+2b)²=3b²(B-4b)² with 3a+6b=B. Max occurs at b=B/8,a=B/12. The bipyramid is planar; its plane dual with those half-lengths and the facial labeling attain the maximum (integer when B is a multiple of 24). This upper bound covers the nonplanar K3,3 core as well; it is not the exact K3,3-specific bound.

## Rank five: exact upper certificates for all five graph types

At most twelve edges on six labels. Extend H to K6 minus three edges by adding zero-weight edges. The three missing edges, up to relabeling, form exactly one of the following five types: a matching, P3+K2, P4, K1,3, or K3 (isolates omitted).

For the missing matching, H is the octahedron, edge-transitive. Equal weight B/12 maximizes by concavity; the unweighted tree count is 384 (nonzero Laplacian eigenvalues 4,4,4,6,6). Thus tau<=B^5/648, attained with equal path weights by the cube primal and facial labels.

For each other type, the following rational certificates prove *strictly less*, without assuming a numerical optimizer. With integer trial weights W on its twelve edges in lexicographic order, let A be the grounded Laplacian, D=det A, and U=max_e(det(A+v_e v_e^T)-D), v_e the reduced incidence vector. Then max effective resistance is U/D by the determinant lemma. For any target grounded Laplacian X with total edge weight B, trace(A^{-1/2} X A^{-1/2}) <= B U/D. Its determinant is <=(BU/(5D))^5 by AM-GM; hence tau(X)<= B^5 U^5/(5^5 D^4). The four exact checks 648 U^5<5^5 D^4 suffice.

## Exact replay

```js
const types=[
 {missing:[[0,1],[1,2],[3,4]],W:[741,888,888,741,1090,1090,910,888,888,741,567,567]},
 {missing:[[0,1],[1,2],[2,3]],W:[1000,1000,667,667,1000,1000,1000,1000,1000,667,667,333]},
 {missing:[[0,1],[0,2],[0,3]],W:[1333,1333,800,800,800,800,800,800,800,800,800,133]},
 {missing:[[0,1],[1,2],[0,2]],W:[1000,1000,1000,1000,1000,1000,1000,1000,1000,333,333,333]}
];
function det(A){
 let M=A.map(r=>r.map(BigInt)),n=M.length,prev=1n;
 for(let k=0;k<n-1;k++){let p=M[k][k];if(p<=0n)throw Error("pivot");
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;
  prev=p;
 }
 return M[n-1][n-1];
}
function add(A,u,v,w){if(u<5)A[u][u]+=w;if(v<5)A[v][v]+=w;if(u<5&&v<5){A[u][v]-=w;A[v][u]-=w}}
for(let {missing,W} of types){
 let E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(!missing.some(([u,v])=>u===i&&v===j))E.push([i,j]);
 let A=Array.from({length:5},()=>Array(5).fill(0));
 E.forEach(([u,v],i)=>add(A,u,v,W[i]));
 let D=det(A),U=0n;
 for(let [u,v] of E){let M=A.map(r=>r.slice());add(M,u,v,1);let z=det(M)-D;if(z>U)U=z}
 if(648n*U**5n>=5n**5n*D**4n)throw Error("capacity");
}
let A=Array.from({length:5},()=>Array(5).fill(0));
for(let u=0;u<6;u++)for(let v=u+1;v<6;v++)if(!(u%2===0&&v===u+1))add(A,u,v,1);
if(det(A)!==384n)throw Error("octahedron");
```

## Three cross-session lenses

- [May S14 good-cut height and projection polarity](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/good-cut-height-and-projection-polarity.md): separate a named fundamental cycle from its quotient. The primal cotree and third label tree are two actual independent support tests.
- [May kernel-residue atlas](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/kernel-residue-trick-atlas-2026-05-30.md): move from scalar shadow to incidence and exclusion. The incidence extremalization converts arbitrary signed colors into an honest graph-design upper bound.
- [June S588 pincer calculus](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-pincer-calculus-pinches-envelopments-s588.md): the two jaws are primal cotree and label-tree support; a common physical facial witness is needed before claiming sharpness.

No assertion about odd paths, integer prime attainment, or global shtuka reconstruction. Symmetric real maximizers are not guaranteed to give long cyclic p-primary Smith factors.
