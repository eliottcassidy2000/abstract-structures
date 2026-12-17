# Tournament substitution as spherical-style refinement: exact sections, detail sectors, and a hypergraph archive map

This extends the [Golden Geodesic refinement test](https://github.com/eliottcassidy2000/abstract-structures/blob/726c1e09f6776608d1c0e2746bed65c5b9216bb4/concepts/exact-vs-noisy-traces/golden-geodesic-coherent-refinement-and-midpoint-obstruction.md). Its tournament counterpart is lexicographic substitution together with the **transitive-face complex**, not automatically GLMY path homology. Substitution is a special case of the [polyhedral join construction](https://www.intlpress.com/site/pub/files/_fulltext/journals/hha/2018/0020/0002/HHA-2018-0020-0002-a013.pdf).

## The marked reverse and the exact symmetry criterion

Replace each vertex i of a coarse tournament T by a nonempty internal tournament T_i; between different blocks inherit the coarse arc. Write K(T) for the simplicial complex of transitive vertex sets, equivalently the independence complex of the hypergraph of **directed cyclic triples**. In the blow-up, a selected vertex set is transitive **iff** its occupied blocks form a face of K(T) and its selection in each block forms a face of K(T_i). A cyclic triple cannot use exactly two blocks, since both interblock arcs point the same way. Thus this is an exact recursion on a named hypergraph, not just a similarity of pictures.

Collapse every block to its coarse vertex. The resulting map P is simplicial. Choose a 0-chain w_i of augmentation one in block i, and lift each coarse face to the join of its w_i. This produces a chain map S, since the join boundary drops one vertex at a time, each with its prescribed augmentation. P S=id. Composing the sections and reverses gives a coherent hierarchy that keeps every older chain state and homology class. This also works at the set level by picking one vertex in each block, but that choice can break symmetry.

For a marked symmetry group acting on the blocks and preserving the transitive-face complexes, a block-carried equivariant section over F₂ exists **iff each coarse-vertex stabilizer has an odd orbit in its fiber**. Necessity: an invariant 0-chain is a sum of full orbits modulo two. Sufficiency: choose an odd-orbit sum for one vertex in each coarse orbit, transport it to the others, and use the join above. Over a field of characteristic p, replace “odd” with “size not divisible by p” and normalize the orbit sum.

This explains a real difference between the sphere and an oriented tournament: every group of genuine automorphisms of a finite tournament has odd order. By Cauchy's theorem, an even group would contain an involution, and any nontrivial involution swaps endpoints of some arc, which is impossible. So genuine tournament automorphisms preserving the block map automatically admit the binary section **even when blocks have even size**. The midpoint obstruction returns if one insists on additional symmetry that forgets orientation: take a coarse directed triangle, blow up each vertex to a two-vertex chain, and apply a converse involution reflecting the coarse triangle and reversing each internal chain. The fixed coarse vertex has its two fiber vertices exchanged. Its stabilizer has no odd orbit there. The transitive-face hypergraph sees that converse as a symmetry; the actual tournament does not. This is precisely the distinction between the spherical full-symmetry obstruction and its fivefold workaround.

## The new detail is stored on links of coarse faces

Work over a field and choose ports w_i as above. In augmented simplicial chains of each fiber, split off the two-term contractible complex spanned by its w_i and the empty face. The complementary complex D_i is its reduced complex in nonnegative degrees (degrees zero and above, with degree zero the kernel of augmentation). At the chain level, mark S as the set of blocks using D_i rather than the port. The remaining occupied blocks must be a face of link_K(S). The differential preserves S and acts as the tensor differential and the link differential; the deletion of a port just removes that block from the link face. This decomposes the blow-up chains, including the empty face, into summands indexed by S∈K. In the S summand the degree is
```
q = q_link + Σ_(i∈S) q_i + |S|.
```
Take the usual augmented link, so the link of a maximal face can have its one homology class in degree −1. The empty-S summand is the coarse complex itself. With equivariant ports the decomposition respects symmetries, which can permute the named S summands.

- **Spherical-style refresh.** If every fiber is transitive, its complex is a simplex and all reduced detail summands have zero homology. The split still remembers the coarse chain state. This is the regime where new detail can be homologically local, as in geodesic subdivision.
- **New topological memory.** Substitute directed triangles into a directed triangle, recursively. If P_r(t) is the reduced Betti polynomial after r levels, P_1=t, then
```
P_(r+1) = t + 3t P_r + 3t P_r².
```
A coarse vertex has two isolated vertices in its link and an edge has the empty-face link. Thus the nine-vertex level has β₁=1, β₂=3 and β₃=3, while higher stages reach dimension 2^r−1. With a transitive coarse tournament on m blocks and directed triangle fibers, the complex instead is the ordinary join of m circles, hence a sphere of dimension 2m−1. The full-set interaction, rather than any pair count, carries its top class.

**Scope check against the old archive.** The [April GLMY-to-transitive-face identification attempt](https://github.com/eliottcassidy2000/math/blob/ab77b2c8aace02b8bf5632a4c65ad8c3627ed436/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md) cannot identify the two chain complexes. On four vertices u,a,b,v with u→a→v, u→b→v and v→u, the difference of the two length-two paths has a valid boundary (the forbidden u→v terms cancel), although neither triple is transitive. The nine-vertex example checks reduced transitive-face Betti numbers 1,3,3 in degrees 1,2,3, but GLMY over F₂ has β₁=1 and β₂=β₃=0 there. The coarse split itself also exists for regular GLMY chains: the collapse is a digraph map allowing adjacent images to coincide, and a section by choosing a representative in each block is a digraph map. Average those chain sections over an odd group if equivariance is needed. The link formula, unlike that split, belongs specifically to transitive faces.

## Historical sessions recovered and used

| Archive | What it contributes to this recursion |
|---|---|
| [March uniform hypergraph enumeration](https://github.com/eliottcassidy2000/math/blob/8c33d8d9df1f5629767ef4dbc23d0d58fb629c40/04-computation/b_3uniform_v2.txt) | An unrestricted triple bank is much larger than the banks compatible with directed triangles; keep realizability separate from counts. |
| [April transitive faces and path-homology attempt](https://github.com/eliottcassidy2000/math/blob/ab77b2c8aace02b8bf5632a4c65ad8c3627ed436/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md) | Specifies the face object; the cancellation test above separates it from GLMY. |
| [May 30 incidence-layer session](https://github.com/eliottcassidy2000/math/blob/fa9b172e43418c1726566d81caba239f29be6b4a/05-knowledge/hypotheses/HYP-1796-incidence-layer-necessity.md) | A support graph does not supply named incidence. Here the named orbit and link control section and detail respectively. |
| [July 14 endpoint-owned incidence](https://github.com/eliottcassidy2000/math/blob/ab77b2c8aace02b8bf5632a4c65ad8c3627ed436/07-reflections/lrc14-the-missing-coordinate-is-endpoint-owned-incidence-codex-S3.md) | Keeps splices attached to endpoints. Analogously, a detail tensor is attached to its actual coarse face, not merely its degree. |
| [September 1 response-hypergraph compression](https://github.com/eliottcassidy2000/math/blob/f9d08f0980049bf06e1072c6ad3ccee5a5265197/01-canon/theorems/THM-4307-lrc14-endpoint-595-support-threshold-residual-hypergraph-compression.md) | Tests deletion against all marked responses. Here a reverse is certified by PS=id, not merely equality of ranks. |
| [October 26 cyclic-triple composition](https://github.com/eliottcassidy2000/math/blob/fa9b172e43418c1726566d81caba239f29be6b4a/05-knowledge/results/cyclictriple_composition_20261026/README.md) | Supplies the modular substitution language and warns that the cyclic-triple hypergraph does not determine the genuine tournament automorphism order. |
| [October 29 joint order and compositional memory](https://github.com/eliottcassidy2000/math/blob/fa9b172e43418c1726566d81caba239f29be6b4a/05-knowledge/results/session92_joint_order_carriers_20261029/README.md) | Motivates composing marked reverse maps rather than re-identifying each scale from its counts. |
| [November 11 golden triangle overlaps and their July precursor](https://github.com/eliottcassidy2000/math/blob/fa9b172e43418c1726566d81caba239f29be6b4a/05-knowledge/results/five_core_web_20261111/history/INCIDENCE_AND_HISTORY.md) | Explicit overlap-graph collisions motivate carrying the whole link and not its pair projection. |
| [November 13 colored port fibers](https://github.com/eliottcassidy2000/math/blob/fa9b172e43418c1726566d81caba239f29be6b4a/05-knowledge/results/session292_triple_bridges_20261113/triples/COLORED_FIBERS.md) | The stabilizer is of the marked fiber, just as complete port-incidence colors constrain allowed local changes. |
| [December 13 horned sphere and transitivity interface](https://github.com/eliottcassidy2000/math/blob/fa9b172e43418c1726566d81caba239f29be6b4a/research/fermat_alexander_horned_sphere_tournament_interface_20261213.md) and [colored geodesics](https://github.com/eliottcassidy2000/math/blob/fa9b172e43418c1726566d81caba239f29be6b4a/research/tournament_topology_colored_geodesics_and_cut_history_inverse_20261213.md) | Separate an intrinsic finite invariant from an ambient comparison and keep the actual seam or cut. |
| [December 17 arithmetic overlaps](https://github.com/eliottcassidy2000/abstract-structures/blob/77dbe58f2a2d729c81fd2f680ca03e0c001541d0/research/three-saturated-lattice-overlaps-hide-arbitrary-torsion.md) | Chain recursion for constant coefficients is not sufficient over arithmetic lattices. The correct next object must retain integral restrictions on those same named links. |

The connections are through explicit data (faces, ports, or restrictions); no equivalence to the unknown global arithmetic construction is asserted.

## Replay
```js
const replay=()=>{
 const rank=(cols)=>{const P=new Map();for(let v of cols)while(v){let key=v&(-v);if(P.has(key))v^=P.get(key);else{P.set(key,v);break;}}return P.size};
 const arc=(a,b)=>{
   if(a===b)return false;let j=1;while(Math.floor(a/j)!==Math.floor(b/j))j*=3;j/=3;
   return ((Math.floor(b/j)%3)-(Math.floor(a/j)%3)+3)%3===1;};
 const hs=[];
 for(let n of [3,9,27]){
  const inside=Array.from({length:n+1},()=>[]);function go(s,i,m){inside[s.length].push(m);for(let j=i;j<n;j++){
    let ok=true;for(let a=0;a<s.length&&ok;a++)for(let b=a+1;b<s.length;b++){
      let u=s[a],v=s[b];if(!arc(u,v))[u,v]=[v,u]; if(arc(v,j)&&arc(j,u)){ok=false;break}
    }if(ok)go([...s,j],j+1,m+(1<<j));}}
  go([],0,0);let ranks=[0],reduced=[];
  for(let k=1;k<=n;k++){if(!inside[k].length)break;const idx=new Map(inside[k-1].map((v,i)=>[v,i]));const cols=inside[k].map(m=>{let s=0n;for(let z=m;z;z&=z-1)s|=1n<<BigInt(idx.get(m^(z&-z)));return s});ranks[k]=rank(cols);}
  for(let k=1;inside[k].length;k++)reduced.push(inside[k].length-ranks[k]-(ranks[k+1]||0));
  hs.push([n,reduced,inside.filter(a=>a.length).map(a=>a.length)]);
 }
 function path(n){
  let A=Array.from({length:n},(_,i)=>[i]),D=[0],O=[n],K=(p)=>p.join(',');
  for(let p=1;p<=5;p++){
   A=A.flatMap(t=>Array.from({length:n},(_,i)=>i).filter(i=>arc(t.at(-1),i)).map(i=>[...t,i]));
   let id=new Map(),bid=new Map(),V=[],W=[];
   for(let t of A){let b=0n,c=0n;for(let i=0;i<t.length;i++){let z=t.slice(0,i).concat(t.slice(i+1)),k=K(z);if(!id.has(k))id.set(k,id.size);b^=1n<<BigInt(id.get(k));if(i>0&&i<t.length-1&&!arc(t[i-1],t[i+1])){if(!bid.has(k))bid.set(k,bid.size);c^=1n<<BigInt(bid.get(k));}}
   V.push(b);W.push(c);}
   let r=rank(W);D[p]=rank(V)-r;O[p]=A.length-r;
  }
  return {O,D,beta:O.slice(0,-1).map((v,i)=>v-D[i]-D[i+1])};
 }
 return {hs,path9:path(9)};
};
const {hs,path9}=replay();
if(String(hs[0][1])!=="0,1"||String(hs[1][1])!=="0,1,3,3"||
   String(hs[2][1])!=="0,1,3,12,27,45,54,27"||
   String(path9.beta)!=="1,1,0,0,0")throw Error("tournament replay");
```
