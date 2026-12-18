# Sharp noise costs for the smallest balanced Petersen read banks

The [second line-K₆ tile chart](https://github.com/eliottcassidy2000/math/blob/95b9f40e61ec3e00cc49d8fb94007bd64a0a0b61/research/petersen-checkerboard-tile-graph-is-second-line-k6.md) makes a named read the sum of two real tile weights. The [fault-budget result](https://github.com/eliottcassidy2000/abstract-structures/blob/45c1b3725fb46bfba8d8f6d009485760db70b818/abstract-concepts/petersen-balanced-tile-readout-sharp-fault-budgets.md) gives 15 reads without faults or 16 with one known erased read. Here are the sharp infinity-norm noise amplification constants at these two minimal budgets:
```
15 reads, no erasure       3/2;   exactly the triangle factors are optimal.
16 reads, one erasure     23/2;   exactly odd 7+9 figure-eights or
                                 odd 7+7 cycles linked by a 2-edge path.
```
The second cost is worst over the known location of the erasure and then over bounded errors on the remaining reads. This does not treat the 60 unrestricted repair weights or unknown errors.

## Proof using paths, not singular-value bounds

For signless incidence (read x_u+x_v), a connected component is identifiable over the reals exactly when it contains an odd cycle: a kernel vector must alternate across each edge. A square full-rank bank on 15 tile vertices has 15 edges, so every component has just one cycle and that cycle is odd. On an odd cycle of length b, every vertex weight is half the alternating sum of the b cycle reads. At a vertex distance d outside the cycle, the readout alternates along the unique attached path as well. Its exact absolute row sum is d+b/2, because the path is disjoint from the cycle and all its d coefficients have magnitude one. This proves the 3/2 lower bound and its triangle-factor equality case.

With 16 edges and recovery after every one-edge deletion, all vertices have degree at least two. The bank is connected: otherwise each connected component needs one more edge than vertices to absorb an arbitrary deletion in that component, exceeding total excess one. A connected bicyclic graph with minimum degree two consists of a theta, a figure-eight, or two disjoint cycles joined by a path. This follows also by suppressing degree-two vertices: the excess of the degrees over two is exactly two. A theta is impossible here, since its three cycle parities sum to zero modulo two; remove an edge on the path complementary to an even cycle and the retained graph is bipartite. The two cycles in either handcuff shape must be odd, and that condition suffices, including when removing a bridge between two disjoint cycles.

Let their lengths be a≥b and let ℓ be the connecting path length, zero if the cycles share one vertex. Then a+b+ℓ=16. If an edge of the a-cycle is erased, the farthest surviving vertex can be at distance ℓ+a−1 from the intact b-cycle: erase an a-cycle edge incident to the joining vertex. The exact worst row sum is therefore ℓ+a−1+b/2=15−b/2. Erasing from the other cycle cannot cost more; erasing a bridge gives two odd unicyclic components and cannot exceed that bound either. Since b is odd and at most 8, the smallest possible cost is 23/2, attained precisely at b=7. This gives the two shapes.

## Witnesses in the second line graph and exact counts

Index the tiles lexicographically by the edges of K₆ on labels 0,…,5. Consecutive entries in each cyclic list represent an allowed read; close every cycle, not the linking path.

- Five triangle cycles: (0,1,2), (3,4,14), (5,6,7), (8,11,13), (9,10,12).
- 7+9 figure-eight: (0,1,2,3,4,8,5) and (0,6,9,10,11,13,12,14,7).
- 7+7 joined by a 2-edge path: (0,1,2,3,4,8,5), path (0,6,7), and (7,10,9,11,13,12,14).

The finite counts on these named tiles are **464** triangle factors, **33,742,080** optimal figure-eight banks, and **18,607,680** optimal linked-cycle banks. For the last two counts the replay first fixes the common vertex or the interior connector vertex, then multiplies by 15 using tile transitivity. It counts simple cycles in each subset by a path dynamic program rooted at the least vertex, with division by two for cycle reversal. For the figure-eight, partition the other tiles by choosing the shorter cycle first. For linked cycles, partition the remaining 14 tiles into two unordered 7-sets and count each connector attachment separately. Only the bank edges count; the induced line graph may contain unused chords.

```js
const witnesses=()=>{const K=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)K.push([i,j]);const adj=(i,j)=>i!==j&&K[i].some(v=>K[j].includes(v));const T=[];for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let k=j+1;k<15;k++)if(adj(i,j)&&adj(j,k)&&adj(k,i))T.push([i,j,k]);const full=32767;const mask=s=>s.reduce((z,x)=>z|1<<x,0);const tm=T.map(mask);
function tile(left){if(!left)return [];const i=31-Math.clz32(left&-left);for(let j=0;j<T.length;j++)if((tm[j]>>i&1)&&(tm[j]&left)===tm[j]){const o=tile(left^tm[j]);if(o)return [T[j],...o];}}
let counts=0,profile=new Map;function count(left,typ){if(!left){counts++;profile.set(typ,(profile.get(typ)||0)+1);return;}const i=31-Math.clz32(left&-left);for(let j=0;j<T.length;j++)if((tm[j]>>i&1)&&(tm[j]&left)===tm[j])count(left^tm[j],typ+Number(new Set(T[j].flatMap(v=>K[v])).size===3));}count(full,0);
function cycle(cur,left,size,cb){const i=cur.at(-1);if(cur.length===size){if(adj(i,cur[0]))return cb(cur,left);return;}for(let j=1;j<15;j++)if((left>>j&1)&&adj(i,j)){const a=cycle([...cur,j],left^(1<<j),size,cb);if(a)return a;}}
const fig=cycle([0],full^1,7,(a,left)=>cycle([0],left,9,(b,none)=>[a,b]));
const barb=cycle([0],full^1,7,(a,left)=>{for(let z=1;z<15;z++)if((left>>z&1)&&adj(0,z))for(let j=1;j<15;j++)if(j!==z&&(left>>j&1)&&adj(z,j)){const x=cycle([j],left^(1<<z)^(1<<j),7,(b,none)=>[a,[0,z,j],b]);if(x)return x;}});
return {K,tile:tile(full),count:counts,profile:[...profile].sort(),fig,barb};};
const countCycles=()=>{
const K=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)K.push([i,j]);const n=K.length,F=(1<<n)-1,adj=K.map((a,i)=>K.reduce((m,b,j)=>i!==j&&a.some(x=>b.includes(x))?m|1<<j:m,0));
const pop=new Uint8Array(F+1);for(let i=1;i<=F;i++)pop[i]=pop[i>>1]+(i&1);
const dp=new Int32Array((F+1)*n),cy=new Int32Array(F+1);
for(let M=1;M<=F;M++){if(pop[M]>9)continue;let root=M&-M;if(M===root){dp[n*M+31-Math.clz32(root)]=1;continue;}
 for(let b=M^root;b;b&=b-1){const j=31-Math.clz32(b&-b),A=M^(1<<j);let z=0;for(let q=A&adj[j];q;q&=q-1)z+=dp[n*A+31-Math.clz32(q&-q)];dp[n*M+j]=z;if(adj[j]&root)cy[M]+=z;}
 if(pop[M]>=3){if(cy[M]%2)throw Error("orientation");cy[M]/=2;}
}
let fig=0,bar=0,noisy3=[];
for(let m=0;m<=F;m++)if((m&1)&&pop[m]===7)fig+=cy[m]*cy[(F^m)|1];
for(let m=2;m<=F;m++)if(!(m&1)&&pop[m]===7){const b=(F^1)^m;if(m<b)bar+=cy[m]*cy[b]*pop[adj[0]&m]*pop[adj[0]&b];}
return {fig:fig*n,bar:bar*n,figPinned:fig,barPinned:bar};
};
console.log(witnesses(),countCycles());
```
