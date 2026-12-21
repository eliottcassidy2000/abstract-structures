# Fixed thin shore: a sharp torsion growth exponent

The [linear three-shore atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/2f7e90056100d7c9723395e7a4c79e9376a07dfe/concepts/marked-path-jet-comparison/linear-three-shore-torsion.md) uses partial Latin tables as unread triples. With a two-color shore, the cycle imbalance is a single integer. Allowing r colors on that shore gives a lattice in r−1 dimensions. Even though an unrestricted palette encodes large groups with logarithmically many colors, a **fixed** thin shore forces polynomial torsion growth, and the degree is exactly r−1.

Let the shore sizes be (r,b,c), let s=min(b,c), and let k be the rank of the lattice of signed label counts of the bipartite cycles. Then the order of the torsion subgroup is at most s^k, k<=r−1. For fixed r>=2 the maximal **cyclic** order already grows as Theta_r(s^(r−1)) as s tends to infinity. In particular for fixed thin shore and target order N, the number of colors on each other shore must be at least N^(1/(r−1)), and the same exponent is achieved for a sequence of cyclic orders. This does not assert the matching upper color cost for every prescribed N.

## Proof of the bound

Translate away the shared offset in the [presentation](https://github.com/eliottcassidy2000/math/blob/13850037acd10cebb2650523ff116d6d2eba5768/research/fermat-gilbreath-linear-three-shore-torsion.md). Keep delta_i=a_i−a_0 for i>=1, set delta_0=0, and use a spanning forest in the graph on the other two shores as unit pivots. Each nonforest edge gives one relation: the signed label count vector of its fundamental cycle, with the coordinate for label 0 deleted. Forest roots and the eliminated translations do not change torsion.

A fundamental simple cycle has 2ell<=2s edges and its label vector is a sum of ell differences e_i−e_j, where e_0=0 and the e_i for i>=1 are named coordinate vectors. For any k independent cycle rows, choose k columns for a nonzero minor. Expand the determinant multilinearly, using each edge-pair difference as a separate summand. Every term is a minor of a directed graph incidence matrix (possibly with the vertex 0 and some other columns deleted), hence 0 or ±1. One can see this directly: expand at a row with at most one nonzero; otherwise each row has two opposite entries and the columns sum to zero. There are at most s^k terms. The torsion subgroup order is the gcd of all k-minors and cannot exceed this nonzero one. This improves the naive Euclidean bound by using the same named root on both signs of a difference.

## Cyclic orders of the optimal polynomial scale

For each label i=1,...,r−1, use a separate alternating bipartite cycle with d_i vertices on each shore, alternating labels 0 and i. The linearity rule holds: a projected edge is used once, and at any vertex its two incident labels differ. Each cycle contributes exactly d_i delta_i=0 and no coupling to the other labels. Thus its torsion is the direct sum of cyclic groups of orders d_i. We have used sum d_i colors on either large shore.

For k=r−1 take P=lcm(1,...,k−1) (P=1 when k<=1). Set d_i=n+(i−1)P with n=1 modulo P, taking the largest such n for which their sum is at most s. For sufficiently large s all sizes are at least 2. They are pairwise coprime: a common divisor divides (j−i)P, whose prime factors divide P, while no d_i has a prime factor dividing P. The resultant group is cyclic of order product d_i=(s/k)^k(1+O_r(1/s)). Unused colors just contribute free directions. For r=3 an example uses 9+10=19 colors on each large shore, giving exactly Z/90; r=4 and (5,7,9) give Z/315. These are finite inventory masks, not claims about prime adjacency.

## Replay of cycle relations in the constructions

```js
function syndrome(r,d){
 let off=0,edges=[];
 for(let i=0;i<d.length;i++){let q=d[i];for(let j=0;j<q;j++){
  edges.push([off+j,off+j,0]);edges.push([off+j,off+(j+1)%q,i+1]);
 }off+=q;}
 const adj=Array.from({length:2*off},()=>[]);
 for(let [a,b,c] of edges){b+=off;adj[a].push([b,c,1]);adj[b].push([a,c,-1]);}
 const paths=Array(adj.length).fill(null),cycles=new Set();
 for(let v=0;v<paths.length;v++)if(!paths[v]){
  paths[v]=Array(r-1).fill(0);const Q=[v];
  for(let u of Q)for(let [w,c,sign] of adj[u]){
   const q=paths[u].slice();if(c)q[c-1]+=sign;
   if(paths[w]===null){paths[w]=q;Q.push(w);}else{
    const delta=q.map((x,j)=>x-paths[w][j]),z=delta.find(Boolean);
    if(z)cycles.add(delta.map(x=>z<0?-x:x).join());
   }
  }
 }return [...cycles].sort();
}
for(const d of [[4],[9,10],[5,7,9],[7,13,19,25]]){
 const k=d.length,got=syndrome(k+1,d),want=d.map((v,i)=>d.map((_,j)=>i===j?v:0).join()).sort();
 if(got.join(";")!==want.join(";"))throw Error([d,got,want]);
 console.log(d,d.reduce((a,b)=>a*b,1),got);
}
```
