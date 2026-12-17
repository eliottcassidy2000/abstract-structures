# Tournament refinement: odd automorphisms, converse midpoints, and exact new homology

The [spherical midpoint obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/726c1e09f6776608d1c0e2746bed65c5b9216bb4/concepts/exact-vs-noisy-traces/golden-geodesic-coherent-refinement-and-midpoint-obstruction.md) requires an actual order-two seam swap. The exact tournament version separates **arc-preserving symmetry** from **converse symmetry**. There is also a precise recursive decomposition of the new face relations.

## 1. The binary reverse exists exactly when the named fibers support it

Write K(T) for the simplicial complex of transitive subsets of T. Replace each old vertex v by a tournament U_v, orienting every cross-fiber edge by the old edge. The parent projection p of the substituted tournament gives a simplicial map on K. A fine subset is transitive iff its coarse support is transitive and each of its in-fiber subsets is transitive: order the coarse blocks, then the vertices inside each block. The lost hyperedges are exactly the directed cyclic triples.

Over F₂ let Γ act on this marked substitution, allowing either automorphisms or simultaneous converse maps. Its action preserves transitive faces in both cases. The projection has a Γ-equivariant chain section **iff for every old vertex v, its stabilizer Γ_v has an odd orbit in the fiber U_v**. This is exact even if a candidate chain section is allowed nonlocal support.

Necessity: a Γ_v-invariant lift of v has an invariant coordinate vector in the v-fiber; its augmentation there is one, so at least one orbit in its support has odd size. Sufficiency: choose an odd orbit sum h_v in one fiber for each Γ-orbit of old vertices and transport it equivariantly. On a transitive coarse simplex send the simplex to the sum of all transverse choices from its h_v. The boundary rule follows by augmentation one on each factor, all chosen sets are transitive, and projection sends the lift to the simplex. Summing refine-first lifts at successive levels gives exact compositions by associativity of these transverse choices.

For **genuine automorphisms** this never fails, for any fiber size. Every finite tournament automorphism group has odd order: any involution would transpose some pair and reverse the marked arc, and an even-order group contains an involution. This is the precise tournament counterpart of the paper’s odd-order fivefold averaging, not an analogy based on the number of vertices. The even midpoint becomes possible again if the symmetry is allowed to reverse *every* comparison. Take an old directed triangle with its converse reflection, fixing one parent and exchanging the other two. Replace each vertex by a transitive two-vertex fiber, and reverse each fiber in the lift of the reflection. The fixed parent’s two children are swapped, so there is no equivariant section, even nonlocal in degree zero. With a transitive three-vertex fiber, select its fixed center instead. This reproduces the midpoint test exactly.

