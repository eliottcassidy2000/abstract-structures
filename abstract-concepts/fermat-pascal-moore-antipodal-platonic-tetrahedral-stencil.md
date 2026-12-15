# The 3→5 stencil: Pascal–Fermat rows and cubical/dodecahedral Moore covers

Start with the [curvature and duality atlas](../concepts/curvature-and-duality/README.md), [literal four-vertex rolling XOR](https://github.com/eliottcassidy2000/abstract-structures/blob/69a19ed60e45167e167dcf3cfaa55cf643422d9f/abstract-concepts/four-vertex-xor-rule90-rolling-deck-and-parity-recovery.md), and the [odd-center margin computation](https://github.com/eliottcassidy2000/math/blob/80cfc3eec0ef8d9dbc3407bbab7efb90343b1b76/research/rule90-odd-center-weight-complete-binary-margin-law.md). There are three exact maps here: evaluate a Boolean row at 2, keep an antipodal sheet on a solid, and glue tetrahedra along marked faces. They do not identify their carriers.

## Bare parity versus the Fermat address

In the rolling linear stencil W_C=C I+A, weights 3 and 5 have the same reduction modulo 2 and differ by 2I. The distinction can be literally recovered from a *different* Boolean operation: keep the addresses of a Pascal time row and read it as a binary integer. If
```
P_n(X) = sum_j (binomial(n,j) mod 2) X^j  in Z[X],
F_i = 2^(2^i)+1,
```
then
```
P_n(X) = product_(i with bit i of n set) (1+X^(2^i)),
P_n(2) = product_(i with bit i of n set) F_i.
```
Indeed Frobenius gives the product modulo two; each monomial address is the sum of a unique subset of the selected powers of two, so even over the integers no coefficient collides. The two-endpoint Boolean rows at times 1,2,4,8,16 have spacings 1,2,4,8,16 and binary values 3,5,17,257,65537. In particular 3 and 5 are the same *two-live-bit* stencil after rescaling an address, not the same polynomial on a named lattice (1+X versus 1+X²). The 32 first addresses n=0,...,31 give all products of distinct members of the five known Fermat primes; the empty value 1 is not a polygon.

By Gauss–Wantzel, a nontrivial odd row-value polygon is constructible exactly when every selected F_i is prime. For completeness the criterion is that the cyclotomic degree φ(N) be a power of two, since its Galois group is abelian; this forbids repeated odd prime factors and requires each odd prime divisor q to have q−1 a power of two. If 1+2^k is prime, k itself is a power of two (any odd divisor of k gives a factorization). No composite F_i can be built from Fermat primes: pairwise coprimality of the Fermat numbers forbids every other F_j as a factor. The geometric cutoff is *not* a proof there are only five Fermat primes. See [Wantzel's original constructibility paper](http://www.numdam.org/item/JMPA_1837_1_2__366_0/) and [the archived prime-factor and primitive-triple spine](https://github.com/eliottcassidy2000/abstract-structures/blob/9435821103aa364c9d6c126867ec8670a0cbb44a/abstract-concepts/sixty-divisor-cover-clock-and-natural-cutoffs.md).

## A literal 3→5 cubical/dodecahedral lift

| Moore radius | Degree 2 | Degree 3 | Cubic Platonic double cover |
|---|---|---|---|
| 1 | C₃ | K₄ | cube |
| 2 | C₅ | Petersen | dodecahedron |

The order bounds are respectively 1+2D for degree two and 1+3Σ_(j=0)^(D−1) 2^j for degree three; both rows attain the respective bounds. In the two cubic cases, take the graph quotient by the **actual antipodes of the solid**. The cube is F₂³ with one-coordinate edges and antipode x→x+111. Its quotient is K₄ with three coordinate moves. For the dodecahedron use the [G(10,2) presentation](https://onlinelibrary.wiley.com/doi/10.1002/jgt.3190190102): edges on outer indices i→i+1, inner i→i+2, and one spoke at i, all read as undirected edges. Antipodes add 5 in each layer (the unique graph-distance-five partners). Quotienting reduces the index mod 5 and gives G(5,2), the Petersen graph. Both quotients are genuine two-sheeted graph covers, not merely matching vertex counts.

After fixing representatives, mark an edge 0 if it stays on the sheet and 1 if it switches. The XOR of edge marks around any closed route is invariant under changing representatives. This is the sheet information a bare parity stencil cannot recover:

- All **four** quotient triangles in K₄ switch sheets, so each lifts to one hexagon. The cube's actual faces are still squares; these hexagons are lifted graph cycles, not faces.
- Among the **twelve** quotient pentagons of the Petersen graph, **six** stay on the sheet and lift to two pentagons (the six opposite pairs of dodecahedral faces); the other **six** switch and lift to one decagon. The two kinds have the same length in the quotient, but different lift behavior.

On antisymmetric sheet values the adjacency becomes signed by these edge marks; on symmetric values it is ordinary adjacency. They are identical modulo two. In integral coordinates the difference is twice the adjacency of the sheet-switching edges, so it reappears at the next binary digit. This is a literal two-sheet counterpart to the 3-versus-5 center lift, not an equality between a center move and an edge voltage.

## The three flat tilings, five solids, and a real parent/child tetrahedron

With Schläfli symbol {p,q} (p-gon faces, q around a vertex), Euclidean regular maps satisfy 1/p+1/q=1/2: {3,6}, {4,4}, {6,3}. The spherical possibilities have strict > and are {3,3}, {3,4}, {4,3}, {3,5}, {5,3}. Duality interchanges the two slots; the square tiling is self-dual, the tetrahedron is self-dual, and the cube is dual to the octahedron. Among cubic regular maps, the face ladder {3,3}, {4,3}, {5,3}, {6,3} runs from tetrahedron through cube and dodecahedron to the flat hexagon tiling. Its vertex curvature with unit face weight is 1−3/2+3/p. Thus the first two cubic Moore quotient girths 3 and 5 do not follow the face ladder 4 and 5 of their parent solids: the sheet mark is necessary to explain the first change.

For the Berggren tree one can realize the four ports *literally* with a tetrahedron rather than claiming that the triples are four vertices of a Moore graph. Designate one triangular face as parent inlet and the three others as child outlets. For every finite subtree, stack a tetrahedron on each selected child face. One can choose the new apex just beyond that face while staying in all the other inward facet halfspaces (start at the relative interior of the face), so this gives a convex stacked 3-polytope at each finite stage. The dual adjacency of the tetrahedral cells is the original rooted subtree. For N cells, the mod-two boundary keeps exactly 4N−2(N−1)=2N+2 triangular faces: each of the N−1 shared faces cancels. Exactly one surviving face is the root inlet and the other 2N+1 are vacant child ports. This is the literal 'parent plus three children' tetrahedron and an exact XOR cancellation on faces. It does not make the triples themselves unit-distance points or turn a degree-four assembly tree into a cubic graph.

### Cover and cycle replay

```js
function gp(n){let E=Array.from({length:2*n},()=>new Set());function e(a,b){E[a].add(b);E[b].add(a);}
for(let i=0;i<n;i++){e(i,(i+1)%n);e(i,n+i);e(n+i,n+(i+2)%n);}return E;}
function cycles(E,l){let A=[];for(let v=0;v<E.length;v++)(function walk(p){if(p.length===l){if(E[p.at(-1)].has(v)&&p[1]<p.at(-1))A.push(p);return;}for(let w of E[p.at(-1)])if(w>v&&!p.includes(w))walk([...p,w]);})([v]);return A;}
function pack(E,F,base,rep,anti,l){let C=cycles(F,l), t=[0,0];for(const P of C){let w=rep(P[0]),start=w;for(const v of [...P.slice(1),P[0]]){const c=[...E[w]].filter(x=>base(x)===v);if(c.length!==1)throw Error("not a cover");w=c[0];}if(w!==start&&w!==anti(start))throw Error("bad fiber");t[+(w!==start)]++;}return t;}
const C=Array.from({length:8},(_,i)=>new Set([i^1,i^2,i^4])),K=Array.from({length:4},(_,i)=>new Set([0,1,2,3].filter(j=>i!==j)));
const A=gp(10),B=gp(5),q=x=>x<10?x%5:5+x%5,rep=x=>x<5?x:x+5,flip=x=>x<10?(x+5)%10:10+(x+5)%10;
const k=pack(C,K,x=>Math.min(x,x^7),x=>x,x=>x^7,3),p=pack(A,B,q,rep,flip,5);
if(k.join()!=="0,4"||p.join()!=="6,6")throw Error([k,p]);console.log(k,p);
for(let v=0;v<A.length;v++){
 let D=Array(A.length).fill(Infinity),queue=[v];D[v]=0;
 for(const a of queue)for(const b of A[a])if(D[b]===Infinity){D[b]=D[a]+1;queue.push(b);}
 if(D[flip(v)]!==5||D.filter(x=>x===5).length!==1)throw Error("wrong antipode");
}
```
