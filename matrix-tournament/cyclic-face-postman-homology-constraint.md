# Cyclic faces on odd stellated tori: an unbounded same-order gap

**Theorem.** Start with the m×n periodic square grid (m,n≥4) and insert a center in every square, joining it to its four corners. This triangulates a torus with 4mn specified faces. The minimum number of transitive faces on the original graph is

    n · (m mod 2) + m · (n mod 2).

Yet every face can be cyclic in a face-preserving double cover. When either period is odd this cover can be connected, and one sheet cannot suffice. In particular on 5×6 the loss is six on the base and zero on a connected double. This is a marked surface model, not an unrestricted Erdős #600 result.

## Weighted formula at a prescribed voltage class

Use the [weighted postman construction](https://github.com/eliottcassidy2000/math/blob/d62b7fe7f3e77126150413cdfba3839f3ade5150/research/fermat_weighted_cyclic_pages_postman_20261213.md), in which a T-join of primal edges pairs the source and sink of each transitive face. Here T is the odd-valence vertex set. The cost of an edge is the smaller weight of its two incident faces. To keep the cover class ξ∈H¹(S;F₂) fixed, minimize over T-joins J satisfying

    J + E + PD(w₁(S) + ξ) ∈ im ∂₂,

where E is the full primal edge chain and PD is represented by a primal cycle dual to the chosen cohomology cocycle on dual edges. The class zero gives the original graph, with the same weight convention per sheet. In the orientable class-zero case this is the [concurrent full-edge-chain criterion](https://github.com/eliottcassidy2000/math/blob/7b4dd7c3a4aae767c3bbfc57050592b193beadd1/05-knowledge/results/ramanujan_surface_cyclic_pages_minimum_tjoin_20261213.md); the formula above also accounts for the nonorientable correction and specifies the class of the cover.

**Why this is the right class.** Give each face an arbitrary local boundary orientation. On the dual edge crossing primal e, define h(e)=1 if the two local boundaries traverse e in the same direction. The bits h form a cocycle representing w₁: equality of traversals is exactly the obstruction to transporting a coherent choice of local orientation across that edge. On each face use the majority direction relative to its chosen boundary (unanimous on a cyclic face). The only dissenting edge on a transitive face is its source–sink edge. On a lifted adjacent pair of faces f,g, the XOR of their majority bits equals 1+h(e) plus the two dissent bits on e. Since the deck involution reverses the majority bit of every lifted face, summing along a closed dual walk on the base gives ξ on that walk. Thus the dual cochain 1+h+J represents precisely ξ, where J counts dissent edges modulo two. Changing the attaching face for an edge leaves this class unchanged.

Conversely, for a T-join in that relative class, assign each selected edge to a cheapest incident face and toggle its two endpoint corner defects on that face. This preserves the prescribed odd-vertex parities and makes each face have zero or two defects. The resulting new dissent edge chain differs from J by face boundaries: two assigned edges in a triangle toggle to its third edge; all three cancel. The weight is at most the T-join cost. The usual local-link voltage construction realizes the decoration on a deck-reversing double; its class is ξ by the majority calculation. If ξ=0 it descends to an actual base orientation. Conversely every such orientation or cover gives a T-join in this class costing at most the transitive-face loss, by charging each chosen source–sink edge to its face before canceling duplicate edges. This proves equality for all nonnegative weights.

## Computing the torus loss

Every vertex has even valence, so the unconstrained join is empty. The dual all-ones cochain is closed, and evaluates to m mod 2 on a horizontal generator and n mod 2 on a vertical generator: in each square, pass from one side to the opposite side across two internal adjacencies, then cross one square seam. Each square contributes three dual edges. In the torus intersection pairing, its primal dual class therefore requires vertical winding parity m mod 2 and horizontal winding parity n mod 2. This also computes exactly which two-sheet cover makes all faces cyclic.

A primal cycle decomposes into closed walks. Lift them to the planar periodic grid. An edge contributes at most one unit of total absolute horizontal-plus-vertical displacement, including any edge to a center. Whenever the required parity is odd, the sum of absolute displacements of the lifted walks is at least the relevant period. Thus any join realizing this homology class has at least n·(m mod 2)+m·(n mod 2) edges. A vertical grid cycle and/or a horizontal grid cycle realize that exact cost. Unit face weights give the theorem. Only specified faces are counted.

**Replay.** The following exact JS constructs an orientation attaining the bound at all 64 pairs 4≤m,n≤11. It verifies the vertex-potential descent and counts the faces from the actual orientation.

```js
function verify(m,n){
 const N=2*m*n, V=(i,j)=>((i+m)%m)*n+(j+n)%n;
 const F=[], E=new Map(), links=Array.from({length:N},()=>new Map());
 const key=(i,j)=>i<j?i+','+j:j+','+i;
 const add=(M,k,v)=>{if(!M.has(k))M.set(k,[]);M.get(k).push(v);};
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  const a=V(i,j),b=V(i+1,j),c=V(i+1,j+1),d=V(i,j+1),s=m*n+a;
  F.push([s,a,b],[s,b,c],[s,c,d],[s,d,a]);
 }
 F.forEach((f,t)=>f.forEach((u,i)=>{
  const v=f[(i+1)%3], w=f[(i+2)%3];
  add(E,key(u,v),t);add(links[u],v,[w,t]);add(links[u],w,[v,t]);
 }));
 const failure=Array(N).fill(null).map(()=>new Set());
 function use(u,v){const t=E.get(key(u,v))[0];for(const z of [u,v]){
  if(failure[z].has(t))failure[z].delete(t);else failure[z].add(t);
 }}
 if(m&1)for(let j=0;j<n;j++)use(V(0,j),V(0,j+1));
 if(n&1)for(let i=0;i<m;i++)use(V(i,0),V(i+1,0));
 const A=links.map((L,u)=>{
  const root=L.keys().next().value,a=new Map([[root,0]]),queue=[root];
  for(const v of queue)for(const [w,t] of L.get(v)){
   const bit=a.get(v)^1^Number(failure[u].has(t));
   if(!a.has(w)){a.set(w,bit);queue.push(w);}
   else if(a.get(w)!==bit)throw Error('local parity');
  }
  return a;
 });
 const g=Array(N).fill(-1),Q=[0];g[0]=0;
 for(const u of Q)for(const [v,a] of A[u]){
  const b=g[u]^1^a^A[v].get(u);
  if(g[v]<0){g[v]=b;Q.push(v);}else if(g[v]!==b)throw Error('voltage');
 }
 let losses=0;
 for(const f of F)if(!f.every(u=>f.filter(v=>v!==u&&(A[u].get(v)^g[u])===0).length===1))losses++;
 if(losses!==(m%2)*n+(n%2)*m)throw Error('loss');
 return [m,n,losses];
}
const results=[];
for(let m=4;m<=11;m++)for(let n=4;n<=11;n++)results.push(verify(m,n));
console.log(results.length,verify(5,6),verify(5,5));
```