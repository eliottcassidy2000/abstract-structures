# The first stalled two-step peel: unique stars and the Petersen switch

**Exact completion theorem.** Let a labeled induced graph be obtained by erasing t vertices of a triangle-free strongly regular graph with parameters (n,k,0,μ), with 0<μ<k and known parameters. Count completions up to permutations of the erased vertices only; labels of survivors must be fixed. For t≤ceil(k/μ) the completion is unique. If k=μ(t−1), the first possible point where the singleton peel stalls, the completion is also unique except for the Petersen parameters (10,3,0,1) with three disjoint survivor edges from erasing an independent four-set. That case has exactly two labeled-survivor completions, related by [Godsil–McKay switching](https://cs.anu.edu.au/~bdm/papers/GodsilMcKayCospectral.pdf). This is a reconstruction statement, not an existence theorem for any strongly regular parameters. In particular it applies to five erased vertices of Clebsch, six of Gewirtz, and, conditional on existence, 58 of a degree-57 Moore graph.

This extends the [named two-step deficit method for Clebsch](https://github.com/eliottcassidy2000/abstract-structures/commit/f811c924e0553b6dbb34fdd4408553ff90e30b78) in a different direction from the exact finite [partial-isomorphism test](https://github.com/eliottcassidy2000/math/commit/1280487d6269fd34ad3d2f2e22ac2c883d36aa14).

## Read the Gram matrix, keeping the surviving labels

Let A be the surviving adjacency, B the unknown survivor-to-erased incidence, and C the erased adjacency. The block equations are
```
BBᵀ = (k−μ)I + μJ − μA − A²,
AB+BC = μ(J−B).
```
The diagonal of the first matrix gives residual support sizes. If a row is singleton, its entire Gram column is its missing incidence column b. Promote that vertex to the surviving block: its adjacency to every previously surviving vertex is now known, so recompute the Gram for the enlarged induced graph. At any stage with r erased columns, for a missing vertex z of internal degree d_z, a stall would imply
```
k−d_z ≤ sum_(w≠z) (BᵀB)_(zw) ≤ μ(r−1−d_z).
```
The first inequality counts every surviving neighbor of z at least once more; no row is singleton. The second uses zero common neighbors for adjacent erased vertices and at most μ for a nonedge. Thus strict k>μ(r−1) forces a singleton, and promotion repeats until all vertices are restored.

## At equality the residual row labels form a line graph

If k=μ(t−1) and there is a singleton, promote it and finish by the strict inequality. Otherwise all inequalities above are equalities. Every nonzero row of B has size two. If μ>1 the erased set is independent, and every erased pair occurs in exactly μ rows. If μ=1, the erased graph C is a matching: any two nonadjacent erased vertices already have their unique common neighbor in the surviving set, so no erased vertex can have two erased neighbors in a triangle-free graph. In this case the surviving two-contact labels are exactly the edges of K_t minus that matching, one row each.

When μ>1, identical pair rows are recognized by Gram entry two. Collapse those repetitions. The nonzero off-diagonal intersections give the line graph of K_t. For t≥5, its maximal cliques of size at least four are exactly the stars, identifying all missing vertices, and a pair row is in precisely two stars. With μ=1 and t≥6 the same argument works on K_t minus a matching; every star still has size at least four, and adjacency of missing vertices is explicitly the missing-pair matching. The reconstruction is up to erased-column labels only. For μ>1 the only small cases not covered by stars would be t=3,4, which cannot occur, as checked below.

## Small cases and the unique tie

At equality write m=t−1, so k=mμ and n=1−m+m(m+1)μ by counting two-step paths. The two nontrivial eigenvalues solve x²+μx+(μ−k)=0. If the discriminant is nonsquare they have equal multiplicity, and trace zero would force μ=3/(m+1). For m=2 and μ≥2 the discriminant μ²+4μ lies strictly between (μ+1)² and (μ+2)². For m=3 the discriminant is (μ+4)²−16; the same-parity factorizations of 16 give a square only at positive μ=1. Thus the t=3 and t=4 cases require μ=1. For μ=1,t=5 the discriminant is 13 and the trace condition is impossible. The t=3 case is C₅; a stall leaves the two nonadjacent survivors with two distinct pair labels meeting once, determining the completion.

For μ=1,t=4 the parameters are (10,3,0,1), which give the Petersen graph. For completeness, root at any vertex. Its three neighbors are independent and each has two further vertices; the six further vertices form a 2-regular triangle-free graph, hence a six-cycle. Vertices in the same pair must be opposite on that cycle, since adjacency would give a triangle and distance two would give a second common neighbor. This determines the graph.

In a stalled erasure, C cannot have exactly one edge: that would give five nonzero pair rows and one zero row among the six survivors. The zero-row vertex would have three neighbors among those pair rows, counting six two-step routes to erased vertices instead of its required four. If C is a perfect matching, its remaining pair graph is a four-cycle, determined by its own line graph with all cycle relabelings lifting, so completion is unique.

If C is empty, its six pair rows give the octahedral graph L(K₄). Assigning the four missing vertices amounts to partitioning its edges into four triangles. In its description as K(2,2,2), pick the bit labels within each part. The only two triangle partitions are the even and odd parities (fix one triangle, and each triangle sharing an edge position is forced). They are the star and triangle dictionaries and are exchanged by complementing every named pair in the four missing columns. Both satisfy the full block equations: write z for the active-row indicator and B'=z1ᵀ−B. The switch is orthogonal on the four erased columns, preserves C=0 and all row sums, and is exactly switching between the two half-neighborhoods. No missing-column permutation induces pair complement on all six pairs: a star has a common endpoint, while its complements do not. In the Kneser model of Petersen, erasing the four pair labels through one symbol gives this example, leaving three disjoint edges. There cannot be another completion of those survivor edges with nonindependent erased set, since the edge count fixes C: the whole graph has 15 edges, the survivor matching has 3, and erased degree sum is 12, so |E(C)|=0.

## Finite Petersen replay

All 210 four-vertex erasures of the Kneser model: five stalls with C empty, none with one edge, fifteen with a perfect matching. Gram factorizations modulo column labels number two and one respectively.
```js
const C=n=>n*(n-1)/2, pairs=n=>Array.from({length:n},(_,i)=>i).flatMap(i=>Array.from({length:n-i-1},(_,k)=>[i,i+k+1]));
const P=pairs(5).map(([a,b])=>(1<<a)|(1<<b)),G=P.map(a=>P.map(b=>+( ! (a&b))));
function pc(n){let k=0;for(;n;n&=n-1)k++;return k;}
const classes=[0,0,0], stalls=[];
for(let m=0;m<1<<10;m++)if(pc(m)===4){
 const D=Array.from({length:10},(_,i)=>i).filter(i=>m>>i&1), A=Array.from({length:10},(_,i)=>i).filter(i=>!(m>>i&1));
 const w=A.map(i=>D.reduce((s,j)=>s+G[i][j],0));if(w.includes(1))continue;
 if(w.some(a=>a!==0&&a!==2))throw Error("non-pair");
 const z=D.reduce((s,i)=>s+D.reduce((q,j)=>q+G[i][j],0),0)/2;
 classes[z]++;stalls.push([D,A,z]);
}
function permutations(a){if(!a.length)return [[]];return a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(r=>[x,...r]));}
const K=pairs(4).map(([a,b])=>(1<<a)|(1<<b)),P4=permutations([0,1,2,3]);
let cnt=[];
for(const z of [0,2]){
 const [D,A]=stalls.find(s=>s[2]===z);
 const R=A.map(i=>D.reduce((s,j,k)=>s+(G[i][j]<<k),0));
 function canon(Q){return P4.map(p=>Q.map(a=>p.reduce((b,x,i)=>b+((a>>i&1)<<x),0)).join(",")).sort()[0];}
 const X=permutations(K).map(p=>R.map((a,i)=>a?p[R.reduce((k,x,j)=>k+(j<i&&x!==0?1:0),0)]:0));
 const kept=new Set();
 for(const Q of X)if(Q.every((a,i)=>Q.every((b,j)=>pc(a&b)===pc(R[i]&R[j]))))kept.add(canon(Q));
 cnt.push(kept.size);
}
if(String(classes)!=="5,0,15"||String(cnt)!=="2,1")throw Error("Petersen replay");
```
