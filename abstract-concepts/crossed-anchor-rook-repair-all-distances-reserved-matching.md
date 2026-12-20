# Exact fixed crossed-anchor repair for all hidden rectangles and distances

In the [grounded cut reduction](https://github.com/eliottcassidy2000/math/blob/33eb8ffad87058eaa2d90f79eef5ede20e7dfef9/research/weil-bsd-quaternion-crossed-anchor-exact-distance-two-snake.md), the retained bank of distance d leaves an r-by-s rectangle of hidden signs. A repair chooses distinct rook edges and edges to one common ground g. Parallel edges are allowed only to ground, represented using distinct anchor choices. Put N=rs>0 and Δ=r+s−2. The repair has the desired distance exactly when every nontrivial cut has at least d edges.

The exact minimum number of *extra* reads, for all d≥2, is
```
ceil(d(N+1)/2),     d ≤ Δ;
dN−NΔ/2,           d > Δ.
```
The dense case and d=4 are [Neményi's results](https://github.com/eliottcassidy2000/math/blob/ffdb28c36853d000b44d4ff271aee653e407a007/research/nemenyi-bsd-fixed-crossed-anchor-distance-four-and-dense-repair.md); [Weil proved d=3](https://github.com/eliottcassidy2000/math/blob/67ec3a6d55fc7b117b6c77971ef1c93aa88062c3/research/weil-bsd-fixed-crossed-anchor-exact-distance-three.md) and [the grounded snake gives d=2](https://github.com/eliottcassidy2000/math/blob/33eb8ffad87058eaa2d90f79eef5ede20e7dfef9/research/weil-bsd-quaternion-crossed-anchor-exact-distance-two-snake.md). The proof below resolves the remaining sparse parameters. This prices finite repairs with anchors retained, not unrestricted banks or the arithmetic BSD height step.

## Ingredients

Handshaking on all N+1 vertices gives the first lower bound. For d>Δ, handshaking on just the old vertices, which share at most NΔ/2 hidden edges, gives the second lower bound. Using all rook edges and d−Δ ground links per vertex attains the dense bound (see the linked proof).

A cyclic factor on a shore of size m can have every even degree 2 through m−1, and every odd degree 3 through m−1 when m is even. Use offsets ±1 through the required radius and, for odd degree, add the antipodal matching. It is connected and vertex-transitive, so its edge connectivity equals its degree by the [minimum-cut atom argument](https://github.com/eliottcassidy2000/math/blob/783a0ba537512155ed4c416cd47ac645edf7f68e/research/gauss-bsd-exact-mixed-bank-all-rectangles-all-distances.md). On an odd shore, when the even degree is at most m−3, we can reserve the cycle of offset ±1: choose offsets starting at ±2 instead. Offset 2 alone gives a Hamilton cycle, so connectivity is unchanged.

For factors of degrees a on the rows and b on the columns, a cut of their product with P partial rows and Q partial columns has weight at least bP+aQ. If a,b≥2 and both sizes are at least 3, every nontrivial cut has weight at least a+b. If only one orientation is partial, it costs at least r b or s a, each strictly more than a+b because the other degree is at most r−1 or s−1 respectively. If both orientations are partial, equality requires one partial row and one partial column. All remaining rows and columns must have the same side (they intersect), so the cut isolates their intersection point with the partial row and column. Thus every minimum cut of this product isolates a vertex.

Rerouting any old edge through g uses one extra read, adds two to ground degree, preserves old vertex degrees, and cannot make a cut separating old vertices smaller. Distinct old edges are rerouted; the degree at a hidden vertex never exceeds d, so enough different anchor realizations exist for its ground reads.

## All sparse constructions (assume r≤s)

**Regular hidden core.** If r,s≥3 and d is even or at least one side is even, pick factor degrees a,b≥2 summing to d. The allowed degree lists above cover the whole stated range: both odd sizes allow every even sum; an even size at least four gives an interval of at least two consecutive degrees, and successive degrees on its odd partner are two apart. Reroute ceil(d/2) core edges through ground. The hidden degree is d, ground has degree d or d+1, and every split of old vertices keeps its old lower bound. This attains handshaking. For r=2 use K₂ of degree one and the factor of degree d−1 on the other side whenever available. Its product has cut lower bound d by the same partial-row/column test (a split of the two full rows cuts s≥d; all other cuts split at least one row and have a vertical crossing or split both rows). For r=1 the hidden graph is complete; choose a [Harary graph](https://github.com/eliottcassidy2000/math/blob/b770a7219a3eb749e12faa80d8653c9bdd640a8f/research/bsd-quaternion-intermediate-mixed-bank-harary.md) on N+1 vertices and designate one as ground.

**Odd r and s, odd d≥5.** Start with a product of degree d−1. All its minimum cuts isolate one vertex. If r≤d, choose a=min(r−1,d−3), b=d−1−a, so b≤s−3 and the column cycle ±1 can be reserved. In each row use its reserved cycle to match all but column zero (pair consecutive vertices after deleting zero); connect those r unmatched vertices to g. Ordinary degrees are now all d and ground has degree r. A cut isolating an old vertex among old vertices is repaired regardless of which side g takes: a matched vertex has its extra matching edge, and an unmatched vertex has its own ground edge or the other ground links. Reroute (d−r)/2 old edges to bring ground to degree d.

If r>d, reserve ±1 in both factors, taking a=2 and b=d−3. Match outside column zero horizontally and match the remaining column vertically except for the corner. Connect only that corner to g. Reroute (d−1)/2 core edges *not incident to the corner*. This last restriction matters: when the corner and g are together on the small side, a rerouted edge between two other vertices adds two crossings. Thus all old singleton cuts are repaired and the ground-only cut has size d. In both odd cases every vertex of the final graph has degree d and the lower bound is reached.

**Two rows, odd s, even d.** Start with K₂ times the even (d−2)-regular column factor, reserving ±1. The only cuts of size d−1 isolate one old vertex: splitting both rows costs at least 2(d−2)≥d, separating full rows costs s≥d, and splitting one row costs at least d−2 plus the number of its vertices on the side opposite the other row. Match along the reserved cycle within each row leaving column zero unmatched; connect both unmatched vertices to ground. A singleton is repaired on either ground placement. Reroute (d−2)/2 core edges, giving ground degree d. This also covers the precise parity defect of an odd two-row board at higher even distances.

All stated counts follow from the resulting degree pattern. Exact global min-cut checks on 738 parameter triples with 1≤r≤9, r≤s≤12, and 4≤d≤r+s+1 matched both formulas. The proof does not extrapolate the finite test.

## Archive connections

- [Ternary cofactor slots](https://github.com/eliottcassidy2000/math/blob/dde58a1e31fc83420687835b767890dcdb56f9ed/05-knowledge/results/ternary_parent_signed_cofactor_shtuka_20261209/README.md): coarse support gives possible moves but not their signed multiplicity. Here the cut proof likewise distinguishes a ground vertex from the several labelled comparisons that may reach it.
- [Pentagon spare-before-birth audit](https://github.com/eliottcassidy2000/math/blob/dde58a1e31fc83420687835b767890dcdb56f9ed/05-knowledge/results/ready_return_pentagon_20261103/AUDIT.md): reserve a spare before either local birth, rather than claiming a free reset afterward. Reserving ±1 before building the factor leaves a certified disjoint matching.
- [Integer-32 joint-incidence observer](https://github.com/eliottcassidy2000/math/blob/dde58a1e31fc83420687835b767890dcdb56f9ed/05-knowledge/results/integer32_twoedge_20261113/README.md): direct transport needs legal marked support as well as connectivity. Here this is the requirement that every core or reserve edge is an actual rook move.

For the consecutive-prime frontier, an analogous reserved-position check strengthens the earlier fixed-word test: if q distinct phase offsets are present modulo ℓ and the word's total is invertible mod ℓ, a run of fully matching blocks above ℓ has length at most ℓ−q. This forces at least floor(B/(ℓ−q+1)) bad blocks, whereas a test that remembers only the block totals uses one marked phase. This is a bound on literal integer periodic patterns, not on repeating parity and not Gilbreath's conjecture.

## Replay

```js
function fixed(r,s,d){
 const N=r*s,g=N,D=r+s-2;
 const canon=(x,y)=>x<y?[x,y]:[y,x];
 function factor(n,m,reserve=false){
  const H=[];
  for(let h=reserve?2:1;h<=(m>>1)+(reserve?1:0);h++)
   for(let i=0;i<n;i++)H.push([i,(i+h)%n]);
  if(m%2)for(let i=0;i<n/2;i++)H.push([i,i+n/2]);
  return H;
 }
 function prod(a,b,ares=false,bres=false){
  let E=[];
  for(let i=0;i<r;i++)for(const [x,y] of factor(s,b,bres))E.push([i*s+x,i*s+y]);
  for(let j=0;j<s;j++)for(const [x,y] of factor(r,a,ares))E.push([x*s+j,y*s+j]);
  return E;
 }
 function thru(E,q,omit=-1){const T=[];
  for(const [a,b] of E)if(q&&a!==omit&&b!==omit){T.push([a,g],[b,g]);q--;}else T.push([a,b]);
  if(q!==0)throw Error("reroute");return T;
 }
 if(d>D){let E=prod(r-1,s-1);for(let i=0;i<N;i++)for(let j=0;j<d-D;j++)E.push([i,g]);return E;}
 if(r===1){
   const E=factor(N+1,d-(d%2));if(d%2){const n=N+1,h=n>>1;for(let i=0;i<h+(n%2);i++)E.push([i,i+h]);}
   return E;
 }
 if(r===2){
  if(s%2&&d%2===0){
   let E=thru(prod(1,d-2,false,true),(d-2)/2);
   for(let i=0;i<2;i++){E.push([i*s,g]);for(let j=1;j<s;j+=2)E.push([i*s+j,i*s+j+1]);}return E;
  }
  return thru(prod(1,d-1),Math.ceil(d/2));
 }
 if(d%2===0||r%2===0||s%2===0){
  for(let a=2;a<r;a++){let b=d-a;if(b>=2&&b<s&&!(r%2&&a%2)&&!(s%2&&b%2))return thru(prod(a,b),Math.ceil(d/2));}
  throw Error("no factor");
 }
 if(r<=d){
  let a=Math.min(r-1,d-3),b=d-1-a,E=thru(prod(a,b,false,true),(d-r)/2);
  for(let i=0;i<r;i++){E.push([i*s,g]);for(let j=1;j<s;j+=2)E.push([i*s+j,i*s+j+1]);}return E;
 }
 let E=thru(prod(2,d-3,true,true),(d-1)/2,0);
 for(let i=0;i<r;i++)for(let j=1;j<s;j+=2)E.push([i*s+j,i*s+j+1]);
 for(let i=1;i<r;i+=2)E.push([i*s,(i+1)*s]);
 E.push([0,g]);return E;
}
function mincut(n,E){
 let A=Array.from({length:n},()=>Array(n).fill(0)),V=Array.from({length:n},(_,i)=>i),ans=Infinity;
 for(let [a,b] of E){A[a][b]++;A[b][a]++;}
 while(V.length>1){let used=new Set,w=Array(n).fill(0),p=-1;
 for(let i=0;i<V.length;i++){let z=-1;for(let v of V)if(!used.has(v)&&(z<0||w[v]>w[z]))z=v;
 if(i===V.length-1){ans=Math.min(ans,w[z]);for(let v of V)if(v!==p&&v!==z){A[p][v]+=A[z][v];A[v][p]=A[p][v];}V=V.filter(v=>v!==z);break;}
 used.add(z);p=z;for(let v of V)w[v]+=A[z][v];
 }}return ans;
}
let checks=0;
for(let r=1;r<=9;r++)for(let s=r;s<=12;s++)for(let d=4;d<=r+s+1;d++){
 let N=r*s,E=fixed(r,s,d),D=r+s-2,want=d>D?d*N-N*D/2:Math.ceil(d*(N+1)/2);
 let seen=new Set;for(let [a,b] of E)if(a!==N&&b!==N){let f=Math.min(a,b)+','+Math.max(a,b);if(a===b||seen.has(f)||!(a%s===b%s||Math.floor(a/s)===Math.floor(b/s)))throw Error("illegal "+[r,s,d,a,b]);seen.add(f);}
 if(E.length!==want||mincut(N+1,E)!==d)throw Error([r,s,d,E.length,want,mincut(N+1,E)]);checks++;
}
console.log(checks);
```