The obstruction concerns retaining converse as a symmetry of the entire comparison diagram. Orienting a seam destroys the involution; it does not somehow make that involution compatible with binary averaging. Also distinguish the degree-zero chain obstruction from [the spherical cycle-only retraction](https://github.com/eliottcassidy2000/math/blob/fbc2a25b2b21715f02ddfa2ff7f6294ebc596db5/research/golden-geodesic-full-equivariance-on-cycle-registers.md), which can retain full symmetry even when a carried reverse on every simplex is impossible.

## 2. Exact fresh-detail decomposition on the transitive-face complex

Choose compatible augmentation-one lifts h_v. In each augmented fiber chain complex, separate its augmentation-zero reduced complex from the span of the chosen degree-zero representative. An absent fiber is a separate empty-face choice. In the total chain complex group terms by the set S of fibers contributing *reduced* chains. Boundary preserves S because each such chain has zero augmentation. All other selected fibers are occupied by the fixed representatives and form a face in link_K(T)(S). Hence the summand for S is the augmented chain tensor

    Σ^|S| C̃(link_K(T)(S)) ⊗ (⊗_(v∈S) C̃(K(U_v))).

Degrees are ordinary augmented chain degrees: the empty face has degree −1, and a join increases the sum of degrees by one each time. The empty-S summand is the old complex, identified by the section; all nonempty S are new detail. Equivariant maps may permute the marked summands, so their addresses should not be quotiented out if the symmetry is to be replayed.

For repeated lexicographic substitution of the directed triangle C₃ into itself, its transitive complex is a circle. Let P_r(z) sum its r-th-stage reduced Betti numbers, with degree recorded by z. The three vertex links are two points (reduced H₀=F₂) and the three edge links have only the empty face (reduced H_(−1)=F₂). Over F₂ the tensor formula gives

    P_1(z)=z,
    P_(r+1)(z)=z+3zP_r(z)+3zP_r(z)².

The original H₁ remains exactly one bit at every depth; all other summands are genuinely fresh, even though total reduced rank grows 1,7,169,86191,… . The first nontrivial refinement has P₂=z+3z²+3z³. This is a tournament recursion for the *transitive-face* complex. It does not identify that homology with GLMY directed path homology, nor with the spherical projective register.

## Archive trail re-read across the year

- **March 7, S38:** [path homology calculations](https://github.com/eliottcassidy2000/math/blob/a2411b73167f6eff4d69bff9f81b8f2f34034f71/05-knowledge/results/path_homology_core.out) were an early topological reading of tournaments; use a separate complex when the definition of a legal face changes.
- **March 8, S48:** [uniform hypergraph orbit compression](https://github.com/eliottcassidy2000/math/blob/d917f1ee3775eb9ab1f74876f2e992a13a10afb3/04-computation/a000665_compressed_test.py) and [connected uniform enumeration](https://github.com/eliottcassidy2000/math/commit/b7d648bc10d6f4d5172a15f033797a18747524fc) distinguish an orbit census from the present need to choose a name-safe odd orbit.
- **March 14, S71d:** [disjoint cyclic-triple geometry](https://github.com/eliottcassidy2000/math/blob/8ce4b5531f729f6c5db0ed3eb16ed1b466c63908/05-knowledge/results/alpha2_geometry.out) retained how triples meet rather than just the triple count; here links retain exactly which other fibers a marked face can meet.
- **June 3, S574:** [named lonely-runner obligation hypergraph](https://github.com/eliottcassidy2000/math/blob/70e7729f4082c794a282d2169e4a73c8bcee1c48/05-knowledge/hypotheses/HYP-2090-lrc-obligation-hypergraph-private-pivots.md) distinguishes a blocker from its private obligation. A representative in the wrong fiber cannot pay the augmentation at a fixed parent.
- **July:** the [delayed blocker-only handoff](https://github.com/eliottcassidy2000/math/commit/21a4a5f574ab76b6490f8b98571f9123eae9685a) keeps the named transfer across a seam; choosing compatible orbit lifts here makes direct and staged refinement agree as maps, not just ranks.
- **September:** [endpoint support residual compression](https://github.com/eliottcassidy2000/math/blob/f9d08f0980049bf06e1072c6ad3ccee5a5265197/01-canon/theorems/THM-4307-lrc14-endpoint-595-support-threshold-residual-hypergraph-compression.md) is the earlier precedent for retaining the support mark in a compressed problem.
- **October, session 80:** [converse recovery needs a separate sidecar](https://github.com/eliottcassidy2000/math/blob/180c75be1a3e50d0f86e4095c1e454b726d83883/05-knowledge/results/session80_tournament_symmetry_20261027/CONVERSE_RECOVERY.md). That distinction is exactly the difference between automatic odd-order splitting and the midpoint obstruction.
- **December 10:** [correlated copies recover cyclic-triple hypergraphs](https://github.com/eliottcassidy2000/math/blob/f2f1e94cfce9033676a0a827f23dcddd101c6265/05-knowledge/results/chan_pak_triangle_hypergraph_log_factorial_copy_bound_20261210.md), while December 17's [Pasch trade](https://github.com/eliottcassidy2000/math/blob/493124e0d811fb1f3f6689883c3fd55ea8849029/research/ramanujan-pasch-trade-same-tournament-shadow-different-integral-gluing.md) shows pairwise counts do not already supply those faces. The current section hypothesis needs the full allowed-face rule and named stabilizers, not a pair histogram.

This is not a claim about the unpublished arithmetic definition. It is an exact check of what a recursive candidate preserves: specified faces, orbit actions on fibers, and the actual maps carrying the old register into the new.

## Independent small Beth numbers

Direct F₂ elimination on the transitive subsets of the 3- and 9-vertex tournaments verifies the initial two cases.

```js
function betti(r){
 const n=3**r, arc=(i,j)=>{for(let m=n/3;m>=1;m/=3){let u=Math.floor(i/m)%3,v=Math.floor(j/m)%3;if(u!==v)return (v-u+3)%3===1}throw Error("equal")};
 const S=Array.from({length:n+1},()=>[]);S[0].push(0);
 for(let w=1;w<1<<n;w++){
  let x=Array.from({length:n},(_,i)=>i).filter(i=>w>>i&1),ok=true;
  for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++)for(let k=j+1;k<x.length;k++){
   let a=arc(x[i],x[j]),b=arc(x[j],x[k]),c=arc(x[k],x[i]);if(a===b&&b===c)ok=false;
  }
  if(ok)S[x.length].push(w);
 }
 const rank=[0];
 for(let d=1;d<=n;d++){
  const idx=new Map(S[d-1].map((x,i)=>[x,i])),basis=new Map;
  for(const w of S[d]){
   let x=0n;for(let i=0;i<n;i++)if(w>>i&1)x^=1n<<BigInt(idx.get(w^(1<<i)));
   while(x){let p=x&(-x);if(!basis.has(p)){basis.set(p,x);break}x^=basis.get(p)}
  }
  rank[d]=basis.size;
 }
 return S.map((s,i)=>s.length-rank[i]-(rank[i+1]||0)).slice(1).filter(x=>x!==undefined);
}
const p1=betti(1).slice(0,3),p2=betti(2).slice(0,5);
if(String(p1)!=="0,1,0"||String(p2)!=="0,1,3,3,0")throw [p1,p2];
console.log({p1,p2});

```
