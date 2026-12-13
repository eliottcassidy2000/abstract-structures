# Four-vertex tiling fibers: square-sum masks and graceful marks

The spine fixes three arcs on four vertices. Write the three remaining reversal bits in order 02, 03, 13, relative to increasing order. The [archived eight-tiling replay](https://github.com/eliottcassidy2000/math/blob/0f7d0c14a6d8e067d75edef5e9cad3ef6a4546f2/05-knowledge/results/pair_of_pants_four_vertex_tilings_20261127/replay.js) gives singleton fibers 000 (transitive), 001 and 100 (three-cycle with an outside source or sink), and strong fiber 010, 011, 101, 110, 111.

The general rule is H(T)/|Aut(T)|: tilings are tournament-plus-directed-Hamiltonian-order up to relabeling. An automorphism fixing an entire order is the identity. For order four the source and sink cases have three paths modulo a group of order three; the transitive case has one. In the strong case, a cyclic triangle absorbs the fourth vertex between two cyclically consecutive vertices, because it sees both directions against the triangle. The resulting directed four-cycle, together with rotations, gives a single isomorphism type for the four possible orientations of the two diagonals. Take the representative 010, with cycle 0→1→2→3→0 and diagonals 0→2 and 1→3. All five paths are
`0123, 1230, 2301, 3012, 1302`.
The first four cut the cycle, and the fifth uses both diagonals. The four scores split into two pairs; among vertices with equal score the directed comparison fixes both, so the automorphism group is trivial.

## Two genuinely different arithmetic filters

*Square sums.* Fix four distinct positive labels and retain a path only when each successive endpoint sum is a square. This is a static edge mask. To keep all five paths requires all six comparisons to pass: their edge union is K4. With a proper mask, retaining two distinct cycle cuts already retains all four; adding the exceptional path then requires the two diagonals. Thus exactly three survivors are impossible for any fixed assignment, regardless of arithmetic. The four cyclic paths first survive at height 46 on 1,3,46,35, by the [archived sharp square-sum cycle threshold](https://github.com/eliottcassidy2000/math/blob/0f7d0c14a6d8e067d75edef5e9cad3ef6a4546f2/05-knowledge/results/crossroads_family_20260926_squares.md). An exhaustive common-neighbor sweep finds the first full five at height **3,362**, on the labels **2, 359, 482, 3362**. The six sums are the squares of 19, 22, 58, 29, 61, 62. The auxiliary first induced diamond is at 118, on 3, 78, 22, 118. These are four-site subgraphs of Q_N, not spanning paths of Q_N.

*Graceful path.* Place labels 0,1,2,3 on the same tournament. Retain a path only if its three differences are 1,2,3 once each. Now the condition couples the edges; a static Boolean edge mask does not suffice. The 24 registrations give survivor-count histogram **0:12, 1:4, 2:8**. In the four one-path registrations the survivor is always the exceptional path. In the eight two-path registrations it is always two opposite cuts, never a cut plus the exception. For example labels (0,3,1,2) keep 0123 and 2301. Structurally, if two cuts are graceful then the four cycle differences are 1,2,2,3: the deleted edges must have the same difference and parity around a cycle forces that repeated difference to be 2. The two difference-2 edges cross the two disjoint pairs (0,2) and (1,3) of arithmetic labels and occur opposite in the cycle. The remaining two-edge exchange is precisely where the [archived graceful obstruction](https://github.com/eliottcassidy2000/math/blob/0f7d0c14a6d8e067d75edef5e9cad3ef6a4546f2/05-knowledge/results/graceful_square_exchange_20261019.md) says not to confuse an edge mask with the same difference multiset. This calculation concerns the path shape, not arbitrary graceful trees.

## A recursive metagraph with an explicit inverse before forgetting

At level n use the fixed-spine chord cube. Append a vertex at the right endpoint: the last spine arc is mandatory and the n−1 other new edges are free, so the new cube is the old cube times Q_(n−1), and prefix deletion is the projection. Do not identify the resulting prefix with an unrooted vertex-deletion deck. On unrooted levels record a weighted edge S→T for every marked orbit whose prefix unroots to S and whose full tiling unroots to T. Its multiplicity is
`sum over v with T−v ≅ S of #(Hamilton paths of T−v ending in an in-neighbor of v) / |Aut(T)|`.
The formula is exact because appending v is a bijection on those labelled witnesses and the free automorphism action preserves the condition. At the strong four-node, the five witnesses split into **two from a transitive prefix and three from a cyclic prefix**. The ordinary deck would give two deletions of each shape; the extra vote comes from the two paths that end at vertex 2.

For arithmetic lifting, keep the endpoint and the native labels. Appending v to a path ending at u multiplies the path weight by the indicator that u+v is square, or by a formal variable x_|u−v| for the difference color. Sum weights by the last endpoint and vertex subset; the coefficient of x_1⋯x_(n−1) selects graceful paths on labels 0 through n−1. This has a direct inverse at the marked level (remove the last vertex and its recorded edge). It loses the arithmetic conditions if numerical labels are forgotten. For arbitrary graceful trees replace the endpoint extension by a leaf-attachment transition with used-label and used-color sets; that is an exact search state, not a proof of nonempty completion for each shape. A concrete next test is whether endpoint-prefix multiplicities distinguish the first same-Hamilton-count metagraph classes that ordinary cube-walk observations fail to separate.

## Replay (JavaScript)

```js
{

const V=[0,1,2,3], per=a=>a.length?a.flatMap((v,i)=>per(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]], P=per(V);
const e=(u,v)=>[u,v].sort().join("");
const es=p=>p.slice(1).map((v,i)=>e(p[i],v));
const arc=(u,v)=>u>v?!arc(v,u):e(u,v)!=="03";
const H=P.filter(p=>p.slice(1).every((v,i)=>arc(p[i],v)));
const C=H.filter(p=>arc(p[3],p[0])), S=H.filter(p=>!arc(p[3],p[0]));
const hist={},table={};let max=0;
for(const lab of P){
 const hits=H.filter(p=>p.slice(1).map((v,i)=>Math.abs(lab[p[i]]-lab[v])).sort().join("")==="123");
 hist[hits.length]=(hist[hits.length]||0)+1;
 (table[hits.map(p=>p.join("")).join("/")||"none"]??=[]).push(lab.join(""));
 max=Math.max(max,hits.length);
}
const edgeHist={};
for(let b=0;b<64;b++){
 const avail=new Set(["01","02","03","12","13","23"].filter((_,i)=>b&(1<<i)));
 const hit=H.filter(p=>es(p).every(x=>avail.has(x))).map(p=>p.join("")).join("/")||"none";
 edgeHist[hit]=(edgeHist[hit]||0)+1;
}

if(H.map(p=>p.join("")).sort().join()!=="0123,1230,1302,2301,3012" ||
   JSON.stringify(hist)!=='{"0":12,"1":4,"2":8}' ||
   Object.keys(edgeHist).some(k=>k.split("/").length===3))
   throw Error("path or marking census");
}
{

const N=4742,A=Array.from({length:N+1},()=>[]);
for(let i=1;i<=N;i++)for(let k=Math.ceil(Math.sqrt(i+1));k*k<=i+N;k++){
 const j=k*k-i;if(i!==j)A[i].push(j);
}
const best={}, counts={diamond:0,clique:0}, square=(a,b)=>Number.isInteger(Math.sqrt(a+b));
for(let a=1;a<=N;a++)for(const b of A[a])if(a<b){
 const common=A[a].filter(c=>c!==b&&square(b,c));
 for(let i=0;i<common.length;i++)for(let j=i+1;j<common.length;j++){
   const c=common[i],d=common[j], type=square(c,d)?"clique":"diamond";
   if(type==="clique"&&b>c)continue;
   counts[type]++;
   const vs=[a,b,c,d];
   if(!best[type]||Math.max(...vs)<Math.max(...best[type]))best[type]=vs;
 }
}

if(Math.max(...best.clique)!==3362 || Math.max(...best.diamond)!==118)
   throw Error("square-sum threshold");
}
```
